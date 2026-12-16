# IlmLab server — o‘quv markazlar uchun subdomenlar

Bitta server, bitta baza, istalgancha markaz:

| Manzil | Kim uchun | Nima ochiladi |
|---|---|---|
| `ilmlab.uz` | hamma | ochiq laboratoriya (login so‘ramaydi, natija brauzerda saqlanadi) |
| `admin.ilmlab.uz` | siz (super admin) | markazlar ro‘yxati, **Yangi markaz** tugmasi |
| `<markaz>.ilmlab.uz` | markaz direktori, o‘qituvchilar, o‘quvchilar | login → laboratoriya; direktor va o‘qituvchiga **Panel** |

**Yangi markaz** formasi to‘ldirilgach, qo‘shimcha ish qilish shart emas:

1. `ilm-nuri.ilmlab.uz` manzili darhol ishlay boshlaydi (DNS wildcard + Caddy sertifikatni birinchi kirishda o‘zi oladi).
2. Direktor uchun login (`direktor`) va parol yaratiladi. Parol faqat bir marta ko‘rsatiladi, nusxa olib markazga yuboring.
3. Direktor o‘qituvchilarni qo‘shadi, o‘qituvchi sinf yaratadi va o‘quvchilarni ro‘yxat qilib kiritadi. Login va parollar chop etiladigan varaqqa chiqadi.
4. O‘quvchi natijalari (qaysi dars, nechanchi qadam, test foizi) serverga yoziladi va o‘qituvchi jadvalida ko‘rinadi. Jadvalni Excel (CSV) qilib yuklab olish mumkin.

Markazni **o‘chirsangiz** yoki **litsenziya muddati tugasa**, subdomen "Platforma vaqtincha yopiq" sahifasini ko‘rsatadi va barcha sessiyalar yopiladi. O‘rinlar soni (o‘quvchi limiti) ham server tomonda tekshiriladi.

## Lokal ishga tushirish

```bash
cd ilmlab/server && npm install
ILMLAB_ADMIN_PASSWORD=parol123 npm run dev      # API: 127.0.0.1:8787
cd .. && npm run dev                            # sayt: 5173, /api ni 8787 ga uzatadi
```

`*.localhost` brauzerda o‘zi kompyuterning o‘ziga yo‘naladi, shuning uchun DNS sozlash shart emas:
`http://admin.localhost:5173` — admin panel, `http://<markaz>.localhost:5173` — markaz.

## VPS’ga joylash (Ubuntu 24.04, O‘zbekistondagi har qanday VPS)

> Shaxsiy ma’lumotlar qonuni (O‘RQ-547) bo‘yicha o‘quvchilar ma’lumoti O‘zbekiston hududidagi serverda saqlanishi kerak. Server UZ data-markazda bo‘lsin (Uztelecom, UZCLOUD, Tashkent hostinglar).

**1. DNS.** Domen panelida ikkita A yozuv qo‘shing (IP — VPS manzili):

```
ilmlab.uz      A   <VPS IP>
*.ilmlab.uz    A   <VPS IP>
```

**2. Node.js 22.18+ (24 tavsiya etiladi) va Caddy.**

```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo bash - && sudo apt install -y nodejs
sudo apt install -y debian-keyring debian-archive-keyring apt-transport-https curl
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt update && sudo apt install -y caddy
```

**3. Kod va build.**

```bash
sudo useradd --system --home /opt/ilmlab ilmlab
sudo mkdir -p /opt/ilmlab /var/lib/ilmlab /etc/ilmlab && sudo chown ilmlab /opt/ilmlab /var/lib/ilmlab
sudo -u ilmlab git clone https://github.com/imazamjon/Labaratoriya /opt/ilmlab
cd /opt/ilmlab/ilmlab && sudo -u ilmlab npm ci && sudo -u ilmlab npm run build
cd server && sudo -u ilmlab npm ci --omit=dev
```

