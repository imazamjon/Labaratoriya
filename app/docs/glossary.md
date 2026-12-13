# ZehnUp — terminologiya lug‘ati / глоссарий / glossary

Owner: **Role 4 (editor)**. Every agent writing visible text MUST use these terms. If a term is missing, use the closest one
and add a line under "Requests" in `docs/progress.md` (`[role → editor] add term …`); the editor adds it here.

Conventions (details in `docs/style-guide.md`):
- Uzbek = Latin script; **o‘ g‘** with U+2018 (‘), tutuq belgisi with U+02BC (ʼ): *taʼlim, maʼlumot, taʼsir*.
- Russian: use **ё** in chemistry words (щёлочь, жёлтый, растворённый).
- English: **British spelling** (colour, neutralisation, vapour, litre, fume cupboard) but IUPAC **sulfate / sulfur**.
- All three languages: sentence case (only the first word capitalised), formulas with Unicode subscripts (H₂O, CuSO₄).
- “uz (alt.)” — the word in brackets is an accepted synonym; use the first form in UI, the synonym may appear in theory text.

## 1. Laboratoriya jihozlari — Лабораторное оборудование — Lab equipment

| # | uz | ru | en | note / EquipmentKind |
|---|---|---|---|---|
| 1 | laboratoriya | лаборатория | laboratory (lab) | |
| 2 | virtual laboratoriya | виртуальная лаборатория | virtual lab | product term |
| 3 | laboratoriya stoli | лабораторный стол | lab bench | the stage |
| 4 | jihoz, asbob | оборудование, прибор | equipment, apparatus | “asbob” = a single tool |
| 5 | idish | сосуд, посуда | vessel, glassware | `isVessel` items |
| 6 | shtativ | лабораторный штатив | retort stand | `retortStand` |
| 7 | shtativ asosi | основание штатива | stand base | |
| 8 | shtativ sterjeni | стержень штатива | stand rod | |
| 9 | mufta | муфта | boss (boss head) | joins clamp to rod |
| 10 | shtativ lapkasi (qisqichi) | лапка штатива | clamp | anchor `clamp` |
| 11 | shtativ halqasi | кольцо штатива | ring (support ring) | |
| 12 | gaz gorelka | газовая горелка | Bunsen burner | `bunsenBurner`; uz alt. “Bunzen gorelkasi” |
| 13 | gaz shlangi | газовый шланг | gas hose (rubber tubing) | |
| 14 | gaz jo‘mragi | газовый кран | gas tap | on the bench |
| 15 | gaz ventili (gorelka ventili) | газовый вентиль горелки | gas valve | burner valve |
| 16 | havo teshigi (havo halqasi) | воздушное отверстие (регулятор воздуха) | air hole (collar) | `airHole` 0…1 |
| 17 | spirt lampa (spirtovka) | спиртовка | spirit burner (spirit lamp) | `spiritLamp` |
| 18 | pilik | фитиль | wick | |
| 19 | qalpoqcha | колпачок | cap | spirit lamp is put out with its cap |
| 20 | uchoyoq | треножник | tripod | `tripod` |
| 21 | sim to‘r | металлическая сетка | wire gauze | on the tripod, anchor `top` |
| 22 | probirka | пробирка | test tube | `testTube` |
| 23 | probirka tagligi | штатив для пробирок | test-tube rack | `testTubeRack`; NOT “shtativ” alone |
| 24 | probirka qisqichi (probirka ushlagich) | держатель для пробирок | test-tube holder | |
| 25 | qisqich | щипцы | tongs | `tongs` |
| 26 | tigel qisqichi | тигельные щипцы | crucible tongs | |
| 27 | kimyoviy stakan | химический стакан | beaker | `beaker` (250 ml) |
| 28 | konussimon kolba | коническая колба (колба Эрленмейера) | conical flask (Erlenmeyer flask) | `erlenmeyer` |
| 29 | yumaloq tubli kolba | круглодонная колба | round-bottom flask | |
| 30 | reagent shishasi | склянка с реактивом | reagent bottle | `reagentBottle` |
| 31 | tomizgichli shisha | капельница (склянка с пипеткой) | dropper bottle | |
| 32 | tomizgich (pipetka) | пипетка | dropper (dropping pipette) | `dropper` |
| 33 | o‘lchov silindri (menzurka) | мерный цилиндр | measuring cylinder | |
| 34 | byuretka | бюретка | burette | |
| 35 | termometr | термометр | thermometer | `thermometer` (−10…110 °C) |
| 36 | termometr kolbachasi | резервуар (шарик) термометра | thermometer bulb | anchor `tip` |
| 37 | cho‘p (yog‘och cho‘p, luchina) | лучина | wooden splint | `splint`; spelling “luchina”, not “lucina” |
| 38 | yonib turgan cho‘p | горящая лучина | burning (lit) splint | |
| 39 | cho‘g‘langan cho‘p | тлеющая лучина | glowing splint | O₂ test |
| 40 | o‘t oldirgich (pyezo o‘t oldirgich) | пьезозажигалка | igniter (piezo igniter) | `igniter` |
| 41 | gugurt | спички | matches | |
| 42 | gaz ballon | газовый баллон | gas cylinder | |
| 43 | vodorod ballon | баллон с водородом | hydrogen cylinder | `gasCylinderH2` |
| 44 | kislorod ballon | баллон с кислородом | oxygen cylinder | `gasCylinderO2` |
| 45 | ballon ventili | вентиль баллона | cylinder valve | anchor `nozzle` |
| 46 | reduktor | редуктор | pressure regulator | |
| 47 | yuvgich (distillangan suv yuvgichi) | промывалка | wash bottle | `washBottle` |
| 48 | shpatel | шпатель | spatula | `spatula` |
| 49 | shisha tayoqcha | стеклянная палочка | glass rod (stirring rod) | |
| 50 | voronka | воронка | funnel | |
| 51 | filtr qog‘oz | фильтровальная бумага | filter paper | |
| 52 | chinni kosacha | фарфоровая чашка | evaporating dish | |
| 53 | tigel | тигель | crucible | |
| 54 | hovoncha va dasta | ступка с пестиком | mortar and pestle | |
| 55 | soat oynasi | часовое стекло | watch glass | |
| 56 | tiqin | пробка | stopper (bung) | |
| 57 | gaz o‘tkazgich nay | газоотводная трубка | delivery tube | |
| 58 | probirka cho‘tkasi | ёршик для пробирок | test-tube brush | |
| 59 | tarozi | весы | balance | |
| 60 | lupa | лупа | magnifier | `magnifier` |
| 61 | Yaqindan ×1,6 | Крупный план ×1,6 | Close-up ×1.6 | magnifier caption |
| 62 | tortma shkaf | вытяжной шкаф | fume cupboard | |
| 63 | o‘t o‘chirgich | огнетушитель | fire extinguisher | |
| 64 | yong‘inga qarshi adyol | противопожарное покрывало (кошма) | fire blanket | |
| 65 | birinchi yordam qutisi | аптечка | first-aid kit | |
| 66 | ko‘z yuvish moslamasi | фонтанчик для промывания глаз | eyewash station | |
| 67 | chiqindi idishi | контейнер для отходов | waste container | |

