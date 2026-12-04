from pathlib import Path
import hashlib
import json
from calculator import HOME_CALCULATOR
ROOT=Path(__file__).parent
D=ROOT/'dist'
font_style_version = hashlib.sha256((D/'assets/fonts/asaxiy-sans.css').read_bytes()).hexdigest()[:12]
FONT_HEAD = (
 '<link rel="preload" href="/assets/fonts/AsaxiySans-v2.001.woff2" as="font" type="font/woff2" crossorigin>'
 f'<link rel="stylesheet" href="/assets/fonts/asaxiy-sans.css?v={font_style_version}">'
)
style_version = hashlib.sha256((D/'assets/style.css').read_bytes()).hexdigest()[:12]
MARK='<svg viewBox="0 0 2293 2486" fill="currentColor" aria-hidden="true"><path d="M1934.68 2462.62l357.66 -162.62 -844.25 -1836.12 -217.92 464.96 704.92 1533.78 -0.42 0zm-1777.49 -455.81c31.61,-13.72 148.9,-102.72 324.4,-173.42 68.61,-27.04 157.2,-56.15 225.82,-72.37l641.29 -1408.19 -428.36 0 -750.66 1626.95c-4.99,9.56 -9.99,18.3 -12.47,27.03l-0.02 0zm-157.2 309.01l367.64 169.68c155.55,-184.24 511.54,-275.74 730.3,-274.08 389.68,2.91 544.81,96.89 631.31,136.83l-220.41 -476.61c-507.8,-115.62 -999.79,-2.91 -1377,321.48 -22.87,18.71 -126.84,107.71 -131.83,122.27l-0.01 0.42zm899.97 -675.82c0,87.34 99.81,60.3 124.34,60.3 71.11,0 111.46,-7.9 195.05,3.74 64.47,8.32 147.23,34.51 182.57,-38.69 22.87,-53.23 -12.47,-98.56 -40.76,-160.96l-139.31 -301.09c-35.35,-47.83 -111.46,-48.24 -141.83,25.79 -24.96,57.8 -180.07,378.03 -180.07,410.48l0 0.42z"/></svg>'
BRAND='<span class="brand" aria-label="Asaxiy Invest"><img class="brand-logo brand-logo-light" src="/assets/asaxiy-logo-white.svg" alt="" width="320" height="91"><img class="brand-logo brand-logo-dark" src="/assets/asaxiy-logo-dark.svg" alt="" width="320" height="91"></span>'
AR='<span class="arrow" aria-hidden="true">↗</span>'
ICONS={
'factory':'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 33V17l10 5V14l10 6V7h8v26H5Z"/><path d="M11 27h3m6 0h3m6 0h2M27 12h4"/></svg>',
'box':'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m5 12 15-7 15 7v17l-15 7-15-7V12Z"/><path d="m5 12 15 7 15-7M20 19v17M13 8l15 7v8"/></svg>',
'shop':'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 17v17h28V17M4 17l4-11h24l4 11M4 17c0 5 8 5 8 0 0 5 8 5 8 0 0 5 8 5 8 0 0 5 8 5 8 0M16 34V23h8v11"/></svg>',
'leaf':'<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M40 68V39M40 51C12 54 13 31 13 23c24-2 27 13 27 28ZM40 40c0-25 20-25 29-25 0 25-13 29-29 25Z"/><path d="m40 51-17-17m17 6 19-17"/></svg>',
'seal':'<svg viewBox="0 0 160 160" fill="none" stroke="currentColor" stroke-width="1"><path d="m80 12 20 21 29-2 2 29 17 20-17 20-2 29-29 2-20 17-20-17-29-2-2-29L12 80l17-20 2-29 29 2L80 12Z"/><path d="m80 30 16 15 22-3-1 23 15 15-15 16 1 22-22-1-16 15-15-15-23 1 3-22-15-16 15-15-3-23 23 3 15-15Z"/><path d="m58 81 15 15 29-32" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
'play':'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m4 3 15 9-15 9V3Z" stroke="currentColor" stroke-width="1.3"/><path d="m4 3 10 14M4 21l10-14" stroke="currentColor" stroke-width="1.3"/></svg>',
'apple':'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 12.8c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.1-1.7-1.3-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.5 0-2.8.9-3.6 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.8-.7 1.3 0 1.7.7 2.9.6 1.2 0 1.9-1 2.6-2 .8-1.1 1.2-2.2 1.2-2.3-.1 0-2.3-.9-2.3-3.4ZM15.2 6.3c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.6-1.1 1.7-1 2.8 1 .1 2.1-.5 2.7-1.2Z"/></svg>'}
APP='https://apps.apple.com/uz/app/asaxiy-invest/id6741020869'
PLAY='https://play.google.com/store/apps/details?id=uz.asaxiy.invest'
PLAY_BADGE_ICON = '''<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#00d7ff" d="M4 2.4C3.4 3 3 3.8 3 5v22c0 1.2.4 2 1 2.6L18 16Z"/><path fill="#00c67b" d="M4 2.4c.9-.7 2-.8 3.2-.1L24 12l-6 4Z"/><path fill="#ffca00" d="m24 12 4.2 2.4c1.7 1 1.7 2.2 0 3.2L24 20l-6-4Z"/><path fill="#ff3851" d="M4 29.6c.9.7 2 .8 3.2.1L24 20l-6-4Z"/></svg>'''

def download_option(url, qr, label, store, icon):
 return f'''<div class="rv-download-option">
  <img class="rv-download-qr" src="/assets/{qr}" alt="{store} uchun QR-kod" width="180" height="180" loading="lazy">
  <a class="rv-download-badge" href="{url}" target="_blank" rel="noopener"
     aria-label="Asaxiy Invest ilovasini {store} orqali yuklab olish">
    {icon}<span><small>{label}</small><strong>{store}</strong></span>
  </a>
 </div>'''