**4. Birinchi super admin** (faqat birinchi ishga tushishda kerak):

```bash
echo "ILMLAB_ADMIN_LOGIN=admin
ILMLAB_ADMIN_PASSWORD=<kuchli parol>" | sudo tee /etc/ilmlab/first-admin.env
sudo chmod 600 /etc/ilmlab/first-admin.env
```

**5. Xizmat va Caddy.** Ikkala faylda ham `ilmlab.uz` ni o‘z domeningizga almashtiring.

```bash
sudo cp deploy/ilmlab.service /etc/systemd/system/ && sudo systemctl daemon-reload
sudo systemctl enable --now ilmlab
sudo cp deploy/Caddyfile /etc/caddy/Caddyfile && sudo systemctl reload caddy
sudo rm /etc/ilmlab/first-admin.env      # admin yaratildi, parol faylda qolmasin
```

`https://admin.ilmlab.uz` ni oching va kiring.

**Yangilash:** `git pull && npm run build` (ilmlab/ ichida), keyin `sudo systemctl restart ilmlab`.

**Zaxira nusxa:** baza bitta fayl, `/var/lib/ilmlab/ilmlab.db`. Har kuni nusxa olish:

```bash
echo '0 3 * * * ilmlab sqlite3 /var/lib/ilmlab/ilmlab.db ".backup /var/lib/ilmlab/backup-$(date +\%u).db"' | sudo tee /etc/cron.d/ilmlab-backup
```

(`sudo apt install sqlite3` kerak bo‘ladi. 7 kunlik nusxa aylanib turadi; vaqti-vaqti bilan boshqa joyga ham ko‘chirib turing.)

## Xavfsizlik

- Parollar scrypt bilan xeshlanadi, sessiya tokeni bazada sha256 ko‘rinishida saqlanadi.
- Cookie `httpOnly`, `Secure`, `SameSite=Lax` va **faqat o‘z subdomeni** uchun amal qiladi. Bir markaz sessiyasi boshqa markazda yoki admin panelda ishlamaydi.
- O‘qituvchi faqat o‘z sinflarini, direktor faqat o‘z markazini ko‘radi. Bu tekshiruvlar har bir API so‘rovida server tomonda bajariladi.
- Sertifikat faqat bazada bor markazlar uchun olinadi (`/api/tls-check`), shuning uchun begona subdomenlar Let’s Encrypt limitini sarflay olmaydi.
- Server faqat `127.0.0.1` da tinglaydi, internetga Caddy orqali chiqadi.

## Hozirgi joylashuv (15.12.2026)

`*.ilmlab.uz` umumiy VPS'da (201.34.159.128) turibdi. Bu serverda boshqa loyihalar ham bor va hammasining oldida Nginx turadi, shuning uchun Caddy ishlatilmagan:

- Kod `/opt/ilmlab/app`, baza `/var/lib/ilmlab/ilmlab.db`, zaxira nusxalar `/var/lib/ilmlab/backups` (har kuni 03:15, 7 kunlik).
- Xizmat `ilmlab.service`, `127.0.0.1:8787`. Nginx sozlamasi `/etc/nginx/sites-available/ilmlab.uz`.
- Sertifikat `*.ilmlab.uz`: certbot DNS-01 orqali olinadi, `/etc/ilmlab/vercel-dns-hook.mjs` skripti Vercel API'si bilan ishlaydi. Token `/etc/ilmlab/vercel-token` faylida, uni faqat root o'qiy oladi. Yangilanish avtomatik.
- DNS Vercel'da: `*` A → VPS, `www` CNAME → Vercel. `ilmlab.uz` va `www` Vercel'da qoladi.
- Super admin paroli `/etc/ilmlab/admin-password` faylida.
- Yangilash: build'ni `/opt/ilmlab/app/dist/index.html` ga nusxalash kifoya, server qayta ishga tushirishni talab qilmaydi. `server/src` o'zgarsa, `systemctl restart ilmlab`.
