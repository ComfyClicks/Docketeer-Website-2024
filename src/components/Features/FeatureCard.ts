import { html } from '../../html';
import type { FeatureRecord } from './featureData';
import styles from './Features.module.css';

export default function FeatureCard({ header, img, info }: FeatureRecord) {
  return html`<li class="${styles.featureCard}" data-testid="feature-card"><h3>${header}</h3><img class="${styles.img}" src="${img}" alt="" width="72" height="75"><p>${info}</p></li>`;
}
