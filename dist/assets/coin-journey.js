(() => {
  const canvas = document.querySelector('.coin-journey__canvas');
  if (!canvas) return;

  const stage = canvas.querySelector('.coin-journey__stage');
  const coin = stage.querySelector('.coin-journey__coin');
  const copy = stage.querySelector('.coin-journey__copy');
  const resting = [...canvas.querySelectorAll('.coin-journey__resting')];
  const arc = [...resting.slice(0, 3), coin, ...resting.slice(3)];
  const chapters = [...stage.querySelectorAll('.coin-journey__chapter')];
  const reveal = document.querySelector('.rv-phone-reveal-stage');
  const logoVariants = [...document.querySelectorAll('#header .brand-logo')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const shortScreen = matchMedia('(max-width: 800px) and (max-height: 520px)');
  let frame = 0;
  let geometryDirty = true;
  let maxCopyHeight = 0;
  let arcFrame = 0;
  let orbit = null;
  let orbitStarted = null;
  let mobileDockY;
  let lastMobileFrame;
  const styleCache = new WeakMap();
  const fullTurn = 2 * Math.PI;

  function ease(value) {
    const progress = Math.max(0, Math.min(1, value));
    return progress * progress * (3 - 2 * progress);
  }

  function drawArc(now) {
    arcFrame = 0;
    if (!orbit || reducedMotion.matches || document.hidden) return;
    orbitStarted ??= now;
    const time = (now - orbitStarted) / 1000;
    const { radiusX, radiusY, lift, slots, blend } = orbit;
    const motion = ease(time / 1.15) * blend;
    const revolution = time * fullTurn / 9.4;

    for (const [index, piece] of arc.entries()) {
      const angle = revolution + (index - 3) * fullTurn / arc.length;
      const [slotX, slotY] = slots[index];
      const x = (Math.sin(angle) * radiusX - slotX) * motion;
      const y = (-lift - radiusY * Math.cos(angle) - slotY) * motion;
      piece.style.setProperty('--orbit-offset', `translate(${x}px, ${y}px)`);

      const turn = time * 360 / 4.7 + (index - 3) * 24;
      // Fade the orientation back to the front face before handing the coin back to scroll.
      const nearestTurn = turn - 360 * Math.round(turn / 360);
      const rotation = turn - nearestTurn * (1 - motion);
      const lean = 23 * Math.sin(angle + .3) * motion;
      piece.style.setProperty('--coin-turn', `rotateZ(${lean}deg) rotateY(${rotation}deg) rotateX(${lean * .8}deg)`);
    }

    arcFrame = requestAnimationFrame(drawArc);
  }

  function clearArc() {
    if (!orbit) return;
    orbit = null;
    orbitStarted = null;
    cancelAnimationFrame(arcFrame);
    arcFrame = 0;
    canvas.classList.remove('is-orbiting');
    for (const piece of arc) {
      piece.style.removeProperty('--orbit-offset');
      piece.style.removeProperty('--coin-turn');
    }
  }

  function writeStyle(element, name, value, mobile) {
    if (mobile) {
      let previous = styleCache.get(element);
      if (!previous) styleCache.set(element, previous = new Map());
      if (previous.get(name) === value) return;
      previous.set(name, value);
    }
    element.style.setProperty(name, value);
  }

  function setReadingLayer(holding, mobile) {
    const parent = holding && mobile ? canvas : stage;
    // On phones keep fixed layers outside the sticky stage's scroll layer.
    if (coin.parentNode !== parent) parent.append(coin, copy);
    coin.classList.toggle('is-viewport-pinned', holding);
    canvas.classList.toggle('is-reading', holding);
  }

  function draw(now = performance.now()) {
    frame = 0;
    // A tall paragraph must fit below the coin at the visitor's text size.
    if (geometryDirty) {
      maxCopyHeight = Math.max(...chapters.map(chapter => chapter.offsetHeight));
      geometryDirty = false;
    }
    const mobile = innerWidth <= 800;
    const animate = !reducedMotion.matches && (!mobile ||
      (!shortScreen.matches && maxCopyHeight < innerHeight * .58));
    canvas.classList.toggle('is-animated', animate);
    if (!animate) {
      setReadingLayer(false, mobile);
      mobileDockY = undefined;
      styleCache.delete(coin);
      clearArc();
      for (const name of ['--coin-x', '--coin-y', '--coin-scale']) coin.style.removeProperty(name);
      return;
    }

    const bounds = canvas.getBoundingClientRect();
    if (mobile && (bounds.top > innerHeight * 1.8 || bounds.bottom < 0)) {
      setReadingLayer(false, mobile);
      mobileDockY = undefined;
      clearArc();
      return;
    }
    const height = stage.offsetHeight;
    // Derive sticky position from the same scroll sample as the scene.
    const stageTop = mobile
      ? Math.min(Math.max(0, bounds.top), bounds.bottom - height)
      : stage.getBoundingClientRect().top;
    const scroll = -bounds.top;
    const arrivalLead = height * .16;
    const entrance = ease((scroll + height * .72) / (height * .56));
    const chapterDistance = height * .55;
    const holdEnd = chapterDistance * (chapters.length + (mobile ? .035 : 0));
    // Keep the coin anchored to its sticky stage while any chapter is visible.
    const holding = scroll >= 0 && scroll <= holdEnd;
    const arcOffset = height * 4.05;
    const dockAt = Math.max(holdEnd + 1, arcOffset - height * .64);
    const docking = ease((scroll - holdEnd) / (dockAt - holdEnd));
    // Resolve the regular width against the canvas, even while fixed to the viewport.
    const coinWidth = Math.min(bounds.width * .19, 248);
    const baseShowcaseScale = innerWidth <= 680 ? 1.46 : 1.58;
    const showcaseScale = baseShowcaseScale * (mobile ? 2 : 1);
    const revealScale = .78;
    const visibleLogo = mobile ? null : logoVariants.find(logo => logo.getClientRects().length);
    const logoLeft = visibleLogo?.getBoundingClientRect().left ?? bounds.left;
    // The visible metal spans about 89% of the original square PNG.
    const showcaseX = innerWidth <= 800 ? bounds.width * .5
      : logoLeft - bounds.left + coinWidth * showcaseScale * .89 / 2;
    const startX = bounds.width * .156;
    const entryX = mobile ? showcaseX : startX + (showcaseX - startX) * entrance;
    const arcX = bounds.width / 2;
    const arcY = bounds.top + arcOffset - stageTop;
    const arcTop = bounds.top + arcOffset;
    const radiusX = Math.min(bounds.width * .34, 420);
    const margin = coinWidth / 2;
    const radiusY = Math.min(radiusX * .68, height * .20);
    const lift = radiusY * .36 + Math.min(height * .045, margin * .38);
    if ((docking === 1 || (orbit && docking > .90))
      && arcTop - lift + radiusY > -margin && arcTop - lift - radiusY < innerHeight + margin) {
      const slots = (mobile ? orbit?.slots : null) ?? arc.map(piece => piece === coin
        ? [0, 0]
        : [piece.offsetLeft - arcX, piece.offsetTop - arcOffset]);
      orbit = { radiusX, radiusY, lift, slots, blend: ease((docking - .90) / .10) };
      canvas.classList.add('is-orbiting');
      if (!arcFrame) arcFrame = requestAnimationFrame(drawArc);
    } else {
      clearArc();
    }
    const entryScale = mobile ? baseShowcaseScale : revealScale;
    const scale = entryScale + (showcaseScale - entryScale) * entrance;
    const revealCopy = Number(reveal?.style.getPropertyValue('--reveal-copy-opacity') || 0);
    const peek = ease((revealCopy - .38) / .60);
    const startDiameter = coinWidth * revealScale * .89;
    const parkedOffset = startDiameter * .30;
    const revealBottom = mobile ? bounds.top : (reveal?.getBoundingClientRect().bottom ?? bounds.top);
    const parkedY = Math.min(bounds.top + parkedOffset, revealBottom + startDiameter * (.55 - .25 * peek));
    const showcaseY = height * (innerWidth <= 800 ? .27 : .52);
    // On mobile, native sticky scrolling handles the entrance and pinning.
    // Avoid counter-moving the coin against the browser's scroll layer.
    const entryY = mobile ? showcaseY
      : parkedY - stageTop + (showcaseY - parkedOffset - arrivalLead) * entrance
        + Math.max(0, scroll + arrivalLead);

    const targetY = holding ? showcaseY : entryY + (arcY - entryY) * docking;
    let positionY = targetY;
    if (mobile) {
      const elapsed = Math.min(32, now - (lastMobileFrame ?? now - 16.67));
      lastMobileFrame = now;
      // Filter small scroll steps during the drop. Snap to the shared orbit
      // origin at docking so the rotating group has one consistent geometry.
      if (mobileDockY === undefined || docking === 0 || docking === 1 ||
          Math.abs(targetY - mobileDockY) > height * .22) {
        mobileDockY = targetY;
      } else {
        mobileDockY += (targetY - mobileDockY) * (1 - Math.exp(-elapsed / 24));
      }
      if (Math.abs(targetY - mobileDockY) > .25) requestDraw();
      else mobileDockY = targetY;
      positionY = mobileDockY;
    } else {
      mobileDockY = undefined;
    }
    const positionX = holding ? showcaseX : entryX + (arcX - entryX) * docking;
    const positionScale = holding ? showcaseScale : scale + (1 - scale) * docking;
    writeStyle(coin, '--coin-x', positionX + 'px', true);
    writeStyle(coin, '--coin-y', positionY + 'px', true);
    writeStyle(coin, '--coin-scale', positionScale, true);
    if (holding) {
      writeStyle(coin, '--coin-pin-x', bounds.left + showcaseX + 'px', true);
      writeStyle(coin, '--coin-pin-y', showcaseY + 'px', true);
      writeStyle(coin, '--coin-pin-width', coinWidth + 'px', true);
    }
    if (holding) {
      writeStyle(canvas, '--copy-pin-left', bounds.left + bounds.width * (mobile ? .04 : .49) + 'px', true);
      writeStyle(canvas, '--copy-pin-width', bounds.width * (mobile ? .92 : .46) + 'px', true);
      writeStyle(canvas, '--copy-pin-top', height * (mobile ? .61 : .52) + 'px', true);
    }
    setReadingLayer(holding, mobile);

    for (const [index, chapter] of chapters.entries()) {
      const progress = (scroll - chapterDistance * index) / chapterDistance;
      // Brief overlap keeps the mobile handoff from fading through an empty frame.
      const fadeIn = mobile
        ? ease((progress + (index === 0 ? 0 : .035)) / (index === 0 ? .16 : .12))
        : ease(progress / (index === 0 ? .30 : .22));
      const fadeOut = mobile
        ? ease((progress - .915) / .12)
        : ease((progress - .78) / .22);
      writeStyle(chapter, '--chapter-opacity', fadeIn * (1 - fadeOut), true);
    }
  }

  function requestDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  addEventListener('scroll', requestDraw, { passive: true });
  function refreshGeometry() {
    geometryDirty = true;
    if (orbit) orbit.slots = null;
    requestDraw();
  }
  addEventListener('resize', refreshGeometry);
  reducedMotion.addEventListener('change', requestDraw);
  shortScreen.addEventListener('change', requestDraw);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(arcFrame); arcFrame = 0; }
    else requestDraw();
  });
  document.fonts?.ready.then(refreshGeometry);
  draw();
  // Apply the deep link after the browser restores its scroll position.
  addEventListener('pageshow', event => {
    if (event.persisted || location.hash !== '#coin-landing') return;
    requestAnimationFrame(() => document.getElementById('coin-landing')?.scrollIntoView({ behavior: 'instant' }));
  });
})();
