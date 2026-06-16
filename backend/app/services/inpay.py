import httpx
import logging
from datetime import datetime, timedelta
from app.core.config import settings

logger = logging.getLogger(__name__)

class InpayService:
    _bearer_token: str | None = None
    _token_expiry: datetime | None = None

    async def get_token(self) -> str:
        if self._bearer_token and self._token_expiry and datetime.now() < self._token_expiry:
            return self._bearer_token
        async with httpx.AsyncClient(timeout=30, follow_redirects=True) as client:
            resp = await client.get(
                "https://inPAY.uz/api/v1/authorization/",
                params={
                    "merchant_id": settings.INPAY_MERCHANT_ID,
                    "merchant_token": settings.INPAY_MERCHANT_TOKEN,
                },
                headers={"Accept": "application/json"},
            )
            data = resp.json()
        self._bearer_token = data["bearer_token"]
        self._token_expiry = datetime.now() + timedelta(hours=23)
        return self._bearer_token

    async def create_payment(self, amount: float, telegram_id: int, description: str):
        token = await self.get_token()
        callback_url = f"{settings.INPAY_CALLBACK_URL}?telegram_id={telegram_id}&amount={amount}"
        async with httpx.AsyncClient(timeout=30, follow_redirects=True) as client:
            resp = await client.post(
                "https://inPAY.uz/api/v1/create/",
                json={
                    "merchant_id": settings.INPAY_MERCHANT_ID,
                    "token": settings.INPAY_MERCHANT_TOKEN,
                    "amount": amount,
                    "description": description,
                    "callback_url": callback_url,
                },
                headers={
                    "Content-Type": "application/json",
                    "Authorization": f"Bearer {token}",
                },
            )
            logger.info(f"inPAY create: {resp.status_code} — {resp.text[:200]}")
            data = resp.json()
        if not data.get("pay_url"):
            raise Exception(f"inPAY xato: {data}")
        return data["pay_url"], data.get("order_id", "")

    async def handle_webhook(self, body: dict, telegram_id: int, amount: float, db):
        from sqlalchemy import select, update
        from app.models.models import User, Payment
        status = body.get("status")
        order_id = body.get("order_id", "")
        logger.info(f"Webhook: status={status}, telegram_id={telegram_id}, amount={amount}")
        if status != "success":
            return
        result = await db.execute(select(User).where(User.telegram_id == telegram_id))
        user = result.scalar_one_or_none()
        if not user:
            logger.error(f"User topilmadi: {telegram_id}")
            return
        await db.execute(update(User).where(User.id == user.id).values(balance_uzs=User.balance_uzs + amount))
        if order_id:
            await db.execute(update(Payment).where(Payment.external_id == order_id).values(status="APPROVED"))
        await db.commit()
        logger.info(f"✅ Balans to'ldirildi: {amount} UZS")

inpay_service = InpayService()
