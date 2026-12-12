import { html } from '../../html';
import styles from './Home.module.css';
import docker from '../../assets/optimized/hero-350.webp';
import dockerLarge from '../../assets/optimized/hero-517.webp';

const sources = `${docker} 350w, ${dockerLarge} 517w`;
const sizes = '(max-width: 900px) min(67vw, 315px), min(34vw, 415px)';

export function preloadHero() {
  return html`<link rel="preload" as="image" imagesrcset="${sources}" imagesizes="${sizes}" fetchpriority="high">`;
}

export default function Home() {
  return html`<div class="${styles.hero}">
    <div class="${styles.intro}">
      <h1 id="main-content" tabindex="-1" class="${styles.mainTitle}">
        <span class="${styles.introducing}">Introducing</span> Docketeer <span class="${styles.version}">XX</span>
      </h1>
      <p>Manage Docker containers, visualize resource usage, and monitor Kubernetes clusters in one open-source Docker Desktop extension.</p>
      <div class="actionLinks">
        <a class="siteButton siteButtonPrimary" href="#features">Start Exploring</a>
        <a class="siteButton" href="#demo">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M5 4a1.5 1.5 0 0 1 2.3-1.3l13 8a1.5 1.5 0 0 1 0 2.6l-13 8A1.5 1.5 0 0 1 5 20Z"/></svg>
          Watch Demo
        </a>
      </div>
    </div>
    <img class="${styles.whale}" src="${docker}" srcset="${sources}" sizes="${sizes}" fetchpriority="high" alt="" width="517" height="469">
  </div>`;
}
