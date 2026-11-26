from pathlib import Path
from html import escape
import json
from business_murabaha import murabaha_calculator
from partner_logos import BUSINESS_BRANDS, render_partner_logos

DATA=json.loads((Path(__file__).parent/'content/business-official.json').read_text())
def e(text):return escape(text,quote=True)

def render_business_cover():
    slides = []
    for index, scene in enumerate(("bread", "dough", "loom", "ceramics", "potter")):
        attributes = ' class="is-current" fetchpriority="high"' if index == 0 else ' fetchpriority="low"'
        slides.append(
            f'<img src="/assets/business-cover-{scene}.webp" alt="" width="1672" height="941"{attributes}>'
        )
    return '<div class="biz-scene-media biz-cover-slides" aria-hidden="true">' + ''.join(slides) + '</div>'

def make_business(AR,ICONS):
 d=DATA;f=d['form'];labels=f['labels'];hints=f['hints'];ph=f['placeholders']
 def header(data):return f'<div class="official-intro"><h2>{e(data["title"])}</h2><p>{e(data["subtitle"])}</p></div>'
 def select(name,key,ident=None):
  ident=ident or 'biz-'+name
  opts=''.join(f'<option value="{e(v)}">{e(v)}</option>' for v in f['options'][key].values())
  return f'<div class="field"><label for="{ident}">{e(labels[name])}</label><div class="official-select"><select id="{ident}" name="{name}" required><option value="">{e(ph["select"])}</option>{opts}</select><svg class="official-select-chevron" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>'
 def number(name,ident=None):
  ident=ident or 'biz-'+name
  return f'<div class="field"><label for="{ident}">{e(labels[name])}</label><div class="official-money"><input id="{ident}" name="{name}" type="number" inputmode="numeric" min="{1 if name=="amount" else 0}" max="1000000000000" step="1" required placeholder="0"><span>{e(f["currency"])}</span></div></div>'
 benefits=''.join(f'<article class="official-card"><div class="official-icon">{ICONS[icon]}</div><h3>{e(item["title"])}</h3><p>{e(item["description"])}</p></article>' for item,icon in zip(d['value']['items'],['factory','box','leaf']))
 steps=''.join(f'<li class="official-card"><span class="official-step">{i+1}</span><h3>{e(item["title"])}</h3><p>{e(item["description"])}</p></li>' for i,item in enumerate(d['model']['steps']))
 criteria=''.join(f'<article class="official-card"><h3>{e(item["title"])}</h3><p>{e(item["description"])}</p></article>' for item in d['criteria']['items'])
 progress=''.join(
  f'<li><button type="button" aria-controls="biz-step-{i}"' + (' aria-current="step"' if i == 0 else '') +
  f'><span aria-hidden="true">{i+1}</span>{e(v)}</button></li>'
  for i,v in enumerate(f['groups'].values())
 )
 sales=''.join(f'<label><input type="checkbox" name="sales_channels" value="{e(v)}"><span>{e(v)}</span></label>' for v in f['options']['sales_channels'].values())
 faq=''.join(f'<details'+(' open' if i==0 else '')+f'><summary>{e(item["question"])}</summary><p>{e(item["answer"])}</p></details>' for i,item in enumerate(d['faq']['items']))
 business_fields=select('business_age','business_age')+number('monthly_revenue')+number('bank_turnover')+select('gross_margin','gross_margin')+number('net_profit')+number('total_debt')+number('credit_payment')
 return f'''<main id="main" class="inner-main">
<section class="biz-hero biz-scene" aria-labelledby="business-title">{render_business_cover()}<div class="biz-scene-shade" aria-hidden="true"></div><div class="biz-hero-content wrap"><h1 id="business-title" class="official-hero-title">{e(d['hero']['title'])}</h1><p>{e(d['hero']['subtitle'])}</p><div class="biz-actions"><a class="btn" href="#biznes-ariza">{e(f['title'].replace('qoldiring','qoldirish'))}</a></div></div></section>
<section class="biz-partners" aria-labelledby="biz-partners-title">
<div class="wrap">
<h2 id="biz-partners-title">Biz bilan ishlayotgan kompaniyalar</h2>
<div class="biz-partners-logos">{render_partner_logos(brands=BUSINESS_BRANDS)}</div>
</div>
</section>
<section class="official-section"><div class="wrap">{header(d['value'])}<div class="official-grid official-grid--3">{benefits}</div></div></section>
<section class="official-section official-muted" id="hamkorlik-jarayoni"><div class="wrap">{header(d['model'])}<ol class="official-grid official-grid--4 official-steps">{steps}</ol></div></section>
<section class="official-section" id="biznes-talablari"><div class="wrap">{header(d['criteria'])}<div class="official-grid official-grid--4">{criteria}</div><p class="official-note">{e(d['criteria']['note'])}</p></div></section>
<section class="wrap biz-video" aria-label="Bizneslar uchun video">
<iframe src="https://www.youtube-nocookie.com/embed/Xyml57WXGuE" title="Bizneslar uchun video" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
<a class="text-link" href="https://youtu.be/Xyml57WXGuE">YouTube’da ko‘rish {AR}</a>
</section>
{murabaha_calculator(AR)}
<section class="biz-application official-application" id="biznes-ariza"><div class="wrap biz-application-grid"><aside class="official-sidebar"><h2>{e(f['title'])}</h2><p>{e(f['subtitle'])}</p><ol class="biz-form-progress">{progress}</ol><p class="official-contact-hint">{e(f['contact_hint'])}</p><a class="biz-phone" href="tel:+998785550522">+998 78 555 05 22 {AR}</a><a class="text-link" href="https://t.me/asaxiyinvest_bot">Telegram bot {AR}</a></aside><form class="biz-form" id="business-application"><p class="biz-form-status" aria-live="polite">1 / 3 · {e(f['groups']['contact'])}</p>
<fieldset id="biz-step-0"><legend>{e(f['groups']['contact'])}</legend><div class="field"><label for="biz-name">{e(labels['founder'])}</label><input id="biz-name" name="founder" autocomplete="name" required minlength="2" maxlength="120" placeholder="{e(ph['founder'])}"></div><div class="field"><label for="biz-phone">{e(labels['phone'])}</label><input id="biz-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required pattern="[+0-9 ()-]{{9,22}}" maxlength="22" placeholder="{e(ph['phone'])}"><small>{e(hints['phone'])}</small></div><div class="field"><label for="biz-company">{e(labels['company'])}</label><input id="biz-company" name="company" autocomplete="organization" required minlength="2" maxlength="120" placeholder="{e(ph['company'])}"></div><div class="field"><label for="biz-tin">{e(labels['tin'])}</label><input id="biz-tin" name="tin" inputmode="numeric" required pattern="(?:[0-9]{{9}}|[0-9]{{14}})" maxlength="14" placeholder="{e(ph['tin'])}"><small>{e(hints['tin'])}</small></div></fieldset>
<fieldset id="biz-step-1"><legend>{e(f['groups']['business'])}</legend>{business_fields}<div class="field official-sales"><span class="official-field-label" id="sales-label">{e(labels['sales_channels'])}</span><small>{e(hints['sales_channels'])}</small><div class="biz-sales" role="group" aria-labelledby="sales-label">{sales}</div></div></fieldset>
<fieldset id="biz-step-2"><legend>{e(f['groups']['need'])}</legend>{select('purchase_type','purchase_type','biz-purpose')}{number('amount','biz-amount')}{select('term','term','biz-term')}<label class="consent"><input name="consent" type="checkbox" required><span>Murojaatimni ko‘rib chiqish uchun ma’lumotlarimni qayta ishlashga roziman.</span></label></fieldset>
<div class="biz-form-actions"><button type="button" class="biz-back" hidden>{e(f['back'])}</button><span class="biz-next-wrap" aria-describedby="biz-next-hint"><button type="button" class="btn biz-next" disabled hidden>{e(f['next'])}</button><span class="biz-next-hint" id="biz-next-hint" role="tooltip">Ma’lumotlar yetarli emas</span></span><button type="submit" class="btn biz-submit" disabled hidden>{e(f['button'])}</button></div><p class="form-result" role="status" hidden></p></form></div></section>
<section class="faq official-faq"><div class="wrap official-faq-grid"><div><h2>{e(d['faq']['title'])}</h2><p>{e(d['faq']['description'])}</p></div><div class="faq-list">{faq}</div></div></section>
<div class="wrap"><section class="next-section biz-stories-next"><h2>Biznes ortidagi<br>hikoyalar bilan tanishing.</h2><a class="btn outline" href="/bizneslar/">Biznes hikoyalari {AR}</a></section></div>
</main>'''