DOWNLOAD_BADGES = (
 download_option(APP, 'download-app-store-qr.svg', 'Download on the', 'App Store', ICONS['apple']),
 download_option(PLAY, 'download-google-play-qr.svg', 'GET IT ON', 'Google Play', PLAY_BADGE_ICON),
)
def stores():
 return f'<div class="store-links"><a class="store-link" href="{APP}" target="_blank" rel="noopener">{ICONS["apple"]}<span><small>iPhone uchun</small>App Store</span>{AR}</a><a class="store-link" href="{PLAY}" target="_blank" rel="noopener">{ICONS["play"]}<span><small>Android uchun</small>Google Play</span>{AR}</a></div>'
HEADER=f'''<a class="skip" href="#main">Asosiy mazmunga o‘tish</a><header class="site-header" id="header"><div class="nav-inner"><a href="/" aria-label="Asaxiy Invest — bosh sahifa">{BRAND}</a><nav class="nav-links" id="main-nav" aria-label="Asosiy menyu"><a href="/#sarmoya-jarayoni">Qanday ishlaydi?</a><a href="/shariy-kengash/">Shar’iy muvofiqlik</a><a href="__NAV_CALCULATOR__">Foydani hisoblash</a></nav><div class="nav-actions"><span class="lang" lang="uz">UZ</span><a class="btn" href="/ilova/">Ilovani yuklash {AR}</a><button class="menu-toggle" aria-label="Menyuni ochish" aria-expanded="false" aria-controls="main-nav"><span></span></button></div></div></header>'''
HEADER=HEADER.replace('/assets/asaxiy-logo-dark.svg','/assets/asaxiy-logo-teal.svg')
FOOTER=f'''<footer class="site-footer"><div class="wrap"><div class="footer-top"><div class="footer-brand"><a href="/" aria-label="Bosh sahifa">{BRAND}</a></div><div class="footer-columns"><div class="footer-col"><h3>Kompaniya</h3><a href="/biz-haqimizda/">Bizning hikoyamiz</a><a href="/tasir/">Jamiyatga ta’sir</a><a href="/aloqa/">Biz bilan aloqa</a></div><div class="footer-col"><h3>Sarmoyador uchun</h3><a href="/qanday-ishlaydi/">Qanday ishlaydi</a><a href="/shariy-kengash/">Shar’iy kengash</a><a href="/xavflar/">Xavflarni tushunish</a><a href="/hisobotlar/">Natijalar va hisobotlar</a><a href="#kalkulyator">Sarmoya kalkulyatori</a><a href="/savollar/">Savol-javob</a></div><div class="footer-col"><h3>Bizneslar uchun</h3><a href="/bizneslar-uchun/">Bizneslar uchun</a><a href="/bizneslar/">Biznes hikoyalari</a></div><div class="footer-col"><h3>Hujjatlar va aloqa</h3><a href="/hujjatlar/">Ommaviy oferta</a><a href="tel:+998785550522">+998 78 555 05 22</a><a href="mailto:support@asaxiyinvest.com">support@asaxiyinvest.com</a></div></div></div><div class="footer-line"><span>© 2026 Asaxiy Invest</span><a href="#top">Yuqoriga ↑</a></div><p class="footer-risk">Investitsiya tavakkalchilik bilan bog‘liq. Daromad hamda kiritilgan mablag‘ning saqlanishi kafolatlanmaydi. Qaror qabul qilishdan avval amaldagi shartnoma va xavflar bilan tanishing.</p></div><div class="footer-wordmark-window" aria-hidden="true"><div class="footer-wordmark">asaxiy invest</div></div></footer><div class="page-progress" aria-hidden="true"></div>'''

def home_header(header):
 from re import findall
 groups = findall(r'<div class="footer-col"><h3>(.*?)</h3>(.*?)</div>', FOOTER)
 groups[0], groups[1] = groups[1], groups[0]
 menu = ''.join(
  f'<details name="home-menu-group"{state}><summary>{title}</summary><div>{links.replace('Sarmoya kalkulyatori', 'Foydani hisoblash')}</div></details>'
  for (title, links), state in zip(groups, (' open', '', '', ''), strict=True)
 )
 menu += '<a class="home-menu-download btn" href="#ilovani-yuklash">Ilovani yuklash</a>'
 return header.replace('</nav>', f'<div class="home-mobile-menu">{menu}</div></nav>', 1)

def business_header(header):
 links = (
  '<a href="#hamkorlik-jarayoni">Qanday ishlaydi?</a>'
  '<a href="#biznes-talablari">Talablar</a>'
  '<a href="#murobaha-kalkulyator">Kalkulyator</a>'
 )
 apply = '<a class="btn" href="#biznes-ariza">Ariza qoldirish</a>'
 start = header.index('>', header.index('<nav ')) + 1
 end = header.index('</nav>', start)
 mobile_apply = apply.replace('class="btn"', 'class="home-menu-download btn"')
 mobile = f'<div class="home-mobile-menu">{links}{mobile_apply}</div>'
 header = header[:start] + links + mobile + header[end:]
 return header.replace(f'<a class="btn" href="/ilova/">Ilovani yuklash {AR}</a>', apply, 1)


from faq_content import FAQS, HOME_FAQ_NUMBERS
def faq(all=False):
 items = FAQS if all else [FAQS[n-1] for n in HOME_FAQ_NUMBERS]
 return '<div class="faq-list">'+''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q,a in items)+'</div>'
