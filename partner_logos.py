PARTNERS = (
    ("samsung", "Samsung", False),
    ("xiaomi", "Xiaomi", True),
    ("lg", "LG", False),
    ("lenovo", "Lenovo", False),
    ("bosch", "BOSCH", True),
)


def render_partner_logos(*, decorative=False):
    logos = []
    for slug, name, wordmark in PARTNERS:
        alt = "" if decorative else name
        label = f'<span aria-hidden="true">{name}</span>' if wordmark else ""
        logos.append(
            f'<span class="rv-partner-logo rv-partner-{slug}">'
            f'<img src="/assets/partner-{slug}.svg" alt="{alt}" width="130" height="44" loading="lazy">'
            f'{label}</span>'
        )
    return "".join(logos)
