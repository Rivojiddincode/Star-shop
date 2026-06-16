from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.models.database import engine, Base
from app.models.models import User, StarPackage, Payment, Setting
from app.routers import payments, users, packages, admin, telegram
from app.core.config import settings
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # DB jadvallarni yaratish
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    logger.info("✅ Database tayyor")
    
    # Seed data
    from sqlalchemy.ext.asyncio import AsyncSession
    from sqlalchemy import select
    from app.models.database import AsyncSessionLocal
    
    async with AsyncSessionLocal() as db:
        # Paketlar yo'q bo'lsa yaratish
        result = await db.execute(select(StarPackage))
        if not result.scalars().first():
            packages_data = [
                StarPackage(name="Mini", stars=50, price_uzs=3500, sort_order=1, emoji="⚡"),
                StarPackage(name="Boshlangich", stars=100, price_uzs=6000, sort_order=2, emoji="✨"),
                StarPackage(name="Standart", stars=250, price_uzs=13000, original_price=15000, discount=13, sort_order=3, emoji="⭐"),
                StarPackage(name="Mashhur", stars=500, price_uzs=25000, original_price=30000, discount=17, is_popular=True, sort_order=4, emoji="🔥"),
                StarPackage(name="Premium", stars=1000, price_uzs=45000, original_price=60000, discount=25, sort_order=5, emoji="💎"),
                StarPackage(name="Business", stars=2500, price_uzs=100000, original_price=150000, discount=33, sort_order=6, emoji="🏆"),
                StarPackage(name="VIP", stars=5000, price_uzs=200000, original_price=300000, discount=33, sort_order=7, emoji="🚀"),
            ]
            db.add_all(packages_data)
            await db.commit()
            logger.info("✅ Paketlar yaratildi")

    yield
    await engine.dispose()

app = FastAPI(
    title="StarShop API",
    description="Telegram Stars sotish platformasi",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(payments.router, prefix="/api")
app.include_router(users.router, prefix="/api")
app.include_router(packages.router, prefix="/api")
app.include_router(admin.router, prefix="/api")
app.include_router(telegram.router, prefix="/api")

@app.get("/")
async def root():
    return {"message": "StarShop Backend ishlayapti! 🚀"}

@app.get("/health")
async def health():
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host=settings.APP_HOST, port=settings.APP_PORT)
