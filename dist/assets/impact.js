// Keep the shared navigation legible when it crosses the hero boundary.
const impactHero = document.querySelector('.ic-hero');
const impactHeader = document.querySelector('.impact-page .site-header');

if (impactHero && impactHeader) {
  const updateHeader = () => {
    const overHero = impactHero.getBoundingClientRect().bottom > impactHeader.offsetHeight;
    impactHeader.classList.toggle('over-impact-hero', overHero);
  };

  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('resize', updateHeader);
  updateHeader();
}

function setupImpactMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

  const copyBlocks = document.querySelectorAll('.ic-proof-copy, .ic-map-copy');
  const figures = document.querySelectorAll('.ic-figures dd');
  const reveal = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      reveal.unobserve(target);
      target.classList.remove('ic-copy-pending');
    }
  }, { threshold: .12 });

  for (const block of copyBlocks) {
    block.classList.add('ic-copy-pending');
    reveal.observe(block);
  }

  const count = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      count.unobserve(target);

      const finalText = target.textContent;
      const total = Number(finalText);
      if (!Number.isFinite(total) || reducedMotion.matches) continue;

      let start;
      const tick = now => {
        start ??= now;
        const progress = Math.min((now - start) / 1050, 1);
        if (progress === 1 || reducedMotion.matches) {
          target.textContent = finalText;
          return;
        }

        target.textContent = String(Math.round(total * (1 - (1 - progress) ** 3)));
        requestAnimationFrame(tick);
      };
      target.textContent = '0';
      requestAnimationFrame(tick);
    }
  }, { threshold: .25 });

  for (const figure of figures) count.observe(figure);
}

setupImpactMotion();
