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
    <section class="coin-journey" aria-label="Sarmoya sayohati">
      <div class="coin-journey__canvas" aria-hidden="true">
        {arc}
        <div class="coin-journey__stage">
          <img class="coin-journey__coin" src="{asset}" alt="" width="1024" height="1024">
        </div>
      </div>
    </section>'''
