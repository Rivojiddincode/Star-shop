from aiogram.types import InlineKeyboardMarkup, InlineKeyboardButton, WebAppInfo
import os

WEBAPP_URL = os.getenv("NEXT_PUBLIC_WEBAPP_URL", "http://localhost:3000")

def main_menu_kb():
    return InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="⭐ StarShop ni ochish", web_app=WebAppInfo(url=WEBAPP_URL))],
        [
            InlineKeyboardButton(text="📦 Paketlar", callback_data="packages"),
            InlineKeyboardButton(text="👤 Profil", callback_data="profile"),
        ],
        [
            InlineKeyboardButton(text="👥 Referal", callback_data="referral"),
            InlineKeyboardButton(text="📋 Tarix", callback_data="history"),
        ],
        [InlineKeyboardButton(text="📞 Yordam", callback_data="help")],
    ])

def packages_kb(packages: list):
    buttons = []
    for pkg in packages:
        discount = f" (-{pkg['discount']}%)" if pkg.get('discount') else ""
        buttons.append([
            InlineKeyboardButton(
                text=f"{pkg['emoji']} {pkg['stars']} Stars — {int(pkg['price_uzs']):,} UZS{discount}",
                callback_data=f"buy_{pkg['id']}"
            )
        ])
    buttons.append([InlineKeyboardButton(text="◀️ Orqaga", callback_data="back_main")])
    return InlineKeyboardMarkup(inline_keyboard=buttons)

def back_kb():
    return InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="◀️ Orqaga", callback_data="back_main")]
    ])

def topup_kb():
    return InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="💳 Balans to'ldirish", web_app=WebAppInfo(url=f"{WEBAPP_URL}/topup"))],
        [InlineKeyboardButton(text="◀️ Orqaga", callback_data="back_main")],
    ])
