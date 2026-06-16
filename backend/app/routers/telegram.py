from fastapi import APIRouter
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.database import get_db
from app.models.models import User
from app.core.config import settings
from fastapi import Depends
import httpx

router = APIRouter(prefix="/telegram", tags=["telegram"])

@router.get("/avatar-by-username")
async def get_avatar_by_username(username: str, db: AsyncSession = Depends(get_db)):
    try:
        # Bazadan telegram_id olish
        result = await db.execute(
            select(User).where(User.username.ilike(username))
        )
        user = result.scalar_one_or_none()

        if not user:
            return {"url": None}

        async with httpx.AsyncClient(timeout=8) as client:
            # getUserProfilePhotos - faqat bot bilan muloqot qilganlar uchun
            resp = await client.get(
                f"https://api.telegram.org/bot{settings.TELEGRAM_BOT_TOKEN}/getUserProfilePhotos",
                params={"user_id": user.telegram_id, "limit": 1}
            )
            data = resp.json()

            if not data.get("ok") or not data["result"]["total_count"]:
                return {"url": None}

            file_id = data["result"]["photos"][0][-1]["file_id"]

            resp2 = await client.get(
                f"https://api.telegram.org/bot{settings.TELEGRAM_BOT_TOKEN}/getFile",
                params={"file_id": file_id}
            )
            data2 = resp2.json()

            if not data2.get("ok"):
                return {"url": None}

            file_path = data2["result"]["file_path"]
            url = f"https://api.telegram.org/file/bot{settings.TELEGRAM_BOT_TOKEN}/{file_path}"
            return {"url": url}

    except Exception as e:
        return {"url": None}