def contact():
 return f'''<section class="contact" id="maslahat"><div class="wrap">
  <form class="contact-box lead-form">
    <div class="contact-intro"><h2>Birinchi qadamdan<br>oldin gaplashamiz.</h2><p class="desc">Mablag‘ qanday ishlaydi? Qanday xavflar bor? Savollaringizni qoldiring — shoshilmasdan, tushunib qaror qiling.</p></div>
    <div class="lead-fields">
      <div class="field"><label for="lead-name">Ismingiz</label><input id="lead-name" name="name" placeholder="Sizga qanday murojaat qilaylik?" autocomplete="given-name" required minlength="2" maxlength="80"></div>
      <div class="field"><label for="lead-phone">Telefon raqamingiz</label><input id="lead-phone" name="phone" type="tel" inputmode="tel" placeholder="+998 90 123 45 67" autocomplete="tel" required pattern="[+0-9 ()-]{{9,22}}" maxlength="22"></div>
      <div class="field"><label for="lead-question">Savolingiz <span class="text-muted">(ixtiyoriy)</span></label><textarea id="lead-question" name="question" placeholder="Sizni nima qiziqtiryapti?" rows="1" maxlength="1000"></textarea></div>
      <label class="consent"><input type="checkbox" name="consent" required><span>Murojaatimga javob berish uchun shaxsiy ma’lumotlarimni qayta ishlashga roziman.</span></label>
    </div>
    <a class="contact-person" href="tel:+998785550522"><span class="contact-icon" aria-hidden="true">↗</span><span><strong>+998 78 555 05 22</strong><small>Asaxiy Invest bilan bog‘lanish</small></span></a>
    <button class="btn" type="submit">So‘rov qoldirish</button>
    <p class="form-result" role="status" hidden></p>
  </form>
 </div></section>'''
STORIES=[{'slug':'ustaxona','image':'craft-stock.jpg','type':'Ishlab chiqarish','title':'Katta niyatlar kichik ustaxonadan boshlanadi.','short':'Yangi uskuna. Ko‘proq buyurtma. O‘z ishining ustasi uchun keyingi qadam.','name':'Bir ustaxonaning keyingi qadami','lead':'Tadbirkorning rejasi bor. Buyurtmalar ham bor. Ba’zan ularni ro‘yobga chiqarish uchun kerakli paytda kerakli resurs yetishmaydi.','sections':[('Har bir buyum ortida mehnat bor','Yog‘och tanlanadi, o‘lchanadi, kesiladi. Buyurtma tayyor bo‘lguncha ko‘plab qo‘llar mehnat qiladi. Bu tushuntiruvchi hikoyada kichik mebel ustaxonasi yangi buyurtmalarni bajarish uchun qo‘shimcha uskuna va xomashyo izlaydi.'),('Mablag‘ imkoniyatga aylanganda','Mos moliyalashtirish ustaxonaga zarur resurslarni xarid qilish imkonini berishi mumkin. Ammo yangi uskuna o‘z-o‘zidan natija yaratmaydi: talab, xarajat, jamoaning tajribasi va boshqaruv ham muhim.'),('Natija faqat tayyor stoldan iborat emas','Yakunlangan buyurtma — xaridor uchun mahsulot, jamoa uchun ish va biznes uchun keyingi rejaga asos. Shunday jarayonlar real iqtisodiyotning kundalik harakatini tashkil etadi.')]},
{'slug':'nonvoyxona','image':'bread.webp','type':'Kundalik ehtiyojlar','title':'Har tong yangi imkoniyat bilan boshlanadi.','short':'Oddiy ehtiyoj ortidagi katta mehnat. Nonvoyxonaning bir kuniga nazar.','name':'Bir tongning ortidagi mehnat','lead':'Shahar uyg‘onmasidan avval nonvoyxonada ish boshlanadi. Un, vaqt, tajriba va bir-biriga ishonadigan jamoa birlashadi.','sections':[('Tongdan oldingi tayyorgarlik','Bu namuna hikoyada kichik nonvoyxona kundalik buyurtmalarni vaqtida tayyorlashga intiladi. Xomashyo zaxirasi va uskunaning ishlashi uning har kungi faoliyati uchun muhim.'),('Uzluksiz ishlashga yordam beradigan resurs','Xomashyo xaridi bilan tushum kelishi orasida vaqt bor. Real aktiv va savdoga tayangan moliyalashtirish ana shu ehtiyojni qoplash vositalaridan biri bo‘lishi mumkin.'),('Bir mahalladagi bog‘liqlik','Nonvoyxona yetkazib beruvchi, usta, sotuvchi va xaridor bilan bog‘langan. Bitta biznesdagi barqaror ish ko‘plab insonlarning kundalik hayotiga tutashadi.')]},
{'slug':'savdo','image':'warehouse.webp','type':'Savdo va logistika','title':'Bir mahsulot. Ko‘plab insonlarning mehnati.','short':'Ombordan xaridorgacha — savdo ortidagi bog‘liqlikni kuzatamiz.','name':'Ombordan yangi imkoniyatlargacha','lead':'Mahsulot xaridorga yetib borguncha savdo, ombor va yetkazib berish jamoalari birgalikda ishlaydi.','sections':[('Talab bor joyda harakat boshlanadi','Tushuntiruvchi ssenariyda savdo korxonasi xaridorlar ehtiyojiga mos mahsulot zaxirasini shakllantiradi. Zaxira uchun mablag‘, saqlash uchun joy va yetkazish uchun tizim kerak.'),('Real tovar — aniq jarayon','Mablag‘ning real tovar va savdo operatsiyalariga bog‘lanishi uning qayerda ishlashini tushuntirishga yordam beradi. Natija esa savdo hajmi, xarajatlar, to‘lov intizomi va boshqa omillarga bog‘liq.'),('Bir zanjirning turli bo‘g‘inlari','Tovar aylanishi yetkazib beruvchidan xaridorgacha bo‘lgan faoliyatni birlashtiradi. Jarayonni ko‘rish — sarmoya ortidagi iqtisodiy mazmunni tushunishning bir qismi.')]}
]
from finance_article_content import ARTICLE_SECTIONS