## 2. Shaxsiy himoya vositalari — СИЗ — PPE

| # | uz | ru | en | note |
|---|---|---|---|---|
| 68 | shaxsiy himoya vositalari (SHHV) | средства индивидуальной защиты (СИЗ) | personal protective equipment (PPE) | |
| 69 | himoya ko‘zoynagi | защитные очки | safety goggles | `goggles` |
| 70 | qo‘lqop | перчатки | gloves | `gloves` |
| 71 | nitril qo‘lqop | нитриловые перчатки | nitrile gloves | |
| 72 | issiqbardosh qo‘lqop | термостойкие перчатки | heat-resistant gloves | |
| 73 | laboratoriya xalati | лабораторный халат | lab coat | `labCoat` |
| 74 | kiying / yechib oling | наденьте / снимите | put on / take off | |
| 75 | kiyilgan | надето | worn (put on) | PPE tray state |

## 3. Moddalar — Вещества — Substances

| # | uz | ru | en | formula / SubstanceId |
|---|---|---|---|---|
| 76 | modda | вещество | substance | |
| 77 | reagent (reaktiv) | реактив | reagent | |
| 78 | suv | вода | water | H₂O · `water` |
| 79 | distillangan suv | дистиллированная вода | distilled water | |
| 80 | suv bug‘i | водяной пар | steam (water vapour) | `steam` |
| 81 | vodorod | водород | hydrogen | H₂ · `h2` |
| 82 | kislorod | кислород | oxygen | O₂ · `o2` |
| 83 | havo | воздух | air | `air` |
| 84 | metan (tabiiy gaz) | метан (природный газ) | methane (natural gas) | CH₄ · `methane` |
| 85 | qaldiroq gaz | гремучий газ | oxyhydrogen | 2 H₂ : 1 O₂ mixture |
| 86 | xlorid kislota | соляная кислота | hydrochloric acid | HCl · `hcl`; ru alt. “хлороводородная кислота” |
| 87 | natriy gidroksid (o‘yuvchi natriy) | гидроксид натрия (едкий натр) | sodium hydroxide | NaOH · `naoh` |
| 88 | natriy xlorid (osh tuzi) | хлорид натрия (поваренная соль) | sodium chloride (table salt) | NaCl · `nacl` |
| 89 | mis(II) sulfat | сульфат меди(II) | copper(II) sulfate | CuSO₄ · `cuso4`; no space before (II) |
| 90 | mis kuporosi | медный купорос | copper sulfate pentahydrate (blue vitriol) | CuSO₄·5H₂O |
| 91 | mis(II) gidroksid | гидроксид меди(II) | copper(II) hydroxide | Cu(OH)₂ · `cuoh2` (havorang cho‘kma) |
| 92 | mis(II) oksid | оксид меди(II) | copper(II) oxide | CuO · `cuo` (qora) |
| 93 | natriy sulfat | сульфат натрия | sodium sulfate | Na₂SO₄ · `na2so4` |
| 94 | fenolftalein | фенолфталеин | phenolphthalein | `phenolphthalein` |
| 95 | lakmus | лакмус | litmus | `litmus` |
| 96 | universal indikator | универсальный индикатор | universal indicator | `universal-indicator` |
| 97 | metiloranj | метиловый оранжевый (метилоранж) | methyl orange | |
| 98 | indikator qog‘ozi | индикаторная бумага | indicator paper | |
| 99 | spirt (etanol) | спирт (этанол) | alcohol (ethanol) | C₂H₅OH, spirit-lamp fuel |
| 100 | kislota | кислота | acid | |
| 101 | asos | основание | base | |
| 102 | ishqor | щёлочь | alkali | soluble base |
| 103 | tuz | соль | salt | |
| 104 | oksid | оксид | oxide | |
| 105 | gidroksid | гидроксид | hydroxide | |
| 106 | eritma | раствор | solution | |
| 107 | suvli eritma | водный раствор | aqueous solution | state `aqueous`, (aq) |
| 108 | suyultirilgan | разбавленный | dilute | |
| 109 | konsentrlangan | концентрированный | concentrated | |
| 110 | erituvchi | растворитель | solvent | |
| 111 | erigan modda | растворённое вещество | solute | |
| 112 | ion | ион | ion | H⁺, OH⁻, Cu²⁺ |

