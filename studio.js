const hero = document.querySelector('.hero');
const tiltScene = hero.querySelector('[data-tilt]');
const motionToggle = document.querySelector('#motion-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let backgroundPaused = false;
let nextFrame = 0;
let pointer = null;

function clearTilt() {
  window.cancelAnimationFrame(nextFrame);
  nextFrame = 0;
  pointer = null;
  tiltScene.style.removeProperty('--tilt-x');
  tiltScene.style.removeProperty('--tilt-y');
}

function syncMotion() {
  const paused = backgroundPaused || reducedMotion.matches;
  hero.dataset.motion = paused ? 'paused' : 'playing';
  motionToggle.hidden = reducedMotion.matches;
  motionToggle.textContent = paused ? 'Resume motion' : 'Pause motion';
  if (paused) clearTilt();
  document.dispatchEvent(new Event('portfolio-motion-change'));
}

function renderTilt() {
  nextFrame = 0;
  if (!pointer) return;
  const rect = tiltScene.getBoundingClientRect();
  const x = (pointer.clientX - rect.left) / rect.width - .5;
  const y = (pointer.clientY - rect.top) / rect.height - .5;
  tiltScene.style.setProperty('--tilt-x', `${(-y * 12).toFixed(2)}deg`);
  tiltScene.style.setProperty('--tilt-y', `${(x * 15).toFixed(2)}deg`);
}

tiltScene.addEventListener('pointermove', (event) => {
  if (hero.dataset.motion === 'paused' || event.pointerType !== 'mouse') return;
  pointer = event;
  if (!nextFrame) nextFrame = window.requestAnimationFrame(renderTilt);
});
tiltScene.addEventListener('pointerleave', clearTilt);
reducedMotion.addEventListener('change', syncMotion);
motionToggle.addEventListener('click', () => {
  backgroundPaused = !backgroundPaused;
  syncMotion();
});
syncMotion();

if ('IntersectionObserver' in window) {
  const heroVisibility = new IntersectionObserver(([entry]) => {
    hero.classList.toggle('is-in-view', entry.isIntersecting);
  });
  heroVisibility.observe(hero);

  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal.unobserve(entry.target);
      if (reducedMotion.matches || !entry.target.animate) continue;
      entry.target.animate([
        { opacity: .65, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ], { duration: 430, easing: 'ease-out' });
    }
  });
  for (const panel of document.querySelectorAll('[data-reveal]')) reveal.observe(panel);
} else {
  hero.classList.add('is-in-view');
}
