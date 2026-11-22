(() => {
  const canvas = document.querySelector('.coin-journey__canvas');
  if (!canvas) return;

  const path = canvas.querySelector('path');
  const coin = canvas.querySelector('.coin-journey__coin--moving');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const length = path.getTotalLength();
  const start = path.getPointAtLength(0);
  const end = path.getPointAtLength(length);
  const rollAt = x => (x - start.x) * 360 / 660 - 11;
  const finalRoll = Math.round(rollAt(end.x) / 360) * 360;
  const samples = Array.from({ length: 401 }, (_, i) => path.getPointAtLength(length * i / 400));
  let position;
  let frame = 0;

  // Match the coin's vertical progress to scroll, even on the long sideways turns.
  function pointAtHeight(y) {
    let low = 0;
    let high = samples.length - 1;
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (samples[middle].y < y) low = middle;
      else high = middle;
    }
    const a = samples[low];
    const b = samples[high];
    const fraction = Math.max(0, Math.min(1, (y - a.y) / (b.y - a.y || 1)));
    return { x: a.x + (b.x - a.x) * fraction, y };
  }

  function draw() {
    frame = 0;
    const rect = canvas.getBoundingClientRect();
    const scrollYOnCanvas = (innerHeight * .66 - rect.top) / rect.height * 1000;
    const target = reducedMotion.matches ? end.y : Math.max(start.y, Math.min(end.y, scrollYOnCanvas));
    position ??= target;
    position += (target - position) * .23;
    if (Math.abs(target - position) < .2 || reducedMotion.matches) position = target;

    const point = pointAtHeight(position);
    const roll = rollAt(point.x);
    const dock = Math.max(0, (position - (end.y - 28)) / 28);
    const blend = dock * dock * (3 - 2 * dock);
    coin.style.setProperty('--coin-x', point.x / 10 + '%');
    coin.style.setProperty('--coin-y', point.y / 10 + '%');
    coin.style.setProperty('--coin-angle', roll + (finalRoll - roll) * blend + 'deg');
    coin.style.setProperty('--coin-yaw', ((point.x - start.x) * .49) * (1 - blend) + 'deg');
    coin.style.setProperty('--coin-pitch', (-7 + Math.sin(position / 85) * 11 * (1 - blend)) + 'deg');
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
