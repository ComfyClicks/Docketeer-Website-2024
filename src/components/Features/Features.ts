import { html } from '../../html';
import FeatureCard from './FeatureCard';
import styles from './Features.module.css';
import { featureData } from './featureData';

export default function Features() {
  return html`<div class="${styles.featuresContainer}"><div class="${styles.features}">
    <h2>Features</h2>
    <a class="${styles.article}" href="https://medium.com/@ellissong/docketeer-xix-new-features-in-uncharted-seas-3baf72099488" target="_blank" rel="noopener noreferrer">Read about us on Medium!</a>
    <ul role="list" class="${styles.featureCards}">${featureData.map(FeatureCard)}</ul>
  </div></div>`;
}
