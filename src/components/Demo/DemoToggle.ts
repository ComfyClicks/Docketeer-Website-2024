import { html } from '../../html';
import { demos } from './demoData';
import styles from './Demo.module.css';

export default function DemoToggle({ currentGif }: { currentGif: number }) {
  return html`<div class="${styles.mainContainer}">
    <p class="${styles.action}">Click to see a demo of each feature!</p>
    <div class="${styles.toggleContainer}">${demos.map((demo, index) => html`<button type="button" class="siteButton ${styles.toggle}" aria-pressed="${currentGif === index}" data-demo-index="${index}">${demo.title}</button>`)}</div>
    <p class="${styles.descriptions} ${styles.stableText}" data-demo-copy="true">${demos.map((demo, index) => html`<span aria-hidden="${currentGif !== index}">${demo.description}</span>`)}</p>
  </div>`;
}
