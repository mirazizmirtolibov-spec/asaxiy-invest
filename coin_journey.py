def render_coin_journey():
    asset = '/assets/coin-single-original.png'
    arc_positions = [(12, 1.75, -33, 1), (23.6, 1, -26, 2), (36.8, .25, -11, 3),
                     (63.2, .25, 17, 5), (76.4, 1, 30, 6), (88, 1.75, 37, 7)]
    arc = ''.join(
        f'<img class="coin-journey__resting" src="{asset}" alt="" width="1024" height="1024" '
        f'style="--arc-x:{x}%;--arc-drop:{drop};--arc-angle:{angle}deg;--arc-layer:{layer}">'
        for x, drop, angle, layer in arc_positions
    )
    return f'''
    <section class="coin-journey" aria-label="Sarmoya aylanishi animatsiyasi">
      <div class="coin-journey__canvas" aria-hidden="true">
        <svg class="coin-journey__guide" viewBox="0 0 1000 1000" focusable="false">
          <path class="coin-journey__path" d="M156 16 C156 87 228 113 330 127 C560 158 823 158 823 232 C823 361 162 267 162 377 C162 485 817 436 817 531 C817 651 179 549 179 657 C179 732 319 742 391 780 C446 809 480 845 500 875"/>
        </svg>
        {arc}
        <img class="coin-journey__coin" src="{asset}" alt="" width="1024" height="1024">
      </div>
    </section>'''
