/**
 * Localized inspector texts for every equipment kind (owner: tools agent; editor may polish ru/en and uz spelling).
 * uz — Latin script, o‘ g‘ with U+2018.
 */
import type { EquipmentKind, LocalizedText } from '../../contracts/types'

export interface EquipmentText { name: LocalizedText; description: LocalizedText; safety?: LocalizedText }

export const EQUIPMENT_TEXT: Record<EquipmentKind, EquipmentText> = {
  retortStand: {
    name: { uz: 'Shtativ', ru: 'Лабораторный штатив', en: 'Retort stand' },
    description: {
      uz: 'Og‘ir asosli po‘lat shtativ: mufta, qisqich va halqa probirka, kolba yoki stakanni kerakli balandlikda mahkam ushlab turadi.',
      ru: 'Стальной штатив с тяжёлым основанием: муфта, лапка и кольцо надёжно держат пробирку, колбу или стакан на нужной высоте.',
      en: 'Steel stand with a heavy base: the boss head, clamp and ring hold a test tube, flask or beaker firmly at the right height.',
    },
    safety: {
      uz: 'Qisqich vintini haddan tashqari qattiq buramang — shisha yorilishi mumkin.',
      ru: 'Не перетягивайте винт лапки — стекло может треснуть.',
      en: 'Do not overtighten the clamp screw — the glass may crack.',
    },
  },
  bunsenBurner: {
    name: { uz: 'Gaz gorelka (Bunzen gorelkasi)', ru: 'Газовая горелка (Бунзена)', en: 'Bunsen burner' },
    description: {
      uz: 'Gaz shlang orqali keladi. Havo teshigi ochiq bo‘lsa alanga ko‘k va juda issiq, yopiq bo‘lsa sariq va dudli bo‘ladi.',
      ru: 'Газ поступает по шлангу. При открытом воздушном отверстии пламя голубое и очень горячее, при закрытом — жёлтое и коптящее.',
      en: 'Gas comes in through the hose. With the air hole open the flame is blue and very hot; closed, it is yellow and sooty.',
    },
    safety: {
      uz: 'Avval o‘t oldirgichni tuting, keyin gazni oching; ko‘zoynak taqing, uzun sochni yig‘ing.',
      ru: 'Сначала поднесите зажигалку, затем откройте газ; наденьте очки, уберите длинные волосы.',
      en: 'Hold the igniter ready first, then open the gas; wear goggles and tie back long hair.',
    },
  },
  microBurner: {
    name: { uz: 'Kichik ko‘z gorelka', ru: 'Микрогорелка', en: 'Micro burner' },
    description: {
      uz: 'Kichik gaz gorelka: ingichka alanga aniq va tez isitadi. Probirkaning bir nuqtasini isitish uchun qulay; alanga kuchi 0–100 % oralig‘ida sozlanadi.',
      ru: 'Небольшая газовая горелка: узкое пламя нагревает точно и быстро. Удобна для нагрева одного места пробирки; пламя регулируется от 0 до 100 %.',
      en: 'Small gas burner: a narrow flame heats precisely and quickly. Good for heating one spot on a test tube; the flame is adjustable from 0 to 100 %.',
    },
    safety: {
      uz: 'Probirkani gorelka alangasiga tekkizmang — uni qisqich bilan ushlang; gaz ochiq bo‘lsa alangani qarovsiz qoldirmang.',
      ru: 'Не касайтесь пробиркой пламени — держите её щипцами; не оставляйте горелку с открытым газом без присмотра.',
      en: 'Keep the tube out of the flame tip — hold it with tongs; never leave the burner with gas on unattended.',
    },
  },
  spiritLamp: {
    name: { uz: 'Spirt lampa', ru: 'Спиртовка', en: 'Spirit lamp' },
    description: {
      uz: 'Spirtda ishlaydigan kichik isitgich: spirt pilik orqali ko‘tarilib yonadi, alangasi gaz gorelkanikidan kuchsizroq.',
      ru: 'Небольшой нагреватель на спирте: спирт поднимается по фитилю и горит; пламя слабее, чем у газовой горелки.',
      en: 'Small heater that burns alcohol drawn up the wick; its flame is weaker than a gas burner’s.',
    },
    safety: {
      uz: 'Bir lampani boshqasidan yoqmang; qopqoq bilan yopib o‘chiring, puflamang.',
      ru: 'Не зажигайте спиртовку от другой спиртовки; гасите колпачком, не задувайте.',
      en: 'Never light one lamp from another; put it out with the cap — never blow.',
    },
  },
  tripod: {
    name: { uz: 'Uchoyoq va sim to‘r', ru: 'Треножник с сеткой', en: 'Tripod with wire gauze' },
    description: {
      uz: 'Gorelka ustida stakan yoki kolbani ushlab turadi; sim to‘rning keramik markazi issiqlikni bir tekis tarqatadi.',
      ru: 'Держит стакан или колбу над горелкой; керамический центр сетки равномерно распределяет тепло.',
      en: 'Holds a beaker or flask above the burner; the ceramic centre of the gauze spreads the heat evenly.',
    },
    safety: {
      uz: 'Qizdirilgandan keyin uchoyoq va to‘r uzoq vaqt issiq qoladi — qo‘l bilan ushlamang.',
      ru: 'После нагрева треножник и сетка долго остаются горячими — не трогайте их руками.',
      en: 'The tripod and gauze stay hot long after heating — do not touch them.',
    },
  },
  testTube: {
    name: { uz: 'Probirka', ru: 'Пробирка', en: 'Test tube' },
    description: {
      uz: 'Yupqa shishadan yasalgan, tubi yumaloq naycha (25 ml): oz miqdordagi moddalar bilan tajriba o‘tkazish va ularni qizdirish uchun.',
      ru: 'Тонкостенная стеклянная трубка с круглым дном (25 мл) для опытов с небольшими количествами веществ и их нагревания.',
      en: 'Thin glass tube with a round bottom (25 mL) for reactions with small amounts of substances and for heating them.',
    },
    safety: {
      uz: 'Qizdirishda og‘zini o‘zingizga va boshqalarga qaratmang; uchdan bir qismidan ortiq to‘ldirmang.',
      ru: 'При нагревании не направляйте отверстие на себя и других; заполняйте не более чем на треть.',
      en: 'When heating, never point the mouth at anyone; fill it no more than one third.',
    },
  },
  testTubeRack: {
    name: { uz: 'Probirka tagligi', ru: 'Штатив для пробирок', en: 'Test-tube rack' },
    description: {
      uz: 'Olti uyali yog‘och taglik: probirkalarni tik va xavfsiz saqlaydi.',
      ru: 'Деревянная подставка на шесть гнёзд: держит пробирки вертикально и безопасно.',
      en: 'Wooden rack with six holes that keeps test tubes upright and safe.',
    },
    safety: {
      uz: 'Issiq probirkani darhol taglikka qo‘ying, stol ustiga yotqizmang.',
      ru: 'Горячую пробирку сразу ставьте в штатив, не кладите её на стол.',
      en: 'Put a hot test tube straight back in the rack — never lay it on the bench.',
    },
  },
  beaker: {
    name: { uz: 'Kimyoviy stakan (250 ml)', ru: 'Химический стакан (250 мл)', en: 'Beaker (250 mL)' },
    description: {
      uz: 'Jo‘mrakli silindrsimon shisha idish; shkalasi taxminiy hajmni ko‘rsatadi (50–250 ml). Suyuqlikni isitish va aralashtirish uchun.',
      ru: 'Цилиндрический стеклянный сосуд с носиком; шкала показывает примерный объём (50–250 мл). Для нагревания и смешивания жидкостей.',
      en: 'Cylindrical glass vessel with a spout; the scale shows the approximate volume (50–250 mL). For heating and mixing liquids.',
    },
    safety: {
      uz: 'Issiq stakanni qisqich yoki issiqqa chidamli qo‘lqop bilan oling.',
      ru: 'Горячий стакан берите щипцами или термостойкими перчатками.',
      en: 'Lift a hot beaker with tongs or heat-resistant gloves.',
    },
  },
  electrolyzer: {
    name: { uz: 'Elektrolizyor (250 ml)', ru: 'Электролизёр (250 мл)', en: 'Electrolysis cell (250 mL)' },
    description: {
      uz: 'Ikki grafit elektrodli stakan va 2 A tok manbai. Chapdagi elektrod — katod (−), o‘ngdagisi — anod (+). Tokni yoqish va o‘chirish uchun asbobni tanlab, Probel tugmasini bosing.',
      ru: 'Стакан с двумя графитовыми электродами и источником тока 2 А. Левый электрод — катод (−), правый — анод (+). Чтобы включить или выключить ток, выберите прибор и нажмите Пробел.',
      en: 'A beaker with two graphite electrodes and a 2 A power supply. The left electrode is the cathode (−), the right one the anode (+). Select the cell and press Space to switch the current on or off.',
    },
    safety: {
      uz: 'Tok yoqilganda elektrodlar va eritmaga qo‘l tekkizmang; ish tugagach tokni o‘chiring.',
      ru: 'При включённом токе не касайтесь электродов и раствора; после работы выключите ток.',
      en: 'Do not touch the electrodes or the solution while the current is on; switch it off when you finish.',
    },
  },
  erlenmeyer: {
    name: { uz: 'Konussimon kolba (250 ml)', ru: 'Коническая колба (250 мл)', en: 'Conical flask (250 mL)' },
    description: {
      uz: 'Tor bo‘yinli konussimon kolba: chayqatganda suyuqlik sachramaydi; titrlash va aralashtirish uchun qulay.',
      ru: 'Коническая колба с узким горлом: при перемешивании жидкость не выплёскивается; удобна для титрования.',
      en: 'Conical flask with a narrow neck: the liquid does not splash out when swirled; ideal for titration and mixing.',
    },
    safety: {
      uz: 'Tiqin bilan yopilgan kolbani hech qachon qizdirmang.',
      ru: 'Никогда не нагревайте колбу, закрытую пробкой.',
      en: 'Never heat a stoppered flask.',
    },
  },
  reagentBottle: {
    name: { uz: 'Reagent shishasi (tomizgichli)', ru: 'Склянка с реактивом (с пипеткой)', en: 'Reagent bottle (dropper cap)' },
    description: {
      uz: 'Qo‘ng‘ir shishadan yasalgan reagent idishi: moddani yorug‘likdan himoya qiladi; yorlig‘ida formula va konsentratsiya yozilgan.',
      ru: 'Склянка из тёмного стекла защищает реактив от света; на этикетке указаны формула и концентрация.',
      en: 'Amber glass bottle that protects the reagent from light; the label shows its formula and concentration.',
    },
    safety: {
      uz: 'Ishlatishdan oldin yorliqni o‘qing; qopqoqlarni boshqa shishalarniki bilan almashtirmang.',
      ru: 'Перед использованием прочитайте этикетку; не путайте крышки разных склянок.',
      en: 'Read the label before use; never swap caps between bottles.',
    },
  },
  syringe: {
    name: { uz: 'Shprits (o‘lchov pipetkasi, 10 ml)', ru: 'Шприц (мерная пипетка, 10 мл)', en: 'Syringe (measuring pipette, 10 mL)' },
    description: {
      uz: 'Darajalangan 10 ml shprits: reagent shishasidan kerakli hajmni tortib oladi va idishga aniq miqdorda qo‘shadi (bo‘linma 0,1 ml). Tomizgichdan ko‘ra katta hajmlar uchun.',
      ru: 'Градуированный шприц на 10 мл: набирает нужный объём реактива из склянки и точно дозирует его в сосуд (деление 0,1 мл). Для больших объёмов, чем пипетка.',
      en: 'Graduated 10 mL syringe: draws the volume you need from a reagent bottle and doses it accurately into a vessel (0.1 mL graduations). For larger volumes than a dropper.',
    },
    safety: {
      uz: 'Shpritsning uchini shisha og‘ziga ehtiyotkorlik bilan kiriting; plunjerni keskin bosmang — suyuqlik sachrashi mumkin.',
      ru: 'Аккуратно вводите носик в горло склянки; не давите на поршень резко — жидкость может брызнуть.',
      en: 'Insert the nozzle carefully into the bottle mouth; do not press the plunger hard — the liquid may splash.',
    },
  },
  dropper: {
    name: { uz: 'Tomizgich (pipetka)', ru: 'Пипетка-капельница', en: 'Dropper (pipette)' },
    description: {
      uz: 'Rezina nokli shisha naycha: suyuqlikni tomchilab olish va qo‘shish uchun (bir tomchi ≈ 0,05 ml).',
      ru: 'Стеклянная трубка с резиновой грушей для отбора и добавления жидкости по каплям (одна капля ≈ 0,05 мл).',
      en: 'Glass tube with a rubber bulb for taking up and adding liquid drop by drop (one drop ≈ 0.05 mL).',
    },
    safety: {
      uz: 'Har bir reagent uchun alohida tomizgich ishlating; uchini idish devoriga tekkizmang.',
      ru: 'Для каждого реактива используйте отдельную пипетку; не касайтесь кончиком стенок сосуда.',
      en: 'Use a separate dropper for each reagent; do not touch the vessel wall with the tip.',
    },
  },
  thermometer: {
    name: { uz: 'Laboratoriya termometri', ru: 'Лабораторный термометр', en: 'Laboratory thermometer' },
    description: {
      uz: 'Shisha termometr (−10…110 °C): qizil suyuqlik ustuni haroratni ko‘rsatadi. Rezervuari suyuqlikka to‘liq botishi kerak.',
      ru: 'Стеклянный термометр (−10…110 °C): красный столбик показывает температуру. Резервуар должен быть полностью погружён в жидкость.',
      en: 'Glass thermometer (−10…110 °C): the red column shows the temperature. The bulb must be fully immersed in the liquid.',
    },
    safety: {
      uz: 'Termometr bilan aralashtirmang — sinishi mumkin; shkalasidan yuqori qizdirmang.',
      ru: 'Не перемешивайте термометром — он может сломаться; не нагревайте выше предела шкалы.',
      en: 'Never stir with the thermometer — it can break; do not heat it beyond its scale.',
    },
  },
  tongs: {
    name: { uz: 'Qisqich (tigel qisqichi)', ru: 'Тигельные щипцы', en: 'Tongs' },
    description: {
      uz: 'Po‘lat qisqich: issiq probirka, stakan va tigellarni xavfsiz ushlash uchun.',
      ru: 'Стальные щипцы для безопасного захвата горячих пробирок, стаканов и тиглей.',
      en: 'Steel tongs for safely gripping hot test tubes, beakers and crucibles.',
    },
    safety: {
      uz: 'Issiq idishni qisqich bilan mahkam, lekin ehtiyotkorlik bilan ushlang.',
      ru: 'Держите горячий сосуд щипцами крепко, но аккуратно.',
      en: 'Grip hot glassware firmly but gently.',
    },
  },
  splint: {
    name: { uz: 'Yog‘och cho‘p (luchina)', ru: 'Лучина', en: 'Wooden splint' },
    description: {
      uz: 'Ingichka yog‘och cho‘p gazlarni sinash uchun: vodorod “paq” etib yonadi, kislorod cho‘g‘lanib turgan cho‘pni alangalantiradi.',
      ru: 'Тонкая деревянная палочка для проверки газов: водород сгорает с «хлопком», кислород разжигает тлеющую лучинку.',
      en: 'Thin wooden stick for testing gases: hydrogen burns with a “pop”, oxygen relights a glowing splint.',
    },
    safety: {
      uz: 'Ishlatilgan cho‘pni suvli idishga solib o‘chiring.',
      ru: 'Использованную лучинку гасите в стакане с водой.',
      en: 'Put out a used splint in a beaker of water.',
    },
  },
  igniter: {
    name: { uz: 'Pyezo o‘t oldirgich', ru: 'Пьезозажигалка', en: 'Piezo igniter' },
    description: {
      uz: 'Uzun burunli o‘t oldirgich: gorelkani qo‘lni alangadan uzoq tutgan holda yoqish uchun.',
      ru: 'Зажигалка с длинным носиком: позволяет зажечь горелку, держа руку подальше от пламени.',
      en: 'Long-nosed lighter that lets you light the burner while keeping your hand away from the flame.',
    },
    safety: {
      uz: 'Uchini hech qachon odamga qaratmang; ishlatib bo‘lgach tugmasini qulflang.',
      ru: 'Никогда не направляйте её на людей; после использования заблокируйте кнопку.',
      en: 'Never point it at people; lock the trigger after use.',
    },
  },
  gasCylinderH2: {
    name: { uz: 'Vodorod ballon (H₂)', ru: 'Баллон с водородом (H₂)', en: 'Hydrogen cylinder (H₂)' },
    description: {
      uz: 'Siqilgan vodorodli po‘lat ballon: ventil g‘ildiragi gazni ochadi, manometr bosimni ko‘rsatadi.',
      ru: 'Стальной баллон со сжатым водородом: маховик вентиля открывает подачу, манометр показывает давление.',
      en: 'Steel cylinder of compressed hydrogen: the valve wheel opens the flow and the gauge shows the pressure.',
    },
    safety: {
      uz: 'Vodorod havo bilan portlovchi aralashma hosil qiladi — yaqinida ochiq olov bo‘lmasin, ventilni sekin oching.',
      ru: 'Водород образует с воздухом взрывоопасную смесь — рядом не должно быть огня; открывайте вентиль медленно.',
      en: 'Hydrogen forms explosive mixtures with air — keep flames away and open the valve slowly.',
    },
  },
  gasCylinderO2: {
    name: { uz: 'Kislorod ballon (O₂)', ru: 'Баллон с кислородом (O₂)', en: 'Oxygen cylinder (O₂)' },
    description: {
      uz: 'Siqilgan kislorodli ballon: kislorod yonishni kuchaytiradi. Ventil va manometr bilan jihozlangan.',
      ru: 'Баллон со сжатым кислородом: кислород усиливает горение. Оснащён вентилем и манометром.',
      en: 'Cylinder of compressed oxygen, which makes things burn fiercely. Fitted with a valve and a gauge.',
    },
    safety: {
      uz: 'Ventil va ulanishlarga moy yoki yog‘ tekkizmang — kislorodda ular alangalanadi.',
      ru: 'Не допускайте попадания масла и жира на вентиль — в кислороде они воспламеняются.',
      en: 'Keep oil and grease off the valve — they ignite in oxygen.',
    },
  },
  washBottle: {
    name: { uz: 'Yuvgich (distillangan suv)', ru: 'Промывалка (дист. вода)', en: 'Wash bottle (distilled water)' },
    description: {
      uz: 'Bosiladigan plastik idish: egilgan naychasidan distillangan suv oqimi chiqadi — chayish va hajmni to‘ldirish uchun.',
      ru: 'Мягкая пластиковая бутылка: при нажатии из изогнутой трубки идёт струя дистиллированной воды — для ополаскивания и доведения объёма.',
      en: 'Squeezable plastic bottle that sends a jet of distilled water from its bent nozzle — for rinsing and topping up.',
    },
    safety: {
      uz: 'Faqat yorlig‘ida yozilgan suyuqlik bilan to‘ldiring.',
      ru: 'Наполняйте только той жидкостью, что указана на этикетке.',
      en: 'Fill it only with the liquid named on its label.',
    },
  },
  spatula: {
    name: { uz: 'Shpatel', ru: 'Шпатель', en: 'Spatula' },
    description: {
      uz: 'Po‘lat shpatel-qoshiqcha: qattiq moddalarni (kukun, kristall) olish uchun.',
      ru: 'Стальной шпатель-ложечка для отбора твёрдых веществ (порошков, кристаллов).',
      en: 'Steel spatula-spoon for taking solid substances (powders, crystals).',
    },
    safety: {
      uz: 'Har bir modda uchun toza shpatel ishlating; reaktivlarni qo‘l bilan ushlamang.',
      ru: 'Для каждого вещества берите чистый шпатель; не трогайте реактивы руками.',
      en: 'Use a clean spatula for each substance; never touch chemicals with your hands.',
    },
  },
  gloves: {
    name: { uz: 'Nitril qo‘lqoplar', ru: 'Нитриловые перчатки', en: 'Nitrile gloves' },
    description: {
      uz: 'Bir martalik ko‘k qo‘lqoplar: terini kislota, ishqor va boshqa reaktivlardan himoya qiladi.',
      ru: 'Одноразовые синие перчатки защищают кожу от кислот, щелочей и других реактивов.',
      en: 'Disposable blue gloves that protect your skin from acids, alkalis and other reagents.',
    },
    safety: {
      uz: 'Yirtilgan qo‘lqopni darhol almashtiring; qo‘lqopli qo‘l bilan yuzingizga tegmang.',
      ru: 'Порванные перчатки сразу замените; не трогайте лицо руками в перчатках.',
      en: 'Replace torn gloves at once; do not touch your face with gloved hands.',
    },
  },
  goggles: {
    name: { uz: 'Himoya ko‘zoynagi', ru: 'Защитные очки', en: 'Safety goggles' },
    description: {
      uz: 'Ko‘zlarni sachrashlar, bug‘lar va shisha parchalaridan himoya qiladi.',
      ru: 'Защищают глаза от брызг, паров и осколков стекла.',
      en: 'Protect your eyes from splashes, vapours and glass fragments.',
    },
    safety: {
      uz: 'Laboratoriyada ish davomida ko‘zoynakni yechmang.',
      ru: 'Не снимайте очки всё время работы в лаборатории.',
      en: 'Keep your goggles on for the whole time you work in the lab.',
    },
  },
  labCoat: {
    name: { uz: 'Laboratoriya xalati', ru: 'Лабораторный халат', en: 'Lab coat' },
    description: {
      uz: 'Paxta matodan tikilgan oq xalat: kiyim va terini sachrashlardan himoya qiladi.',
      ru: 'Белый хлопковый халат защищает одежду и кожу от брызг.',
      en: 'White cotton coat that protects your clothes and skin from splashes.',
    },
    safety: {
      uz: 'Xalatning barcha tugmalarini qadang, yenglarini tushirib yuring.',
      ru: 'Застегните халат на все пуговицы и не закатывайте рукава.',
      en: 'Button the coat fully and keep the sleeves rolled down.',
    },
  },
  magnifier: {
    name: { uz: 'Lupa (yaqindan ko‘rish ×1,6)', ru: 'Лупа (крупный план ×1,6)', en: 'Magnifier (close-up ×1.6)' },
    description: {
      uz: 'Idish ichidagi o‘zgarishlarni — cho‘kma, pufakchalar, rang — kattalashtirib ko‘rsatadi.',
      ru: 'Показывает в увеличении, что происходит в сосуде: осадок, пузырьки, цвет.',
      en: 'Shows a magnified view of what happens inside a vessel — precipitate, bubbles, colour.',
    },
  },
}
