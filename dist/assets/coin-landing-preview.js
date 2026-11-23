(() => {
  const canvas = document.querySelector('.coin-journey__canvas');
  const coin = canvas.querySelector('.coin-journey__coin');
  const resting = [...canvas.querySelectorAll('.coin-journey__resting')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let canLand = false;
  let frame = 0;
  let animations = [];

  function playLanding() {
    const movement = coin.offsetWidth * .06;
    animations = [
      coin.animate([
        { scale: '1', translate: '0 0' },
        { scale: '1.035 .965', translate: `0 ${movement * .32}px`, offset: .20 },
        { scale: '.985 1.015', translate: `0 ${-movement * .55}px`, offset: .51 },
        { scale: '1', translate: '0 0' },
      ], { duration: 475, easing: 'cubic-bezier(.26,.6,.38,1)' }),
      ...resting.map((neighbor, index) => {
        const side = index < 3 ? -1 : 1;
        const distance = side < 0 ? 2 - index : index - 3;
        const travel = movement * (1 - distance * .21);
        return neighbor.animate([
          { translate: '0 0', rotate: '0deg', easing: 'ease-out' },
          { translate: `${side * travel}px ${travel * .42}px`, rotate: `${side * 3.5}deg`, offset: .24, easing: 'ease-in-out' },
          { translate: `${-side * travel * .15}px ${-travel * .25}px`, rotate: `${-side * 1.1}deg`, offset: .64, easing: 'ease-out' },
          { translate: '0 0', rotate: '0deg' },
        ], { duration: 530, delay: 55 + 65 * distance });
      }),
    ];
  }

  function checkLanding() {
    frame = 0;
    if (reducedMotion.matches) {
      animations.forEach(animation => animation.cancel());
      canLand = false;
      return;
    }

    const canvasBounds = canvas.getBoundingClientRect();
    // Derive the center slot from layout positions, which ignore animated transforms.
    const reference = resting[2];
    const arcStep = (resting[0].offsetTop - reference.offsetTop) / 1.5;
    const targetY = canvasBounds.top + reference.offsetTop - .25 * arcStep;
    const coinBounds = coin.getBoundingClientRect();
    const distance = Math.hypot(
      canvasBounds.left + canvasBounds.width / 2 - coinBounds.left - coinBounds.width / 2,
      targetY - coinBounds.top - coinBounds.height / 2,
    );
    if (distance > Math.max(20, coin.offsetWidth * .2)) canLand = true;
    if (canLand && distance < 3 && targetY > 0 && targetY < innerHeight) {
      canLand = false;
      animations.forEach(animation => animation.cancel());
      playLanding();
    }
  }

  function requestCheck() {
    if (!frame) frame = requestAnimationFrame(checkLanding);
  }

  addEventListener('scroll', requestCheck, { passive: true });
  addEventListener('resize', requestCheck);
  reducedMotion.addEventListener('change', requestCheck);
  requestCheck();
})();
