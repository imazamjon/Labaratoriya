import sys
from pathlib import Path

root = Path(sys.argv[1])

def edit(path, old, new):
    path = root / path
    content = path.read_text(encoding='utf-8')
    assert content.count(old) == 1, (path, old)
    path.write_text(content.replace(old, new), encoding='utf-8')

status = """export async function publicSmsStatus({ env }: RouteContext) {
  return json({ available: eskizConfigured(env) });
}

"""
edit('server/src/playBilling.ts', status, '')
edit('server/src/playBilling.ts', "import { eskizConfigured, jwtSecret }", "import { jwtSecret }")
edit('server/src/auth.ts', 'export async function otpSend', status + 'export async function otpSend')
edit('server/src/index.ts', 'firebaseSignIn, otpSend, otpVerify', 'firebaseSignIn, otpSend, otpVerify, publicSmsStatus')
edit('server/src/index.ts', 'playCatalog, publicSmsStatus, verifyPlayPurchase', 'playCatalog, verifyPlayPurchase')
edit('src/app/(tabs)/profile.tsx', "const APP_VERSION = Constants.expoConfig?.version ?? '1.0.0';",
     "const APP_VERSION = (Platform.OS === 'android' ? Constants.expoConfig?.android?.version : undefined) ?? Constants.expoConfig?.version ?? '1.0.0';")
edit('server/public/terms/index.html',
     'Google Play’dan o‘rnatilgan Android ilovada hozircha xarid qilish imkoniyati yo‘q. Unda sotib olingan va o‘quv markaz ochgan etaplardan foydalanish mumkin.',
     'Google Play’dan o‘rnatilgan Android ilovada, xarid mavjud bo‘lsa, raqamli etaplar Google Play orqali bir martalik to‘lov bilan ochiladi.')
edit('server/public/terms/index.html',
     'Xarid qilish uchun hisobga kirgan bo‘lishingiz kerak. To‘lov Ilovadan tashqarida ochiladigan Payme yoki Click to‘lov sahifasida amalga oshiriladi.',
     'Xarid qilish uchun hisobga kirgan bo‘lishingiz kerak. Veb-versiyada Payme yoki Click orqali to‘lov ularning sahifasida amalga oshiriladi.')
edit('server/public/privacy/index.html',
     'to‘lov Payme yoki Click sahifasida amalga oshiriladi.',
     'to‘lov platformaga qarab Google Play yoki Payme va Click orqali amalga oshiriladi.')
edit('server/public/privacy/index.html',
     'to‘lov tizimi (Payme yoki Click)',
     'to‘lov tizimi (Google Play, Payme yoki Click)')
edit('server/public/privacy/index.html',
     '  <li><b>Expo (650 Industries, Inc.)</b>',
     """  <li><b>Google Play Billing</b> — Android ilovasida xarid qilsangiz, Google Play to‘lovni qayta ishlaydi. ZehnUp mahsulot identifikatori, xarid tokeni va to‘lov holatini saqlaydi. Xaridni ZehnUp hisobingiz bilan bog‘lash uchun Google’ga xeshlangan hisob identifikatori yuboriladi.</li>
  <li><b>Expo (650 Industries, Inc.)</b>""")
edit('server/.dev.vars.example', '# ESKIZ_EMAIL=you@example.com',
     '# PLAY_BILLING_SERVICE_ACCOUNT={}\n# PLAY_BILLING_PRODUCTS={"stage_product_id":"stage-id"}\n# ESKIZ_EMAIL=you@example.com')

doc = root / 'docs/PAYMENTS.md'
existing = doc.read_text(encoding='utf-8')
addition = """## Android Google Play Billing va SMS (1.02)

- Raqamli etaplar va til to‘plamlari uchun Play Console’da bir martalik, doimiy xarid mahsulotlarini yarating. Serverdagi `PLAY_BILLING_PRODUCTS` JSON qiymati Google Play mahsulot ID sini ZehnUp etap ID siga yoki `all:<lang>` to‘plamiga bog‘laydi. Masalan, `{"premium_en_3":"en-3","premium_en_bundle":"all:en"}`. Haqiqiy ID larni katalogdan tekshiring. Ilovadagi narx Google Play’dan olinadi.
- Google Play Developer API uchun xizmat hisobiga `uz.zehnup.app` xaridlarini tekshirish va tasdiqlash ruxsatini bering, keyin uning JSON kalitini VPS’dagi `/etc/zehnup/backend.env` faylida `PLAY_BILLING_SERVICE_ACCOUNT` sifatida saqlang. Kalitni ilovaga yoki Git’ga qo‘ymang. `0006_play_billing.sql` migratsiyasini ishga tushiring. VPS to‘plamini yasashda amaldagi release SQL faylini `--prev` bilan bering, shunda tahrirlangan so‘zlar qayta seed qilinmaydi.
- Eskiz’dagi tasdiqlangan yuboruvchi nomi va OTP matnini `SMS_SENDER` va `SMS_TEMPLATE` qiymatlari orqali sozlang. `ESKIZ_EMAIL` va `ESKIZ_PASSWORD` serverda turadi. Ilova SMS tugmasini server ushbu login ma’lumotlari sozlanganini bildirgandagina ko‘rsatadi. Email orqali kirish ham mavjud.
- Android buildni yopiq testga o‘rnating. Play litsenziya testeri bilan xarid qilish, kutilayotgan yoki bekor qilingan to‘lov, qaytarilgan xarid, hisob almashishi va xaridni tiklashni tekshiring. Haqiqiy raqamda OTP yetib kelishi va qayta yuborish chegarasini tekshiring. Play Console’dagi Data safety va App access bo‘limlarini relizdagi haqiqiy oqimlarga moslang.

"""
first_heading = existing.index('\n') + 1
doc.write_text(existing[:first_heading] + '\n' + addition + existing[first_heading:], encoding='utf-8')
