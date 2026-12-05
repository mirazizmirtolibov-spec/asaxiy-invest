"""Verified editorial story for the Asaxiy / Asaxiy Invest about page."""
from html import escape


TEAM_MEMBERS = (
    (
        "Eldor G‘afurov",
        "Hammuassis",
        (
            "Elektron tijorat, biznes boshqaruvi va moliyaviy texnologiyalar sohasida 10 yildan ortiq tajribaga ega tadbirkor. 2014-yilda Firuz Allayev bilan birgalikda Asaxiy kompaniyasiga asos solgan. 400 dollarlik boshlang‘ich sarmoya bilan tashkil etilgan internet-do‘kon bugungi kunda milliondan ortiq mijozga xizmat ko‘rsatuvchi biznes ekotizimiga aylangan.",
            "Asaxiy Invest orqali O‘zbekistonda islom moliyasi tamoyillariga asoslangan investitsiya xizmatlarini rivojlantirib kelmoqda. 2026-yilda Asaxiy Invest 10 million dollarlik kompaniya bahosiga erishdi.",
        ),
    ),
    (
        "Firuz Allayev",
        "Hammuassis",
        (
            "Tadbirkor, muallif va O‘zbekistonda elektron tijorat rivojiga hissa qo‘shgan biznes yetakchilaridan biri. O‘zbekiston davlat jahon tillari universiteti va Fransiyadagi Xalqaro siyosiy tadqiqotlar institutida tahsil olgan.",
            "2014-yilda Asaxiy kompaniyasiga, 2018-yilda esa Asaxiy Books loyihasiga asos solgan. Jahon adabiyotining sara asarlarini o‘zbek tiliga tarjima qilish va kitobxonlikni rivojlantirishga hissa qo‘shib kelmoqda. 2022-yilda O‘zbekiston Respublikasi Prezidenti farmoni bilan «Shuhrat» medali bilan taqdirlangan.",
        ),
    ),
    (
        "Tohirjon Mirzajonov",
        "Strategik direktor",
        (
            "Kompaniyaning uzoq muddatli maqsadlarini shakllantirish, rivojlanish yo‘nalishlarini belgilash va jamoa ishini shu maqsadlar atrofida muvofiqlashtirish bilan shug‘ullanadi.",
        ),
    ),
    (
        "Ibodulloh Abdugafforov",
        "Sotuv bo‘limi rahbari",
        (
            "Sotuv jamoasiga rahbarlik qiladi. Jamoa sarmoya kiritish bo‘yicha savollarga javob beradi va platformadan foydalanishni boshlashda mijozlarga yordam beradi.",
        ),
    ),
    (
        "Shahlo Sarvarova",
        "Bosh marketolog",
        (
            "Asaxiy Invest marketingi va brend kommunikatsiyasini boshqaradi. Platforma qanday ishlashini tushuntiradigan materiallar va kampaniyalar ustida jamoa bilan ishlaydi.",
        ),
    ),
)


TEAM_PORTRAITS = {
    "Ibodulloh Abdugafforov": "team-ibodulloh-abdugafforov-portrait.webp",
    "Shahlo Sarvarova": "team-shahlo-sarvarova-portrait.webp",
    "Tohirjon Mirzajonov": "team-tohirjon-mirzajonov-portrait.webp",
    "Firuz Allayev": "team-firuz-allayev-portrait.webp",
    "Eldor G‘afurov": "team-eldor-gafurov-portrait.webp",
}


def team_portrait(name):
    photo = TEAM_PORTRAITS.get(name)
    if not photo:
        return '<div class="ab-team-portrait" aria-hidden="true"></div>'
    return (
        f'<img class="ab-team-portrait ab-team-photo" src="/assets/{photo}"'
        ' alt="" width="1122" height="1402" loading="lazy" decoding="async">'
    )


