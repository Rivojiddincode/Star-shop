import httpx
import os

BACKEND_URL = os.getenv("BACKEND_URL", "http://starshop-backend:3001")

class APIService:
    def __init__(self):
        self.base_url = BACKEND_URL

    async def register_user(self, telegram_id: int, first_name: str, username: str = None, language_code: str = "uz"):
        async with httpx.AsyncClient(timeout=10) as client:
            resp = await client.post(f"{self.base_url}/api/users/register", json={
                "telegram_id": telegram_id,
                "first_name": first_name,
                "username": username,
                "language_code": language_code,
            })
            return resp.json()

    async def get_user(self, telegram_id: int):
        async with httpx.AsyncClient(timeout=10) as client:
            resp = await client.get(f"{self.base_url}/api/users/{telegram_id}")
            if resp.status_code == 200:
                return resp.json()
            return None

    async def get_packages(self):
        async with httpx.AsyncClient(timeout=10) as client:
            resp = await client.get(f"{self.base_url}/api/packages/")
            return resp.json()

api = APIService()
