# ⭐ StarShop — Python Version

Telegram Stars sotish platformasi — **Python + FastAPI + aiogram 3**

## 🚀 Tezkor boshlash

### Windows (Git Bash):
```bash
cd starshop_py
cp .env.example .env
notepad .env  # To'ldiring
docker compose up -d --build
```

### Linux/Mac:
```bash
cd starshop_py
bash setup.sh
```

## 📋 Stack

| Qism | Texnologiya |
|------|-------------|
| Bot | Python + aiogram 3 |
| Backend | Python + FastAPI |
| Database | PostgreSQL + SQLAlchemy |
| To'lov | inPAY.uz API |
| Deploy | Docker |

## 🔗 API Endpoints

| Method | URL | Tavsif |
|--------|-----|--------|
| POST | `/api/users/register` | User ro'yxatdan o'tkazish |
| GET | `/api/users/{telegram_id}` | User ma'lumotlari |
| GET | `/api/packages/` | Star paketlari |
| POST | `/api/payments/create` | To'lov yaratish |
| POST | `/api/payments/callback` | inPAY webhook |
| GET | `/api/admin/dashboard` | Admin panel |
| GET | `/api/admin/users` | Barcha userlar |
| GET | `/api/admin/payments` | Barcha to'lovlar |

## 📖 API Docs

Backend ishga tushgandan keyin:
👉 http://localhost:3001/docs

## ⚙️ .env sozlamalari

```env
TELEGRAM_BOT_TOKEN=your_token
INPAY_MERCHANT_ID=your_id
INPAY_MERCHANT_TOKEN=your_token
INPAY_CALLBACK_URL=https://your-ngrok.ngrok-free.dev/api/payments/callback
NEXT_PUBLIC_WEBAPP_URL=https://your-ngrok.ngrok-free.dev
```