## 4. Jarayonlar va hodisalar — Процессы и явления — Processes and phenomena

| # | uz | ru | en | note |
|---|---|---|---|---|
| 113 | tajriba | опыт | experiment | “eksperiment” only in theory text |
| 114 | kimyoviy reaksiya | химическая реакция | chemical reaction | uz “reaksiya”, not “reaktsiya” |
| 115 | reaksiya tenglamasi | уравнение реакции | chemical equation | |
| 116 | dastlabki moddalar (reagentlar) | исходные вещества (реагенты) | reactants | |
| 117 | reaksiya mahsulotlari | продукты реакции | products | |
| 118 | neytrallanish | нейтрализация | neutralisation | `hcl-naoh-neutralization` |
| 119 | cho‘kma | осадок | precipitate | ↓ in equations |
| 120 | cho‘kma tushishi (cho‘ktirish) | выпадение осадка (осаждение) | precipitation | `cuso4-naoh-precipitation` |
| 121 | havorang cho‘kma | голубой осадок | pale blue precipitate | Cu(OH)₂ |
| 122 | parchalanish | разложение | decomposition | `cuoh2-decomposition` |
| 123 | yonish | горение | combustion (burning) | `h2-o2-combustion`, `methane-combustion` |
| 124 | oksidlanish | окисление | oxidation | |
| 125 | portlash | взрыв | explosion | |
| 126 | “paq” sinovi | проба на «хлопок» | squeaky pop test | H₂ test |
| 127 | vodorodning tozaligini tekshirish | проверка водорода на чистоту | testing hydrogen for purity | |
| 128 | gaz ajralishi | выделение газа | effervescence (gas evolution) | ↑ in equations |
| 129 | rang o‘zgarishi | изменение окраски | colour change | |
| 130 | erish | растворение | dissolving | |
| 131 | qizdirish | нагревание | heating | |
| 132 | isitish (suvni isitish) | нагрев (нагревание воды) | heating (heating water) | lesson `heating-water` |
| 133 | qaynash | кипение | boiling | |
| 134 | qaynash harorati | температура кипения | boiling point | water: 100 °C |
| 135 | bug‘lanish | испарение | evaporation | |
| 136 | kondensatsiya | конденсация | condensation | droplets on cold glass |
| 137 | sovish | охлаждение (остывание) | cooling | |
| 138 | issiqlik uzatish | теплопередача | heat transfer | |
| 139 | ekzotermik reaksiya | экзотермическая реакция | exothermic reaction | ΔH < 0 |
| 140 | endotermik reaksiya | эндотермическая реакция | endothermic reaction | ΔH > 0 |
| 141 | alanga | пламя | flame | |
| 142 | ko‘k (nursiz) alanga | голубое (несветящееся) пламя | blue (non-luminous) flame | air hole open |
| 143 | sariq (nurli) alanga | жёлтое (светящееся) пламя | yellow (luminous) flame | air hole closed |
| 144 | alanganing eng issiq qismi | самая горячая зона пламени | hottest part of the flame | tip of the inner blue cone |
| 145 | gorelkani yoqish | зажечь горелку | light the burner | |
| 146 | gorelkani o‘chirish | погасить горелку | turn off the burner | |
| 147 | gazni ochish / yopish | открыть / закрыть газ | turn the gas on / off | |
| 148 | aralashtirish | перемешивание | stirring (mixing) | |
| 149 | quyish | налить (перелить) | pour | |
| 150 | tomchilatib qo‘shish | добавлять по каплям | add dropwise | |
| 151 | tomchi | капля | drop | “3 tomchi”, “3 капли”, “3 drops” |
| 152 | o‘lchash | измерение | measuring | |
| 153 | kuzatish / kuzatuv | наблюдение | observation | |
| 154 | xulosa | вывод | conclusion | |