FINANCE_ARTICLES = (
 {
  'slug': 'reinvestitsiya',
  'source': 'https://asaxiyinvest.com/uz/blog/reinvestitsiya-nima-va-kapital-o-sishiga-qanday-ta-sir-qiladi-a0e6ab',
  'image': 'blog-reinvestment-square.webp',
  'article_image': 'blog-reinvestment-wide.webp',
  'type': 'Moliyaviy bilimlar',
  'title': 'Reinvestitsiya nima va kapital o‘sishiga qanday ta’sir qiladi?',
  'short': 'Olingan foydani yana sarmoyaga yo‘naltirish kapitalga qanday ta’sir qilishini misolda ko‘ring.',
 },
 {
  'slug': 'investitsiya-risklari',
  'source': 'https://asaxiyinvest.com/uz/blog/investitsiyada-qanday-risklar-bor-va-ularni-qanday-baholash-kerak-eef6a8',
  'image': 'blog-investment-risk-square.webp',
  'article_image': 'blog-investment-risk-wide.webp',
  'type': 'Moliyaviy bilimlar',
  'title': 'Investitsiyada qanday risklar bor va ularni qanday baholash kerak?',
  'short': 'Bozor, biznes, inflyatsiya va likvidlik risklarini qanday tushunish va baholash haqida.',
 },
)


ARTICLE_TAGS = {
 'biznes-hikoyalari': 'Biznes hikoyalari',
 'investitsiya': 'Investitsiya',
 'moliyaviy-savodxonlik': 'Moliyaviy savodxonlik',
 'kapital-boshqaruvi': 'Kapital boshqaruvi',
}

FINANCE_TAGS = ('investitsiya', 'moliyaviy-savodxonlik', 'kapital-boshqaruvi')


def story_cards():
 entries = (STORIES[0], FINANCE_ARTICLES[0], STORIES[1], FINANCE_ARTICLES[1], STORIES[2])
 cards = []
 for entry in entries:
  finance = 'source' in entry
  tags = FINANCE_TAGS if finance else ('biznes-hikoyalari',)
  tag_labels = ''.join(f'<span>{ARTICLE_TAGS[tag]}</span>' for tag in tags)
  url = f"/{'maqolalar' if finance else 'hikoyalar'}/{entry['slug']}/"
  card_class = "story-card finance-story-card reveal" if finance else "story-card reveal"
  cards.append(f'''<a class="{card_class}" href="{url}" data-article-tags="{' '.join(tags)}">
   <div class="story-image"><img src="/assets/{entry['image']}" alt="" loading="lazy"></div>
   <div><div class="story-meta">{tag_labels}</div><span class="story-arrow" aria-hidden="true">↗</span><h3>{entry['title']}</h3><p>{entry['short']}</p></div>
  </a>''')
 filters = '<a href="/bizneslar/" data-article-filter="">Barchasi</a>' + ''.join(
  f'<a href="/bizneslar/?tag={tag}" data-article-filter="{tag}">{label}</a>'
  for tag, label in ARTICLE_TAGS.items()
 )
 return f'<nav class="article-tags" aria-label="Maqolalarni mavzu bo‘yicha filtrlash" hidden>{filters}</nav><div class="story-grid">' + ''.join(cards) + '</div>'


def app_section():
 return f'''<section class="app-section" id="ilova"><div class="wrap app-grid"><div class="reveal"><div class="eyebrow light">Keyingi qadam — sizniki</div><h2>Kelajagingizni<br>o‘z qo‘lingizga oling.</h2><p>Shartlarni o‘rganing, sarmoyangizni kuzating va natijalar bilan bir joyda tanishing.</p>{stores()}<p class="small">Avval tushuning. Keyin qaror qiling.</p></div><div class="phone-stage"><div class="phone-glow"></div><div class="phone" aria-label="Asaxiy Invest ilovasi"><div class="phone-top"><span>Assalomu alaykum 👋<br><b>Sizning portfelingiz</b></span><span class="avatar">M</span></div><div class="balance-card"><small>Jami sarmoya</small><strong>1 000 000 <small>so‘m</small></strong><button type="button" data-download>Sarmoya kiritish +</button></div><div class="phone-subtitle">Mablag‘ingiz harakatda</div><svg viewBox="0 0 240 80" fill="none" aria-hidden="true"><path d="M0 70H240M0 45H240M0 20H240" stroke="#dce6db" stroke-dasharray="3 4"/><path d="M0 66 35 61 65 48 90 52 120 36 148 39 174 25 205 30 240 10" stroke="#007c7c" stroke-width="2"/></svg><div class="phone-stats"><div><small>Portfel</small><b>Faol sarmoyalar ↗</b></div><div><small>Faoliyat</small><b>Hisobotlar ↗</b></div></div><div class="phone-nav"><span>⌂ Asosiy</span><span>◉ Portfel</span><span>☷ Tarix</span><span>○ Profil</span></div></div></div></div></section>'''
def inner_intro(title,lead,crumb,eyebrow='Hikoyamizning davomi',meta=''):
 return f'''<div class="wrap"><nav class="breadcrumbs" aria-label="Sahifa yo‘li"><a href="/">Bosh sahifa</a><span aria-hidden="true">/</span><span>{crumb}</span></nav><div class="inner-hero">{f'<div class="eyebrow">{eyebrow}</div>' if eyebrow else ''}<h1>{title}</h1><p class="lead">{lead}</p>{('<div class="meta">'+meta+'</div>' if meta else '')}</div></div>'''
def article(title,lead,crumb,content,image=None,eyebrow='Bilib, tushunib, keyin qaror qiling',note='Sarmoya haqida gaplashamiz',nexttitle='Keyingi qadamni tushunib qo‘ying.',nextlink='/ilova/',nextlabel='Ilovani yuklash'):
 cover=f'<div class="inner-cover"><img src="/assets/{image}" alt="{crumb} uchun muqova" width="1500" height="800"></div>' if image else ''
 return f'''<main id="main" class="inner-main">{inner_intro(title,lead,crumb,eyebrow)}{cover}<div class="wrap"><div class="article-layout"><aside class="article-aside"><div><div class="eyebrow">Asaxiy Invest</div><p>{note}</p></div><a href="/ilova/" class="btn">Ilovani yuklash {AR}</a></aside><article class="article-content">{content}</article></div><section class="next-section"><h2>{nexttitle}</h2><a href="{nextlink}" class="btn outline">{nextlabel} {AR}</a></section></div></main>'''
