import styles from './Features.module.css';

export function revealFeatureCard(element: HTMLElement) {
  if (!('IntersectionObserver' in window) || !element.animate) return;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let animation: Animation | undefined;
  // Observe once rather than tying progress to scrolling; content stays visible
  // if observation or animation is unavailable.
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    if (!preference.matches) {
      animation = element.animate([
        { opacity: 0.25, transform: 'translateY(20px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ], { duration: 450, easing: 'ease-out' });
    }
  }, { threshold: 0.15 });
  const stopForReducedMotion = () => {
    if (preference.matches) animation?.cancel();
  };
  preference.addEventListener('change', stopForReducedMotion);
  observer.observe(element);
  return () => {
    observer.disconnect();
    animation?.cancel();
    preference.removeEventListener('change', stopForReducedMotion);
  };
}

export function setupFeatureReveals() {
  const cleanups = [...document.querySelectorAll<HTMLElement>(`#features .${styles.featureCard}`)].map(revealFeatureCard);
  return () => cleanups.forEach(cleanup => cleanup?.());
}
