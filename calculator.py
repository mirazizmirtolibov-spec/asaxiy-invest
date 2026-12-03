CALCULATOR = '''<section class="investment-calculator calc-compact" id="kalkulyator" aria-labelledby="calculator-title"><div class="calc-compact-top"><h2 id="calculator-title">Maqsadingizni<br>raqamlarda ko‘ring</h2><label class="calc-reinvest"><span><strong>Qayta investitsiya qilish</strong></span><input id="calc-reinvest" name="reinvest" form="investment-form" type="checkbox" role="switch" checked><span class="calc-switch" aria-hidden="true"></span></label></div><div class="calc-grid"><form class="calc-form" id="investment-form">
<div class="calc-field"><label for="calc-initial">Boshlang‘ich sarmoya</label><div class="calc-amount-row"><input id="calc-initial" name="initial" type="text" inputmode="numeric" autocomplete="off" value="5 000 000" required aria-describedby="calc-error"><span>so‘m</span></div><div class="calc-presets" aria-label="Boshlang‘ich summani tanlang"><button type="button" data-calc-preset="200000" data-calc-target="calc-initial">200 ming</button><button type="button" data-calc-preset="1000000" data-calc-target="calc-initial">1 mln</button><button type="button" data-calc-preset="5000000" data-calc-target="calc-initial">5 mln</button><button type="button" data-calc-preset="10000000" data-calc-target="calc-initial">10 mln</button><button type="button" data-calc-preset="15000000" data-calc-target="calc-initial">15 mln</button></div></div>
<div class="calc-field"><label for="calc-monthly">Har oylik sarmoya</label><div class="calc-amount-row"><input id="calc-monthly" name="monthly" type="text" inputmode="numeric" autocomplete="off" value="0" required aria-describedby="calc-error"><span>so‘m</span></div><div class="calc-presets" aria-label="Oylik summani tanlang"><button type="button" data-calc-preset="0" data-calc-target="calc-monthly">0</button><button type="button" data-calc-preset="200000" data-calc-target="calc-monthly">200 ming</button><button type="button" data-calc-preset="1000000" data-calc-target="calc-monthly">1 mln</button><button type="button" data-calc-preset="5000000" data-calc-target="calc-monthly">5 mln</button><button type="button" data-calc-preset="10000000" data-calc-target="calc-monthly">10 mln</button></div></div>
<div class="calc-period"><label for="calc-months-number">Sarmoya muddati, oy</label><div class="calc-month-input"><button type="button" class="calc-month-step" data-month-step="-1" aria-label="Muddatni bir oyga kamaytirish">−</button><input id="calc-months-number" type="number" min="1" max="60" step="1" value="12" aria-label="Sarmoya muddati, oy" required><button type="button" class="calc-month-step" data-month-step="1" aria-label="Muddatni bir oyga oshirish">+</button></div><input id="calc-months" name="months" type="range" min="1" max="60" step="1" value="12"><div class="calc-range-labels"><span>1 oy</span><span>5 yil</span></div></div>

<p id="calc-error" class="calc-error" role="alert" hidden></p>
</form><div class="calc-result"><div class="calc-result-head"><span class="calc-result-label">Taxminiy yakuniy miqdor</span><div class="calc-total"><output id="calc-total" for="calc-initial calc-monthly calc-months calc-reinvest">6 050 000</output><span>so‘m</span></div><p id="calc-status" class="calc-status" role="status" aria-live="polite" aria-atomic="true">12 oy davomida · reinvestitsiya bilan</p></div><div class="calc-chart" id="calc-chart" role="img" aria-label="Kiritilgan mablag‘ va taxminiy natija grafigi"></div><div class="calc-chart-labels"><span>Bugun</span><span id="calc-chart-end">12 oy</span></div><div class="calc-breakdown"><div><span><i class="calc-dot calc-dot-capital"></i>Jami kiritilgan</span><strong id="calc-invested">5 000 000 so‘m</strong></div><div><span><i class="calc-dot calc-dot-profit"></i>Taxminiy foyda</span><strong id="calc-profit">+1 050 000 so‘m</strong></div></div><output id="calc-yield" hidden>21%</output><button class="btn rv-black calc-submit" type="submit" form="investment-form">Sarmoyani hisoblash <span aria-hidden="true">↗</span></button></div></div><p class="calc-method">Ko‘rsatilgan natija taxminiy hisoblanadi va kafolatlangan daromad emas. Haqiqiy foyda qiymati davr yakunlari bo‘yicha aniqlanadi.</p></section>'''
HOME_CALCULATOR = '''<section class="investment-calculator calc-panel" id="kalkulyator" aria-labelledby="calculator-title">
  <h2 class="calc-panel-heading" id="calculator-title">Sarmoyangizni hisoblab ko‘ring</h2>
  <div class="calc-panel-layout">
    <form class="calc-panel-inputs" id="investment-form">
      <label class="calc-panel-field" for="calc-initial">
        <span class="calc-panel-field-name" id="calc-initial-label">Boshlang‘ich sarmoya</span>
        <span class="calc-panel-input"><input id="calc-initial" name="initial" type="text" inputmode="numeric" autocomplete="off" value="5 000 000" placeholder="5 000 000" required aria-labelledby="calc-initial-label" aria-describedby="calc-initial-unit calc-error"><span id="calc-initial-unit">so‘m</span></span>
      </label>
      <label class="calc-panel-field" for="calc-monthly">
        <span class="calc-panel-field-name" id="calc-monthly-label">Har oylik sarmoya</span>
        <span class="calc-panel-input"><input id="calc-monthly" name="monthly" type="text" inputmode="numeric" autocomplete="off" value="5 000 000" placeholder="5 000 000" required aria-labelledby="calc-monthly-label" aria-describedby="calc-monthly-unit calc-error"><span id="calc-monthly-unit">so‘m</span></span>
      </label>
      <label class="calc-panel-field" for="calc-months-number">
        <span class="calc-panel-field-name" id="calc-period-label">Sarmoya muddati</span>
        <span class="calc-panel-input"><input id="calc-months-number" name="months" type="number" min="1" max="60" step="1" value="12" placeholder="12" required aria-labelledby="calc-period-label" aria-describedby="calc-period-unit calc-error"><span id="calc-period-unit">oy</span></span>
      </label>
      <p id="calc-error" class="calc-panel-error" role="alert" hidden></p>
      <div class="calc-panel-numbers" aria-live="polite" aria-atomic="true">
        <div><span>Jami kiritilgan:</span><strong id="calc-invested">65 000 000 so‘m</strong></div>
        <div><span>Taxminiy foyda:</span><strong id="calc-profit">—</strong></div>
      </div>
      <p class="calc-panel-method">Ko‘rsatilgan natija taxminiy hisoblanadi va kafolatlangan daromad emas. Haqiqiy foyda qiymati davr yakunlari bo‘yicha aniqlanadi. <span id="calc-graph-scale">Grafikda foyda qatlami kattalashtirilgan.</span></p>
    </form>
    <div class="calc-panel-results">
      <div class="calc-panel-graph">
        <div class="calc-panel-graph-head">
          <div class="calc-panel-legend"><span>Kiritilgan mablag‘</span><span>Taxminiy foyda</span></div>
          <label class="calc-panel-reinvest">
            <span>Qayta investitsiya qilish</span>
            <input id="calc-reinvest" name="reinvest" form="investment-form" type="checkbox" role="switch" checked>
            <span class="calc-panel-switch" aria-hidden="true"></span>
          </label>
        </div>
        <div class="calc-panel-plot">
          <div class="calc-panel-chart" id="calc-chart" role="img" aria-label="Kiritilgan mablag‘ va taxminiy natija grafigi" aria-describedby="calc-graph-scale"></div>
          <div class="calc-panel-ticks" id="calc-chart-ticks" aria-hidden="true"></div>
        </div>
      </div>
      <a class="calc-panel-cta" href="#ilovani-yuklash">Sarmoya kiritish</a>
    </div>
  </div>
</section>'''
