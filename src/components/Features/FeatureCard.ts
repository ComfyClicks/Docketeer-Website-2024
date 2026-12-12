import { html } from '../../html';
import type { FeatureRecord } from './featureData';
import styles from './Features.module.css';

export default function FeatureCard({ header, img, info }: FeatureRecord) {
  return html`<li class="card ${styles.featureCard}" data-testid="feature-card">
    <img class="${styles.img}" src="${img}" alt="" width="120" height="72">
    <h3>${header}</h3>
    <p>${info}</p>
  </li>`;
}
