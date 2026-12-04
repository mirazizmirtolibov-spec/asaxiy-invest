"""Public impact page, using the shared navigation and design system."""

# Keep these figures independent from editorial copy for future updates.
PARTNER_COUNT = 20
INVESTMENT_BILLIONS = 62

IMPACT = f'''<main id="main" class="impact-story ic-page">
<section class="ic-hero" aria-labelledby="impact-title">
  <img class="ic-hero-image" src="/assets/impact-crosswalk.webp" width="1672" height="941" fetchpriority="high" alt="">
  <div class="ic-wrap ic-hero-copy">
    <h1 id="impact-title">Har bir sarmoyaning ortida bir niyat bor.</h1>
    <p>Kimdir jamg‘armasini ko‘paytirish uchun sarmoya kiritadi, kimdir o‘z biznesini kengaytirish uchun mablag‘ izlaydi. Asaxiy Invest shu ikki niyatni birlashtiradi.</p>
    <a class="btn" href="#sarmoya-tasiri">Sarmoyangiz ta’siri</a>
  </div>
</section>
<section class="ic-proof ic-wrap" id="sarmoya-tasiri" aria-label="Sarmoya ta’siri raqamlarda">
  <dl class="ic-figures">
    <div><dt>ta biznes</dt><dd>{PARTNER_COUNT}</dd></div>
    <div><dt>mlrd so‘m</dt><dd>{INVESTMENT_BILLIONS}</dd></div>
  </dl>
  <div class="ic-proof-copy">
    <p>Odamlar ribosiz daromad olish niyatida o‘z jamg‘armasini ishga solib, Asaxiy Invest’ga sarmoya kiritadi. Shu mablag‘lar birlashib, islom moliyasi tamoyillari asosida iqtisodiy faoliyatga yo‘naltiriladi.</p>
    <p>Jalb qilingan sarmoya hamkor bizneslarimiz bilan olib boradigan savdoda ishlaydi. Tadbirkor o‘z faoliyatini kengaytirish imkoniga ega bo‘ladi, sarmoyador esa shu faoliyatdan foyda olinsa, undan ulush oladi. Shu tariqa odamlarning o‘z jamg‘armasini ko‘paytirish istagi mahalliy bizneslarning o‘sishiga ham xizmat qiladi.</p>
  </div>
  <p class="ic-map-copy">Xaritada rang bilan ajratilgan hududlarda shu sarmoyalar ishlagan. Bir hududda yashovchi inson o‘z kelajagi uchun kiritgan mablag‘ O‘zbekistonning boshqa bir hududida savdo aylanmasiga qo‘shiladi. Sarmoyaning ta’siri shu tariqa hududdan hududga yetib boradi. Bizning maqsadimiz shunday bog‘liqliklarni ko‘paytirishdir.</p>
  <img class="ic-map" src="/assets/impact-map.svg" width="1410" height="940" loading="lazy" alt="Sarmoya ishlagan hududlar moviy-yashil bilan belgilangan O‘zbekiston xaritasi">
</section>
<section class="ic-story ic-wrap" aria-labelledby="ic-story-title">
  <h2 id="ic-story-title">Bir tadbirkorning hikoyasi</h2>
  <div class="ic-story-grid">
    <img src="/assets/impact-stock-craft.jpg" width="2800" height="1867" loading="lazy" alt="Ustaxonadagi mehnat jarayoni">
    <div>
      <p class="ic-caption">Badiiy hikoya</p>
      <p>Siz Asaxiy Invest’ga sarmoya kiritganingizda, u mablag‘ qayerda ishlashini darrov ko‘rmasligingiz mumkin. Men esa uning samarasini har kuni ishxonamda ko‘raman. Hamkorligimiz orqali savdoni kengaytirish uchun imkon paydo bo‘ldi. Ish yurishgani sari ertangi kunga ham boshqacha qaray boshladik. Endi jamoa bilan o‘tirib, keyingi oy nima qilamiz, ishimizni qanday kengaytiramiz, deb reja qilyapmiz.</p>
      <p>Men uchun buning eng yaxshi tomoni oylik kuni bilinadi. Yonimda ishlayotgan odamlar bir oy qilgan mehnatining haqini olib, uyiga qaytadi. Kimdir ro‘zg‘orini butlaydi, kimdir bolasiga kerakli narsani olib beradi. Ishxonada biz buni bir oylik ishning natijasi deb ko‘ramiz. Ularning uyida esa shu mehnatning mevasi dasturxonga qo‘yilgan issiq nonda bilinadi.</p>
      <p>Balki siz bilan hech qachon uchrashmagandirmiz. Lekin ishimizning oldinga siljishida sizning ham hissangiz bor. Bugun shu gapni sizga o‘zim aytgim keldi. O‘zim va jamoam nomidan rahmat.</p>
    </div>
  </div>
</section>
<section class="ic-voices ic-wrap" aria-labelledby="ic-voices-title">
  <h2 id="ic-voices-title">Sarmoyadorlar nima deydi?</h2>
  <div class="ic-voice-list">
    <figure><blockquote>“Islom moliyasi asosida faoliyat yuritadigan men ishonch bildirgan kompaniya.”</blockquote><figcaption>Abubakr Hamdamov</figcaption></figure>
    <figure><blockquote>“Oʻzbekiston uchun, musulmonlar uchun bank depositlariga juda yaxshi alternativ ishlab chiqilgan. Rahmat )”</blockquote><figcaption><a href="https://apps.apple.com/uz/app/asaxiy-invest/id6741020869?platform=iphone&amp;see-all=reviews">the_javer · App Store</a></figcaption></figure>
    <figure><blockquote>“…orqasida real bir necha yillik onlayn savdo biznesi Asaxiy borligi, milliy brendligi…”</blockquote><figcaption>Firdavs Sanayev</figcaption></figure>
  </div>
</section>
<section class="ic-final ic-wrap" aria-labelledby="ic-final-title">
  <h2 id="ic-final-title">Endi sizning niyatingiz qanday davom etadi?</h2>
  <p>Balki aniq rejangiz bordir, balki hali savollaringiz ko‘pdir. Biz bilan tanishing, o‘rganing, suhbatlashing. Bu hikoyaning keyingi sahifasida sizning ham o‘rningiz bor.</p>
  <a class="btn" href="/#maslahat">Bog‘lanish uchun so‘rov qoldirish</a>
</section>
</main>'''
