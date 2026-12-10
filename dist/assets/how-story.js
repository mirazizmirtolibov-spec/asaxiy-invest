(() => {
  const story = document.querySelector('.how-story');
  if (!story) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = story.querySelector('.how-phone');
  const tap = phone.querySelector('.how-phone-tap');
  const next = phone.querySelector('.how-phone-next');
  let tapped = false;
  let phoneTransition;

  function revealPhone() {
    if (tapped) return;
    tapped = true;
    if (reduced.matches) {
      phone.classList.add('is-open');
      return;
    }
    phone.classList.add('is-pressing');
    phoneTransition = setTimeout(() => {
      const showNext = () => {
        if (tapped) phone.classList.replace('is-pressing', 'is-open');
      };
      if (next.complete) showNext();
      else next.decode().then(showNext, showNext);
    }, 580);
  }

  tap.addEventListener('click', revealPhone);
  function updatePhone(viewport) {
    if (phone.getBoundingClientRect().top >= viewport) {
      if (tapped) {
        clearTimeout(phoneTransition);
        tapped = false;
        phone.classList.remove('is-pressing', 'is-open');
      }
      return;
    }
    const target = tap.getBoundingClientRect();
    if (target.bottom > 90 && target.top < viewport * .58) revealPhone();
  }

  if (reduced.matches) {
    addEventListener('scroll', () => updatePhone(innerHeight), { passive: true });
    updatePhone(innerHeight);
    return;
  }

  const header = document.querySelector('#header');
  const scenes = new Map([...story.querySelectorAll('[data-how-motion]')].map(scene => [scene, 'idle']));

  function updateScenes(viewport) {
    if (!scenes.size) return;
    const visibleTop = Math.max(0, header?.getBoundingClientRect().bottom ?? 0);
    for (const [scene, state] of scenes) {
      const bounds = scene.getBoundingClientRect();
      const visibleHeight = Math.min(bounds.bottom, viewport) - Math.max(bounds.top, visibleTop);
      const requiredHeight = Math.min(bounds.height, viewport - visibleTop);
      if (requiredHeight <= 0 || visibleHeight < requiredHeight - .5) continue;

      if (state === 'ready') {
        scenes.delete(scene);
        scene.classList.add('is-playing');
      } else if (state === 'idle') {
        scenes.set(scene, 'loading');
        Promise.all([...scene.querySelectorAll('img')].map(asset => asset.decode()))
          .then(() => {
            scenes.set(scene, 'ready');
            requestDraw();
          })
          .catch(() => scenes.delete(scene));
      }
    }
  }

  let frame = 0;
  function draw() {
    frame = 0;
    updatePhone(innerHeight);
    updateScenes(innerHeight);
  }

  function requestDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  addEventListener('scroll', requestDraw, { passive: true });
  addEventListener('resize', requestDraw);
  requestDraw();
})();
