"""Verified editorial story for the Asaxiy / Asaxiy Invest about page."""
from html import escape


TEAM_MEMBERS = (
    ("Eldor G‘afurov", "Hammuassis", "Elektron tijorat, biznes boshqaruvi va moliyaviy texnologiyalar sohasida 10 yildan ortiq tajribaga ega tadbirkor. 2014-yilda Firuz Allayev bilan birgalikda Asaxiy kompaniyasiga asos solgan. 400 dollarlik boshlang‘ich sarmoya bilan tashkil etilgan internet-do‘kon bugungi kunda milliondan ortiq mijozga xizmat ko‘rsatuvchi biznes ekotizimiga aylangan. Asaxiy Invest orqali O‘zbekistonda islom moliyasi tamoyillariga asoslangan investitsiya xizmatlarini rivojlantirib kelmoqda. 2026-yilda Asaxiy Invest 10 million dollarlik kompaniya bahosiga erishdi."),
    ("Firuz Allayev", "Hammuassis", "Tadbirkor, muallif va O‘zbekistonda elektron tijorat rivojiga hissa qo‘shgan biznes yetakchilaridan biri. O‘zbekiston davlat jahon tillari universiteti va Fransiyadagi Xalqaro siyosiy tadqiqotlar institutida tahsil olgan. 2014-yilda Asaxiy kompaniyasiga, 2018-yilda esa Asaxiy Books loyihasiga asos solgan. Jahon adabiyotining sara asarlarini o‘zbek tiliga tarjima qilish va kitobxonlikni rivojlantirishga hissa qo‘shib kelmoqda. 2022-yilda O‘zbekiston Respublikasi Prezidenti farmoni bilan «Shuhrat» medali bilan taqdirlangan."),
    ("Tohirjon Mirzajonov", "Strategik direktor", "Kompaniyaning uzoq muddatli maqsadlarini shakllantirish, rivojlanish yo‘nalishlarini belgilash va jamoa ishini shu maqsadlar atrofida muvofiqlashtirish bilan shug‘ullanadi."),
    ("Ibodulloh Abdugafforov", "Sotuv bo‘limi rahbari", "Sotuv jamoasiga rahbarlik qiladi. Jamoa sarmoya kiritish bo‘yicha savollarga javob beradi va platformadan foydalanishni boshlashda mijozlarga yordam beradi."),
    ("Shahlo Sarvarova", "Bosh marketolog", "Asaxiy Invest marketingi va brend kommunikatsiyasini boshqaradi. Platforma qanday ishlashini tushuntiradigan materiallar va kampaniyalar ustida jamoa bilan ishlaydi."),
)


TEAM_PORTRAITS = {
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
        f'<h3>{escape(name)}</h3><p>{escape(bio)}</p></div></article>'
        for name, role, bio in people
    )
    return profiles


