PARTNERS = (
    ("samsung", "Samsung", False),
    ("xiaomi", "Xiaomi", True),
    ("lg", "LG", False),
    ("lenovo", "Lenovo", False),
    ("bosch", "BOSCH", True),
)

BUSINESS_BRANDS = PARTNERS + (
    ("acer", "Acer", False),
    ("asus", "ASUS", False),
    ("dell", "Dell", False),
    ("hp", "HP", False),
    ("intel", "Intel", False),
    ("nvidia", "NVIDIA", False),
    ("sony", "Sony", False),
    ("panasonic", "Panasonic", False),
    ("epson", "Epson", False),
    ("huawei", "Huawei", False),
)


def render_partner_logos(*, decorative=False, brands=PARTNERS):
    logos = []
    for slug, name, wordmark in brands:
        alt = "" if decorative else name
        label = f'<span aria-hidden="true">{name}</span>' if wordmark else ""
        logos.append(
            f'<span class="rv-partner-logo rv-partner-{slug}">'
            f'<img src="/assets/partner-{slug}.svg" alt="{alt}" width="130" height="44" loading="lazy">'
            f'{label}</span>'
        )
    return "".join(logos)
