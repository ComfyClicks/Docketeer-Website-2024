import styles from './Navbar.module.css';

export function setupNavigation(root: ParentNode = document) {
  const navigation = root.querySelector<HTMLElement>('nav[aria-label="Primary"]');
  const trigger = navigation?.querySelector<HTMLButtonElement>('[aria-controls="primary-links"]');
  const links = navigation?.querySelector<HTMLElement>('#primary-links');
  if (!navigation || !trigger || !links) return () => {};

  const events = new AbortController();
  const options = { signal: events.signal };
  const mobile = window.matchMedia('(max-width: 1000px)');
  let focusedControl: HTMLElement | null = null;
  const setOpen = (open: boolean) => {
    trigger.setAttribute('aria-expanded', String(open));
    links.classList.toggle(styles.open, open);
  };
  const reset = () => {
    const active = document.activeElement === document.body ? focusedControl : document.activeElement;
    if (mobile.matches && active && links.contains(active)) trigger.focus();
    if (!mobile.matches && active === trigger) links.querySelector('a')?.focus();
    setOpen(false);
  };
  trigger.addEventListener('click', () => setOpen(trigger.getAttribute('aria-expanded') !== 'true'), options);
  links.addEventListener('click', event => {
    if ((event.target as Element).closest('a[href^="#"]')) setOpen(false);
  }, options);
  navigation.addEventListener('focusin', event => { focusedControl = event.target as HTMLElement; }, options);
  navigation.addEventListener('focusout', event => {
    if (event.relatedTarget && !navigation.contains(event.relatedTarget as Node)) {
      focusedControl = null;
      setOpen(false);
    }
  }, options);
  navigation.addEventListener('keydown', event => {
    if (event.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      trigger.focus();
    }
  }, options);
  mobile.addEventListener('change', reset, options);
  let observer: ResizeObserver | undefined;
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(([entry]) => {
      const height = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
      document.documentElement.style.setProperty('--navigation-height', `${height}px`);
    });
    observer.observe(navigation);
  }
  return () => {
    events.abort();
    observer?.disconnect();
    document.documentElement.style.removeProperty('--navigation-height');
  };
}