PAGES={}
from how_it_works_story import HOW_IT_WORKS
PAGES['qanday-ishlaydi']=('Qanday ishlaydi',article('Sarmoyangizning yo‘lini<br>tushunib oling.','Birinchi qadamingizdan savdo, foyda va mablag‘ni qaytarishgacha. Hammasini boshidan, oddiy qilib tushuntiramiz.','Qanday ishlaydi',HOW_IT_WORKS,eyebrow='Sizning rejangizdan boshlanadi',note='Ilk savoldan tushunib qabul qilingan qarorgacha.'))

from about_story import ABOUT
PAGES['biz-haqimizda']=('Biz haqimizda',ABOUT)
from impact_story import IMPACT
PAGES['tasir']=('Jamiyatga ta’sir',IMPACT)
from sharia_story import SHARIA_CONTENT as SHARIA
PAGES['shariy-kengash']=('Shar’iy kengash',article('Tamoyillar faqat so‘zda<br>qolmasligi uchun.','Shartnomadan amaliy operatsiyagacha — islomiy moliya tamoyillariga muvofiqlik qanday ko‘rib chiqilishini bilib oling.','Shar’iy kengash',SHARIA,eyebrow='Tamoyildan amaliyotgacha',nexttitle='Ishonch bilan birga xavflarni ham tushuning.',nextlink='/xavflar/',nextlabel='Xavflar haqida'))
from risk_story import RISK_CONTENT
PAGES['xavflar']=('Investitsiya xavflari',article('Imkoniyatni ham,<br>xavfni ham ko‘ring.','Sarmoyada xavflar bor. Ular qayerdan kelishi, Asaxiy Invest ularni qanday kamaytirishi va qaysi noaniqliklar saqlanib qolishini ochiq tushuntiramiz.','Xavflarni tushunish',RISK_CONTENT,note='Xavfni tushunishdan ongli qarorgacha.',nexttitle='Jarayonning o‘zini ham o‘rganing.',nextlink='/qanday-ishlaydi/',nextlabel='Platforma qanday ishlaydi?'))

PAGES['hisobotlar']=('Natijalar va hisobotlar',article('Natijani mazmuni<br>bilan birga o‘qing.','Davr, xarajat, hisoblash usuli va faoliyat natijasi. Raqamni to‘g‘ri tushunishga yordam beradigan savollar.','Natijalar va hisobotlar','''<h2>Hisobotda nimalarga qarash kerak?</h2><p>Ko‘rsatkich qaysi davrga tegishli? Foyda hisoblanganda qaysi xarajatlar inobatga olingan? Mablag‘ning qaytarilishi yoki yangi kiritmalar natijaga qanday ta’sir qilgan? Hisobotni shu savollar bilan o‘qing.</p><h2>Shaxsiy natijangiz qayerda?</h2><p>O‘zingizga tegishli portfel va amaliyotlar haqida ma’lumotni Asaxiy Invest ilovasidan ko‘ring. Umumiy kompaniya ko‘rsatkichi bilan shaxsiy hisobingizdagi natijani aralashtirmang.</p><h2>Rasmiy ma’lumotlar.</h2><p>Kompaniyaning e’lon qilingan hisobot va yangiliklari bilan <a href="https://asaxiyinvest.com/uz/blog" target="_blank" rel="noopener">rasmiy blogda</a> tanishishingiz mumkin.</p><div class="note">Avvalgi natija kelajakdagi daromadni kafolatlamaydi.</div>''',nexttitle='Avval xavflarni ham baholang.',nextlink='/xavflar/',nextlabel='Xavflarni o‘rganish'))
from offer_page import make_offer
PAGES['hujjatlar']=('Ommaviy oferta',make_offer(inner_intro))

PAGES['savollar']=('Savol-javob',f'''<main id="main" class="inner-main">{inner_intro('Har bir savolga<br>vaqt ajratamiz.','Birinchi sarmoyadan oldin bilishingiz kerak bo‘lgan muhim jihatlar.','Savol-javob','Ongli qaror savoldan boshlanadi')}<section class="faq faq-page-list"><div class="wrap faq-grid"><div><p class="faq-intro">Javoblar umumiy tushuntirish uchun berilgan. Aniq shartlar ilova va amaldagi shartnomada ko‘rsatiladi.</p><a class="text-link" href="/aloqa/">O‘z savolingizni bering {AR}</a></div>{faq(True)}</div></section>{contact()}</main>''')
PAGES['aloqa']=('Biz bilan aloqa',f'''<main id="main" class="inner-main">{inner_intro('Gaplashib<br>tushunib olamiz.','Shartlar, faoliyat yoki birinchi qadamingiz haqida savolingiz bormi? Biz bilan bog‘laning.','Biz bilan aloqa','Ochiq muloqot')}<div class="wrap"><div class="data-rows" style="margin-bottom:70px"><div class="data-row"><span>Telefon</span><a href="tel:+998785550522">+998 78 555 05 22 ↗</a></div><div class="data-row"><span>Email</span><a href="mailto:support@asaxiyinvest.com">support@asaxiyinvest.com ↗</a></div><div class="data-row"><span>Rasmiy sayt</span><a href="https://asaxiyinvest.com/uz" target="_blank" rel="noopener">asaxiyinvest.com ↗</a></div></div></div>{contact()}</main>''')
PAGES['bizneslar']=('Mablag‘ yo‘nalishlari',f'''<main id="main" class="inner-main">{inner_intro('Investitsiya, moliyaviy savodxonlik va islomiy moliya blogi','Investitsiya, shaxsiy moliya, moliyaviy savodxonlik, Islomiy moliya va Asaxiy Invest faoliyati haqida foydali maqolalar, tahlillar va yangiliklarni ulashib boramiz.','Mablag‘ yo‘nalishlari','')}<div class="wrap" style="padding-bottom:80px">{story_cards()}</div><div class="wrap"><section class="next-section"><h2>Faoliyatga qo‘yiladigan tamoyillar ham muhim.</h2><a href="/shariy-kengash/" class="btn outline">Shar’iy nazorat {AR}</a></section></div></main>''')
PAGES['ilova']=('Ilovani yuklash',f'''<main id="main" class="inner-main">{inner_intro('Birinchi qadamingiz<br>shu yerdan.','Asaxiy Invest ilovasini rasmiy do‘kondan yuklang. Avval shartlar bilan tanishing, keyin o‘zingizga mos qaror qiling.','Ilovani yuklash','Ongli sarmoya sari')}<div class="wrap download-layout"><section class="download-panel"><div class="eyebrow light" style="margin-bottom:25px">Asaxiy Invest</div><h2>Kelajagingiz<br>qo‘lingizda.</h2>{stores()}<p>Tugmalar Asaxiy Investning rasmiy ilova sahifalariga olib boradi. iPhone uchun App Store, Android uchun Google Play’ni tanlang.</p></section><div class="download-info"><h2>Shoshilmasdan boshlang.</h2><div class="download-step"><span>01</span><div><h3>Ilovani yuklang</h3><p>Qurilmangizga mos rasmiy do‘konni tanlang.</p></div></div><div class="download-step"><span>02</span><div><h3>Shartlarni o‘rganing</h3><p>Jarayon, komissiyalar, xavflar va qaytarish tartibini tushunib oling.</p></div></div><div class="download-step"><span>03</span><div><h3>O‘z qaroringizni qabul qiling</h3><p>Maqsadingiz, imkoniyatingiz va xavfga munosabatingizni hisobga oling.</p></div></div><a class="text-link" href="/qanday-ishlaydi/">Avval jarayonni o‘rganaman {AR}</a></div></div></main>''')
def article_sections(slug):
 return ''.join(f'<h2>{heading}</h2><p>{paragraph}</p>' for heading, paragraph in ARTICLE_SECTIONS[slug])


