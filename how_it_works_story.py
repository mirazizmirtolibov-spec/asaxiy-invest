"""The illustrated story shown on the “Qanday ishlaydi?” page."""

def story_copy(text):
    return f'<p class="how-copy">{text}</p>'


def story_image(name, description):
    return f'<img class="how-illustration" src="/assets/how-{name}.webp" alt="{description}" width="1831" height="859" loading="lazy" decoding="async">'


def render_how_story(calculator):
    banknotes = ''.join('<img src="/assets/how-note.webp" alt="" width="1590" height="720" decoding="async">' for _ in range(4))
    return f'''<main id="main" class="how-story">
<section class="how-opening">
  <h1>Sarmoyangiz<br>savdoda qanday<br>ishlaydi? <a class="how-jump" href="#sarmoya-hikoyasi" aria-label="Hikoyaga o‘tish">↓</a></h1>
  <div class="how-notes" aria-hidden="true"><div class="how-note-track"><div>{banknotes}</div><div>{banknotes}</div></div></div>
</section>
<section class="how-phone-intro" id="sarmoya-hikoyasi">
  <div class="how-phone" aria-label="Asaxiy Invest ilovasi namoyishi">
    <img src="/assets/how-dashboard.webp" alt="" width="893" height="1760" decoding="async">
    <button type="button" class="how-phone-tap" aria-label="Investitsiya kiritish oynasini ko‘rish"></button>
    <img class="how-phone-next" src="/assets/how-deposit.webp" alt="" width="893" height="1760" decoding="async">
  </div>
  <div class="how-intro-copy">
    {story_copy("Siz ilova orqali sarmoya kiritasiz. Shundan keyin ekrandagi summaning ortida haqiqiy faoliyat boshlanadi. Buni oddiy savdo misolida tasavvur qilaylik.")}
    {story_copy("Siz kiritgan mablag‘ boshqa sarmoyadorlarning mablag‘lari bilan birlashadi. Asaxiy shu mablag‘ hisobidan savdo uchun mahsulotlar xarid qiladi. Masalan, bir partiya smartfon sotib olib, omborga joylaydi.")}
  </div>
</section>
<section class="how-scene">
  <div class="how-motion how-motion-warehouse" data-how-motion>
    {story_image("warehouse", "Smartfonlar Asaxiy omboriga kelib, javonlarga joylanmoqda")}
    <img class="how-warehouse-plate" src="/assets/how-warehouse-plate.webp" alt="" width="1831" height="859" loading="lazy" decoding="async">
    <div class="how-warehouse-worker" aria-hidden="true"></div>
  </div>
</section>
<section class="how-scene">
  {story_copy("Xaridor shu smartfonlardan birini muddatli to‘lovga tanlaydi. Asaxiy telefonni xarid narxiga ustama qo‘shib sotadi. Yakuniy narx boshida kelishib olinadi va xaridor uni oyma-oy to‘lab boradi.")}
  <div class="how-motion how-motion-smartphone" data-how-motion>
    {story_image("smartphone", "Smartfon yonidagi muddatli to‘lov yorlig‘i: 650 000 × 12 oy")}
    <span class="how-flash-dark" aria-hidden="true"></span>
    <span class="how-flash-glow" aria-hidden="true"></span>
  </div>
</section>
<section class="how-scene how-payments">
  {story_copy("Xaridorning to‘lovlari kelib tushgani sari, telefonning xarid narxiga to‘g‘ri keladigan qismi keyingi savdolarga yo‘naltiriladi. Shu mablag‘ hisobidan yangi mahsulotlar xarid qilinadi va savdo davom etadi.")}
  {story_copy("Ustamadan xarajatlar va soliqlar chegiriladi. Shundan keyin foyda qolsa, u kelishilgan tartibda kompaniya va sarmoyadorlar o‘rtasida taqsimlanadi.")}
  {story_image("mezon", "Tranzaksiyalar hujjati va Mezon Kengashi muhri tasviri")}
</section>
<section class="how-scene how-closing">
  {story_copy("Mahsulotni xarid qilishdan foydani taqsimlashgacha bo‘lgan jarayon Islom moliyasi tamoyillari asosida yuritiladi. Mezon Kengashi jarayonning shu tamoyillarga muvofiqligini nazorat qilib boradi.")}
  {story_copy("Hisoblangan foydadagi ulushingiz Asaxiy Invest ilovasida ko‘rinadi. Uni belgilangan tartib va muddatlarda yechib olishingiz yoki sarmoyangizga qo‘shishingiz mumkin.")}
  {story_copy("Qayta sarmoya qilsangiz, keyingi savdolarda kattaroq mablag‘ bilan ishtirok etasiz. Bu kelgusida ko‘proq foyda olish imkonini beradi. Foyda savdo natijalariga bog‘liq.")}
  <div class="how-links"><a href="/shariy-kengash/">Shar’iy nazorat haqida ↗</a><a href="/xavflar/">Mavjud risklar haqida ↗</a></div>
  <a class="btn" href="/hisobotlar/">Hisobotlarni ko‘rish</a>
</section>
{calculator}
<section class="how-cta">
  <h2><span>Sarmoyangiz</span> qanday<br>ishlashini endi bilasiz.</h2>
  <p>Mablag‘ingiz mahsulot xaridiga yo‘naltiriladi, xaridorning to‘lovlari esa savdoga qaytadi. Sarmoya kiritishga tayyor bo‘lsangiz, Asaxiy Invest ilovasidan boshlashingiz mumkin.</p>
  <a class="btn" href="/#ilovani-yuklash">Ilovani yuklash</a>
</section>
</main>'''
