import { html } from '../../html';
import type { DemoMediaAsset } from './demoData';
import styles from './Demo.module.css';

interface DemoMediaProps { media: DemoMediaAsset; title: string; className: string; }

export default function DemoMedia({ media, title, className }: DemoMediaProps) {
  return html`<figure aria-label="${title} demo" class="${styles.mediaFrame}">
    <video class="${className}" aria-label="${title} demonstration" muted playsinline loop preload="none" loading="lazy" width="${media.width}" height="${media.height}" poster="${media.poster}">
      ${media.av1 ? html`<source src="${media.av1}" type="video/mp4; codecs=&quot;av01.0.${media.av1Level}.08&quot;">` : null}
      <source src="${media.src}" type="video/mp4">
      <a href="${media.src}">Download the ${title} demonstration</a>
    </video>
    <button type="button" class="siteButton" aria-label="Play ${title} demonstration"><span class="${styles.playbackIcon} ${styles.playIcon}" aria-hidden="true"></span>Play</button>
  </figure>`;
}
