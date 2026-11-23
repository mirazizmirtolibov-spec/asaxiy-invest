from html import escape


COPY = (
    ("Siz sarmoya kiritasiz. Jarayon shu yerdan boshlanadi.",
     "Asaxiy Invest orqali kiritgan mablag‘ingiz shirkat kapitaliga hissa sifatida qo‘shiladi. Shu tariqa siz kommandit shirkatning ishtirokchisiga aylanasiz."),
    ("Sarmoyalar birlashadi.",
     "Siz va boshqa investorlar kiritgan mablag‘lar umumiy kapitalni shakllantiradi. Shirkat ushbu mablag‘larni birgalikda boshqarib, savdo faoliyatini moliyalashtirishga yo‘naltiradi."),
    ("Mablag‘ingiz real savdoga yo‘naltiriladi.",
     "Yig‘ilgan kapital real mahsulotlar bilan bog‘liq savdo faoliyatini moliyalashtirish uchun ishlatiladi. Bu faoliyat Islomiy moliya tamoyillariga muvofiq, savdo qilishga ruxsat etilgan mahsulotlar asosida olib boriladi."),
    ("Mahsulotlar sotiladi. Daromad shu yerdan keladi.",
     "Mahsulotlar xaridorlarga sotiladi va savdodan tushum kelib tushadi. Tushumlar hamda xarajatlar hisobga olinib, shirkatning haqiqiy moliyaviy natijasi aniqlanadi."),
    ("Foydadan sizning ulushingiz hisoblanadi.",
     "Foyda olingan taqdirda, sizga tegishli qism kelishilgan shartlar, kiritgan sarmoyangiz miqdori va uning aylanmada bo‘lgan muddatiga qarab hisoblanadi. Hisoblangan foydani olish yoki qayta sarmoya qilish imkoniyati mavjud."),
)

TITLE_ACCENTS = (
    "sarmoya kiritasiz",
    "birlashadi",
    "real savdoga",
    "Daromad",
    "sizning ulushingiz",
)


def accent_title(title, phrase):
    before, after = title.split(phrase, 1)
    return f'{escape(before)}<span class="coin-journey__accent">{escape(phrase)}</span>{escape(after)}'


def coin_model(role, position=""):
    face = '<img src="/assets/coin-single-original.png" alt="" width="1024" height="1024">'
    rim = ''.join(
        f'<span class="coin-journey__rim" style="--rim-angle:{index * 11.25}deg"></span>'
        for index in range(32)
    )
    return (
        f'<span class="coin-journey__{role}" aria-hidden="true"{position}>'
        '<span class="coin-journey__solid">'
        f'<span class="coin-journey__face">{face}</span>'
        f'<span class="coin-journey__face coin-journey__face--back">{face}</span>'
        f'{rim}</span></span>'
    )


def render_coin_journey():
    arc_positions = [(12, 1.75, -33, 1), (23.6, 1, -26, 2), (36.8, .25, -11, 3),
                     (63.2, .25, 17, 5), (76.4, 1, 30, 6), (88, 1.75, 37, 7)]
    arc = ''.join(
        coin_model("resting", f' style="--arc-x:{x}%;--arc-drop:{drop};--arc-angle:{angle}deg;--arc-layer:{layer}"')
        for x, drop, angle, layer in arc_positions
    )
    chapters = ''.join(
        f'<article class="coin-journey__chapter"><h2>{accent_title(title, phrase)}</h2><p>{escape(description)}</p></article>'
        for (title, description), phrase in zip(COPY, TITLE_ACCENTS, strict=True)
    )
    return f'''
    <section class="coin-journey" aria-label="Sarmoya sayohati">
      <div class="coin-journey__canvas">
        <span class="coin-journey__start" id="sarmoya-jarayoni" aria-hidden="true"></span>
        {arc}
        <div class="coin-journey__stage">
          {coin_model("coin")}
          <div class="coin-journey__copy">{chapters}</div>
        </div>
      </div>
    </section>'''
