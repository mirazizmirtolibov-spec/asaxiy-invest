"""Verified editorial story for the Asaxiy / Asaxiy Invest about page."""
from html import escape


TEAM_MEMBERS = (
    ("Firuz Allayev", "Hammuassis", "Asaxiy Invest hammuassislaridan biri. Platforma odamlarga sarmoya kiritish jarayonini tushunish va mablag‘i qanday ishlashini kuzatish imkonini berish g‘oyasi asosida tashkil etilgan."),
    ("Eldor G‘afurov", "Hammuassis", "Asaxiy Invest hammuassislaridan biri. Platformaning yondashuvi sarmoyadorlar mablag‘ini real biznes faoliyati bilan bog‘lashga asoslangan."),
    ("Tohirjon Mirzajonov", "Strategik direktor", "Kompaniyaning uzoq muddatli maqsadlarini shakllantirish, rivojlanish yo‘nalishlarini belgilash va jamoa ishini shu maqsadlar atrofida muvofiqlashtirish bilan shug‘ullanadi."),
    ("Ibodulloh Abdugafforov", "Sotuv bo‘limi rahbari", "Sotuv jamoasiga rahbarlik qiladi. Jamoa sarmoya kiritish bo‘yicha savollarga javob beradi va platformadan foydalanishni boshlashda mijozlarga yordam beradi."),
    ("Shahlo Sarvarova", "Bosh marketolog", "Asaxiy Invest marketingi va brend kommunikatsiyasini boshqaradi. Platforma qanday ishlashini tushuntiradigan materiallar va kampaniyalar ustida jamoa bilan ishlaydi."),
)


TEAM_PORTRAITS = {
    "Firuz Allayev": "team-firuz-allayev.jpg",
    "Eldor G‘afurov": "team-eldor-gafurov.jpg",
}


