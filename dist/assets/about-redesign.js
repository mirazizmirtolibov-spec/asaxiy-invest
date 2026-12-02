(() => {
  const page = document.querySelector('.about-redesign');
  if (!page) return;

  const header = document.getElementById('header');
  const hero = page.querySelector('.ab-new-hero');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const history = page.querySelector('.ab-history');
  const stage = history.querySelector('.ab-history-stage');
  const historyList = history.querySelector('.ab-history-list');
  const years = [...historyList.children];
  const historyControls = history.querySelector('.ab-history-controls');
  const historyPause = history.querySelector('[data-history-pause]');
  let currentYear = 0;
  let scrollYear = -1;
  let historyPaused = false;
  let historyHovered = false;
  let historyVisible = false;
  let leavingTimer;
  const firstGroup = 3;

  function yearIndex(index) {
    return (index + years.length) % years.length;
  }

  function showYear(index) {
    const next = yearIndex(index);
    const before = yearIndex(next - 1);
    const after = yearIndex(next + 1);
    clearTimeout(leavingTimer);
    const oldSlots = [yearIndex(currentYear - 1), currentYear, yearIndex(currentYear + 1)];
    const backwards = next === oldSlots[0];
    currentYear = next;
    years.forEach((year, position) => {
      const visible = position === before || position === next || position === after;
      year.classList.toggle('is-previous', position === before);
      year.classList.toggle('is-current', position === next);
      year.classList.toggle('is-next', position === after);
      year.classList.toggle('is-leaving', !visible && oldSlots.includes(position));
      year.classList.toggle('is-leaving-down', backwards && !visible && oldSlots.includes(position));
      if (position === next) year.setAttribute('aria-current', 'step');
      else year.removeAttribute('aria-current');
    });
    leavingTimer = setTimeout(() => {
      years.forEach(year => year.classList.remove('is-leaving', 'is-leaving-down'));
    }, 550);
  }

  history.classList.add('enhanced');
  historyControls.hidden = false;
  showYear(0);

  function updateHistory() {
    const bounds = history.getBoundingClientRect();
    const stageBounds = stage.getBoundingClientRect();
    historyVisible = stageBounds.top < innerHeight * .68 && stageBounds.bottom > innerHeight * .34;
    const travel = Math.max(1, bounds.height - stageBounds.height);
    const passed = Math.max(0, stageBounds.top - bounds.top);
    const step = Math.min(firstGroup - 1, Math.floor(passed / travel * 3.65));
    if (scrollYear !== step) {
      scrollYear = step;
      showYear(step);
    }
  }

  historyControls.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button === historyPause) {
      historyPaused = !historyPaused;
      button.textContent = historyPaused ? '▶' : 'Ⅱ';
      button.setAttribute('aria-label', historyPaused ? 'Avtomatik almashishni davom ettirish' : 'Avtomatik almashishni to‘xtatish');
    } else {
      showYear(currentYear + Number(button.dataset.historyStep));
    }
  });
  historyList.addEventListener('pointerenter', event => { historyHovered = event.pointerType === 'mouse'; });
  historyList.addEventListener('pointerleave', () => { historyHovered = false; });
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
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) showYear(currentYear + (dx < 0 ? 1 : -1));
  }, { passive: true });
  setInterval(() => {
    if (!motion.matches && historyVisible && !historyPaused && !historyHovered &&
        !historyControls.contains(document.activeElement) && !document.hidden &&
        scrollYear === firstGroup - 1) showYear(currentYear + 1);
  }, 3000);

  const carousel = page.querySelector('.ab-doc-carousel');
  const slides = [...carousel.querySelectorAll('figure')];
  const docPause = carousel.querySelector('[data-doc-pause]');
  let documentIndex = 0;
  let docsPaused = false;
  let docsVisible = false;
  let docsHovered = false;
  let slideTimer;

  function showDocument(direction) {
    slides[documentIndex].hidden = true;
    slides[documentIndex].classList.remove('is-entering');
    documentIndex = (documentIndex + direction + slides.length) % slides.length;
    const slide = slides[documentIndex];
    slide.style.setProperty('--doc-direction', direction > 0 ? '24px' : '-24px');
    slide.hidden = false;
    slide.classList.add('is-entering');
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
  function update() {
    frame = 0;
    if (header && hero) {
      header.classList.toggle('over-story-hero', hero.getBoundingClientRect().bottom > header.getBoundingClientRect().bottom);
    }
    updateHistory();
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
  update();
})();
