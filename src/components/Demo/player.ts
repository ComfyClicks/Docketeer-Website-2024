import type { DemoMediaAsset } from './demoData';
import styles from './Demo.module.css';

export function setupPlayer(figure: HTMLElement) {
  let video = figure.querySelector<HTMLVideoElement>('video')!;
  const button = figure.querySelector<HTMLButtonElement>('button')!;
  const icon = button.querySelector('span')!;
  let title = video.getAttribute('aria-label')!.replace(/ demonstration$/, '');
  let requested = false;
  let resumeWhenVisible = false;
  let inView = typeof IntersectionObserver === 'undefined';
  let autoplayReady = false;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const options = { signal: events.signal };
  video.muted = true;

  const updateButton = (playing: boolean) => {
    const action = playing ? 'Stop' : 'Play';
    button.setAttribute('aria-label', `${action} ${title} demonstration`);
    icon.classList.toggle(styles.playIcon, !playing);
    button.replaceChildren(icon, document.createTextNode(action));
  };
  const start = () => {
    requested = true;
    resumeWhenVisible = false;
    void video.play().catch(() => updateButton(!video.paused));
  };
  const stop = () => {
    resumeWhenVisible = false;
    if (!video.paused) video.pause();
    if (video.readyState > 0) video.currentTime = 0;
    updateButton(false);
  };
  const updateVisibility = () => {
    if (document.hidden || !inView) {
      if (!video.paused) {
        resumeWhenVisible = true;
        video.pause();
      }
    } else if (!preference.matches && (resumeWhenVisible || (autoplayReady && !requested))) start();
  };
  button.addEventListener('click', () => video.paused ? start() : stop(), options);
  for (const name of ['play', 'pause', 'ended']) {
    figure.addEventListener(name, event => {
      if (event.target === video) updateButton(name === 'play');
    }, { ...options, capture: true });
  }
  preference.addEventListener('change', () => { if (preference.matches) stop(); }, options);
  document.addEventListener('visibilitychange', updateVisibility, options);
  const observer = typeof IntersectionObserver === 'undefined' ? undefined :
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      autoplayReady = entry.intersectionRatio >= 0.25;
      updateVisibility();
    }, { threshold: [0, 0.25] });
  observer?.observe(figure);

  return {
    setMedia(media: DemoMediaAsset, nextTitle: string) {
      stop();
      requested = false;
      title = nextTitle;
      const next = video.cloneNode(false) as HTMLVideoElement;
      next.muted = true;
      next.width = media.width;
      next.height = media.height;
      next.poster = media.poster;
      next.setAttribute('aria-label', `${title} demonstration`);
      const sources = media.av1 ? [[media.av1, `video/mp4; codecs="av01.0.${media.av1Level}.08"`], [media.src, 'video/mp4']] : [[media.src, 'video/mp4']];
      for (const [src, type] of sources) {
        const source = document.createElement('source');
        source.src = src;
        source.type = type;
        next.append(source);
      }
      const fallback = document.createElement('a');
      fallback.href = media.src;
      fallback.textContent = `Download the ${title} demonstration`;
      next.append(fallback);
      video.replaceWith(next);
      video = next;
      figure.setAttribute('aria-label', `${title} demo`);
      updateButton(false);
      updateVisibility();
    },
    cleanup() {
      events.abort();
      observer?.disconnect();
      if (!video.paused) video.pause();
    },
  };
}
