const certificate = document.querySelector('#sh-certificate-dialog');

if (certificate) {
  document.querySelectorAll('[data-open-cert]').forEach(button => {
    button.addEventListener('click', () => certificate.showModal());
  });
  certificate.querySelector('.sh-close').addEventListener('click', () => certificate.close());
  certificate.addEventListener('click', event => {
    if (event.target === certificate) certificate.close();
  });
}

const shariaHero = document.querySelector('.sh-hero');
const shariaHeader = document.querySelector('#header');

if (shariaHero && shariaHeader) {
  function updateShariaHeader() {
    shariaHeader.classList.toggle(
      'over-sharia-hero',
      shariaHero.getBoundingClientRect().bottom > shariaHeader.getBoundingClientRect().bottom,
    );
  }

  addEventListener('scroll', updateShariaHeader, { passive: true });
  addEventListener('resize', updateShariaHeader);
  updateShariaHeader();
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const portraits = document.querySelectorAll('.sh-team .ab-team-photo');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.remove('ab-reveal-pending');
      observer.unobserve(target);
    });
  }, { threshold: .12 });

  portraits.forEach(portrait => {
    portrait.classList.add('ab-reveal-pending');
    observer.observe(portrait);
  });
}
