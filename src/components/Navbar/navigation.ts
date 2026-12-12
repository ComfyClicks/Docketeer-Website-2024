import styles from './Navbar.module.css';

function trackSection(root: ParentNode, links: HTMLElement, headerHeight: number) {
  if (!('IntersectionObserver' in window)) return;
  const sections = Array.from(root.querySelectorAll<HTMLElement>('main .pageSection'));
  const anchors = links.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
  const visible = new Set<Element>();
  // Ignore the header and the gap above an anchored section.
  const topInset = headerHeight + 48;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    // Keep one current link even when two sections share the viewport.
    const first = sections.find(section => visible.has(section));
    for (const anchor of anchors) {
      if (first && anchor.hash === `#${first.id}`) anchor.setAttribute('aria-current', 'location');
      else anchor.removeAttribute('aria-current');
    }
  }, { rootMargin: `-${topInset}px 0px 0px` });
  sections.forEach(section => observer.observe(section));
  return observer;
}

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
  navigation.addEventListener('click', event => {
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
  let sectionObserver: IntersectionObserver | undefined;
  let observer: ResizeObserver | undefined;
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(([entry]) => {
      const height = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
      sectionObserver?.disconnect();
      sectionObserver = trackSection(root, links, height);
      document.documentElement.style.setProperty('--navigation-height', `${height}px`);
    });
    observer.observe(navigation);
  }
  return () => {
    events.abort();
    sectionObserver?.disconnect();
    observer?.disconnect();
    document.documentElement.style.removeProperty('--navigation-height');
  };
}
