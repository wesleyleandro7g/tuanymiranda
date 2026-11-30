import { setupTracking } from './tracking.js';
import { setupMotion } from './motion.js';

setupMotion();
const settings = document.querySelector('main')?.dataset.settings;
if (settings) {
  const tracking = setupTracking(JSON.parse(settings), new URL(location.href));
  document.querySelectorAll('[data-contact]').forEach(link => {
    link.addEventListener('click', () => tracking.event('contact'));
  });
}
