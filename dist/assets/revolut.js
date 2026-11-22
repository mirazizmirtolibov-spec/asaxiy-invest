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
  if (!section || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const stage = section.querySelector('.rv-phone-reveal-stage');
  const device = section.querySelector('.rv-phone-reveal-device');
  const header = document.querySelector('.home-page .site-header');
  const hero = document.querySelector('.home-page .rv-hero');
  const headerOverlapTargets = [
    ...hero.querySelectorAll('.rv-hero-content h1, .rv-hero-copy p, .rv-hero-copy .btn'),
    ...stage.querySelectorAll('.rv-phone-reveal-copy'),
  ];
  const headerImages = [device, ...document.querySelectorAll(
    '.rv-hero-photo, .coin-journey__coin, .coin-journey__resting, .rv-download-phone'
  )];
  let queued = false;
  const clamp = value => Math.max(0, Math.min(1, value));
  const update = () => {
    queued = false;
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
    if (header) {
      const bounds = header.getBoundingClientRect();
      const midpoint = (bounds.top + bounds.bottom) / 2;
      const overDarkScene = heroRect.bottom > midpoint ||
        (rect.top <= midpoint && rect.bottom > midpoint);
      const overlapsContent = headerOverlapTargets.some(element => {
        if (stage.contains(element) && copy === 0) return false;
        const content = element.getBoundingClientRect();
        return content.top < bounds.bottom && content.bottom > bounds.top;
      });
      const overlapsImage = headerImages.some(element => {
        const image = element.getBoundingClientRect();
        return image.width > 0 && image.height > 0 &&
          image.top < bounds.bottom && image.bottom > bounds.top &&
          image.left < bounds.right && image.right > bounds.left;
      });
      header.classList.toggle('over-phone-reveal', overDarkScene);
      header.classList.toggle('over-reveal-content', overDarkScene && (overlapsContent || overlapsImage || rect.bottom < bounds.bottom));
      header.classList.toggle('over-image-content', overlapsImage);
    }
  };
  const request = () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();
})();