def team_profiles(people):
    profiles = "".join(
        f'<article class="ab-team-profile">'
        f'{team_portrait(name)}'
        f'<div class="ab-team-copy"><p class="ab-team-role">{escape(role)}</p>'
        f'<h3>{escape(name)}</h3>'
        + ''.join(f'<p>{escape(paragraph)}</p>' for paragraph in paragraphs)
        + '</div></article>'
        for name, role, paragraphs in people
    )
    return profiles


TEAM = f'''<section class="ab-wrap ab-section ab-team" id="jamoamiz" aria-labelledby="ab-team-title">
<h2 id="ab-team-title">Jamoamiz</h2>
{team_profiles(TEAM_MEMBERS)}
</section>
'''


MILESTONES = (
    ("2015", "Asaxiy rasman ochildi", "6-yanvar kuni Asaxiy internet-do‘koni rasman ishga tushirildi."),
    ("2017", "Birinchi filiallar ish boshladi", "Navoiyda do‘kon ochildi. Keyinchalik tarmoq qariyb 10 ta viloyatga yoyildi."),
    ("2018", "Asaxiy Books tashkil etildi", "Loyiha doirasida ilk kitob o‘zbek tiliga tarjima qilindi."),
    ("2020", "Mobil ilovalar yaratildi", "Asaxiy Market va Asaxiy Books ilovalari ishlab chiqildi."),
    ("2021", "Murobaha va ilk sarmoya", "Asaxiy Murobaha loyihasi ishga tushdi. Asaxiy Invest loyihasi test rejimida ish boshlab, birinchi 10 ming dollar sarmoya jalb qilindi."),
    ("2022", "El-yurt ishonchi dasturi boshlandi", "20-may kuni talaba va yoshlar uchun chegirmali xarid dasturi e’lon qilindi. Murobaha qo‘shimcha 1,1 mln dollar sarmoya jalb qildi."),
    ("2024", "Kitob savdosi va Murobaha hajmi oshdi", "Asaxiy tarixida 2,5 mln dan ortiq kitob sotilgani qayd etildi. Murobaha portfeli 5,2 mln dollarga yetdi."),
    ("2025", "Asaxiy Plus, Pro va Invest", "Plus yetkazib berish, xarid imtiyozlari va raqamli kitoblarni birlashtirdi. Pro professional adabiyotlar yo‘nalishini kengaytirdi. Invest keng jamoatchilikka ochildi."),
    ("2026", "Asaxiy Invest $10 mln bahoga yetdi", "Qo‘shimcha 100 ming dollar sarmoya jalb qilingach, kompaniya 10 mln dollarga baholandi. Shu yili AlHuda CIBE Asaxiy Invest’ni MDHdagi eng yaxshi islomiy investitsiya platformasi deb e’tirof etdi."),
)

TIMELINE_ITEMS = "".join(
    f'<li><span class="ab-history-year">{year}</span><div><h3>{escape(title)}</h3><p>{escape(detail)}</p></div></li>'
    for year, title, detail in MILESTONES
)

