# ZehnUp — mahsulot brifi (TZ asosi)

## Nima quryapmiz
**ZehnUp** — STEM fanlari (kimyo, fizika, biologiya, matematika) bo‘yicha interaktiv virtual laboratoriya ilovasi.
Hozirgi bosqich: **faqat Kimyo**, unda boshlanishiga **5 ta dars**. Boshqa fanlar dashboardda “Tez orada” holatida qulflangan kartalar sifatida ko‘rinadi.

## Foydalanuvchi oqimi
1. **Dashboard** — ZehnUp bosh sahifasi: fanlar kartalari (Kimyo — faol; Fizika, Biologiya, Matematika — “Tez orada”), davom ettirish, progress.
2. **Kimyo sahifasi** — 5 ta dars ro‘yxati (raqam, nom, qisqa tavsif, davomiyligi, darajasi, progress).
3. **Dars sahifasi (laboratoriya)** — chapda katta laboratoriya stoli (sahna), o‘ngda boshqaruv paneli (qadamlar, reagentlar javoni, xavfsizlik, nazariya, test).

## Laboratoriya talablari (foydalanuvchi talabi, majburiy)
- Ko‘rinish: ilova qo‘yilgan namunadagi (MrChemCoach uslubi) kabi **toza, real, professional 2D** illustratsiya: shtativ + qisqich + halqa, gaz gorelka (shlang bilan), probirka va probirka tagligi, stakan, kolba, “Close-up ×1.6” lupa. **Bolalarcha sodda bo‘lib ketmasin.**
- **Hammasini qo‘l bilan ushlab sudrash mumkin**: tomizgich (pipetka), gaz gorelka va o‘t oldirgich, idishlar (probirka, stakan, kolba), asboblar (qisqich, shpatel, yuvgich), qo‘lqop/ko‘zoynak/xalat, termometr. Sichqoncha va sensorli ekranda bir xil ishlaydi.
- **Hover inspektor**: biror narsa ustiga kursor borib tursa (sensorda — bosib turilsa) yonida panel chiqadi: nomi, nima ekani, **harorati**, **tarkibi** (formula, miqdori mL/g/mol, holati), xavf belgilari.
- Har bir jarayonda **ehtiyot choralari** tushuntiriladi (dars qadamlari ichida va hodisaga qarab ogohlantirish).
- **Muammosiz ishlashi shart**: internet kerak emas; `npm run build` natijasi — bitta `dist/index.html`, ikki marta bosib ochiladi (file://).
- Tillar: **o‘zbek (asosiy), rus, ingliz** — butun UI va dars kontenti.
- Dizayn: **milliylik aks etgan** (o‘zbek naqshlari, Samarqand koshinlari ranglari), zamonaviy va jiddiy.

## 5 ta dars (boshlang‘ich reja; kontent agenti batafsil TZ yozadi)
1. `safety-and-tools` — Laboratoriya xavfsizligi va asboblar bilan tanishuv; gaz gorelkani to‘g‘ri yoqish.
2. `heating-water` — Suvni isitish: termometr bilan o‘lchash, qaynash harorati, issiq idishni qisqich bilan olish.
3. `indicators` — Kislota va ishqorlarni indikatorlar bilan aniqlash (lakmus, fenolftalein), neytrallanish.
4. `precipitation` — Cho‘kma hosil bo‘lishi: CuSO₄ + NaOH → Cu(OH)₂↓ (havorang), qizdirilganda CuO (qora).
5. `water-synthesis` — Suv hosil bo‘lishi: vodorodning yonishi, 2H₂ + O₂ → 2H₂O (“paq” sinovi).

## Sifat mezonlari
- Barcha harakatlar real fizika/kimyoga mos (miqdorlar, haroratlar, rang o‘zgarishlari to‘g‘ri).
- 60 fps ga yaqin silliq animatsiya; `prefers-reduced-motion` hurmat qilinadi.
- Klaviatura bilan ham boshqarsa bo‘ladi (fokus, Enter/Space, strelkalar bilan siljitish).
- 375 px telefon, planshet, desktopda buzilmaydi.
