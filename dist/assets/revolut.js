(()=>{const photo=document.querySelector('.home-page .rv-impact'),header=document.querySelector('.home-page .site-header');if(!photo||!header)return;let ticking=false;const update=()=>{ticking=false;const r=photo.getBoundingClientRect(),h=header.offsetHeight;header.classList.toggle('over-photo-section',r.top<h&&r.bottom>h)};addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});addEventListener('resize',update);update()})();

(()=>{const root=document.querySelector('.rv-money-path');if(!root)return;const tabs=[...root.querySelectorAll('[data-money-step]')],panels=[...root.querySelectorAll('[role="tabpanel"]')];function select(i,focus=false){tabs.forEach((b,n)=>{b.classList.toggle('is-active',n===i);b.setAttribute('aria-selected',String(n===i));b.tabIndex=n===i?0:-1;panels[n].hidden=n!==i});if(focus)tabs[i].focus()}tabs.forEach((b,i)=>{b.addEventListener('click',()=>select(i));b.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();select(n,true)})})})();

// Keep the decorative light separate from the existing scroll transition.
(() => {
  const hero = document.querySelector('.rv-hero');
  if (!hero || !hero.querySelector('.rv-triangle-light') ||
      !matchMedia('(hover: hover) and (pointer: fine)').matches ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let frame = 0;
  let x = 50, y = 0, targetX = x, targetY = y;
  function paint() {
    x += (targetX - x) * .18;
    y += (targetY - y) * .18;
    hero.style.setProperty('--light-x', x.toFixed(2) + '%');
    hero.style.setProperty('--light-y', y.toFixed(2) + '%');
    frame = Math.abs(targetX - x) + Math.abs(targetY - y) > .15
      ? requestAnimationFrame(paint) : 0;
  }
  function follow() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const rect = hero.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right &&
      event.clientY >= rect.top && event.clientY <= rect.bottom;
    const nextX = inside ? (event.clientX - rect.left) / rect.width * 100 : 50;
    const nextY = inside ? (event.clientY - rect.top) / rect.height * 100 : 0;
    if (nextX === targetX && nextY === targetY) return;
    targetX = nextX;
    targetY = nextY;
    follow();
  }, { passive: true, capture: true });
  document.documentElement.addEventListener('pointerleave', () => {
    targetX = 50;
    targetY = 0;
    follow();
  });
})();

