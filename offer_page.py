from pathlib import Path
import json
from html import escape
_CONTENT=Path(__file__).parent/'content'
def make_offer(inner_intro):
 content=(_CONTENT/'ommaviy-oferta.html').read_text()
 chapters=json.loads((_CONTENT/'ommaviy-oferta-source.json').read_text())['sections']
 links=''.join(f'<a href="#oferta-{n}">{escape(title)}</a>' for n,title in chapters)
 intro=inner_intro('Ommaviy oferta','“Коммандит ширкатга ҳисса киритиш тўғрисида шартнома” тузиш юзасидан.','Ommaviy oferta','Asaxiy Invest · Rasmiy hujjat')
 return f'''<main id="main" class="inner-main">{intro}<div class="wrap"><div class="offer-toolbar"><span>19.05.2026 tasdiqlangan tahrir</span><a href="https://asaxiyinvest.com/uz/public-policy" target="_blank" rel="noopener">Asosiy saytdagi nusxa ↗</a></div><div class="offer-layout"><aside class="offer-aside"><nav aria-label="Oferta bo‘limlari">{links}</nav></aside><article class="offer-document" lang="uz-Cyrl" aria-label="Ommaviy ofertaning to‘liq matni">{content}</article></div></div></main>'''
