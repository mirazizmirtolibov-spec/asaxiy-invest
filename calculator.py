CALCULATOR = '''<section class="investment-calculator calc-compact" id="kalkulyator" aria-labelledby="calculator-title"><div class="calc-compact-top"><h2 id="calculator-title">Maqsadingizni<br>raqamlarda ko‘ring</h2><label class="calc-reinvest"><span><strong>Qayta investitsiya qilish</strong></span><input id="calc-reinvest" name="reinvest" form="investment-form" type="checkbox" role="switch" checked><span class="calc-switch" aria-hidden="true"></span></label></div><div class="calc-grid"><form class="calc-form" id="investment-form">
<div class="calc-field"><label for="calc-initial">Boshlang‘ich sarmoya</label><div class="calc-amount-row"><input id="calc-initial" name="initial" type="text" inputmode="numeric" autocomplete="off" value="5 000 000" required aria-describedby="calc-error"><span>so‘m</span></div><div class="calc-presets" aria-label="Boshlang‘ich summani tanlang"><button type="button" data-calc-preset="200000" data-calc-target="calc-initial">200 ming</button><button type="button" data-calc-preset="1000000" data-calc-target="calc-initial">1 mln</button><button type="button" data-calc-preset="5000000" data-calc-target="calc-initial">5 mln</button><button type="button" data-calc-preset="10000000" data-calc-target="calc-initial">10 mln</button><button type="button" data-calc-preset="15000000" data-calc-target="calc-initial">15 mln</button></div></div>
<div class="calc-field"><label for="calc-monthly">Har oylik sarmoya</label><div class="calc-amount-row"><input id="calc-monthly" name="monthly" type="text" inputmode="numeric" autocomplete="off" value="0" required aria-describedby="calc-error"><span>so‘m</span></div><div class="calc-presets" aria-label="Oylik summani tanlang"><button type="button" data-calc-preset="0" data-calc-target="calc-monthly">0</button><button type="button" data-calc-preset="200000" data-calc-target="calc-monthly">200 ming</button><button type="button" data-calc-preset="1000000" data-calc-target="calc-monthly">1 mln</button><button type="button" data-calc-preset="5000000" data-calc-target="calc-monthly">5 mln</button><button type="button" data-calc-preset="10000000" data-calc-target="calc-monthly">10 mln</button></div></div>
<div class="calc-period"><label for="calc-months-number">Sarmoya muddati, oy</label><div class="calc-month-input"><button type="button" class="calc-month-step" data-month-step="-1" aria-label="Muddatni bir oyga kamaytirish">−</button><input id="calc-months-number" type="number" min="1" max="60" step="1" value="12" aria-label="Sarmoya muddati, oy" required><button type="button" class="calc-month-step" data-month-step="1" aria-label="Muddatni bir oyga oshirish">+</button></div><input id="calc-months" name="months" type="range" min="1" max="60" step="1" value="12"><div class="calc-range-labels"><span>1 oy</span><span>5 yil</span></div></div>

<p id="calc-error" class="calc-error" role="alert" hidden></p>
</form><div class="calc-result"><div class="calc-result-head"><span class="calc-result-label">Taxminiy yakuniy miqdor</span><div class="calc-total"><output id="calc-total" for="calc-initial calc-monthly calc-months calc-reinvest">6 050 000</output><span>so‘m</span></div><p id="calc-status" class="calc-status" role="status" aria-live="polite" aria-atomic="true">12 oy davomida · reinvestitsiya bilan</p></div><div class="calc-chart" id="calc-chart" role="img" aria-label="Kiritilgan mablag‘ va taxminiy natija grafigi"></div><div class="calc-chart-labels"><span>Bugun</span><span id="calc-chart-end">12 oy</span></div><div class="calc-breakdown"><div><span><i class="calc-dot calc-dot-capital"></i>Jami kiritilgan</span><strong id="calc-invested">5 000 000 so‘m</strong></div><div><span><i class="calc-dot calc-dot-profit"></i>Taxminiy foyda</span><strong id="calc-profit">+1 050 000 so‘m</strong></div></div><output id="calc-yield" hidden>21%</output><button class="btn rv-black calc-submit" type="submit" form="investment-form">Sarmoyani hisoblash <span aria-hidden="true">↗</span></button></div></div><details class="calc-method"><summary>Taxminiy hisob · 21% yillik ssenariy. Daromad kafolatlanmaydi. <span>Hisoblash shartlari</span></summary><p>Foyda chorak yakunida hisoblanadi, oylik qo‘shimcha oy oxirida kiritiladi. Qayta investitsiya o‘chirilsa, foyda alohida jamlanadi va yakuniy miqdorga qo‘shiladi. Komissiya, soliq va inflyatsiya hisobga olinmagan. Haqiqiy natija faoliyatga bog‘liq.</p></details></section>'''
HOME_CALCULATOR = '''<section class="investment-calculator calc-panel" id="kalkulyator" aria-labelledby="calculator-title">
  <div class="calc-panel-heading">
    <h2 id="calculator-title">Sarmoyangizni<br>hisoblab ko‘ring</h2>
    <label class="calc-panel-reinvest">
      <span>Qayta investitsiya qilish</span>
      <input id="calc-reinvest" name="reinvest" form="investment-form" type="checkbox" role="switch" checked>
      <span class="calc-panel-switch" aria-hidden="true"></span>
    </label>
  </div>
  <div class="calc-panel-layout">
    <form class="calc-panel-inputs" id="investment-form">
      <div>
        <label for="calc-initial">Boshlang‘ich sarmoya</label>
        <div class="calc-panel-input"><input id="calc-initial" name="initial" type="text" inputmode="numeric" autocomplete="off" value="5 000 000" required aria-describedby="calc-error"><span>so‘m</span></div>
      </div>
      <div>
        <label for="calc-monthly">Har oylik sarmoya</label>
        <div class="calc-panel-input"><input id="calc-monthly" name="monthly" type="text" inputmode="numeric" autocomplete="off" value="5 000 000" required aria-describedby="calc-error"><span>so‘m</span></div>
      </div>
      <div>
        <label for="calc-months-number">Sarmoya muddati, oy</label>
        <div class="calc-panel-input"><input id="calc-months-number" name="months" type="number" min="1" max="60" step="1" value="10" required aria-describedby="calc-error"></div>
      </div>
      <p id="calc-error" class="calc-panel-error" role="alert" hidden></p>
      <div class="calc-panel-numbers" aria-live="polite" aria-atomic="true">
        <div><span>Jami kiritilgan:</span><strong id="calc-invested">55 000 000 so‘m</strong></div>
        <div><span>Taxminiy foyda:</span><strong id="calc-profit">—</strong></div>
      </div>
    </form>
    <div class="calc-panel-results">
      <div class="calc-panel-graph">
        <div class="calc-panel-graph-title"><strong>Sarmoya va foyda tarkibi</strong></div>
        <div class="calc-panel-legend"><span>Kiritilgan mablag‘</span><span>Taxminiy foyda</span></div>
        <div class="calc-panel-chart" id="calc-chart" role="img" aria-label="Kiritilgan mablag‘ va taxminiy natija grafigi"></div>
        <div class="calc-panel-ticks" id="calc-chart-ticks" aria-hidden="true"></div>
      </div>
      <a class="calc-panel-cta" href="#ilovani-yuklash">Sarmoya kiritish</a>
    </div>
  </div>
  <details class="calc-panel-method"><summary>Taxminiy hisob · 21% yillik ssenariy. Daromad kafolatlanmaydi.</summary><p>Foyda chorak yakunida hisoblanadi, oylik qo‘shimcha oy oxirida kiritiladi. Qayta investitsiya o‘chirilsa, foyda alohida jamlanadi. Komissiya, soliq va inflyatsiya hisobga olinmagan. Haqiqiy natija faoliyatga bog‘liq.</p></details>
</section>'''