(() => {
  const section = document.querySelector('.rv-phone-reveal');
  if (!section) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const shortScreen = matchMedia('(max-width: 800px) and (max-height: 520px)');
  const stage = section.querySelector('.rv-phone-reveal-stage');
  const device = section.querySelector('.rv-phone-reveal-device');
  const header = document.querySelector('.home-page .site-header');
  const hero = document.querySelector('.home-page .rv-hero');
  let frame = 0;
  let geometry;
  let progress;
  let lastTime;
  let lastPose = '';
  const clamp = value => Math.max(0, Math.min(1, value));

  function measure(heroRect) {
    const height = stage.offsetHeight;
    const width = device.offsetWidth;
    const ratio = 2048 / 1039;
    const compact = innerWidth <= 800;
    let finalWidth = Math.min(width * .46, height * .70 / ratio);
    let finalTop = height * .54 - finalWidth * ratio / 2;
    if (compact) {
      const left = stage.querySelector('.rv-phone-reveal-copy-left');
      const right = stage.querySelector('.rv-phone-reveal-copy-right');
      const start = left.offsetTop + left.offsetHeight + 20;
      const end = right.offsetTop - 20;
      const phoneHeight = Math.max(0, Math.min(height * .42, end - start));
      finalWidth = phoneHeight / ratio;
      finalTop = (start + end - phoneHeight) / 2;
    }
    const copyBottom = hero.querySelector('.rv-hero-copy').getBoundingClientRect().bottom - heroRect.top;
    return {
      distance: heroRect.height * 1.18,
      finalWidth, finalTop, width,
      startTop: compact ? Math.max(height * .68, copyBottom + 40) : height * .80
    };
  }

  function paintDesktop() {
    device.classList.remove('is-scroll-driven', 'is-settled');
    const rect = section.getBoundingClientRect();
    const stageHeight = stage.offsetHeight;
    const heroRect = hero.getBoundingClientRect();
    const scrolled = Math.max(0, -heroRect.top);
    const progress = clamp(scrolled / (hero.offsetHeight * 1.18));
    const eased = progress * (2 - progress);
    const copy = clamp((progress - .65) / .32);
    const baseWidth = device.offsetWidth;
    const phoneRatio = 2048 / 1039;
    const compact = innerWidth <= 620;
    const finalWidth = Math.min(baseWidth * .46, stageHeight * (compact ? .52 : .70) / phoneRatio);
    const finalTop = stageHeight * (compact ? .45 : .54) - finalWidth * phoneRatio / 2;
    const startTop = stageHeight * .80;
    device.style.setProperty('--reveal-scale', (1 - eased * (1 - finalWidth / baseWidth)).toFixed(4));
    const stageExitOffset = Math.min(0, rect.bottom - stageHeight);
    device.style.setProperty('--reveal-top', (startTop + eased * (finalTop - startTop) + stageExitOffset).toFixed(2) + 'px');
    stage.style.setProperty('--reveal-half-phone', (finalWidth / 2).toFixed(2) + 'px');
    stage.style.setProperty('--reveal-copy-opacity', copy.toFixed(3));
    stage.style.setProperty('--reveal-copy-shift', ((1 - copy) * 28).toFixed(1) + 'px');
    stage.style.setProperty('--reveal-cta-visibility', copy > .1 ? 'visible' : 'hidden');
    if (header) {
      const bounds = header.getBoundingClientRect();
      const midpoint = (bounds.top + bounds.bottom) / 2;
      const overDarkScene = heroRect.bottom > midpoint ||
        (rect.top <= midpoint && rect.bottom > midpoint);
      header.classList.toggle('over-phone-reveal', overDarkScene);
    }
  }

  function paint(now) {
    frame = 0;
    if (innerWidth > 800) {
      if (!reducedMotion.matches) paintDesktop();
      else device.classList.remove('is-scroll-driven', 'is-settled');
      progress = undefined;
      return;
    }
    const rect = section.getBoundingClientRect();
    const heroRect = hero.getBoundingClientRect();
    const midpoint = (header?.offsetHeight ?? 0) / 2;
    header?.classList.toggle('over-phone-reveal', heroRect.bottom > midpoint ||
      (rect.top <= midpoint && rect.bottom > midpoint));

    if (reducedMotion.matches || shortScreen.matches) {
      device.classList.remove('is-scroll-driven', 'is-settled');
      progress = undefined;
      return;
    }

    geometry ??= measure(heroRect);
    const { distance, finalWidth, finalTop, width, startTop } = geometry;
    const target = clamp(-heroRect.top / distance);
    const elapsed = Math.min(32, now - (lastTime ?? now - 16));
    lastTime = now;
    const exited = stage.getBoundingClientRect().top < 0;
    if (progress === undefined || exited || Math.abs(progress - target) > .45) progress = target;
    else progress += (target - progress) * (1 - Math.exp(-elapsed / 28));
    if (Math.abs(target - progress) < .001) progress = target;

    const settled = progress === 1;
    const eased = progress * (2 - progress);
    const copy = clamp((progress - .65) / .32);
    const pose = [progress, finalWidth, finalTop, width, startTop].join(':');
    if (pose !== lastPose || !device.classList.contains('is-scroll-driven')) {
      lastPose = pose;
      stage.style.setProperty('--reveal-half-phone', (finalWidth / 2) + 'px');
      stage.style.setProperty('--reveal-copy-opacity', copy.toFixed(3));
      stage.style.setProperty('--reveal-copy-shift', ((1 - copy) * 28).toFixed(1) + 'px');
      stage.style.setProperty('--reveal-cta-visibility', copy > .1 ? 'visible' : 'hidden');
      device.style.setProperty('--reveal-scale', (1 - eased * (1 - finalWidth / width)).toFixed(4));
      device.style.setProperty('--reveal-top', (startTop + eased * (finalTop - startTop)).toFixed(2) + 'px');
      device.classList.add('is-scroll-driven');
      device.classList.toggle('is-settled', settled);
    }
    if (progress !== target) request();
  }

  function request() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function refresh() {
    geometry = undefined;
    request();
  }

  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', refresh);
  reducedMotion.addEventListener('change', refresh);
  shortScreen.addEventListener('change', refresh);
  document.fonts?.ready.then(refresh);
  request();
})();