def team_portrait(name):
    photo = TEAM_PORTRAITS.get(name)
    if not photo:
        return '<div class="ab-team-portrait" aria-hidden="true"></div>'
    return (
        f'<img class="ab-team-portrait ab-team-photo" src="/assets/{photo}"'
        ' alt="" width="640" height="640" loading="lazy" decoding="async">'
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
<div class="ab-chapter"><span>07 / JAMOAMIZ</span><span class="ab-rule"></span></div>
<h2 id="ab-team-title">Asaxiy Invest jamoasi</h2>
{team_profiles(TEAM_MEMBERS)}
</section>
'''


ABOUT = '''<main id="main" class="inner-main about-story">
<div class="ab-wrap"><nav class="ab-breadcrumb" aria-label="Sahifa yo‘li"><a href="/">Bosh sahifa</a><span>/</span> Biz haqimizda</nav>
<section class="ab-hero"><div class="ab-hero-copy"><span class="ab-kicker">$400 dan boshlab katta kompaniyagacha</span><h1>Bir g‘oyadan boshlangan.<br><em>Siz bilan ulg‘aygan.</em></h1><p>Avval xaridni qulayroq qilishni istadik. Keyin kitoblar bozorini kengaytirdik. Bugun esa kelajagingiz uchun sarmoya kiritish yo‘lini ochyapmiz.</p><a class="ab-story-link" href="#boshlanish">Hikoyani kashf eting <span aria-hidden="true">↓</span></a></div><figure class="ab-hero-photo"><img src="/assets/about-forum-hero.webp" alt="Asaxiy Forum filialidagi kitob javonlari va yashil divan" width="853" height="1280" fetchpriority="high"><figcaption><span>Onlayn boshlangan hikoya</span><strong>Hayotdagi uchrashuvlarga aylandi.</strong><small>Forum filiali · Toshkent</small></figcaption></figure></section>
<section class="ab-stats" aria-label="Asaxiy ko‘rsatkichlari"><div><strong>1 mln<span>+</span></strong><p>xizmat ko‘rsatilgan mijoz</p><small>Asaxiy rasmiy ma’lumoti¹</small></div><div><strong>2,5 mln<span>+</span></strong><p>sotilgan kitob</p><small>Asaxiy Books · 2024-yilgacha¹</small></div><div><strong>10<span>+</span></strong><p>yillik faoliyat</p><small>2015-yildan buyon¹</small></div></section>
<section class="ab-origin ab-section" id="boshlanish"><div class="ab-chapter"><span>01 / BOSHLANISH</span><span class="ab-rule"></span></div><div class="ab-split"><h2>Hammasi bir<br>savoldan boshlandi.</h2><div class="ab-prose"><p>Kerakli mahsulotni uydan chiqmasdan xarid qilish mumkin bo‘lsa-chi?</p><p>Fransiyada o‘qigan Firuz Allayev O‘zbekistonga qaytgach, Eldor G‘ofurov bilan shu g‘oyani amalga oshirishga kirishdi. 2014-yilda loyiha boshlandi. 2015-yil 6-yanvarda Asaxiy rasman ochildi.¹</p><p>Xarid ortida oddiy ehtiyoj bor: vaqtni tejash, tanlash va buyurtmani olish. Biz uchun xizmatning qadri ana shu kundalik lahzalarda bilinadi.</p></div></div><div class="ab-start-graphic reveal"><div><span>BOSHLANG‘ICH SARMOYA</span><strong>$400</strong><small>2014-yil¹</small></div><svg viewBox="0 0 480 150" fill="none" aria-hidden="true"><path d="M1 126H480M1 75H480M1 24H480" stroke="currentColor" opacity=".12" stroke-dasharray="3 8"/><path d="M0 124C90 124 84 105 155 105S222 73 292 73 371 25 455 25" stroke="currentColor" stroke-width="2"/><path d="m444 14 12 11-12 11" stroke="currentColor" stroke-width="2"/><circle cx="155" cy="105" r="5" fill="currentColor"/><circle cx="292" cy="73" r="5" fill="currentColor"/></svg><p>Bir g‘oyani boshlash.<br>Har kuni uni davom ettirish.<small>Rivojlanish yo‘li — ramziy tasvir</small></p></div></section>
<section class="ab-timeline ab-section"><div class="ab-chapter"><span>02 / YO‘L DAVOM ETADI</span><span class="ab-rule"></span></div><h2>Har bir yangi qadam —<br>yangi bir imkoniyat.</h2><ol class="ab-years"><li class="reveal"><span class="ab-year">2015</span><span class="ab-dot"></span><h3>Onlayn do‘kon</h3><p>Asaxiy rasman ish boshladi.¹</p></li><li class="reveal"><span class="ab-year">2018</span><span class="ab-dot"></span><h3>Asaxiy Books</h3><p>Birinchi kitob nashr etildi.¹</p></li><li class="reveal"><span class="ab-year">2021</span><span class="ab-dot"></span><h3>Asaxiy Invest</h3><p>Sarmoya yo‘nalishi boshlandi.²</p></li><li class="reveal"><span class="ab-year">2026</span><span class="ab-dot"></span><h3>Ortayotgan ishonch</h3><p>1 mlndan ortiq mijozga xizmat ko‘rsatildi va ularning soni ortib bormoqda.</p></li></ol></section>
</div>
<section class="ab-books"><div class="ab-wrap ab-books-grid"><figure class="ab-books-photo reveal"><img src="/assets/about-forum-books.jpg" alt="Asaxiy Forum filialidagi kitoblar javoni" loading="lazy" width="3504" height="2336"><figcaption>Kitoblar orasida · Forum filiali</figcaption></figure><div><span class="ab-kicker">03 / XARIDDAN KATTA MA’NO</span><h2>Ba’zi xaridlar <br>dunyoqarashni<br>kengaytiradi.</h2><p>2018-yilda boshlangan Asaxiy Books loyihasi o‘zbek kitobxonlik bozorining rivojlanishida muhim rol o‘ynab kelmoqda.</p><p>Javondagi kitob kimdir uchun yangi fikr, kimdir uchun farzandi bilan suhbat, yana kimdir uchun o‘z ishini boshlashga turtki bo‘lishi mumkin. Biz kitobxon bilan uchrashuvni shuning uchun qadrlaymiz.</p><div class="ab-books-number"><strong>60<span>+</span></strong><div>tarjima qilingan va<br>nashr etilgan kitob<small>Rasmiy sahifadagi ko‘rsatkich¹</small></div></div><a class="ab-story-link" href="https://asaxiy.uz/product/knigi/asaxiy-books-kitoblari" target="_blank" rel="noopener">Asaxiy Books bilan tanishing ↗</a></div></div></section>
<div class="ab-wrap">
<section class="ab-projects ab-section"><div class="ab-chapter"><span>04 / BIR NOM. TURLI EHTIYOJLAR.</span><span class="ab-rule"></span></div><div class="ab-split"><h2>Hayotingizning<br>turli sahifalarida.</h2><p class="ab-intro">Xarid qilish, o‘rganish, uyga qulaylik yaratish yoki kelajak uchun mablag‘ ajratish. Har birining ortida insonning o‘z rejasi bor.</p></div><div class="ab-project-list"><a href="https://asaxiy.uz" target="_blank" rel="noopener"><span>01</span><h3>Asaxiy Market</h3><p>Texnika va kundalik xaridlar.¹</p><b aria-hidden="true">↗</b></a><a href="https://asaxiy.uz/product/knigi/asaxiy-books-kitoblari" target="_blank" rel="noopener"><span>02</span><h3>Asaxiy Books</h3><p>Kitoblar, tarjima va nashriyot.¹</p><b aria-hidden="true">↗</b></a><a href="https://asaxiy.uz/page/about" target="_blank" rel="noopener"><span>03</span><h3>Asaxiy Murobaha</h3><p>Mahsulotlarni bo‘lib to‘lash.¹</p><b aria-hidden="true">↗</b></a><a href="https://asaxiy.uz/page/about" target="_blank" rel="noopener"><span>04</span><h3>Asaxiy Kitchen & Woman</h3><p>Uy va kundalik hayot uchun mahsulotlar.¹</p><b aria-hidden="true">↗</b></a><a class="ab-project-invest" href="#asaxiy-invest"><span>05</span><h3>Asaxiy Invest</h3><p>Sarmoyadan real faoliyatga.²</p><b aria-hidden="true">↓</b></a></div></section>
<section class="ab-meeting ab-section"><div><span class="ab-kicker">05 / EKRANDAN TASHQARIDA HAM</span><h2>Keling, yaqindan<br>tanishamiz.</h2><p>Asaxiy bilan tanishuv ko‘pincha onlayn boshlanadi. Do‘konlarimizda esa kitobni qo‘lga olib varaqlash, mahsulotni yaqindan ko‘rish va tanlashda maslahat olish mumkin.</p><p>O‘zingizga kitob izlaysizmi, farzandingizga sovg‘a tanlaysizmi yoki uyingiz uchun kerakli narsani qidirasizmi — sizni tinglashga va yordam berishga tayyormiz.</p><a class="ab-story-link" href="https://asaxiy.notion.site/Asaxiy-do-konlari-manzili-2634548ef0cd809d82ebfb04b54b3a22" target="_blank" rel="noopener">Do‘konlarimizni toping ↗</a></div><figure class="reveal"><img src="/assets/about-forum-lounge.jpg" alt="Asaxiy Forum filialidagi o‘qish va suhbat maydoni" width="3504" height="2336" loading="lazy"><figcaption>O‘qish va suhbat maydoni · Forum filiali</figcaption></figure></section>
</div>
<section class="ab-invest" id="asaxiy-invest"><div class="ab-wrap"><span class="ab-kicker">06 / HIKOYANING KEYINGI QADAMI</span><h2>Sizning sarmoyangiz.<br><em>Real faoliyatning davomi.</em></h2><div class="ab-invest-copy"><p>2021-yilda Asaxiy Invest tashkil etildi. U sarmoya kiritishni istagan insonlar mablag‘ini real savdo, jumladan, mahsulotlarni nasiya asosida xarid qilish ehtiyoji bilan bog‘laydi.²</p><p>Endi siz faqat xaridor sifatida emas, sarmoyador sifatida ham ishtirok etishingiz mumkin. Siz o‘z kelajagingiz uchun mablag‘ ajratasiz. Bu mablag‘ esa odamlarning kundalik ehtiyojlarini qondiradigan savdo jarayonlarida ishtirok etadi.</p></div><ol class="ab-flow" aria-label="Sarmoyaning real savdo bilan bog‘liqligi"><li><span>01</span><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="7" y="13" width="34" height="26" rx="5"/><path d="M12 13V8h23v5M31 23h10v9H31z"/></svg><h3>Sizning mablag‘ingiz</h3><p>Maqsadingiz uchun ajratilgan sarmoya.</p></li><li><span>02</span><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="m7 16 17-9 17 9v20l-17 8-17-8V16ZM7 16l17 9 17-9M24 25v19M16 12l17 9"/></svg><h3>Real savdo</h3><p>Mahsulot va xarid bilan bog‘liq faoliyat.</p></li><li><span>03</span><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M8 38h32M12 31V21m12 10V15m12 16V8M9 14l12-6 9 3 9-7"/></svg><h3>Faoliyat natijasi</h3><p>Shartnoma asosida hisoblanadigan ulush.</p></li></ol><div class="ab-invest-bottom"><p>Islom moliyasi tamoyillariga muvofiqlik, ochiq ma’lumot va tushunarli jarayon — qaror qabul qilishda siz uchun muhim tayanchlar. <a href="/shariy-kengash/">Shar’iy nazorat haqida ↗</a></p><a href="/qanday-ishlaydi/" class="btn">Qanday ishlashini ko‘rish ↗</a></div><p class="ab-risk">Sarmoya xavflar bilan bog‘liq. Daromad va mablag‘ning saqlanishi kafolatlanmaydi. <a href="/xavflar/">Xavflar bilan tanishing.</a></p></div></section>
''' + TEAM + '''
<section class="ab-wrap ab-final"><span class="ab-kicker">HAR BIR REJANING KEYINGI QADAMI BOR</span><h2>Hikoyamiz davom etadi.<br>Unda <em>sizning rolingiz katta.</em></h2><p>Kimdir bizdan ilk kitobini oldi. Kimdir birinchi sarmoyasini kiritdi. Sizning rejangiz qanday? Keling, uning keyingi qadamini birga boshlaymiz.</p><div><a class="btn" href="/#ilovani-yuklash">Ilovani yuklash ↗</a><a class="btn outline" href="/aloqa/">Biz bilan bog‘lanish</a></div></section>
<div class="ab-wrap ab-sources"><details><summary>Ma’lumotlar va suratlar manbalari</summary><p>¹ <a href="https://asaxiy.uz/page/about" target="_blank" rel="noopener">Asaxiy — rasmiy tarix va ko‘rsatkichlar.</a> 1 mln+ mijoz va 60+ nashr — rasmiy sahifada e’lon qilingan ko‘rsatkichlar; ularning hisob sanasi ko‘rsatilmagan. 2,5 mln+ sotilgan kitob — 2024-yil bosqichiga tegishli, joriy savdo hisoblagichi emas.</p><p>² <a href="https://asaxiyinvest.com/uz/about-us" target="_blank" rel="noopener">Asaxiy Invest — rasmiy tarix va faoliyat.</a></p><p>Suratlar: <a href="https://yandex.uz/maps/-/CXGo4Anr" target="_blank" rel="noopener">Yandex Maps — Asaxiy Forum filiali fotogalereyasi.</a> Manzil: Toshkent, Sharaf Rashidov shoh ko‘chasi, 16. Ma’lumotlar tekshirildi: 14.11.2026.</p></details></div>
</main>'''
