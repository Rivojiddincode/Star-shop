#!/bin/bash
echo ""
echo "  ⭐  StarShop Setup (Python)"
echo "  ══════════════════════════"
echo ""

if [ ! -f ".env" ]; then
    echo "→ .env fayl yaratilmoqda..."
    cp .env.example .env
    echo "✓ .env yaratildi!"
    echo "  .env ni tahrirlash uchun Enter bosing..."
    read -r
    notepad .env 2>/dev/null || nano .env 2>/dev/null || true
    echo "  Davom etish uchun Enter bosing..."
    read -r
fi

if ! command -v docker &> /dev/null; then
    echo "Docker topilmadi! https://docker.com dan yuklab o'rnating"
    exit 1
fi

echo "→ Konteynerlar ishga tushirilmoqda..."
docker compose up -d --build

echo ""
echo "  ✅ StarShop ishga tushdi!"
echo "     WebApp:  http://localhost:3000"
echo "     API:     http://localhost:3001"
echo "     Docs:    http://localhost:3001/docs"
