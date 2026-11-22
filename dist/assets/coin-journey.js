(() => {
  const canvas = document.querySelector('.coin-journey__canvas');
  if (!canvas) return;

  const stage = canvas.querySelector('.coin-journey__stage');
  const coin = stage.querySelector('.coin-journey__coin');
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
    const entrance = ease((scroll + height * .53) / (height * .53));
    // Hold on the left while the future copy is read, then join the arc.
    const holdEnd = height * .48;
    const arcOffset = bounds.height * .875;
    const dockAt = Math.max(holdEnd + 1, arcOffset - height * .64);
    const docking = ease((scroll - holdEnd) / (dockAt - holdEnd));
    const showcaseScale = 1.24;
    const leftMargin = Math.max(innerWidth * .12, coin.offsetWidth * showcaseScale / 2 + 16);
    const showcaseX = leftMargin - bounds.left;
    const startX = -coin.offsetWidth / 2 - bounds.left;
    const entryX = startX + (showcaseX - startX) * entrance;
    const arcX = bounds.width / 2;
    const arcY = bounds.top + arcOffset - stageBounds.top;
    const showcaseY = Math.max(stageBounds.top, 0) - stageBounds.top + height * .52;
    const scale = showcaseScale * (.5 + .5 * entrance);

    coin.style.setProperty('--coin-x', entryX + (arcX - entryX) * docking + 'px');
    coin.style.setProperty('--coin-y', showcaseY + (arcY - showcaseY) * docking + 'px');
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
