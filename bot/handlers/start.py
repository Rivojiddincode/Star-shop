import os
from aiogram import Router, F
from aiogram.types import Message, CallbackQuery, InlineKeyboardMarkup, InlineKeyboardButton
from aiogram.filters import CommandStart, Command
from aiogram.fsm.state import State, StatesGroup
from aiogram.fsm.context import FSMContext
from services.api import api
from keyboards.main import main_menu_kb, packages_kb, back_kb, topup_kb

router = Router()

BACKEND_URL = os.getenv("BACKEND_URL", "http://starshop-backend:3001")
ADMIN_ID = int(os.getenv("ADMIN_ID", "0"))


@router.message(CommandStart())
async def start(message: Message):
    user = message.from_user
    result = await api.register_user(
        telegram_id=user.id,
        first_name=user.first_name,
        username=user.username,
        language_code=user.language_code or "uz",
    )
    is_new = result.get("is_new", False)
    if is_new:
        text = (
            f"👋 Xush kelibsiz, <b>{user.first_name}</b>!\n\n"
            f"⭐ <b>StarShop</b> — Telegram Stars sotib olish platformasi\n\n"
            f"🔥 Eng qulay narxlar\n"
            f"⚡ Tezkor yetkazib berish\n"
            f"🔒 Xavfsiz to'lov\n\n"
            f"Boshlash uchun quyidagi tugmani bosing 👇"
        )
    else:
        user_data = await api.get_user(user.id)
        balance = user_data.get("balance_uzs", 0) if user_data else 0
        stars = user_data.get("total_stars", 0) if user_data else 0
        text = (
            f"👋 Qaytib keldingiz, <b>{user.first_name}</b>!\n\n"
            f"💰 Balansingiz: <b>{int(balance):,} UZS</b>\n"
            f"⭐ Jami Stars: <b>{stars:,}</b>\n\n"
            f"Quyidan tanlang 👇"
        )
    await message.answer(text, reply_markup=main_menu_kb(), parse_mode="HTML")


@router.callback_query(F.data == "back_main")
async def back_main(call: CallbackQuery):
    user_data = await api.get_user(call.from_user.id)
    balance = user_data.get("balance_uzs", 0) if user_data else 0
    stars = user_data.get("total_stars", 0) if user_data else 0
    text = (
        f"👋 Salom, <b>{call.from_user.first_name}</b>!\n\n"
        f"💰 Balansingiz: <b>{int(balance):,} UZS</b>\n"
        f"⭐ Jami Stars: <b>{stars:,}</b>\n\n"
        f"Quyidan tanlang 👇"
    )
    await call.message.edit_text(text, reply_markup=main_menu_kb(), parse_mode="HTML")


@router.callback_query(F.data == "packages")
async def show_packages(call: CallbackQuery):
    packages = await api.get_packages()
    if not packages:
        await call.answer("Paketlar topilmadi!", show_alert=True)
        return
    await call.message.edit_text(
        "⭐ <b>Stars paketlari</b>\n\nXarid qilmoqchi bo'lgan paketni tanlang:",
        reply_markup=packages_kb(packages),
        parse_mode="HTML"
    )


@router.callback_query(F.data.startswith("buy_"))
async def buy_package(call: CallbackQuery):
    pkg_id = int(call.data.split("_")[1])
    packages = await api.get_packages()
    pkg = next((p for p in packages if p["id"] == pkg_id), None)
    if not pkg:
        await call.answer("Paket topilmadi!", show_alert=True)
        return
    user_data = await api.get_user(call.from_user.id)
    balance = float(user_data.get("balance_uzs", 0)) if user_data else 0
    price = float(pkg["price_uzs"])
    if balance < price:
        needed = price - balance
        text = (
            f"❌ <b>Balans yetarli emas!</b>\n\n"
            f"📦 Paket: {pkg['emoji']} {pkg['name']} ({pkg['stars']} Stars)\n"
            f"💵 Narx: <b>{int(price):,} UZS</b>\n"
            f"💰 Balansingiz: <b>{int(balance):,} UZS</b>\n"
            f"🔻 Yetishmaydi: <b>{int(needed):,} UZS</b>\n\n"
            f"Balansni to'ldiring! 👇"
        )
        await call.message.edit_text(text, reply_markup=topup_kb(), parse_mode="HTML")
        return
    text = (
        f"✅ <b>Tasdiqlash</b>\n\n"
        f"📦 Paket: {pkg['emoji']} {pkg['name']}\n"
        f"⭐ Stars: <b>{pkg['stars']:,}</b>\n"
        f"💵 Narx: <b>{int(price):,} UZS</b>\n"
        f"💰 Balansingiz: <b>{int(balance):,} UZS</b>\n\n"
        f"Sotib olishni tasdiqlaysizmi?"
    )
    kb = InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text=f"✅ Ha, sotib olaman", callback_data=f"confirm_{pkg_id}")],
        [InlineKeyboardButton(text="❌ Bekor qilish", callback_data="packages")],
    ])
    await call.message.edit_text(text, reply_markup=kb, parse_mode="HTML")


