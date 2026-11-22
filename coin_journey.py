def render_coin_journey(mark):
    def coin(extra_class, x, y, angle):
        return f'''
        <div class="coin-journey__coin {extra_class}" style="--coin-x:{x}%;--coin-y:{y}%;--coin-angle:{angle}deg">
          <div class="coin-journey__solid">
            <i class="coin-journey__edge"></i>
            <div class="coin-journey__face coin-journey__face--front">{mark}</div>
            <div class="coin-journey__face coin-journey__face--back">{mark}</div>
          </div>
        </div>'''

    arc = [(15, 96, -38), (27, 92, -24), (40, 88.4, -11),
           (65, 89.8, 15), (77, 93, 29), (89, 97, 44)]
    stationary = ''.join(coin('', x, y, angle) for x, y, angle in arc)
    return f'''
    <section class="coin-journey" aria-label="Sarmoya aylanishi animatsiyasi">
      <div class="coin-journey__canvas" aria-hidden="true">
        <svg class="coin-journey__guide" viewBox="0 0 1000 1000" focusable="false">
          <path d="M156 16 C122 56 130 108 225 123 C438 138 838 136 845 240 C851 345 142 252 130 353 C119 441 864 408 864 529 C864 613 153 545 153 623 C153 776 770 696 770 796 C770 847 613 856 525 875"/>
        </svg>
        {stationary}
        {coin('coin-journey__coin--moving', 15.6, 1.6, -11)}
      </div>
    </section>'''
