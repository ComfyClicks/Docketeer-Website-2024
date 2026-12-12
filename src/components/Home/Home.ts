import { html } from '../../html';
import styles from './Home.module.css';
import docker from '../../assets/optimized/hero-350.webp';
import dockerLarge from '../../assets/optimized/hero-517.webp';

const sources = `${docker} 350w, ${dockerLarge} 517w`;
const sizes = '(max-width: 400px) calc(100vw - 48px), 350px';

export function preloadHero() {
  return html`<link rel="preload" as="image" imagesrcset="${sources}" imagesizes="${sizes}" fetchpriority="high">`;
}

export default function Home() {
  return html`<div class="${styles.homeLoaded}">
    <div class="${styles.left}"><div class="${styles.description}">
      <h1 id="main-content" tabindex="-1" class="${styles.mainTitle}">Introducing Docketeer XX</h1>
      <p>Docketeer is a user-friendly container management application with intuitive interfaces and visualization tools for Docker containers and Kubernetes clusters.</p>
      <br>
      <div class="${styles.explore}"><a class="siteButton siteButtonPrimary" href="#features">Start Exploring</a></div>
    </div></div>
    <div class="${styles.right}"><img src="${docker}" srcset="${sources}" sizes="${sizes}" fetchpriority="high" alt="" width="517" height="469"></div>
  </div>`;
}