@router.callback_query(F.data.startswith("confirm_"))
async def confirm_buy(call: CallbackQuery):
    import aiohttp
    pkg_id = int(call.data.split("_")[1])
    packages = await api.get_packages()
    pkg = next((p for p in packages if p["id"] == pkg_id), None)
    if not pkg:
        await call.answer("Xatolik!", show_alert=True)
        return

    await call.message.edit_text(
        f"⏳ <b>{pkg['stars']} Stars</b> yuborilmoqda...",
        parse_mode="HTML"
    )

    user_data = await api.get_user(call.from_user.id)
    username = user_data.get("username", "") if user_data else ""

    if not username:
        await call.message.edit_text(
            "❌ Username topilmadi! Iltimos botga username bilan kiring.",
            reply_markup=back_kb()
        )
        return

    try:
        async with aiohttp.ClientSession() as session:
            async with session.post(
                f"{BACKEND_URL}/api/payments/send-stars",
                json={"username": username, "amount": pkg["stars"], "telegram_id": call.from_user.id},
                timeout=aiohttp.ClientTimeout(total=60)
            ) as resp:
                result = await resp.json()

        if result.get("success"):
            user_data = await api.get_user(call.from_user.id)
            balance = float(user_data.get("balance_uzs", 0)) if user_data else 0
            await call.message.edit_text(
                f"✅ <b>{pkg['stars']} Stars</b> @{username} ga muvaffaqiyatli yuborildi!\n\n"
                f"💰 Qolgan balans: <b>{int(balance):,} UZS</b>",
                reply_markup=back_kb(),
                parse_mode="HTML"
            )
        else:
            await call.message.edit_text(
                f"❌ {result.get('message', 'Xatolik yuz berdi')}",
                reply_markup=back_kb(),
                parse_mode="HTML"
            )
    except Exception as e:
        await call.message.edit_text(
            f"❌ Xatolik yuz berdi. Qayta urinib ko'ring.",
            reply_markup=back_kb(),
            parse_mode="HTML"
        )


@router.callback_query(F.data == "profile")
async def show_profile(call: CallbackQuery):
    user_data = await api.get_user(call.from_user.id)
    if not user_data:
        await call.answer("Xatolik!", show_alert=True)
        return
    text = (
        f"👤 <b>Profilingiz</b>\n\n"
        f"🆔 ID: <code>{user_data['telegram_id']}</code>\n"
        f"👤 Ism: <b>{user_data['first_name']}</b>\n"
        f"💰 Balans: <b>{int(float(user_data['balance_uzs'])):,} UZS</b>\n"
        f"⭐ Jami Stars: <b>{user_data['total_stars']:,}</b>\n"
        f"🎯 Referal kod: <code>{user_data['referral_code']}</code>\n"
    )
    await call.message.edit_text(text, reply_markup=back_kb(), parse_mode="HTML")


