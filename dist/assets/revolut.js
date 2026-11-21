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
  let queued = false;
  const clamp = value => Math.max(0, Math.min(1, value));
  const update = () => {
    queued = false;
    const rect = section.getBoundingClientRect();
    const travel = Math.max(1, section.offsetHeight - innerHeight);
    const rawProgress = -rect.top / travel;
    const progress = clamp(rawProgress);
    const eased = progress * progress * (3 - 2 * progress);
    /* Start moving the same phone while the reveal scene approaches. This
       removes the empty frame between the hero and the sticky scene. */
    const entry = clamp((innerHeight - rect.top) / innerHeight);
    const copy = clamp((progress - .16) / .48);
    const baseWidth = Math.min(innerWidth * .61, 780);
    const phoneRatio = 2048 / 1039;
    /* Keep the final device fully inside a short viewport, while preserving
       the larger 369 × 726-like proportion on taller screens. */
    const finalScale = Math.min(.46, (innerHeight * .74) / (baseWidth * phoneRatio));
    const entryScale = 1 - entry * .06;
    device.style.setProperty('--reveal-scale', (entryScale - eased * (entryScale - finalScale)).toFixed(3));
    device.style.setProperty('--reveal-top', (80 - entry * 16 - eased * 55).toFixed(2) + '%');
    const outro = clamp((rawProgress - .94) / .06);
    const sceneOpacity = 1 - outro;
    const afterScene = rawProgress > 1;
    device.style.opacity = rect.bottom <= 0 || afterScene ? '0' : sceneOpacity.toFixed(3);
    device.style.visibility = rect.bottom <= 0 || afterScene ? 'hidden' : 'visible';
    /* The device and both captions leave the dark scene together. */
    stage.style.setProperty('--reveal-copy-opacity', (afterScene ? 0 : copy * sceneOpacity).toFixed(3));
    stage.style.setProperty('--reveal-copy-shift', ((1 - copy) * 80).toFixed(1) + 'px');
    if (header) {
      const heroRect = hero && hero.getBoundingClientRect();
      const overDarkScene = (heroRect && heroRect.bottom > header.offsetHeight) ||
        (rect.top < innerHeight && rect.bottom > header.offsetHeight);
      header.classList.toggle('over-phone-reveal', Boolean(overDarkScene));
    }
  };
  const request = () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();
})();
