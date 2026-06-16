import logging
from app.core.config import settings

logger = logging.getLogger(__name__)

async def send_stars(username: str, amount: int) -> dict:
    try:
        from pyfragment import FragmentClient

        username = username.lstrip("@")

        if amount < 50:
            return {"success": False, "message": "Minimal 50 Stars"}

        async with FragmentClient(
            seed=settings.TON_SEED,
            api_key=settings.TONAPI_KEY,
            cookies={
                "stel_ssid": settings.FRAGMENT_STEL_SSID,
                "stel_dt": settings.FRAGMENT_STEL_DT,
                "stel_token": settings.FRAGMENT_STEL_TOKEN,
                "stel_ton_token": settings.FRAGMENT_STEL_TON_TOKEN,
            },
        ) as client:
            result = await client.purchase_stars(f"@{username}", amount=amount)
            logger.info(f"✅ {amount} Stars → @{username} | tx: {result.transaction_id}")
            return {
                "success": True,
                "message": f"{amount} Stars @{username} ga yuborildi!",
                "transaction_id": result.transaction_id,
            }

    except Exception as e:
        error = str(e)
        logger.error(f"Fragment xato: {error}")

        # Xato xabarlarini o'zbek tiliga tarjima
        if "Insufficient TON balance" in error:
            return {"success": False, "message": "⚠️ Texnik nosozlik yuz berdi. Iltimos keyinroq urinib ko'ring yoki support bilan bog'laning: @StarShopuz_support"}
        elif "not found on Fragment" in error:
            return {"success": False, "message": "❌ Bu username Fragment da topilmadi. Username to'g'riligini tekshiring."}
        elif "session may have expired" in error or "cookies" in error.lower():
            return {"success": False, "message": "⚠️ Texnik nosozlik. Iltimos support bilan bog'laning: @StarShopuz_support"}
        elif "request ID" in error:
            return {"success": False, "message": "⚠️ Texnik nosozlik. Iltimos support bilan bog'laning: @StarShopuz_support"}
        else:
            return {"success": False, "message": "⚠️ Xatolik yuz berdi. Iltimos support bilan bog'laning: @StarShopuz_support"}
