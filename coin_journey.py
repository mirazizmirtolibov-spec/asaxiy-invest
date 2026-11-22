def render_coin_journey():
    asset = '/assets/coin-single-original.png'
    arc_positions = [(10.4, 2.1, -37, 1), (23.6, 1, -26, 2), (36.8, .25, -11, 3),
                     (63.2, .25, 17, 5), (76.4, 1, 30, 6), (89.6, 2.1, 44, 7)]
    arc = ''.join(
        f'<img class="coin-journey__resting" src="{asset}" alt="" width="1024" height="1024" '
        f'style="--arc-x:{x}%;--arc-drop:{drop};--arc-angle:{angle}deg;--arc-layer:{layer}">'
        for x, drop, angle, layer in arc_positions
    )
    return f'''
    <section class="coin-journey" aria-label="Sarmoya aylanishi animatsiyasi">
      <div class="coin-journey__canvas" aria-hidden="true">
        <svg class="coin-journey__guide" viewBox="0 0 1000 1000" focusable="false">
          <path class="coin-journey__path" d="M156 16 C122 56 130 108 225 123 C438 138 838 136 845 240 C851 345 142 252 130 353 C119 441 864 408 864 529 C864 613 153 545 153 623 C153 719 272 713 342 747 C417 783 468 827 500 875"/>
        </svg>
        {arc}
        <img class="coin-journey__coin" src="{asset}" alt="" width="1024" height="1024">
      </div>
    </section>'''