STATS = (
    ('202 1063 30 24', '<path d="M205.375 1067.12C205.375 1066.19 205.844 1065.34 206.688 1064.88C207.484 1064.41 208.469 1064.41 209.312 1064.88C210.109 1065.34 210.625 1066.19 210.625 1067.12C210.625 1068.11 210.109 1068.95 209.312 1069.42C208.469 1069.89 207.484 1069.89 206.688 1069.42C205.844 1068.95 205.375 1068.11 205.375 1067.12ZM205 1074.53C204.531 1075.05 204.25 1075.75 204.25 1076.5C204.25 1077.3 204.531 1078 205 1078.52V1074.53ZM211.75 1072.23C210.344 1073.45 209.5 1075.28 209.5 1077.25C209.5 1078.89 210.062 1080.34 211 1081.52V1082.5C211 1083.34 210.297 1084 209.5 1084H206.5C205.656 1084 205 1083.34 205 1082.5V1081.28C203.219 1080.44 202 1078.61 202 1076.5C202 1073.64 204.344 1071.25 207.25 1071.25H208.75C209.875 1071.25 210.906 1071.62 211.75 1072.23ZM223 1082.5V1081.52C223.938 1080.34 224.5 1078.89 224.5 1077.25C224.5 1075.28 223.609 1073.45 222.203 1072.23C223.047 1071.62 224.125 1071.25 225.25 1071.25H226.75C229.609 1071.25 232 1073.64 232 1076.5C232 1078.61 230.734 1080.44 229 1081.28V1082.5C229 1083.34 228.297 1084 227.5 1084H224.5C223.656 1084 223 1083.34 223 1082.5ZM223.375 1067.12C223.375 1066.19 223.844 1065.34 224.688 1064.88C225.484 1064.41 226.469 1064.41 227.312 1064.88C228.109 1065.34 228.625 1066.19 228.625 1067.12C228.625 1068.11 228.109 1068.95 227.312 1069.42C226.469 1069.89 225.484 1069.89 224.688 1069.42C223.844 1068.95 223.375 1068.11 223.375 1067.12ZM229 1074.53V1078.52C229.469 1078 229.75 1077.3 229.75 1076.55C229.75 1075.75 229.469 1075.05 229 1074.53ZM217 1064.5C218.031 1064.5 219.016 1065.11 219.578 1066C220.094 1066.94 220.094 1068.11 219.578 1069C219.016 1069.94 218.031 1070.5 217 1070.5C215.922 1070.5 214.938 1069.94 214.375 1069C213.859 1068.11 213.859 1066.94 214.375 1066C214.938 1065.11 215.922 1064.5 217 1064.5ZM213.25 1077.25C213.25 1078.05 213.531 1078.7 214 1079.27V1075.28C213.531 1075.8 213.25 1076.5 213.25 1077.25ZM220 1075.28V1079.27C220.469 1078.75 220.75 1078.05 220.75 1077.3C220.75 1076.5 220.469 1075.8 220 1075.28ZM223 1077.25C223 1079.36 221.734 1081.19 220 1082.03V1084C220 1084.84 219.297 1085.5 218.5 1085.5H215.5C214.656 1085.5 214 1084.84 214 1084V1082.03C212.219 1081.19 211 1079.36 211 1077.25C211 1074.39 213.344 1072 216.25 1072H217.75C220.609 1072 223 1074.39 223 1077.25Z" fill="black"/>', '1 mln+', 'xizmat ko‘rsatilgan mijozlar'),
    ('508 1063 30 24', '<path d="M514 1063C514.797 1063 515.5 1063.7 515.5 1064.5V1066H521.5V1064.5C521.5 1063.7 522.156 1063 523 1063C523.797 1063 524.5 1063.7 524.5 1064.5V1066H526.75C527.969 1066 529 1067.03 529 1068.25V1070.5H508V1068.25C508 1067.03 508.984 1066 510.25 1066H512.5V1064.5C512.5 1063.7 513.156 1063 514 1063ZM508 1072H529V1084.75C529 1086.02 527.969 1087 526.75 1087H510.25C508.984 1087 508 1086.02 508 1084.75V1072ZM523.422 1077.3C523.844 1076.88 523.844 1076.17 523.422 1075.75C522.953 1075.28 522.25 1075.28 521.828 1075.75L517.375 1080.2L515.172 1078C514.703 1077.53 514 1077.53 513.578 1078C513.109 1078.42 513.109 1079.12 513.578 1079.55L516.578 1082.55C517 1083.02 517.703 1083.02 518.172 1082.55L523.422 1077.3Z" fill="black"/>', '11+ yil', 'elektron tijoratdagi tajriba'),
    ('814 1063 30 24', '<path d="M824.5 1075C822.344 1075 820.375 1073.88 819.297 1072C818.219 1070.17 818.219 1067.88 819.297 1066C820.375 1064.17 822.344 1063 824.5 1063C826.609 1063 828.578 1064.17 829.656 1066C830.734 1067.88 830.734 1070.17 829.656 1072C828.578 1073.88 826.609 1075 824.5 1075ZM822.344 1077.25H826.609C831.25 1077.25 835 1081 835 1085.64C835 1086.39 834.344 1087 833.594 1087H815.359C814.609 1087 814 1086.39 814 1085.64C814 1081 817.703 1077.25 822.344 1077.25Z" fill="black"/>', '6000+', 'bizga ishonch bildirgan investorlar'),
    ('1120 1063 30 24', '<path d="M1131.86 1064.69L1128.02 1072H1138.94L1135.09 1064.69C1134.81 1064.12 1135.05 1063.42 1135.56 1063.14C1136.12 1062.86 1136.83 1063.09 1137.11 1063.61L1141.47 1072H1145.5C1146.3 1072 1147 1072.7 1147 1073.5C1147 1074.34 1146.3 1075 1145.5 1075L1143.06 1084.75C1142.73 1086.06 1141.52 1087 1140.16 1087H1126.84C1125.44 1087 1124.27 1086.06 1123.89 1084.75L1121.5 1075C1120.66 1075 1120 1074.34 1120 1073.5C1120 1072.7 1120.66 1072 1121.5 1072H1125.48L1129.84 1063.61C1130.12 1063.09 1130.83 1062.86 1131.39 1063.14C1131.91 1063.42 1132.14 1064.12 1131.86 1064.69ZM1129 1077.25C1129 1076.88 1128.62 1076.5 1128.25 1076.5C1127.83 1076.5 1127.5 1076.88 1127.5 1077.25V1081.75C1127.5 1082.17 1127.83 1082.5 1128.25 1082.5C1128.62 1082.5 1129 1082.17 1129 1081.75V1077.25ZM1133.5 1076.5C1133.08 1076.5 1132.75 1076.88 1132.75 1077.25V1081.75C1132.75 1082.17 1133.08 1082.5 1133.5 1082.5C1133.88 1082.5 1134.25 1082.17 1134.25 1081.75V1077.25C1134.25 1076.88 1133.88 1076.5 1133.5 1076.5ZM1139.5 1077.25C1139.5 1076.88 1139.12 1076.5 1138.75 1076.5C1138.33 1076.5 1138 1076.88 1138 1077.25V1081.75C1138 1082.17 1138.33 1082.5 1138.75 1082.5C1139.12 1082.5 1139.5 1082.17 1139.5 1081.75V1077.25Z" fill="black"/>', '15+', 'O‘zbekiston bo‘ylab filiallar soni'),
)
STAT_ITEMS = "".join(
    f'<div><svg class="ab-stat-icon" viewBox="{view_box}" aria-hidden="true" focusable="false">{icon}</svg>'
    f'<strong>{number}</strong><p>{label}</p></div>'
    for view_box, icon, number, label in STATS
)

