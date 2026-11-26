(() => {
  const canvas = document.querySelector('.coin-journey__canvas');
  if (!canvas) return;

  const stage = canvas.querySelector('.coin-journey__stage');
  const coin = stage.querySelector('.coin-journey__coin');
  const copy = stage.querySelector('.coin-journey__copy');
  const resting = [...canvas.querySelectorAll('.coin-journey__resting')];
  const desktopWheelCount = 26;
  const mobileWheelCount = 11;
  const desktopWheelSpeed = .15;
  const mobileWheelSpeed = .22;
  const wheel = document.createElement('div');
  wheel.className = 'coin-journey__wheel';
  wheel.setAttribute('aria-hidden', 'true');
  const wheelCoins = Array.from({length: desktopWheelCount - 1}, () => {
    const face = resting[0].querySelector('img').cloneNode();
    wheel.append(face);
    return face;
  });
  const transferLayer = document.createElement('div');
  transferLayer.className = 'coin-journey__transfer';
  stage.append(transferLayer);
  const joinedCoin = wheelCoins[0].cloneNode();
  wheel.append(joinedCoin);
  canvas.append(wheel);
  const storyCards = [...document.querySelectorAll('.rv-stories .rv-story')];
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
  let gapSlot = null;
  let previousDocking = 0;

  function ease(value) {
    const progress = Math.max(0, Math.min(1, value));
    return progress * progress * (3 - 2 * progress);
  }

  function wheelPoint(index, phase, radius, wheelPitch) {
    const raw = index * wheelPitch + phase;
    const trackPhase = Math.atan2(Math.sin(raw), Math.cos(raw));
    // Linear horizontal travel prevents perspective compression near the edges.
    const x = trackPhase * radius;
    return {
      x,
      y: .26 * x * x / radius,
      tilt: Math.atan(x / radius) * 43,
      front: Math.abs(trackPhase) < Math.PI / 2
    };
  }

  function drawArc(now) {
    arcFrame = 0;
    if (!orbit || reducedMotion.matches || document.hidden) return;
    orbitStarted ??= now;
    const {radius, docking, width, wheelCount, wheelSpeed} = orbit;
    const wheelPitch = 2 * Math.PI / wheelCount;
    const phase = wheelPitch * .25 - (now - orbitStarted) / 1000 * wheelSpeed;
    if (gapSlot !== null && gapSlot >= wheelCount) gapSlot = null;
    if (docking === 0) gapSlot = null;
    const lifting = previousDocking === 1 && docking < 1;
    if (docking > 0 && (gapSlot === null || lifting)) {
      // A fully populated wheel has interchangeable coins. On reverse,
      // hand off the crest slot to the lifting coin without moving the other slots.
      gapSlot = ((Math.round(-phase / wheelPitch) % wheelCount) + wheelCount) % wheelCount;
    }
    previousDocking = docking;
    function paintWheelCoin(piece, p) {
      piece.style.visibility = p.front ? 'visible' : 'hidden';
      if (!p.front) return;
      piece.style.transform = `translate3d(${width / 2 + p.x}px,${p.y}px,0) translate(-50%,-50%) rotate(${p.tilt}deg)`;
      piece.style.zIndex = String(Math.round(100 - Math.abs(p.tilt)));
    }
    wheelCoins.forEach((piece, index) => {
      if (index >= wheelCount - 1) {
        piece.style.visibility = 'hidden';
        return;
      }
      // Slots stay one pitch apart throughout the handoff.
      const slot = index + (gapSlot !== null && index >= gapSlot ? 1 : 0);
      paintWheelCoin(piece, wheelPoint(slot, phase, radius, wheelPitch));
    });
    if (gapSlot !== null) {
      const p = wheelPoint(gapSlot, phase, radius, wheelPitch);
      coin.style.setProperty('--orbit-offset', `translate3d(${p.x * docking}px,${p.y * docking}px,0) rotate(${p.tilt * docking}deg)`);
      if (docking === 1) {
        paintWheelCoin(joinedCoin, p);
        coin.style.visibility = 'hidden';
      } else {
        joinedCoin.style.visibility = 'hidden';
        coin.style.visibility = 'visible';
      }
    } else {
      paintWheelCoin(joinedCoin, wheelPoint(wheelCount - 1, phase, radius, wheelPitch));
      coin.style.removeProperty('--orbit-offset');
      coin.style.removeProperty('visibility');
    }
    arcFrame = requestAnimationFrame(drawArc);
  }

  function clearArc() {
    if (!orbit) return;
    orbit = null;
    orbitStarted = null;
    gapSlot = null;
    previousDocking = 0;
    cancelAnimationFrame(arcFrame);
    arcFrame = 0;
    canvas.classList.remove('is-wheeling');
    coin.style.removeProperty('--orbit-offset');
    coin.style.removeProperty('visibility');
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

  function setReadingLayer(holding, mobile, transferring = false, pinned = holding) {
    // Keep viewport-pinned content outside the sticky stage's scroll layer.
    const readingParent = holding && mobile ? canvas : stage;
    const coinParent = pinned ? canvas : transferring && !mobile ? transferLayer : stage;
    if (coin.parentNode !== coinParent) coinParent.append(coin);
    if (copy.parentNode !== readingParent) readingParent.append(copy);
    coin.classList.toggle('is-viewport-pinned', pinned);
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
    const entrance = ease((scroll + height * .72) / (height * .56));
    const chapterDistance = height * .55;
    const holdEnd = chapterDistance * (chapters.length + (mobile ? .035 : 0));
    // Keep the coin anchored to its sticky stage while any chapter is visible.
    const holding = scroll >= 0 && scroll <= holdEnd;
    const arriving = !mobile && scroll < 0 && entrance > 0;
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
    if (arcTop < innerHeight * 1.55 && arcTop > -coinWidth * 3) {
      const radius = bounds.width * .76;
      orbit = {radius, docking, width: bounds.width, wheelCount: mobile ? mobileWheelCount : desktopWheelCount, wheelSpeed: mobile ? mobileWheelSpeed : desktopWheelSpeed};
      const first = !mobile && storyCards[0]?.getBoundingClientRect();
      const last = !mobile && storyCards.at(-1)?.getBoundingClientRect();
      writeStyle(canvas, '--wheel-cut-left', (first ? first.left - bounds.left : 0) + 'px', true);
      writeStyle(canvas, '--wheel-cut-right', (last ? bounds.right - last.right : 0) + 'px', true);
      canvas.classList.add('is-wheeling');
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
    // Resolve the desktop entrance in viewport space before converting to stage space.
    // The coin stays in the same fixed layer all the way into its reading position.
    const arrivalY = parkedY + (showcaseY - parkedY) * entrance;
    const entryY = mobile ? showcaseY : arrivalY - stageTop;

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
    const positionScale = holding ? showcaseScale : scale + ((mobile ? Math.min(bounds.width * .205, 246) * 2 : Math.min(bounds.width * .175, 246)) / coinWidth - scale) * docking;
    writeStyle(coin, '--coin-x', positionX + 'px', true);
    writeStyle(coin, '--coin-y', positionY + 'px', true);
    writeStyle(coin, '--coin-scale', positionScale, true);
    if (holding || arriving) {
      writeStyle(coin, '--coin-pin-x', bounds.left + positionX + 'px', true);
      writeStyle(coin, '--coin-pin-y', (arriving ? arrivalY : showcaseY) + 'px', true);
      writeStyle(coin, '--coin-pin-width', coinWidth + 'px', true);
    }
    if (holding) {
      writeStyle(canvas, '--copy-pin-left', bounds.left + bounds.width * (mobile ? .04 : .49) + 'px', true);
      writeStyle(canvas, '--copy-pin-width', bounds.width * (mobile ? .92 : .46) + 'px', true);
      writeStyle(canvas, '--copy-pin-top', height * (mobile ? .61 : .52) + 'px', true);
    }
    setReadingLayer(holding, mobile, docking > 0 && orbit !== null, holding || arriving);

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