TEAM = f'''<section class="ab-wrap ab-section ab-team" id="jamoamiz" aria-labelledby="ab-team-title">
<div class="ab-chapter"><h2 id="ab-team-title">07 / JAMOAMIZ</h2><span class="ab-rule"></span></div>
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
    ('<circle cx="6" cy="6" r="2.4"/><circle cx="12" cy="6" r="2.6"/><circle cx="18" cy="6" r="2.4"/><path d="M5.8 9.4a4.8 4.8 0 0 0-4.6 4.8v3a1 1 0 0 0 1 1h1.6v2a1 1 0 0 0 1 1h2.5v-3H6a1.8 1.8 0 0 1-1.8-1.8v-2.2a6.5 6.5 0 0 1 2.1-4.8zm12.4 0a4.8 4.8 0 0 1 4.6 4.8v3a1 1 0 0 1-1 1h-1.6v2a1 1 0 0 1-1 1h-2.5v-3H18a1.8 1.8 0 0 0 1.8-1.8v-2.2a6.5 6.5 0 0 0-2.1-4.8zM12 9.6a5.2 5.2 0 0 0-5.2 5.2v2.6a1 1 0 0 0 1 1h1.6v2.8a1 1 0 0 0 1 1h3.2a1 1 0 0 0 1-1v-2.8h1.6a1 1 0 0 0 1-1v-2.6A5.2 5.2 0 0 0 12 9.6z"/>', "1 mln+", "Asaxiy mijozlari"),
    ('<path d="M7 1a1 1 0 0 1 1 1v2h8V2a1 1 0 1 1 2 0v2h2a2 2 0 0 1 2 2v2H2V6a2 2 0 0 1 2-2h2V2a1 1 0 0 1 1-1zM2 10h20v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zm15.7 3.7a1 1 0 0 0-1.4-1.4l-5.1 5.1-2.5-2.5a1 1 0 1 0-1.4 1.4l3.2 3.2a1 1 0 0 0 1.4 0z"/>', "11+ yil", "Elektron tijoratdagi tajriba"),
    ('<circle cx="12" cy="6" r="5.1"/><path d="M3.2 22.5a1 1 0 0 1-1-1.1 9.9 9.9 0 0 1 19.6 0 1 1 0 0 1-1 1.1z"/>', "6000+", "Asaxiy Invest sarmoyadorlari"),
    ('<path fill-rule="evenodd" d="M9.7 1.6a.9.9 0 0 1 .4 1.2L6.5 9h11l-3.6-6.2a.9.9 0 1 1 1.6-.9L19.6 9H23a1 1 0 0 1 0 2h-.7l-2.1 9.2a2 2 0 0 1-2 1.5H5.8a2 2 0 0 1-2-1.5L1.7 11H1a1 1 0 0 1 0-2h3.4l4.1-7.1a.9.9 0 0 1 1.2-.3zM7 13a.8.8 0 0 0-.8.8l.5 4.2a.8.8 0 0 0 1.6-.2l-.5-4.1A.8.8 0 0 0 7 13zm5 0a.8.8 0 0 0-.8.8v4.1a.8.8 0 0 0 1.6 0v-4.1a.8.8 0 0 0-.8-.8zm5 0a.8.8 0 0 0-.8.7l-.5 4.1a.8.8 0 0 0 1.6.2l.5-4.2a.8.8 0 0 0-.8-.8z"/>', "15+", "Asaxiy filiallari"),
)
STAT_CARDS = "".join(
    f'<div><svg class="ab-stat-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{icon}</svg><strong>{number}</strong><p>{label}</p></div>'
    for icon, number, label in STATS
)

DOCUMENTS = (
    ("mezon-certificate.webp", "Islom moliyasiga muvofiqlik sertifikati", "https://asaxiyinvest.com/uz/shariah"),
    ("about-state-registration.webp", "Davlat ro‘yxatidan o‘tganlik guvohnomasi", "/assets/about-state-registration.pdf"),
    ("about-tax-registration.webp", "Soliq to‘lovchi guvohnomasi", "/assets/about-tax-registration.pdf"),
)
DOCUMENT_SLIDES = "".join(
    f'<figure{" hidden" if index else ""}><a href="{url}" target="_blank" rel="noopener"><img src="/assets/{image}" alt="{label}" decoding="async"></a></figure>'
    for index, (image, label, url) in enumerate(DOCUMENTS)
)

ABOUT = f'''<main id="main" class="inner-main about-story about-redesign">
<section class="ab-new-hero"><div class="ab-wrap">
<h1>Bir g‘oyadan boshlandi.<br>Siz bilan ulg‘aydi.</h1>
<p>Onlayn savdodan boshlangan Asaxiy hikoyasi bugun xarid, kitobxonlik va sarmoya kiritish imkoniyatlarini birlashtiradi.</p>
<a class="btn" href="#boshlanish">Hikoyamiz</a>
</div></section>
<section class="ab-new-stats" aria-label="Asaxiy raqamlarda"><div class="ab-wrap">{STAT_CARDS}</div></section>
<section class="ab-mission"><div class="ab-depth" aria-hidden="true"></div><div class="ab-wrap">
<h2>Bugungi hayotni yengillashtirib,<br>ertangi imkoniyatlarni kengaytiramiz.</h2>
<p>Bizning maqsadimiz — O‘zbekistonning har bir hududida odamlar zamonaviy texnologiyalar va bilimdan bemalol foydalanishi, shu orqali kundalik ishlarini yengillashtirishi va maqsadlariga yaqinlashishi uchun sharoit yaratish.</p>
</div><img src="/assets/about-mission-portraits.webp" alt="" loading="lazy"></section>
<section class="ab-history" id="boshlanish" aria-label="Asaxiy tarixi">
<div class="ab-history-stage"><div class="ab-wrap">
<ol class="ab-history-list">{TIMELINE_ITEMS}</ol>
<div class="ab-history-controls" hidden><button type="button" data-history-step="-1" aria-label="Oldingi yil">↑</button><button type="button" data-history-step="1" aria-label="Keyingi yil">↓</button><button type="button" data-history-pause aria-label="Avtomatik almashishni to‘xtatish">Ⅱ</button></div>
</div></div></section>
<section class="ab-wrap ab-ecosystem">
<div><h2>Bir nom ostida.<br>Turli ehtiyojlar uchun.</h2><p>Asaxiy kundalik xarid, kitobxonlik va sarmoya kiritish imkoniyatlarini bir ekotizimga birlashtiradi.</p></div>
<ul><li><h3>Asaxiy Market</h3><p>Texnika va kundalik xaridlar.</p></li><li><h3>Asaxiy Books</h3><p>Sara kitoblar, tarjima va nashriyot.</p></li><li><h3>Asaxiy Murobaha</h3><p>Mahsulotlarni bo‘lib to‘lash.</p></li><li><h3>Asaxiy Invest</h3><p>Real faoliyatga sarmoya kiritish.</p></li></ul>
</section>
{TEAM}
<section class="ab-documents"><div class="ab-depth" aria-hidden="true"></div><div class="ab-wrap">
<div><h2>Huquqiy asos va<br>islom moliyasi tamoyillari</h2><p>Asaxiy Invest O‘zbekiston qonunchiligi asosida kommandit shirkat shaklida faoliyat yuritadi. Investitsiya modelimiz islom moliyasi tamoyillariga asoslanadi.</p></div>
<div class="ab-doc-carousel" aria-label="Sertifikat va kompaniya hujjatlari"><div class="ab-doc-slides">{DOCUMENT_SLIDES}</div>
<div class="ab-doc-controls"><button type="button" data-doc-step="-1" aria-label="Oldingi hujjat">‹</button><button type="button" data-doc-pause aria-label="Slaydlarni to‘xtatish">Ⅱ</button><button type="button" data-doc-step="1" aria-label="Keyingi hujjat">›</button></div>
</div></div></section>
<section class="ab-wrap ab-awards" aria-label="Kompaniya yutuqlari">
<figure><img src="/assets/about-award-cibe.png" alt="" loading="lazy"><figcaption>MDHdagi eng yaxshi islomiy investitsiya platformasi · 2026</figcaption></figure>
<figure><img src="/assets/about-award-tahsin.png" alt="" loading="lazy"><figcaption>Tahsin · 2019<br>Kitobxonlikni rivojlantirishdagi tashabbus uchun</figcaption></figure>
<figure><img src="/assets/about-award-shuhrat.png" alt="" loading="lazy"><figcaption>«Shuhrat» medali · 2022<br>Asaxiy hammuassisi Firuz Allayevga topshirilgan</figcaption></figure>
</section>
''' + '''<section class="ab-wrap ab-final"><span class="ab-kicker">HAR BIR REJANING KEYINGI QADAMI BOR</span><h2>Hikoyamiz davom etadi.<br>Unda <em>sizning rolingiz katta.</em></h2><p>Kimdir bizdan ilk kitobini oldi. Kimdir birinchi sarmoyasini kiritdi. Sizning rejangiz qanday? Keling, uning keyingi qadamini birga boshlaymiz.</p><div><a class="btn" href="/#ilovani-yuklash">Ilovani yuklash ↗</a><a class="btn outline" href="/aloqa/">Biz bilan bog‘lanish</a></div></section>
</main>'''