for entry in FINANCE_ARTICLES:
 content = '<nav class="article-tags" aria-label="Maqola teglari">' + ''.join(
  f'<a href="/bizneslar/?tag={tag}">{ARTICLE_TAGS[tag]}</a>' for tag in FINANCE_TAGS
 ) + '</nav>'
 content += article_sections(entry['slug'])
 content += f'<p class="source-note">Manba <a href="{entry["source"]}">Asaxiy Invest blogi</a></p>'
 PAGES['maqolalar/' + entry['slug']] = (entry['title'], article(
  entry['title'], entry['short'], 'Maqolalar', content, image=entry['article_image'],
  eyebrow='', nexttitle='Yana o‘qing', nextlink='/bizneslar/', nextlabel='Barcha maqolalar',
 ))

for entry in STORIES:
 content = '<nav class="article-tags" aria-label="Maqola teglari"><a href="/bizneslar/?tag=biznes-hikoyalari">Biznes hikoyalari</a></nav>'
 content += article_sections(entry['slug'])
 PAGES['hikoyalar/' + entry['slug']] = (entry['name'], article(
  entry['title'], entry['lead'], 'Maqolalar', content, image=entry['image'],
  eyebrow='', nexttitle='Yana o‘qing', nextlink='/bizneslar/', nextlabel='Barcha maqolalar',
 ))

from revolut_home import make_home
from coin_journey import render_coin_journey
CALCULATOR_PANEL = f'<section class="home-calculator" aria-label="Sarmoya kalkulyatori"><div class="wrap">{HOME_CALCULATOR}</div></section>'
PHONE_REVEAL = '''<section class="rv-phone-reveal" aria-label="Sarmoya real bizneslar bilan bog‘lanadi"><div class="rv-phone-reveal-stage"><div class="rv-phone-reveal-copy rv-phone-reveal-copy-left"><p>Real<br> bizneslarga<br> <em>sarmoya<br> kiriting</em></p></div><div class="rv-phone-reveal-device"><img src="/assets/hero-phone.png" alt="Asaxiy Invest ilovasidagi hisob va sarmoya holati" width="1039" height="2048" loading="eager"></div><div class="rv-phone-reveal-copy rv-phone-reveal-copy-right"><p>Sarmoyangiz ortida real mahsulotlar va savdo jarayonlari turadi. Asaxiy Invest bu faoliyatni tashkil etadi, siz esa sarmoyangiz holatini ilovada kuzatib borasiz.</p><a class="btn rv-phone-reveal-cta" href="#ilovani-yuklash">Ilovani yuklash</a></div></div></section>'''
HOME = make_home(
 MARK, BRAND, AR, ICONS, DOWNLOAD_BADGES, faq, contact,
 opening=PHONE_REVEAL + render_coin_journey(), calculator=CALCULATOR_PANEL, coin_story=True)

from for_business import make_business
PAGES['bizneslar-uchun']=('Bizneslar uchun',make_business(AR,ICONS))

def stylesheet(asset):
 version = hashlib.sha256((D/'assets'/asset).read_bytes()).hexdigest()[:12]
 return f'<link rel="stylesheet" href="/assets/{asset}?v={version}">'

DESIGN_HEAD = ''.join(stylesheet(asset) for asset in ('typography.css', 'design-system.css'))

