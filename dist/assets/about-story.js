(() => {
  const page = document.querySelector('.about-redesign');
  if (!page) return;

  const header = document.getElementById('header');
  const hero = page.querySelector('.ab-new-hero');
  const heroText = [...hero.querySelectorAll('h1, p')].map(element => {
    const contents = document.createRange();
    contents.selectNodeContents(element);
    return contents;
  });
  const heroMedia = [...hero.querySelectorAll('.btn, img, video')];
  const touchViewport = matchMedia('(max-width: 800px) and (pointer: coarse)');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const history = page.querySelector('.ab-history');
  const stage = history.querySelector('.ab-history-stage');
  const historyList = history.querySelector('.ab-history-list');
  const years = [...historyList.children];
  const readingTimes = years.map(year => {
    const copy = [...year.querySelectorAll('h3, p')].map(part => part.textContent).join(' ').trim();
    const words = copy.split(/\s+/).length;
    return Math.max(5500, 1500 + words * 375);
  });
  const historyControls = history.querySelector('.ab-history-controls');
  const historyPause = history.querySelector('[data-history-pause]');
  let currentYear = 0;
  let historyWrapped = false;
  let scrollStep;
  const fastScrollSpeed = 1.25;
  const scrollMomentumMs = 120;
  let historyPaused = false;
  let historyVisible = false;
  let leavingTimer;
  let historyTimer;
  const scrollStops = years.length;

  function yearIndex(index) {
    return (index + years.length) % years.length;
  }

  function showYear(index, direction = 1) {
    const next = yearIndex(index);
    if (index >= years.length) historyWrapped = true;
    const before = next === 0 && !historyWrapped ? -1 : yearIndex(next - 1);
    const after = yearIndex(next + 1);
    clearTimeout(leavingTimer);
    const oldSlots = years.flatMap((year, position) =>
      ['top', 'center', 'bottom'].includes(year.dataset.wheelSlot) ? [position] : []
    );
    const backwards = direction < 0;
    history.dataset.wheelDirection = backwards ? 'backward' : 'forward';
    currentYear = next;
    years.forEach((year, position) => {
      delete year.dataset.wheelEntering;
      const entering = position === before || position === next || position === after;
      if (entering && oldSlots.length && !oldSlots.includes(position)) year.dataset.wheelEntering = '';
      if (position === before) year.dataset.wheelSlot = 'top';
      else if (position === next) year.dataset.wheelSlot = 'center';
      else if (position === after) year.dataset.wheelSlot = 'bottom';
      else if (oldSlots.includes(position)) year.dataset.wheelSlot = backwards ? 'exit-bottom' : 'exit-top';
      else delete year.dataset.wheelSlot;
      if (position === next) year.setAttribute('aria-current', 'step');
      else year.removeAttribute('aria-current');
    });
    leavingTimer = setTimeout(() => {
      years.forEach(year => {
        if (year.dataset.wheelSlot?.startsWith('exit-')) delete year.dataset.wheelSlot;
        delete year.dataset.wheelEntering;
      });
    }, 550);
  }

  history.style.setProperty('--history-scroll-stops', scrollStops);
  history.classList.add('enhanced');
  historyControls.hidden = false;
  showYear(0);

  function updateHistory(trackScroll) {
    const wasVisible = historyVisible;
    let changedYear = false;
    const bounds = history.getBoundingClientRect();
    const stageBounds = stage.getBoundingClientRect();
    historyVisible = stageBounds.top < innerHeight * .85 && stageBounds.bottom > innerHeight * .15;
    const travel = bounds.height - stageBounds.height;
    const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
    const progress = travel > 1 ? Math.max(0, Math.min(1, (stickyTop - bounds.top) / travel)) : 0;
    const step = Math.min(scrollStops - 1, Math.floor(progress * scrollStops));
    if (trackScroll && scrollStep !== undefined && Math.abs(step - scrollStep) === 1) {
      const offset = step - scrollStep;
      if (offset > 0 || currentYear > 0 || historyWrapped) {
        showYear(currentYear + offset, offset);
        changedYear = true;
      }
    }
    scrollStep = step;
    if (changedYear || historyVisible !== wasVisible) scheduleHistory();
  }

  function scheduleHistory() {
    clearTimeout(historyTimer);
    if (motion.matches || !historyVisible || historyPaused || document.hidden) return;
    historyTimer = setTimeout(() => {
      if (!historyControls.contains(document.activeElement)) showYear(currentYear + 1);
      scheduleHistory();
    }, readingTimes[currentYear]);
  }

  historyControls.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button === historyPause) {
      historyPaused = !historyPaused;
      button.textContent = historyPaused ? '▶' : 'Ⅱ';
      button.setAttribute('aria-label', historyPaused ? 'Avtomatik almashishni davom ettirish' : 'Avtomatik almashishni to‘xtatish');
    } else {
      const offset = Number(button.dataset.historyStep);
      if (currentYear > 0 || offset > 0 || historyWrapped) showYear(currentYear + offset, offset);
    }
    scheduleHistory();
  });
  let touchStart;
  historyList.addEventListener('touchstart', event => {
    touchStart = event.touches[0];
  }, { passive: true });
  historyList.addEventListener('touchend', event => {
    if (!touchStart) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touchStart.clientX;
    const dy = end.clientY - touchStart.clientY;
    touchStart = undefined;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) && (dx < 0 || currentYear > 0 || historyWrapped)) {
      const direction = dx < 0 ? 1 : -1;
      showYear(currentYear + direction, direction);
      scheduleHistory();
    }
  }, { passive: true });

  const carousel = page.querySelector('.ab-doc-carousel');
  const slides = [...carousel.querySelectorAll('figure')];
  const docPause = carousel.querySelector('[data-doc-pause]');
  let documentIndex = 0;
  let docsPaused = false;
  let docsVisible = false;
  let docsHovered = false;
  let slideTimer;

  function showDocument(direction) {
    const outgoing = slides[documentIndex];
    documentIndex = (documentIndex + direction + slides.length) % slides.length;
    const incoming = slides[documentIndex];
    carousel.style.setProperty('--doc-offset', direction > 0 ? '30px' : '-30px');
    slides.forEach(slide => slide.classList.remove('is-entering', 'is-exiting'));
    outgoing.classList.remove('is-active');
    outgoing.classList.add('is-exiting');
    outgoing.setAttribute('aria-hidden', 'true');
    incoming.removeAttribute('aria-hidden');
    incoming.classList.add('is-active', 'is-entering');
  }
  function scheduleDocument() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      if (docsVisible && !docsPaused && !docsHovered && !document.hidden &&
          !motion.matches && !carousel.contains(document.activeElement)) showDocument(1);
    }, 4800);
  }
  carousel.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button === docPause) {
      docsPaused = !docsPaused;
      button.textContent = docsPaused ? '▶' : 'Ⅱ';
      button.setAttribute('aria-label', docsPaused ? 'Slaydlarni davom ettirish' : 'Slaydlarni to‘xtatish');
    } else {
      showDocument(Number(button.dataset.docStep));
    }
    scheduleDocument();
  });
  carousel.addEventListener('pointerenter', event => { docsHovered = event.pointerType === 'mouse'; });
  carousel.addEventListener('pointerleave', () => { docsHovered = false; });
  new IntersectionObserver(([entry]) => { docsVisible = entry.isIntersecting; }, { threshold: .3 }).observe(carousel);
  scheduleDocument();

  if (!motion.matches) {
    const portraits = page.querySelectorAll('.ab-team .ab-team-photo');
    const portraitObserver = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.remove('ab-portrait-pending');
        portraitObserver.unobserve(target);
      });
    }, { threshold: .12 });
    portraits.forEach(portrait => {
      portrait.classList.add('ab-portrait-pending');
      portraitObserver.observe(portrait);
    });
  }

  const depths = [...page.querySelectorAll('.ab-depth')];
  depths.forEach(layer => {
    const banner = layer.parentElement;
    banner.addEventListener('pointermove', event => {
      if (motion.matches || event.pointerType !== 'mouse') return;
      const bounds = banner.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      layer.style.setProperty('--depth-x', `${x * 14}px`);
      layer.style.setProperty('--depth-ry', `${x * 4}deg`);
    });
    banner.addEventListener('pointerleave', () => {
      layer.style.removeProperty('--depth-x');
      layer.style.removeProperty('--depth-ry');
    });
  });

  let frame = 0;
  let lastScrollY = window.scrollY;
  let lastFrameTime = performance.now();
  let fastScrollUntil = 0;

  function update(now = performance.now()) {
    frame = 0;
    const distance = Math.abs(window.scrollY - lastScrollY);
    const gap = now - lastFrameTime;
    const elapsed = gap > 50 ? 16 : Math.max(12, gap);
    const speedLimit = touchViewport.matches ? 1.65 : fastScrollSpeed;
    if (distance / elapsed > speedLimit) fastScrollUntil = now + scrollMomentumMs;
    const trackScroll = distance > 0 && now >= fastScrollUntil;
    lastScrollY = window.scrollY;
    lastFrameTime = now;
    if (header && hero) {
      const bar = header.getBoundingClientRect();
      const overHero = hero.getBoundingClientRect().bottom > bar.top;
      const overlapsBar = bounds => bounds.height > 0 && bounds.width > 0 &&
        bounds.top < bar.bottom && bounds.bottom > bar.top &&
        bounds.left < bar.right && bounds.right > bar.left;
      const overContent = overHero && (
        heroText.some(contents => [...contents.getClientRects()].some(overlapsBar)) ||
        heroMedia.some(element => overlapsBar(element.getBoundingClientRect()))
      );
      header.classList.toggle('over-story-hero', overHero);
      header.classList.toggle('over-story-content', overContent);
    }
    updateHistory(trackScroll);
    depths.forEach(layer => {
      const bounds = layer.parentElement.getBoundingClientRect();
      if (motion.matches || bounds.bottom < 0 || bounds.top > innerHeight) return;
      const offset = (bounds.top + bounds.height / 2 - innerHeight / 2) / innerHeight;
      layer.style.setProperty('--depth-y', `${offset * 30}px`);
      layer.style.setProperty('--depth-rx', `${offset * 3}deg`);
    });
  }
  function requestUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  addEventListener('scroll', requestUpdate, { passive: true });
  addEventListener('resize', requestUpdate, { passive: true });
  document.addEventListener('visibilitychange', scheduleHistory);
  motion.addEventListener('change', scheduleHistory);
  update();
})();
