from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, update
from app.models.database import get_db
from app.models.models import User, Payment
from app.services.inpay import inpay_service
from app.core.config import settings
from decimal import Decimal
import logging
import httpx

ORDER_CHANNEL = "@orders_starshop"

router = APIRouter(prefix="/payments", tags=["payments"])
logger = logging.getLogger(__name__)

@router.post("/create")
async def create_payment(body: dict, db: AsyncSession = Depends(get_db)):
    amount = body.get("amount", 0)
    telegram_id = body.get("telegram_id", 0)
    description = body.get("description", "StarShop balans to'ldirish")

    if amount < 1000:
        raise HTTPException(400, "Minimal miqdor 1,000 UZS")

    result = await db.execute(select(User).where(User.telegram_id == int(telegram_id)))
    user = result.scalar_one_or_none()

    if not user:
        raise HTTPException(404, "Foydalanuvchi topilmadi. Avval /start bosing!")

    pay_url, order_id = await inpay_service.create_payment(amount, telegram_id, description)

    payment = Payment(
        user_id=user.id,
        amount_uzs=amount,
        status="PENDING",
        external_id=order_id,
    )
    db.add(payment)
    await db.commit()

    return {"success": True, "pay_url": pay_url}


@router.post("/callback")
async def inpay_callback(
    body: dict,
    telegram_id: int = Query(0),
    amount: float = Query(0),
    db: AsyncSession = Depends(get_db)
):
    status = body.get("status")
    order_id = body.get("order_id", "")

    logger.info(f"Webhook: status={status}, telegram_id={telegram_id}, amount={amount}, order_id={order_id}")

    if status != "success":
        return {"status": "ok"}

    # User topish — avval order_id orqali
    user = None
    if order_id:
        payment_result = await db.execute(select(Payment).where(Payment.external_id == order_id))
        payment = payment_result.scalar_one_or_none()
        if payment:
            user_result = await db.execute(select(User).where(User.id == payment.user_id))
            user = user_result.scalar_one_or_none()
            if user and amount == 0:
                amount = float(payment.amount_uzs)

    # Keyin telegram_id orqali
    if not user and telegram_id:
        result = await db.execute(select(User).where(User.telegram_id == telegram_id))
        user = result.scalar_one_or_none()

    if not user:
        logger.error(f"User topilmadi: telegram_id={telegram_id}, order_id={order_id}")
        return {"status": "ok"}

    # Balans to'ldirish
    await db.execute(
        update(User)
        .where(User.id == user.id)
        .values(balance_uzs=User.balance_uzs + Decimal(str(amount)))
    )

    # Payment yangilash
    if order_id:
        await db.execute(
            update(Payment)
            .where(Payment.external_id == order_id)
            .values(status="APPROVED")
        )

    await db.commit()
    logger.info(f"✅ Balans to'ldirildi: {amount} UZS, telegram_id: {user.telegram_id}")

    return {"status": "ok"}


@router.post("/send-stars")
async def send_stars_endpoint(body: dict, db: AsyncSession = Depends(get_db)):
    from app.services.ton_price import ton_price_service
    from app.services.fragment import send_stars

    username = str(body.get("username", "")).lstrip("@")
    amount = int(body.get("amount", 0))
    telegram_id = int(body.get("telegram_id", 0))

    if not username or amount < 50:
        raise HTTPException(status_code=400, detail="Username va minimal 50 Stars kerak")

    result = await db.execute(select(User).where(User.telegram_id == telegram_id))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="Foydalanuvchi topilmadi")

    price = await ton_price_service.stars_to_uzs(amount)
    if float(user.balance_uzs) < price:
        raise HTTPException(status_code=400, detail=f"Balans yetarli emas. Kerak: {int(price):,} UZS")

    result_data = await send_stars(username, amount)
    if not result_data["success"]:
        raise HTTPException(status_code=500, detail=result_data["message"])

    await db.execute(
        update(User).where(User.id == user.id).values(
            balance_uzs=User.balance_uzs - Decimal(str(price)),
            total_stars=User.total_stars + amount
        )
    )
    await db.commit()

    # Kanalga notification yuborish
    try:
        # Order raqami = payment id
        result2 = await db.execute(select(Payment).order_by(Payment.id.desc()).limit(1))
        last_payment = result2.scalar_one_or_none()
        order_num = (last_payment.id if last_payment else 0) + 1000

        text = (
            f"⭐ <b>Yangi buyurtma #{order_num}</b>\n\n"
            f"👤 @{username}\n"
            f"🆔 ID: <code>{telegram_id}</code>\n"
            f"🌟 <b>{amount} Stars</b>\n"
            f"💰 <b>{int(price):,} so'm</b>\n"
            f"✅ Muvaffaqiyatli"
        )
        async with httpx.AsyncClient(timeout=5) as client:
            await client.post(
                f"https://api.telegram.org/bot{settings.TELEGRAM_BOT_TOKEN}/sendMessage",
                json={"chat_id": ORDER_CHANNEL, "text": text, "parse_mode": "HTML"}
            )
    except Exception as e:
        logger.error(f"Kanal xabar xato: {e}")

    return {"success": True, "message": result_data["message"]}


@router.get("/history")
async def get_history(telegram_id: int = Query(0), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.telegram_id == telegram_id))
    user = result.scalar_one_or_none()
    if not user:
        return {"topups": [], "stars": []}

    # To'ldirish tarixi
    topups_result = await db.execute(
        select(Payment)
        .where(Payment.user_id == user.id)
        .order_by(Payment.id.desc())
        .limit(50)
    )
    topups = topups_result.scalars().all()

    return {
        "topups": [{"id": p.id, "amount_uzs": float(p.amount_uzs), "status": p.status, "created_at": str(p.created_at)} for p in topups],
        "stars": []
    }