@router.callback_query(F.data == "referral")
async def show_referral(call: CallbackQuery):
    user_data = await api.get_user(call.from_user.id)
    if not user_data:
        await call.answer("Xatolik!", show_alert=True)
        return
    bot_username = os.getenv("TELEGRAM_BOT_USERNAME", "starshop_uz_bot")
    ref_link = f"https://t.me/{bot_username}?start=ref_{user_data['referral_code']}"
    text = (
        f"👥 <b>Referal dasturi</b>\n\n"
        f"Do'stlaringizni taklif qiling va har biri uchun bonus oling!\n\n"
        f"🔗 Sizning havolangiz:\n"
        f"<code>{ref_link}</code>\n\n"
        f"Do'stingiz ro'yxatdan o'tganda siz bonus olasiz!"
    )
    kb = InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="📤 Ulashish", url=f"https://t.me/share/url?url={ref_link}&text=StarShop%20da%20Stars%20sotib%20oling!")],
        [InlineKeyboardButton(text="◀️ Orqaga", callback_data="back_main")],
    ])
    await call.message.edit_text(text, reply_markup=kb, parse_mode="HTML")


@router.callback_query(F.data == "history")
async def show_history(call: CallbackQuery):
    text = (
        f"📋 <b>Tranzaksiyalar tarixi</b>\n\n"
        f"Hozircha tranzaksiyalar yo'q.\n\n"
        f"Stars sotib olish uchun «📦 Paketlar» tugmasini bosing!"
    )
    await call.message.edit_text(text, reply_markup=back_kb(), parse_mode="HTML")


@router.callback_query(F.data == "help")
async def show_help(call: CallbackQuery):
    text = (
        f"📞 <b>Yordam</b>\n\n"
        f"❓ Savollar uchun:\n"
        f"👨‍💻 Support: @StarShopuz_support\n\n"
        f"📢 Yangiliklar: @Starshopuz_channel\n\n"
        f"🕐 Ish vaqti: 24/7\n\n"
        f"⭐ StarShop — Telegram Stars uchun eng yaxshi narxlar!"
    )
    await call.message.edit_text(text, reply_markup=back_kb(), parse_mode="HTML")


# ── ADMIN BUYRUQLARI (faqat admin uchun) ──

@router.message(Command("setcookies"))
async def set_cookies_cmd(message: Message):
    if message.from_user.id != ADMIN_ID:
        return
    await message.answer(
        "🍪 Cookie larni quyidagi formatda yuboring:\n\n"
        "<code>stel_ssid=VALUE\nstel_token=VALUE\nstel_ton_token=VALUE</code>",
        parse_mode="HTML"
    )

@router.message(lambda m: m.from_user.id == ADMIN_ID and m.text and "stel_ssid=" in m.text)
async def save_cookies(message: Message):
    try:
        lines = message.text.strip().split('\n')
        cookies = {}
        for line in lines:
            if '=' in line:
                k, v = line.split('=', 1)
                cookies[k.strip()] = v.strip()

        env_path = "/app/.env"
        with open(env_path, 'r') as f:
            content = f.read()

        import re
        mapping = {
            'stel_ssid': 'FRAGMENT_STEL_SSID',
            'stel_token': 'FRAGMENT_STEL_TOKEN',
            'stel_ton_token': 'FRAGMENT_STEL_TON_TOKEN',
        }
        for cookie_key, env_key in mapping.items():
            if cookie_key in cookies:
                content = re.sub(f'{env_key}=.*', f'{env_key}={cookies[cookie_key]}', content)

        with open(env_path, 'w') as f:
            f.write(content)

        await message.answer("✅ Cookies yangilandi!")
        await message.delete()

    except Exception as e:
        await message.answer(f"❌ Xato: {e}")


# Fragment cookies eslatma - har kuni soat 9:00 da
import asyncio
from datetime import datetime, time as dtime
from aiogram import Bot

async def cookies_reminder(bot: Bot):
    while True:
        now = datetime.now()
        # Soat 9:00 gacha kutish
        target = now.replace(hour=9, minute=0, second=0, microsecond=0)
        if now >= target:
            from datetime import timedelta
            target = target + timedelta(days=1)
        wait_seconds = (target - now).total_seconds()
        await asyncio.sleep(wait_seconds)
        
        try:
            await bot.send_message(
                ADMIN_ID,
                "⚠️ <b>Fragment cookies yangilash vaqti!</b>\n\n"
                "🍪 fragment.com ga kiring va yangi cookies oling\n"
                "Keyin /setcookies buyrug'ini yuboring\n\n"
                "⏰ Har 24 soatda yangilanishi kerak!",
                parse_mode="HTML"
            )
        except Exception as e:
            pass
