import { demos } from './demoData';
import { setupPlayer } from './player';

export function setupDemos(root: ParentNode = document) {
  const container = root.querySelector<HTMLElement>('[data-demos]');
  if (!container) return () => {};
  const events = new AbortController();
  const options = { signal: events.signal };
  const layouts = [...container.querySelectorAll<HTMLElement>('[data-demo-layout]')];
  let current = 0;
  let focusedControl: HTMLElement | null = null;
  container.addEventListener('focusin', event => { focusedControl = event.target as HTMLElement; }, options);
  container.addEventListener('focusout', event => {
    if (event.relatedTarget && !container.contains(event.relatedTarget as Node)) focusedControl = null;
  }, options);
  const resize = () => {
    // CSS can blur the control before the browser delivers its resize event.
    const focused = document.activeElement === document.body ? focusedControl : document.activeElement;
    const focusedLayout = layouts.find(layout => !layout.hidden && focused && layout.contains(focused));
    for (const layout of layouts) layout.hidden = (layout.dataset.demoLayout === 'mobile') !== (window.innerWidth <= 700);
    if (focusedLayout?.hidden) {
      layouts.find(layout => !layout.hidden)?.querySelector<HTMLButtonElement>('[aria-pressed="true"], [data-demo-step="1"]')?.focus();
    }
  };
  resize();
  const players = layouts.map(layout => setupPlayer(layout.querySelector('figure')!));
  const select = (index: number) => {
    const next = (index + demos.length) % demos.length;
    if (next === current) return;
    current = next;
    const demo = demos[current];
    layouts.forEach((layout, index) => {
      for (const button of layout.querySelectorAll<HTMLElement>('[data-demo-index]')) {
        button.setAttribute('aria-pressed', String(Number(button.dataset.demoIndex) === current));
      }
      for (const group of layout.querySelectorAll<HTMLElement>('[data-demo-copy]')) {
        [...group.children].forEach((item, index) => item.setAttribute('aria-hidden', String(index !== current)));
      }
      const position = layout.querySelector('[data-demo-position]');
      if (position) position.textContent = `${current + 1} of ${demos.length}`;
      const title = layout.dataset.demoLayout === 'mobile' ? demo.mobileTitle ?? demo.title : demo.title;
      players[index].setMedia(demo.media, title);
    });
  };
  container.addEventListener('click', event => {
    const target = (event.target as Element).closest<HTMLElement>('[data-demo-index], [data-demo-step]');
    if (target?.dataset.demoIndex !== undefined) select(Number(target.dataset.demoIndex));
    if (target?.dataset.demoStep !== undefined) select(current + Number(target.dataset.demoStep));
  }, options);
  window.addEventListener('resize', resize, options);
  return () => {
    events.abort();
    players.forEach(player => player.cleanup());
  };
}