(() => {
  const header = document.querySelector('.home-page .site-header');
  const main = document.querySelector('.home-page main');
  if (!header || !main) return;

  const targets = [...main.querySelectorAll(
    'img, h1, h2, h3, h4, p, summary, label, legend, li, button, .rv-kicker, .btn'
  )];
  const compact = matchMedia('(max-width: 800px)');
  const textRange = document.createRange();
  let frame = 0;
  const intersects = (a, b) => a.width > 0 && a.height > 0 &&
    a.top < b.bottom && a.bottom > b.top && a.left < b.right && a.right > b.left;

  function visible(element) {
    for (let node = element; node && node !== main; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.display === 'none' || style.visibility !== 'visible' || Number(style.opacity) < .05) return false;
    }
    return true;
  }

  function update() {
    frame = 0;
    const bounds = header.getBoundingClientRect();
    const overlaps = targets.some(element => {
      // Full-bleed images do not trigger the compact header's text treatment.
      if (compact.matches && element.tagName === 'IMG') return false;
      const box = element.closest('.rv-download-phone') ?? element;
      if (!intersects(box.getBoundingClientRect(), bounds) || !visible(element)) return false;
      if (element.tagName === 'IMG') return true;
      textRange.selectNodeContents(element);
      return [...textRange.getClientRects()].some(rect => intersects(rect, bounds));
    });
    header.classList.toggle('over-page-content', overlaps);
  }

  function request() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  request();
})();

(() => {
  const sections = [...document.querySelectorAll('.home-page main > section, .home-page footer')];
  if (!sections.length) return;
  const header = document.querySelector('.home-page .site-header');
  const readingLine = () => (header?.getBoundingClientRect().bottom ?? 0) + 2;

  let width = innerWidth;
  let density = devicePixelRatio;
  let anchor;
  let resizeFrame = 0;

  function remember() {
    if (resizeFrame || innerWidth !== width || devicePixelRatio !== density) return;
    const line = readingLine();
    const section = sections.find(node => {
      const bounds = node.getBoundingClientRect();
      return bounds.top <= line && bounds.bottom > line;
    });
    const bounds = section?.getBoundingClientRect();
    anchor = bounds ? { section, progress: (line - bounds.top) / bounds.height } : undefined;
  }

  addEventListener('scroll', remember, { passive: true });
  addEventListener('resize', () => {
    if (innerWidth === width && devicePixelRatio === density) return;
    width = innerWidth;
    density = devicePixelRatio;
    if (resizeFrame) cancelAnimationFrame(resizeFrame);
    const hashAtResize = location.hash;
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = 0;
      if ((innerWidth > 800 || location.hash === hashAtResize) && anchor && (window.visualViewport?.scale ?? 1) === 1) {
        const bounds = anchor.section.getBoundingClientRect();
        const adjustment = bounds.top + bounds.height * anchor.progress - readingLine();
        if (Math.abs(adjustment) > 2) scrollTo({ top: scrollY + adjustment, behavior: 'instant' });
      }
      remember();
    });
  });
  remember();
})();
