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
  const historyPrevious = history.querySelector('[data-history-step="-1"]');
  const historyNext = history.querySelector('[data-history-step="1"]');
  let currentYear = 0;
  let scrollStep;
  let historyPaused = false;
  let historyVisible = false;
  let leavingTimer;
  let historyTimer;
  const scrollStops = years.length;

  function showYear(next, direction = 1) {
    if (next < 0 || next >= scrollStops) return;
    const before = next - 1;
    const after = next + 1;
    clearTimeout(leavingTimer);
    const oldSlots = years.flatMap((year, position) =>
      ['top', 'center', 'bottom'].includes(year.dataset.wheelSlot) ? [position] : []
    );
    const backwards = direction < 0;
    history.dataset.wheelDirection = backwards ? 'backward' : 'forward';
    currentYear = next;
    historyPrevious.disabled = next === 0;
    historyNext.disabled = next === scrollStops - 1;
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
    }, 480);
  }

  history.style.setProperty('--history-scroll-stops', scrollStops);
  history.classList.add('enhanced');
  historyControls.hidden = false;
  showYear(0);

  function updateHistory(scrolled) {
    const wasVisible = historyVisible;
    const stageBounds = stage.getBoundingClientRect();
    historyVisible = stageBounds.top < innerHeight * .85 && stageBounds.bottom > innerHeight * .15;
    let changedYear = false;

    if (scrolled) {
      // Like the coin chapters, each year owns a fixed portion of the native scroll range.
      const bounds = history.getBoundingClientRect();
      const travel = bounds.height - stageBounds.height;
      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      const offset = stickyTop - bounds.top;

      if (travel > 0 && offset >= 0 && offset <= travel) {
        const step = Math.min(scrollStops - 1, Math.floor(offset / travel * scrollStops));
        if (step !== scrollStep && step !== currentYear) {
          showYear(step, step > (scrollStep ?? currentYear) ? 1 : -1);
          changedYear = true;
        }
        scrollStep = step;
      } else {
        scrollStep = undefined;
      }
    }
    if (changedYear || historyVisible !== wasVisible) scheduleHistory();
  }

  function scheduleHistory() {
    clearTimeout(historyTimer);
    if (motion.matches || !historyVisible || historyPaused || document.hidden ||
        currentYear === scrollStops - 1) return;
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
      showYear(currentYear + offset, offset);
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
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      const direction = dx < 0 ? 1 : -1;
      showYear(currentYear + direction, direction);
      scheduleHistory();
    }
  }, { passive: true });

  const carousel = page.querySelector('.ab-doc-carousel');
  const slides = [...carousel.querySelectorAll('figure')];
  const docPause = carousel.querySelector('[data-doc-pause]');
  const docDialog = page.querySelector('.ab-doc-dialog');
  let previewTrigger;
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
    outgoing.inert = true;
    incoming.removeAttribute('aria-hidden');
    incoming.inert = false;
    incoming.classList.add('is-active', 'is-entering');
  }
  function scheduleDocument() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      if (docsVisible && !docsPaused && !docsHovered && !document.hidden &&
          !motion.matches && !docDialog.open && !carousel.contains(document.activeElement)) showDocument(1);
    }, 4800);
  }
  carousel.addEventListener('click', event => {
    const preview = event.target.closest('[data-doc-preview]');
    if (preview && typeof docDialog.showModal === 'function' &&
        !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      previewTrigger = preview;
      docDialog.showModal();
      return;
    }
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
  docDialog.addEventListener('click', event => {
    if (event.target === docDialog) docDialog.close();
  });
  docDialog.addEventListener('close', () => {
    previewTrigger?.focus({ preventScroll: true });
    scheduleDocument();
  });
  carousel.addEventListener('pointerenter', event => { docsHovered = event.pointerType === 'mouse'; });
  carousel.addEventListener('pointerleave', () => { docsHovered = false; });
  new IntersectionObserver(([entry]) => { docsVisible = entry.isIntersecting; }, { threshold: .3 }).observe(carousel);
  scheduleDocument();

  function setupEcosystem() {
    const section = page.querySelector('.ab-ecosystem');
    const toggle = section.querySelector('.ab-needs-toggle');
    const rows = [...section.querySelectorAll('.ab-needs')].map(paragraph => {
      const options = [...paragraph.querySelectorAll('.ab-need')];
      const typing = document.createElement('span');
      typing.setAttribute('aria-hidden', 'true');
      const prefix = document.createTextNode('');
      const rest = document.createElement('span');
      rest.className = 'ab-need-rest';
      typing.append(prefix, rest);
      paragraph.append(typing);
      return { options, prefix, rest };
    });
    const optionCount = rows[0].options.length;
    const readingTime = 8000;
    const fadeTime = 340;
    let index = 0;
    let visible = false;
    let paused = false;
    let started = false;
    let timer;
    let typingFrame;

    function clearAnimation() {
      clearTimeout(timer);
      cancelAnimationFrame(typingFrame);
      section.classList.remove('is-typing', 'is-fading');
      rows.forEach(({ prefix, rest }) => {
        prefix.data = '';
        rest.textContent = '';
      });
    }

    function hold() {
      timer = setTimeout(() => {
        if (motion.matches) {
          next();
        } else {
          section.classList.add('is-fading');
          timer = setTimeout(next, fadeTime);
        }
      }, readingTime);
    }

    function typeCurrent() {
      const texts = rows.map(({ options }) => Array.from(options[index].textContent));
      const duration = Math.min(2100, Math.max(...texts.map(text => text.length)) * 26);
      let start;
      section.classList.add('is-typing');
      function step(time) {
        start ??= time;
        const progress = Math.min((time - start) / duration, 1);
        rows.forEach(({ prefix, rest }, row) => {
          const text = texts[row];
          const count = Math.floor(text.length * progress);
          prefix.data = text.slice(0, count).join('');
          rest.textContent = text.slice(count).join('');
        });
        if (progress < 1) {
          typingFrame = requestAnimationFrame(step);
        } else {
          clearAnimation();
          hold();
        }
      }
      step(performance.now());
    }

    function next() {
      clearAnimation();
      const previous = index;
      index = (index + 1) % optionCount;
      rows.forEach(({ options }) => {
        options[previous].classList.remove('ab-need-current');
        options[previous].setAttribute('aria-hidden', 'true');
        options[index].classList.add('ab-need-current');
        options[index].removeAttribute('aria-hidden');
      });
      if (motion.matches) hold();
      else typeCurrent();
    }

    function schedule() {
      clearAnimation();
      if (!visible || paused || document.hidden) return;
      if (!started && !motion.matches) typeCurrent();
      else hold();
      started = true;
    }

    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      paused = !paused;
      toggle.textContent = paused ? 'Matn almashishini davom ettirish' : 'Matn almashishini to‘xtatish';
      schedule();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(section.querySelector('ul'));
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', schedule);
  }
  setupEcosystem();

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
  let lastScrollY;

  function update() {
    frame = 0;
    const scrolled = window.scrollY !== lastScrollY;
    lastScrollY = window.scrollY;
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
    updateHistory(scrolled);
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
  addEventListener('resize', () => {
    lastScrollY = undefined;
    requestUpdate();
  }, { passive: true });
  document.addEventListener('visibilitychange', scheduleHistory);
  motion.addEventListener('change', scheduleHistory);
  update();
})();
