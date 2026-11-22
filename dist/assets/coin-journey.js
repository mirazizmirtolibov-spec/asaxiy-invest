(() => {
  const canvas = document.querySelector('.coin-journey__canvas');
  if (!canvas) return;

  const path = canvas.querySelector('.coin-journey__path');
  const coin = canvas.querySelector('.coin-journey__coin');
  const revealStage = document.querySelector('.rv-phone-reveal-stage');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const length = path.getTotalLength();
  const start = path.getPointAtLength(0);
  const end = path.getPointAtLength(length);
  let position;
  let frame = 0;
  let previousTime;
  const clamp = value => Math.max(0, Math.min(1, value));

  function draw(time = performance.now()) {
    frame = 0;
    const rect = canvas.getBoundingClientRect();
    const diameter = coin.offsetWidth * .89; // The original PNG has transparent padding.
    const routeStart = rect.top + start.y / 1000 * rect.height;
    const startLine = innerHeight - diameter * .25;
    const travel = (end.y - start.y) / 1000 * rect.height + startLine - innerHeight * .66;
    const target = reducedMotion.matches ? 1 : clamp((startLine - routeStart) / travel);
    position ??= target;
    const dt = Math.min(34, time - (previousTime ?? time - 16));
    previousTime = time;
    position += (target - position) * (1 - Math.exp(-dt / 185));
    if (Math.abs(target - position) < .0003 || reducedMotion.matches) position = target;

    const point = path.getPointAtLength(length * position);
    const revealOpacity = Number(revealStage?.style.getPropertyValue('--reveal-copy-opacity') || 0);
    const entrance = clamp((revealOpacity - .38) / .60);
    const rise = entrance * entrance * (3 - 2 * entrance);
    const entryY = (innerHeight + diameter * (.55 - rise * .25) - rect.top) / rect.height * 1000;
    const vertical = position === 0 ? Math.min(point.y, entryY) : point.y;
    const settle = clamp((position - .83) / .17);
    const upright = settle * settle * (3 - 2 * settle);
    const roll = (point.x - start.x) * .22 * (1 - upright);
    coin.style.setProperty('--coin-x', point.x / 10 + '%');
    coin.style.setProperty('--coin-y', vertical / 10 + '%');
    coin.style.setProperty('--coin-angle', roll + 'deg');
    if (position !== target) requestDraw();
  }

  function requestDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  addEventListener('scroll', requestDraw, { passive: true });
  addEventListener('resize', requestDraw);
  reducedMotion.addEventListener('change', requestDraw);
  draw();
})();