## 5. Kattaliklar va birliklar — Величины и единицы — Quantities and units

| # | uz | ru | en | symbol |
|---|---|---|---|---|
| 155 | harorat | температура | temperature | °C (uz “temperatura” — avoid) |
| 156 | Selsiy gradusi | градус Цельсия | degree Celsius | °C |
| 157 | hajm | объём | volume | ml / мл / mL |
| 158 | millilitr | миллилитр | millilitre | ml / мл / mL |
| 159 | litr | литр | litre | l / л / L |
| 160 | massa | масса | mass | g / г / g |
| 161 | gramm | грамм | gram | g / г / g |
| 162 | modda miqdori | количество вещества | amount of substance | mol / моль / mol |
| 163 | mol | моль | mole | mol / моль / mol |
| 164 | molyar massa | молярная масса | molar mass | g/mol / г/моль / g mol⁻¹ |
| 165 | molyar konsentratsiya | молярная концентрация | concentration (molarity) | mol/l / моль/л / mol dm⁻³ |
| 166 | zichlik | плотность | density | g/ml / г/мл / g/mL |
| 167 | issiqlik miqdori | количество теплоты | heat (energy) | J, kJ / Дж, кДж / J, kJ |
| 168 | entalpiya | энтальпия | enthalpy | ΔH |
| 169 | solishtirma issiqlik sig‘imi | удельная теплоёмкость | specific heat capacity | J/(g·K) / Дж/(г·К) |
| 170 | quvvat | мощность | power | Vt / Вт / W |
| 171 | vaqt | время | time | s, min / с, мин / s, min |
| 172 | soniya | секунда | second | s / с / s |
| 173 | daqiqa | минута | minute | daq. / мин / min |
| 174 | pH (vodorod ko‘rsatkichi) | pH (водородный показатель) | pH | |
| 175 | kislotali muhit | кислая среда | acidic | pH < 7 |
| 176 | neytral muhit | нейтральная среда | neutral | pH = 7 |
| 177 | ishqoriy muhit | щелочная среда | alkaline | pH > 7 |
| 178 | agregat holati | агрегатное состояние | state of matter | `MatterState` |
| 179 | qattiq | твёрдое | solid | (s) |
| 180 | suyuq | жидкое | liquid | (l) |
| 181 | gaz (gazsimon) | газ (газообразное) | gas | (g) |
| 182 | eritmada | в растворе | in solution (aqueous) | (aq) |
| 183 | formula | формула | formula | |
| 184 | koeffitsiyent | коэффициент | coefficient | |
| 185 | tarkib | содержимое (состав) | contents (composition) | inspector heading |

## 6. Xavfsizlik — Безопасность — Safety

