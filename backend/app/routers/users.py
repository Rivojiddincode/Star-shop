from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.database import get_db
from app.models.models import User
import secrets

router = APIRouter(prefix="/users", tags=["users"])

@router.post("/register")
async def register_user(body: dict, db: AsyncSession = Depends(get_db)):
    telegram_id = body.get("telegram_id")
    first_name = body.get("first_name", "User")
    username = body.get("username")
    language_code = body.get("language_code", "uz")

    # Bor bo'lsa, yangilash
    result = await db.execute(select(User).where(User.telegram_id == telegram_id))
    user = result.scalar_one_or_none()

    if user:
        user.first_name = first_name
        user.username = username
        await db.commit()
        return {"success": True, "user_id": user.id, "is_new": False}

    # Yangi user
    user = User(
        telegram_id=telegram_id,
        first_name=first_name,
        username=username,
        language_code=language_code,
        referral_code=secrets.token_urlsafe(8),
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)

    return {"success": True, "user_id": user.id, "is_new": True}

@router.get("/{telegram_id}")
async def get_user(telegram_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.telegram_id == telegram_id))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(404, "User topilmadi")
    return {
        "id": user.id,
        "telegram_id": user.telegram_id,
        "first_name": user.first_name,
        "username": user.username,
        "balance_uzs": float(user.balance_uzs),
        "total_stars": user.total_stars,
        "referral_code": user.referral_code,
    }


@router.get("/leaderboard")
async def get_leaderboard(db: AsyncSession = Depends(get_db)):
    from datetime import datetime, timedelta
    from sqlalchemy import desc

    result = await db.execute(
        select(User)
        .where(User.total_stars > 0)
        .order_by(desc(User.total_stars))
        .limit(50)
    )
    users = result.scalars().all()

    leaders = []
    for u in users:
        # Avatar URL olish
        avatar_url = None
        try:
            import httpx
            from app.core.config import settings
            resp = await httpx.AsyncClient(timeout=3).get(
                f"https://api.telegram.org/bot{settings.TELEGRAM_BOT_TOKEN}/getUserProfilePhotos",
                params={"user_id": u.telegram_id, "limit": 1}
            )
            data = resp.json()
            if data.get("ok") and data["result"]["total_count"] > 0:
                file_id = data["result"]["photos"][0][-1]["file_id"]
                resp2 = await httpx.AsyncClient(timeout=3).get(
                    f"https://api.telegram.org/bot{settings.TELEGRAM_BOT_TOKEN}/getFile",
                    params={"file_id": file_id}
                )
                data2 = resp2.json()
                if data2.get("ok"):
                    avatar_url = f"https://api.telegram.org/file/bot{settings.TELEGRAM_BOT_TOKEN}/{data2['result']['file_path']}"
        except:
            pass

        leaders.append({
            "telegram_id": u.telegram_id,
            "first_name": u.first_name,
            "username": u.username,
            "total_stars": u.total_stars,
            "avatar_url": avatar_url,
        })

    return {"leaders": leaders}
