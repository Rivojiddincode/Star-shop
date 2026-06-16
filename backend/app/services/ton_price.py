import httpx
import logging
from datetime import datetime, timedelta

logger = logging.getLogger(__name__)

# Fragment rasmiy narxi: 1000 Stars = 13 TON (taxminan)
# 1 Star = 0.013 TON
STAR_TON_PRICE = 0.013  # 1 Star = 0.013 TON (Fragment kursi)
MARGIN = 1.20  # 20% foyda

class TonPriceService:
    _ton_usd: float = 0
    _usd_uzs: float = 0
    _last_update: datetime | None = None

    async def get_prices(self) -> tuple[float, float]:
        if self._last_update and datetime.now() - self._last_update < timedelta(minutes=30):
            return self._ton_usd, self._usd_uzs
        await self._fetch_prices()
        return self._ton_usd, self._usd_uzs

    async def _fetch_prices(self):
        try:
            async with httpx.AsyncClient(timeout=10) as client:
                # TON/USD - CoinGecko
                resp = await client.get(
                    "https://api.coingecko.com/api/v3/simple/price",
                    params={"ids": "the-open-network", "vs_currencies": "usd"}
                )
                data = resp.json()
                self._ton_usd = data["the-open-network"]["usd"]

                # USD/UZS
                resp2 = await client.get("https://api.exchangerate-api.com/v4/latest/USD")
                data2 = resp2.json()
                self._usd_uzs = data2["rates"]["UZS"]

                self._last_update = datetime.now()
                logger.info(f"💱 TON=${self._ton_usd}, 1 USD={self._usd_uzs} UZS")

        except Exception as e:
            logger.error(f"Narx olishda xato: {e}")
            if not self._ton_usd: self._ton_usd = 3.5
            if not self._usd_uzs: self._usd_uzs = 12700

    async def stars_to_uzs(self, stars: int) -> float:
        """
        Fragment rasmiy narxi:
        1 Star = 0.013 TON
        + 20% margin
        """
        ton_usd, usd_uzs = await self.get_prices()
        ton_uzs = ton_usd * usd_uzs
        uzs_per_star = STAR_TON_PRICE * ton_uzs * MARGIN
        total = uzs_per_star * stars
        # 100 UZS ga yaxlitlash
        return round(total / 100) * 100

ton_price_service = TonPriceService()
