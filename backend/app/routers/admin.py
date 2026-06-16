from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.models.database import get_db
from app.models.models import User, Payment, StarPackage, Setting
from app.core.config import settings

router = APIRouter(prefix="/admin", tags=["admin"])

def check_admin(x_admin_password: str = Header(None)):
    if x_admin_password != settings.ADMIN_PASSWORD:
        raise HTTPException(401, "Noto'g'ri parol")

@router.get("/dashboard", dependencies=[Depends(check_admin)])
async def dashboard(db: AsyncSession = Depends(get_db)):
    users_count = await db.scalar(select(func.count(User.id)))
    payments_count = await db.scalar(select(func.count(Payment.id)))
    total_revenue = await db.scalar(
        select(func.sum(Payment.amount_uzs)).where(Payment.status == "APPROVED")
    )
    return {
        "users": users_count,
        "payments": payments_count,
        "revenue_uzs": float(total_revenue or 0),
    }

@router.get("/users", dependencies=[Depends(check_admin)])
async def get_users(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).order_by(User.created_at.desc()).limit(100))
    users = result.scalars().all()
    return [
        {
            "id": u.id,
            "telegram_id": u.telegram_id,
            "first_name": u.first_name,
            "username": u.username,
            "balance_uzs": float(u.balance_uzs),
            "total_stars": u.total_stars,
            "is_blocked": u.is_blocked,
        }
        for u in users
    ]

@router.get("/payments", dependencies=[Depends(check_admin)])
async def get_payments(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Payment).order_by(Payment.created_at.desc()).limit(100))
    payments = result.scalars().all()
    return [
        {
            "id": p.id,
            "user_id": p.user_id,
            "amount_uzs": float(p.amount_uzs),
            "status": p.status,
            "external_id": p.external_id,
            "created_at": str(p.created_at),
        }
        for p in payments
    ]

@router.post("/packages", dependencies=[Depends(check_admin)])
async def create_package(body: dict, db: AsyncSession = Depends(get_db)):
    pkg = StarPackage(**body)
    db.add(pkg)
    await db.commit()
    return {"success": True}

@router.put("/users/{user_id}/balance", dependencies=[Depends(check_admin)])
async def update_balance(user_id: int, body: dict, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(404, "User topilmadi")
    user.balance_uzs = body.get("balance_uzs", user.balance_uzs)
    await db.commit()
    return {"success": True}
