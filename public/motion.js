export function setupMotion() {
  if (!('IntersectionObserver' in window)) return;

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const reveals = new IntersectionObserver((entries, observer) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (motion.matches && !document.hidden && !target.matches(':focus-within')) {
        target.setAttribute('data-revealing', '');
      }
    }
  }, { rootMargin: '0px 0px 24px 0px' });

  document.querySelectorAll('[data-reveal]').forEach(element => reveals.observe(element));

  /** @param {AnimationEvent} event */
  function settle(event) {
    if (event.animationName === 'editorial-reveal' && event.target instanceof Element) {
      event.target.removeAttribute('data-revealing');
    }
  }
  document.addEventListener('animationend', settle);
  document.addEventListener('animationcancel', settle);

  const contact = document.querySelector('.hero [data-contact]');
  if (!contact) return;
  let inView = false;
  function syncPulse() {
    contact?.toggleAttribute('data-pulse', inView && !document.hidden && motion.matches);
  }
  const pulse = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting && entry.intersectionRatio >= .5;
    syncPulse();
  }, { threshold: .5 });

  pulse.observe(contact);
  document.addEventListener('visibilitychange', syncPulse);
  motion.addEventListener('change', syncPulse);
}