DOCUMENTS = (
    ("mezon-certificate.webp", "mezon-certificate.webp", "Islom moliyasiga muvofiqlik sertifikati"),
    ("about-state-registration.webp", "about-state-registration.pdf", "Davlat ro‘yxatidan o‘tganlik guvohnomasi"),
    ("about-tax-registration.webp", "about-tax-registration.pdf", "Soliq to‘lovchi guvohnomasi"),
)
DOCUMENT_SLIDES = "".join(
    ('<figure aria-hidden="true" inert>' if index else '<figure class="is-active">')
    + f'<a href="/assets/{original}" target="_blank" rel="noopener" data-doc-preview aria-haspopup="dialog" '
    + f'aria-label="{escape(label)}. Uch hujjatni ko‘rish">'
    + f'<img src="/assets/{image}" alt="" decoding="async"></a></figure>'
    for index, (image, original, label) in enumerate(DOCUMENTS)
)
DOCUMENT_GALLERY = "".join(
    f'<figure><img src="/assets/{image}" alt="{escape(label)}" loading="lazy" decoding="async">'
    f'<figcaption><a href="/assets/{original}" target="_blank" rel="noopener">'
    f'{escape(label)}<span class="ab-doc-link-note">Yangi tabda ochish</span></a></figcaption></figure>'
    for image, original, label in DOCUMENTS
)