def save(route,title,body,home=False):
 path=D/route/'index.html' if route else D/'index.html'
 path.parent.mkdir(parents=True,exist_ok=True)
 desc='Asaxiy Invest: kompaniya hikoyasi, mablag‘ning ishlashi, real faoliyat va shar’iy nazorat bilan tanishing.'
 if route=='bizneslar-uchun': desc='Biznesingiz uchun tovar, xomashyo yoki uskunani moliyalashtirish imkoniyatini Asaxiy Invest bilan ko‘rib chiqing. Hamkorlik jarayoni va biznes arizasi.'
 if route=='tasir': desc='Asaxiy Investning jamiyatga ta’siri: moliyaviy odatlar, Islom moliyasi, aqlli sarmoyadorlar hamjamiyati va katta maqsadlar.'
 motion_css=hashlib.sha256((D/'assets/revolut.css').read_bytes()).hexdigest()[:12]
 motion_js=hashlib.sha256((D/'assets/revolut.js').read_bytes()).hexdigest()[:12]
 app_js=hashlib.sha256((D/'assets/app.js').read_bytes()).hexdigest()[:12]
 download_options = '' if home else f' data-app-store="{APP}" data-google-play="{PLAY}"'
 has_investment_calculator = home or route not in ('biz-haqimizda', 'tasir', 'bizneslar-uchun', 'hujjatlar')
 footer = FOOTER
 if not home and has_investment_calculator:
  footer = CALCULATOR_PANEL.replace('href="#ilovani-yuklash"', 'href="/#ilovani-yuklash"') + footer
 html=f'''<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{title} — Asaxiy Invest</title><meta name="description" content="{desc}"><meta name="theme-color" content="#007c7c"><meta property="og:title" content="{title} — Asaxiy Invest"><meta property="og:description" content="{desc}"><meta property="og:type" content="website"><meta property="og:image" content="https://asaxiy-invest-hikoya.mirazizmirtolibov.chatgpt.site/assets/city-life.jpg"><link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">{FONT_HEAD}<link rel="stylesheet" href="/assets/style.css?v={style_version}"><link rel="stylesheet" href="/assets/revolut.css?v={motion_css}"><script src="/assets/app.js?v={app_js}" defer></script><script src="/assets/revolut.js?v={motion_js}" defer></script></head><body id="top" class="{'home-page' if home else 'inner-page'}"{download_options}>{business_header(HEADER) if route=='bizneslar-uchun' else home_header(HEADER)}{body}{footer}</body></html>'''
 if route=='qanday-ishlaydi':
  import re
  html=re.sub(r'<section class="next-section">.*?</section>', '', html, count=1, flags=re.S)
  html=html.replace('class="inner-page"','class="inner-page how-page"').replace('</head>','<link rel="stylesheet" href="/assets/how-story.css?v=60"></head>')
 if route=='bizneslar-uchun':
  html=html.replace('class="inner-page"','class="inner-page for-business-page"').replace('class="site-header"','class="site-header over-business-hero"').replace('</head>','<link rel="stylesheet" href="/assets/for-business.css?v=85"><link rel="stylesheet" href="/assets/business-official.css?v=87"><script src="/assets/for-business.js?v=74" defer></script><script src="/assets/business-scenes.js?v=67" defer></script><script src="/assets/business-murabaha.js?v=70" defer></script></head>')
 if route.startswith(('maqolalar/', 'hikoyalar/')):
  html=html.replace('class="inner-page"','class="inner-page blog-article-page"').replace('</head>','<link rel="stylesheet" href="/assets/business-stories.css?v=68"></head>')
 if route=='bizneslar':
  html=html.replace('class="inner-page"','class="inner-page business-page"').replace('</head>','<link rel="stylesheet" href="/assets/business-stories.css?v=68"><script src="/assets/article-tags.js?v=1" defer></script></head>')
 if route=='shariy-kengash':
  html=html.replace('class="inner-page"','class="inner-page sharia-page"').replace('</head>','<link rel="stylesheet" href="/assets/sharia.css?v=61"></head>')
 if route=='hujjatlar':
  html=html.replace('class="inner-page"','class="inner-page offer-page"').replace('</head>','<link rel="stylesheet" href="/assets/offer.css?v=60"></head>')
 if route=='xavflar':
  import re
  html=re.sub(r'<section class="next-section">.*?</section>', '', html, count=1, flags=re.S)
  html=html.replace('class="inner-page"','class="inner-page risks-page"').replace('</head>','<link rel="stylesheet" href="/assets/risks.css?v=54"></head>')
 if route=='tasir':
  html=html.replace('class="inner-page"', 'class="inner-page impact-page"').replace('class="site-header"', 'class="site-header over-impact-hero"')
  html=html.replace('/assets/city-life.jpg"', '/assets/impact-stock-family.jpg"')
  html=html.replace('</head>', '<link rel="stylesheet" href="/assets/impact.css?v=41"><script src="/assets/impact.js?v=40" defer></script></head>')
  html=html.replace('Biznes hikoyalari va stock tasvirlar tushuntirish uchun tanlangan; ular haqiqiy hamkorlik yoki natijani tasdiqlamaydi.', 'Sarmoyadorlar fikri va stock suratlar manbalari sahifada keltirilgan.')
 if not has_investment_calculator:
  html = html.replace('href="#kalkulyator"', 'href="/#kalkulyator"')
 if route=='biz-haqimizda':
  html=html.replace('class="inner-page"', 'class="inner-page about-story-page"')
  html=html.replace('class="site-header" id="header"', 'class="site-header over-story-hero" id="header"')
  html=html.replace('/assets/city-life.jpg"', '/assets/about-forum-hero.webp"')
  story_css = hashlib.sha256((D/'assets/about-story.css').read_bytes()).hexdigest()[:12]
  story_js = hashlib.sha256((D/'assets/about-story.js').read_bytes()).hexdigest()[:12]
  html=html.replace('</head>', f'<link rel="stylesheet" href="/assets/about.css?v=40"><link rel="stylesheet" href="/assets/about-story.css?v={story_css}"><script src="/assets/about-story.js?v={story_js}" defer></script></head>')
  html=html.replace('Biznes hikoyalari va stock tasvirlar tushuntirish uchun tanlangan; ular haqiqiy hamkorlik yoki natijani tasdiqlamaydi.', 'Ushbu sahifadagi Asaxiy do‘konlari suratlari va tarixiy raqamlar manbalari yuqorida keltirilgan.')
 html=html.replace('href="/ilova/"', 'href="/#ilovani-yuklash"')
 if 'id="kalkulyator"' in html:
  calculator_href = '#kalkulyator'
 elif 'id="murobaha-kalkulyator"' in html:
  calculator_href = '#murobaha-kalkulyator'
 else:
  calculator_href = '/#kalkulyator'
 html = html.replace('__NAV_CALCULATOR__', calculator_href)
 how_href = '#sarmoya-jarayoni' if home else '/qanday-ishlaydi/'
 html = html.replace('href="/#sarmoya-jarayoni"', f'href="{how_href}"', 1)
 if not route:
  html = html.replace('href="/shariy-kengash/">Shar’iy muvofiqlik</a>', 'href="#shariat">Shar’iy muvofiqlik</a>', 1)
 if not home:
  html = html.replace('class="home-menu-download btn" href="#ilovani-yuklash"', 'class="home-menu-download btn" href="/#ilovani-yuklash"')
  inner_mobile = hashlib.sha256((D/'assets/inner-mobile.css').read_bytes()).hexdigest()[:12]
  html = html.replace('</head>', f'<link rel="stylesheet" href="/assets/inner-mobile.css?v={inner_mobile}"></head>')
 if home: html=html.replace('href="/#ilovani-yuklash"','href="#ilovani-yuklash"').replace('/assets/city-life.jpg"','/assets/city-life-fast.jpg"')
 if has_investment_calculator:
  calculator_js = hashlib.sha256((D/'assets/calculator.js').read_bytes()).hexdigest()[:12]
  html = html.replace('</head>', f'<script src="/assets/calculator.js?v={calculator_js}" defer></script></head>')
 if home:
  preload_images = ['city-life', 'goal-home']
  html=html.replace('</head>', ''.join('<link rel="preload" as="image" href="/assets/'+n+'-fast.jpg">' for n in preload_images)+'</head>')
 html=html.replace('↗','<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>')
 html=html.replace('</head>', stylesheet('site-navigation.css')+'</head>')
 if home:
  coin_css = hashlib.sha256((D/'assets/coin-journey.css').read_bytes()).hexdigest()[:12]
  coin_js = hashlib.sha256((D/'assets/coin-journey.js').read_bytes()).hexdigest()[:12]
  html = html.replace('</head>', f'<link rel="stylesheet" href="/assets/coin-journey.css?v={coin_css}"><script src="/assets/coin-journey.js?v={coin_js}" defer></script></head>')
 if has_investment_calculator:
  calculator_css = hashlib.sha256((D/'assets/calculator-panel.css').read_bytes()).hexdigest()[:12]
  html = html.replace('</head>', f'<link rel="stylesheet" href="/assets/calculator-panel.css?v={calculator_css}"></head>')
 if home:
  mobile_version = hashlib.sha256((D/'assets/home-mobile.css').read_bytes()).hexdigest()[:12]
  html = html.replace('</head>', f'<link rel="stylesheet" href="/assets/home-mobile.css?v={mobile_version}"></head>')
 if route == 'coin-preview':
  html = html.replace('</head>', '<meta name="robots" content="noindex"><link rel="stylesheet" href="/assets/coin-landing-preview.css?v=3"></head>')
  html = html.replace('<div class="coin-journey__canvas">', '<div class="coin-journey__canvas"><span id="coin-landing" aria-hidden="true"></span>', 1)
 html = html.replace('</head>', f'{DESIGN_HEAD}</head>')
 path.write_text(html)
