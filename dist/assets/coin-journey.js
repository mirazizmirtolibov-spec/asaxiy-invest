(() => {
  const canvas = document.querySelector('.coin-journey__canvas');
  if (!canvas) return;

  const stage = canvas.querySelector('.coin-journey__stage');
  const coin = stage.querySelector('.coin-journey__coin');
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
      for (const name of ['--coin-x', '--coin-y', '--coin-scale']) coin.style.removeProperty(name);
      return;
    }

    const bounds = canvas.getBoundingClientRect();
    const stageBounds = stage.getBoundingClientRect();
    const height = stageBounds.height;
    const scroll = -bounds.top;
    const entrance = ease((scroll + height * .82) / (height * .82));
    // Hold on the left while the future copy is read, then join the arc.
    const holdEnd = height * .48;
    const arcOffset = bounds.height * .875;
    const dockAt = Math.max(holdEnd + 1, arcOffset - height * .64);
    const docking = ease((scroll - holdEnd) / (dockAt - holdEnd));
    const showcaseScale = 1.24;
    const visibleLogo = logoVariants.find(logo => logo.getClientRects().length);
    const logoLeft = visibleLogo?.getBoundingClientRect().left ?? bounds.left;
    // The visible metal spans about 89% of the original square PNG.
    const showcaseX = logoLeft - bounds.left + coin.offsetWidth * showcaseScale * .89 / 2;
    const startX = bounds.width * .156;
    const entryX = startX + (showcaseX - startX) * entrance;
    const arcX = bounds.width / 2;
    const arcY = bounds.top + arcOffset - stageBounds.top;
    const scale = showcaseScale * (.5 + .5 * entrance);
    const revealCopy = Number(reveal?.style.getPropertyValue('--reveal-copy-opacity') || 0);
    const peek = ease((revealCopy - .38) / .60);
    const startDiameter = coin.offsetWidth * showcaseScale * .5 * .89;
    const parkedOffset = startDiameter * .30;
    const revealBottom = reveal?.getBoundingClientRect().bottom ?? bounds.top;
    const parkedY = Math.min(bounds.top + parkedOffset, revealBottom + startDiameter * (.55 - .25 * peek));
    const entryY = parkedY - stageBounds.top + (height * .52 - parkedOffset) * entrance
      + Math.max(0, scroll);

    coin.style.setProperty('--coin-x', entryX + (arcX - entryX) * docking + 'px');
    coin.style.setProperty('--coin-y', entryY + (arcY - entryY) * docking + 'px');
    coin.style.setProperty('--coin-scale', scale + (1 - scale) * docking);
  }

  function requestDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  addEventListener('scroll', requestDraw, { passive: true });
  addEventListener('resize', requestDraw);
  reducedMotion.addEventListener('change', requestDraw);
  draw();
})();
