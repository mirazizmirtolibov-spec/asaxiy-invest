(() => {
  const canvas = document.querySelector('.coin-journey__canvas');
  if (!canvas) return;

  const stage = canvas.querySelector('.coin-journey__stage');
  const coin = stage.querySelector('.coin-journey__coin');
  const resting = [...canvas.querySelectorAll('.coin-journey__resting')];
  const arc = [...resting.slice(0, 3), coin, ...resting.slice(3)];
  const chapters = [...stage.querySelectorAll('.coin-journey__chapter')];
  const reveal = document.querySelector('.rv-phone-reveal-stage');
  const logoVariants = [...document.querySelectorAll('#header .brand-logo')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let arcFrame = 0;
  let arcVisible = false;
  let arcStarted = null;
  let landedAt = null;
  let wasDocked = false;
  let previousScroll;
  let docking = 0;
  const fullTurn = 2 * Math.PI;

  function ease(value) {
    const progress = Math.max(0, Math.min(1, value));
    return progress * progress * (3 - 2 * progress);
  }

  function drawArc(now) {
    arcFrame = 0;
    if (!arcVisible || reducedMotion.matches) return;
    arcStarted ??= now;
    const time = (now - arcStarted) / 1000;
    const impact = landedAt === null ? Infinity : (now - landedAt) / 1000;
    const start = ease(time / .48);

    for (const [index, piece] of arc.entries()) {
      const fromCenter = index - 3;
      const distance = Math.abs(fromCenter);
      const motion = start * (piece === coin ? ease((docking - .76) / .24) : 1);
      const spin = time * fullTurn / 4.7 - fromCenter * .81;
      const drift = time * fullTurn / 9.4 - fromCenter * .62;
      const axis = .69 * Math.sin(drift + .8) + fromCenter * .15;
      // Turn almost edge-on, keeping a narrow silhouette at the ends of each flip.
      const tilt = 84 * Math.sin(spin) * motion;
      const roll = (13 * Math.sin(drift + 1.2) + 7 * Math.sin(spin)) * motion;
      const rippleTime = impact - distance * .075;
      const ripple = rippleTime >= 0 && rippleTime < .8
        ? Math.sin(rippleTime * 14) * Math.exp(-rippleTime * 5) : 0;
      const x = (Math.sin(drift + .5) * 3 * motion + fromCenter * ripple * 1.7);
      const y = (Math.cos(drift) * 6 * motion + ripple * (distance ? 4 : -12));

      piece.style.setProperty('--arc-motion', `translate(${x}px, ${y}px) rotate(${roll}deg) perspective(680px) rotate3d(${Math.cos(axis)}, ${Math.sin(axis)}, 0, ${tilt}deg)`);
    }

    arcFrame = requestAnimationFrame(drawArc);
  }

  function updateArc(visible) {
    if (visible === arcVisible) return;
    arcVisible = visible;
    if (visible) {
      arcFrame = requestAnimationFrame(drawArc);
    } else {
      cancelAnimationFrame(arcFrame);
      arcFrame = 0;
      arcStarted = null;
      landedAt = null;
      for (const piece of arc) piece.style.removeProperty('--arc-motion');
    }
  }

  function draw() {
    frame = 0;
    const animate = !reducedMotion.matches;
    canvas.classList.toggle('is-animated', animate);
    if (!animate) {
      updateArc(false);
      wasDocked = false;
      previousScroll = undefined;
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
    const arcOffset = height * 4.05;
    const dockAt = Math.max(holdEnd + 1, arcOffset - height * .64);
    docking = ease((scroll - holdEnd) / (dockAt - holdEnd));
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
    const arcTop = bounds.top + arcOffset;
    const margin = coin.offsetWidth;
    updateArc(arcTop > -margin && arcTop < innerHeight + margin);
    const docked = scroll >= dockAt;
    if (docked && !wasDocked && scroll > previousScroll && arcVisible) landedAt = performance.now();
    if (!docked) landedAt = null;
    wasDocked = docked;
    previousScroll = scroll;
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