ECOSYSTEM_NEEDS = (
    ("Asaxiy Market", (
        "Ishingizga mos noutbuk tanlayotganingizda.",
        "Musiqa tinglashga qulay quloqchin izlaganingizda.",
        "Uyda ishlash uchun ko‘zni toliqtirmaydigan monitor tanlayotganingizda.",
        "Eski telefoningizning quvvati bir kunga ham yetmay qolganda.",
        "Farzandingizga birinchi telefonini tanlayotganingizda.",
        "Uyingizga qaysi turdagi changyutkich mos kelishini o‘ylaganingizda.",
    )),
    ("Asaxiy Books", (
        "Hamma gapirayotgan kitobni o‘zbek tilida o‘qigingiz kelganda.",
        "Kechqurun farzandingiz bilan birga o‘qishga ertak izlaganingizda.",
        "Yaqin insoningizga uning didiga mos kitob sovg‘a qilgingiz kelganda.",
        "Bolaligingizda o‘qigan asarni farzandingiz ham o‘qishini istaganingizda.",
        "Sevimli yozuvchingizning yangi asarini o‘zbek tilida izlaganingizda.",
        "Safarga qaysi kitobni olib ketishni o‘ylaganingizda.",
    )),
    ("Asaxiy Murobaha", (
        "Muzlatkichni almashtirish kerak bo‘lib qolganda.",
        "O‘quv yili yaqinlashib, farzandingizga dars uchun noutbuk kerak bo‘lganda.",
        "Yozning eng issiq kunlarida konditsioner olishga to‘g‘ri kelganda.",
        "Kir yuvish mashinasi buzilib, usta «yangisini olgan ma’qul» deganda.",
        "Yangi uyga ko‘chib, bir nechta jihozni birdan olish kerak bo‘lganda.",
        "Buyurtmalarni davom ettirish uchun eskirgan ish qurolingizni almashtirish kerak bo‘lganda.",
    )),
    ("Asaxiy Invest", (
        "Farzandingiz universitetga kirishi uchun pul yig‘moqchi bo‘lganingizda.",
        "Uy olish uchun boshlang‘ich to‘lovni oz-ozdan yig‘moqchi bo‘lganingizda.",
        "Bir necha yildan keyin o‘z ishingizni boshlash uchun hozirdan pul ajratgingiz kelganda.",
        "Farzandingiz ulg‘ayguncha unga atab pul yig‘ib bormoqchi bo‘lganingizda.",
        "Nafaqada ham sevimli mashg‘ulotlaringizga pul ajrata olishni istaganingizda.",
        "Birinchi mashinangiz uchun har oy pul ajratmoqchi bo‘lganingizda.",
    )),
)


def ecosystem_items():
    items = []
    for name, needs in ECOSYSTEM_NEEDS:
        lines = [f'<span class="ab-need ab-need-current">{escape(needs[0])}</span>']
        lines.extend(f'<span class="ab-need" aria-hidden="true">{escape(need)}</span>' for need in needs[1:])
        items.append(f'<li><h3>{escape(name)}</h3><p class="ab-needs">{"".join(lines)}</p></li>')
    return "".join(items)