save('', 'Birga o‘sadigan kelajak',HOME,True)
save('coin-preview', 'Coin animatsiyasi', HOME, True)
for route,(title,body) in PAGES.items():save(route,title,body)
(D/'404.html').write_text(
 f'<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
 f'{FONT_HEAD}{stylesheet("style.css")}{stylesheet("site-navigation.css")}{DESIGN_HEAD}<title>Sahifa topilmadi — Asaxiy Invest</title></head>'
 '<body id="top" class="inner-page"><main class="wrap section inner-main"><div class="inner-hero"><p class="eyebrow">404</p>'
 '<h1>Bu sahifa topilmadi.</h1><a class="btn" href="/">Bosh sahifaga qaytish</a></div></main></body></html>'
)
(D/'assets/favicon.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-250 -180 2793 2846"><rect x="-250" y="-180" width="2793" height="2846" rx="450" fill="#007c7c"/><path fill="white" d="M1934.68 2462.62l357.66 -162.62 -844.25 -1836.12 -217.92 464.96 704.92 1533.78 -0.42 0zm-1777.49 -455.81c31.61,-13.72 148.9,-102.72 324.4,-173.42 68.61,-27.04 157.2,-56.15 225.82,-72.37l641.29 -1408.19 -428.36 0 -750.66 1626.95c-4.99,9.56 -9.99,18.3 -12.47,27.03l-0.02 0zm-157.2 309.01l367.64 169.68c155.55,-184.24 511.54,-275.74 730.3,-274.08 389.68,2.91 544.81,96.89 631.31,136.83l-220.41 -476.61c-507.8,-115.62 -999.79,-2.91 -1377,321.48 -22.87,18.71 -126.84,107.71 -131.83,122.27l-0.01 0.42zm899.97 -675.82c0,87.34 99.81,60.3 124.34,60.3 71.11,0 111.46,-7.9 195.05,3.74 64.47,8.32 147.23,34.51 182.57,-38.69 22.87,-53.23 -12.47,-98.56 -40.76,-160.96l-139.31 -301.09c-35.35,-47.83 -111.46,-48.24 -141.83,25.79 -24.96,57.8 -180.07,378.03 -180.07,410.48l0 0.42z"/></svg>')
(D/'robots.txt').write_text('User-agent: *\nDisallow: /\n')
print(f'Built {len(PAGES)+1} pages')

wheel_preview = D / 'coin-wheel-preview'
wheel_preview.mkdir(exist_ok=True)
(wheel_preview / 'index.html').write_text(
 Path('content/coin-wheel-preview.html').read_text().replace('<style>', FONT_HEAD+'<style>', 1)
)
