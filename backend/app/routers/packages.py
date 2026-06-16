from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.database import get_db
from app.models.models import StarPackage
from app.services.ton_price import ton_price_service, STAR_TON_PRICE as STAR_TON_PRICE

router = APIRouter(prefix="/packages", tags=["packages"])

@router.get("/")
async def get_packages(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(StarPackage).where(StarPackage.is_active == True).order_by(StarPackage.sort_order)
    )
    packages = result.scalars().all()
    response = []
    for p in packages:
        dynamic_price = await ton_price_service.stars_to_uzs(p.stars)
        response.append({
            "id": p.id,
            "name": p.name,
            "stars": p.stars,
            "price_uzs": dynamic_price,
            "is_popular": p.is_popular,
            "emoji": p.emoji,
        })
    return response

@router.get("/rate")
async def get_rate():
    ton_usd, usd_uzs = await ton_price_service.get_prices()
    one_star = await ton_price_service.stars_to_uzs(1)
    return {
        "star_usd": STAR_TON_PRICE,
        "usd_uzs": usd_uzs,
        "one_star_uzs": one_star,
        "updated": str(ton_price_service._last_update),
    }
