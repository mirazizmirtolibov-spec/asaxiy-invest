def render_coin_journey():
    return '''
    <section class="coin-journey" aria-label="Sarmoya aylanishi animatsiyasi">
      <div class="coin-journey__canvas" aria-hidden="true">
        <svg class="coin-journey__guide" viewBox="0 0 1000 1000" focusable="false">
          <path class="coin-journey__path" d="M156 16 C122 56 130 108 225 123 C438 138 838 136 845 240 C851 345 142 252 130 353 C119 441 864 408 864 529 C864 613 153 545 153 623 C153 776 770 696 770 796 C770 847 613 856 525 875"/>
          <defs>
            <clipPath id="coin-arc-empty-slot" clipPathUnits="objectBoundingBox">
              <path clip-rule="evenodd" d="M0 0H1V1H0Z M.560 .139 C.651 .137 .721 .243 .726 .385 C.674 .413 .626 .479 .609 .618 C.532 .656 .453 .608 .415 .508 C.377 .409 .394 .290 .443 .213 C.475 .163 .514 .141 .560 .139Z"/>
            </clipPath>
          </defs>
        </svg>
        <img class="coin-journey__arc" src="/assets/coin-arc-original.png" alt="" width="1536" height="1024">
        <img class="coin-journey__coin" src="/assets/coin-single-original.png" alt="" width="1024" height="1024">
      </div>
    </section>'''
