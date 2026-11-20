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

// Soft field of staggered triangles: each cell responds to the nearby pointer.
(() => {
  const hero = document.querySelector('.rv-hero');
  const field = hero?.querySelector('.rv-triangle-light');
  if (!field || !matchMedia('(hover: hover) and (pointer: fine)').matches ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'rv-triangle-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const context = canvas.getContext('2d', { alpha: true });
  if (!context) return;
  field.append(canvas);
  field.classList.add('has-triangle-canvas');
  let width = 0, height = 0, x = -1000, y = -1000;
  let targetX = -1000, targetY = -1000, frame = 0, lastPaint = 0;
  const stepX = 44, stepY = 40, radius = 285;
  function resize() {
    const rect = field.getBoundingClientRect();
    width = rect.width; height = rect.height;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(performance.now());
  }
  function draw(now) {
    context.clearRect(0, 0, width, height);
    context.fillStyle = '#fff';
    for (let row = -1; row * 20 < height + 20; row++) {
      const cy = row * 20 + 12;
      const offset = ((row % 2) + 2) % 2 ? 22 : 0;
      for (let col = -1; col * stepX < width + 44; col++) {
        const cx = col * stepX + offset;
        const distance = Math.hypot(cx - x, cy - y);
        const influence = Math.max(0, 1 - distance / radius) ** 2;
        // A gentle local wave gives the field continuity as the cursor moves.
        const wave = influence * Math.sin(now * .0025 - distance * .017) * .035;
        const scale = Math.min(1, Math.max(.75, .75 + .25 * influence + wave));
        const halfWidth = 11 * scale, triangleHeight = 20 * scale;
        context.globalAlpha = .025 * (1 + .25 * influence);
        context.beginPath();
        context.moveTo(cx, cy - triangleHeight * .55);
        context.lineTo(cx + halfWidth, cy + triangleHeight * .45);
        context.lineTo(cx - halfWidth, cy + triangleHeight * .45);
        context.closePath();
        context.fill();
      }
    }
    context.globalAlpha = 1;
  }
  function tick(now) {
    frame = 0;
    if (now - lastPaint < 30) { frame = requestAnimationFrame(tick); return; }
    lastPaint = now;
    x += (targetX - x) * .13;
    y += (targetY - y) * .13;
    draw(now);
    if (targetX >= 0 || Math.hypot(targetX - x, targetY - y) > 2)
      frame = requestAnimationFrame(tick);
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(tick); }
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const rect = hero.getBoundingClientRect();
    if (event.clientX >= rect.left && event.clientX <= rect.right &&
        event.clientY >= rect.top && event.clientY <= rect.bottom) {
      targetX = event.clientX - rect.left;
      targetY = event.clientY - rect.top;
    } else { targetX = -1000; targetY = -1000; }
    schedule();
  }, { passive: true, capture: true });
  document.documentElement.addEventListener('pointerleave', () => {
    targetX = -1000; targetY = -1000; schedule();
  });
  new ResizeObserver(resize).observe(field);
})();