ABOUT = f'''<main id="main" class="inner-main about-story about-redesign">
<section class="ab-new-hero"><div class="ab-wrap">
<h1>Hammasi bir piyola choy ustida boshlandi.</h1>
<p>O‘sha suhbatda tug‘ilgan g‘oya bugun onlayn xaridlar, kitoblar nashriyoti va sarmoyani birlashtirgan Asaxiy ekotizimiga aylandi.</p>
<a class="btn" href="#boshlanish">Hikoyamiz bilan tanishing</a>
</div></section>
<section class="ab-mission" id="maqsadimiz"><div class="ab-mission-card">
<h2>Bugungi hayotni yengillashtirib,<br> ertangi imkoniyatlarni kengaytiramiz.</h2>
<p>Bizning maqsadimiz — har bir odam zamonaviy texnologiya va bilimdan bemalol foydalanishi, shu orqali kundalik ishlarini yengillashtirishi va oldiga qo‘ygan maqsadlariga yaqinlashishi uchun sharoit yaratish.</p>
</div></section>
<section class="ab-history" id="boshlanish" aria-label="Asaxiy tarixi">
<div class="ab-history-stage"><div class="ab-wrap">
<ol class="ab-history-list">{TIMELINE_ITEMS}</ol>
<div class="ab-history-controls" hidden><button type="button" data-history-step="-1" aria-label="Oldingi yil">↑</button><button type="button" data-history-step="1" aria-label="Keyingi yil">↓</button><button type="button" data-history-pause aria-label="Avtomatik almashishni to‘xtatish">Ⅱ</button></div>
</div></div></section>
<section class="ab-new-stats" aria-label="Asaxiy raqamlarda"><div class="ab-wrap">{STAT_ITEMS}</div></section>
<section class="ab-wrap ab-ecosystem" id="loyihalar">
<div><h2>Bir nom ostida.<br>Turli <em>ehtiyojlar</em> uchun.</h2><p>Xarid qilish, o‘rganish, uyga qulaylik yaratish yoki kelajak uchun mablag‘ ajratish. Har bir loyihamizning ortida insonlarning muammolariga yechim mavjud.</p></div>
<div class="ab-ecosystem-projects">
<ul>{ecosystem_items()}</ul>
</div>
</section>
{TEAM}
<section class="ab-documents"><div class="ab-depth" aria-hidden="true"></div><div class="ab-wrap">
<div><h2>Huquqiy asos va<br>islom moliyasi tamoyillari</h2><p>Asaxiy Invest O‘zbekiston qonunchiligi va Islom moliyasi tamoyillariga asoslanib faoliyat yuritadi.</p></div>
<div class="ab-doc-carousel" aria-label="Sertifikat va kompaniya hujjatlari"><div class="ab-doc-slides">{DOCUMENT_SLIDES}</div>
<div class="ab-doc-controls"><button type="button" data-doc-step="-1" aria-label="Oldingi hujjat">‹</button><button type="button" data-doc-pause aria-label="Slaydlarni to‘xtatish">Ⅱ</button><button type="button" data-doc-step="1" aria-label="Keyingi hujjat">›</button></div>
</div></div></section>
<dialog class="ab-doc-dialog" aria-label="Sertifikat va kompaniya hujjatlari">
  <div class="ab-doc-dialog-content">
    <form class="ab-doc-dialog-actions" method="dialog">
      <button type="submit" aria-label="Hujjatlar oynasini yopish" autofocus>×</button>
    </form>
    <div class="ab-doc-gallery">{DOCUMENT_GALLERY}</div>
  </div>
</dialog>
<section class="ab-wrap ab-awards" aria-label="Kompaniya yutuqlari">
<figure><img src="/assets/about-award-cibe.png" alt="" loading="lazy"><figcaption>MDH davlatlari orasidagi eng yaxshi islomiy sarmoya platformasi 2026</figcaption></figure>
<figure><img src="/assets/about-award-tahsin.png" alt="" loading="lazy"><figcaption>Tahsin-2019: Kitobxonlikni rivojlantirishdagi tashabbusi uchun</figcaption></figure>
<figure><img src="/assets/about-award-shuhrat.png" alt="" loading="lazy"><figcaption>Asaxiy hammuassisi Firuz Allayev Shuhrat medali bilan taqdirlandi.</figcaption></figure>
</section>
''' + '''<section class="ab-wrap ab-final"><h2>Hikoyamiz davom etadi.<br>Unda <em>sizning rolingiz katta.</em></h2><p>Kimdir bizdan ilk kitobini oldi. Kimdir birinchi sarmoyasini kiritdi. Sizning rejangiz qanday? Keling, uning keyingi qadamini birga boshlaymiz.</p><div><a class="btn" href="/#ilovani-yuklash">Ilovani yuklash</a><a class="btn outline" href="/aloqa/">Biz bilan bog‘lanish</a></div></section>
</main>'''