| # | uz | ru | en | note / Hazard |
|---|---|---|---|---|
| 186 | xavfsizlik texnikasi | техника безопасности | lab safety rules | |
| 187 | ehtiyot choralari | меры предосторожности | precautions | |
| 188 | ogohlantirish | предупреждение | warning | |
| 189 | xavf | опасность | hazard (danger) | |
| 190 | xavf belgisi | знак опасности (пиктограмма) | hazard symbol (pictogram) | |
| 191 | yonuvchan | огнеопасно (легковоспламеняющееся) | flammable | `flammable` |
| 192 | portlovchi | взрывоопасно | explosive | `explosive` |
| 193 | o‘yuvchi | едкое (коррозионное) | corrosive | `corrosive` |
| 194 | zaharli | токсичное (ядовитое) | toxic | `toxic` |
| 195 | oksidlovchi | окислитель | oxidiser (oxidising) | `oxidizer` |
| 196 | taʼsirlovchi (qitiqlovchi) | раздражающее | irritant | `irritant` |
| 197 | issiq (kuyish xavfi) | горячее (опасность ожога) | hot (burn risk) | `hot` |
| 198 | kuyish | ожог | burn | |
| 199 | kimyoviy kuyish | химический ожог | chemical burn | |
| 200 | sachrash | разбрызгивание | splashing | |
| 201 | gaz sizishi | утечка газа | gas leak | |
| 202 | yong‘in | пожар | fire | |
| 203 | shamollatish | проветривание (вентиляция) | ventilation | |
| 204 | tatib ko‘rish qatʼiyan man etiladi | пробовать на вкус запрещено | never taste chemicals | |
| 205 | hidni qo‘l bilan yelpib hidlang | нюхайте, направляя пары к себе ладонью | smell by wafting | |
| 206 | berk idishni qizdirmang | не нагревайте закрытый сосуд | never heat a closed container | |
| 207 | probirka og‘zini o‘zingizga va boshqalarga qaratmang | не направляйте отверстие пробирки на себя и других | point the test-tube mouth away from people | |
| 208 | issiq idishni qisqich bilan oling | горячую посуду берите щипцами | pick up hot glassware with tongs | |
| 209 | ko‘p miqdordagi suv bilan yuving | промойте большим количеством воды | rinse with plenty of water | |
| 210 | o‘qituvchiga darhol xabar bering | немедленно сообщите учителю | tell your teacher at once | |
| 211 | birinchi yordam | первая помощь | first aid | |

## 7. Interfeys — Интерфейс — UI

| # | uz | ru | en | note |
|---|---|---|---|---|
| 212 | bosh sahifa | главная | home | |
| 213 | fan | предмет | subject | Kimyo, Fizika, Biologiya, Matematika |
| 214 | dars | урок | lesson | |
| 215 | qadam | шаг | step | “Qadam {n}/{total}”, “Шаг {n} из {total}”, “Step {n} of {total}” |
| 216 | topshiriq | задание | task | |
| 217 | maqsad | цель | goal | |
| 218 | nazariya | теория | theory | |
| 219 | test | тест | quiz | |
| 220 | savol | вопрос | question | |
| 221 | javob | ответ | answer | |
| 222 | to‘g‘ri / noto‘g‘ri | верно / неверно | correct / incorrect | |
| 223 | maslahat | подсказка | hint | |
| 224 | tushuntirish | объяснение | explanation | |
| 225 | reagentlar javoni | полка с реактивами | reagent shelf | |
| 226 | maʼlumot oynasi (inspektor) | инспектор (карточка предмета) | inspector | hover card |
| 227 | jurnal | журнал | log | events + warnings |
| 228 | daraja: boshlang‘ich / o‘rta / yuqori | уровень: базовый / средний / продвинутый | level: basic / intermediate / advanced | `Lesson.level` |
| 229 | davomiyligi | длительность | duration | |
| 230 | boshlash | начать | start | |
| 231 | davom ettirish | продолжить | continue | |
| 232 | qaytadan boshlash | начать заново | restart | |
| 233 | keyingi / oldingi | далее / назад | next / previous | |
| 234 | tekshirish | проверить | check | |
| 235 | yakunlash | завершить | finish | |
| 236 | bajarildi | выполнено | done | |
| 237 | tez orada | скоро | coming soon | locked subject |
| 238 | qulflangan | недоступно | locked | |
| 239 | orqaga | назад | back | |
| 240 | til | язык | language | O‘zbekcha / Русский / English |
| 241 | vaqt tezligi | скорость времени | time speed | 1×, 5×, 20× |
| 242 | holati | состояние | state | |
| 243 | natija | результат | result (score) | |
| 244 | sudrab olib boring | перетащите | drag | |
| 245 | ovoz | звук | sound | on / off |
| 246 | sozlamalar | настройки | settings | |
| 247 | asl holatga qaytarish | сбросить | reset | |
