import { html } from '../../../html';
import { demos } from '../demoData';
import DemoMedia from '../DemoMedia';
import styles from '../Demo.module.css';

export default function Mobile({ current }: { current: number }) {
  const demo = demos[current];
  const title = demo.mobileTitle ?? demo.title;
  return html`<div>
    ${DemoMedia({title, className: styles.gifMobile, media: demo.media})}
    <div aria-live="polite">
      <div class="${styles.stableText}" data-demo-copy="true">${demos.map((item, index) => html`<span aria-hidden="${current !== index}">${item.mobileTitle ?? item.title}</span>`)}</div>
      <span class="${styles.position}" data-demo-position="true">${current + 1} of ${demos.length}</span>
    </div>
    <div class="${styles.gifMobileButtonsBox}">
      <button type="button" class="siteButton" aria-label="Previous demo" data-demo-step="-1"><span aria-hidden="true">&larr;</span> Previous</button>
      <button type="button" class="siteButton" aria-label="Next demo" data-demo-step="1">Next <span aria-hidden="true">&rarr;</span></button>
    </div>
    <p class="${styles.mobileDesc} ${styles.stableText}" data-demo-copy="true">${demos.map((item, index) => html`<span aria-hidden="${current !== index}">${item.description}</span>`)}</p>
  </div>`;
}
