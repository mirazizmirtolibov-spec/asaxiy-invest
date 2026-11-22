(() => {
  const canvas = document.querySelector('.coin-journey__canvas');
  if (!canvas) return;

  const stage = canvas.querySelector('.coin-journey__stage');
  const coin = stage.querySelector('.coin-journey__coin');
  const chapters = [...stage.querySelectorAll('.coin-journey__chapter')];
  const reveal = document.querySelector('.rv-phone-reveal-stage');
  const logoVariants = [...document.querySelectorAll('#header .brand-logo')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;

  function ease(value) {
    const progress = Math.max(0, Math.min(1, value));
    return progress * progress * (3 - 2 * progress);
  }

  function draw() {
    frame = 0;
    const animate = !reducedMotion.matches;
    canvas.classList.toggle('is-animated', animate);
    if (!animate) {
      for (const name of ['--coin-x', '--coin-y', '--coin-scale', '--coin-float']) coin.style.removeProperty(name);
      return;
    }

    const bounds = canvas.getBoundingClientRect();
    const stageBounds = stage.getBoundingClientRect();
    const height = stageBounds.height;
    const scroll = -bounds.top;
    const arrivalLead = height * .16;
    const entrance = ease((scroll + height * .72) / (height * .56));
    const chapterDistance = height * .55;
    const holdEnd = chapterDistance * chapters.length;
    const arcOffset = bounds.height * .875;
    const dockAt = Math.max(holdEnd + 1, arcOffset - height * .64);
    const docking = ease((scroll - holdEnd) / (dockAt - holdEnd));
    const showcaseScale = innerWidth <= 680 ? 1.46 : 1.58;
    const revealScale = .78;
    const visibleLogo = logoVariants.find(logo => logo.getClientRects().length);
    const logoLeft = visibleLogo?.getBoundingClientRect().left ?? bounds.left;
    // The visible metal spans about 89% of the original square PNG.
    const showcaseX = logoLeft - bounds.left + coin.offsetWidth * showcaseScale * .89 / 2;
    const startX = bounds.width * .156;
    const entryX = startX + (showcaseX - startX) * entrance;
    const arcX = bounds.width / 2;
    const arcY = bounds.top + arcOffset - stageBounds.top;
    const scale = revealScale + (showcaseScale - revealScale) * entrance;
    const revealCopy = Number(reveal?.style.getPropertyValue('--reveal-copy-opacity') || 0);
    const peek = ease((revealCopy - .38) / .60);
    const startDiameter = coin.offsetWidth * revealScale * .89;
    const parkedOffset = startDiameter * .30;
    const revealBottom = reveal?.getBoundingClientRect().bottom ?? bounds.top;
    const parkedY = Math.min(bounds.top + parkedOffset, revealBottom + startDiameter * (.55 - .25 * peek));
    const showcaseY = height * (innerWidth <= 680 ? .28 : .52);
    const entryY = parkedY - stageBounds.top + (showcaseY - parkedOffset - arrivalLead) * entrance
      + Math.max(0, scroll + arrivalLead);

    coin.style.setProperty('--coin-x', entryX + (arcX - entryX) * docking + 'px');
    coin.style.setProperty('--coin-y', entryY + (arcY - entryY) * docking + 'px');
    coin.style.setProperty('--coin-scale', scale + (1 - scale) * docking);
    const floatIn = ease(scroll / (height * .22));
    const floatOut = ease((holdEnd - scroll) / (height * .22));
    coin.style.setProperty('--coin-float', 4 * floatIn * floatOut + 'px');

    for (const [index, chapter] of chapters.entries()) {
      const progress = (scroll - chapterDistance * index) / chapterDistance;
      const fadeIn = ease(progress / (index === 0 ? .30 : .22));
      const fadeOut = ease((progress - .78) / .22);
      chapter.style.setProperty('--chapter-opacity', fadeIn * (1 - fadeOut));
      if (index === 0) {
        chapter.style.setProperty('--chapter-shift-x', (1 - fadeIn) * Math.min(200, innerWidth * .14) + 'px');
        chapter.style.setProperty('--chapter-shift', -fadeOut * 22 + 'px');
      } else {
        chapter.style.setProperty('--chapter-shift', (1 - fadeIn - fadeOut) * 22 + 'px');
      }
    }
  }

  function requestDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  addEventListener('scroll', requestDraw, { passive: true });
  addEventListener('resize', requestDraw);
  reducedMotion.addEventListener('change', requestDraw);
  draw();
})();
