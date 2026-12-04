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
