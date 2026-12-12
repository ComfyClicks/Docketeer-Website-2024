import { html } from '../../html';
import LinkedInIcon from '../LinkedInIcon';
import github from '../../assets/github-mark/github-mark-white.png';
import styles from './Navbar.module.css';
import docker from '../../assets/optimized/navbar-45.webp';
import dockerMedium from '../../assets/optimized/navbar-90.webp';
import dockerLarge from '../../assets/optimized/navbar-135.webp';

const sections = [['home', 'Home'], ['features', 'Features'], ['demo', 'Demo'], ['getstarted', 'Get Started'], ['team', 'Team']];

export default function Navbar() {
  return html`<nav class="${styles.navbar}" aria-label="Primary">
    <div class="${styles.navbarContainer}">
      <a class="${styles.brand}" href="#home"><img width="45" height="43" src="${docker}" srcset="${dockerMedium} 2x, ${dockerLarge} 3x" alt="">Docketeer</a>
      <button type="button" class="siteButton ${styles.menuButton}" aria-expanded="false" aria-controls="primary-links">Menu</button>
      <ul id="primary-links" class="${styles.links}">
        ${sections.map(([id, label]) => html`<li><a href="#${id}">${label}</a></li>`)}
        <li class="${styles.social}"><a href="https://github.com/open-source-labs/Docketeer-Extension" aria-label="Docketeer on GitHub" target="_blank" rel="noopener noreferrer"><img width="23" height="23" src="${github}" alt=""></a></li>
        <li><a href="https://www.linkedin.com/company/docketeer/" aria-label="Docketeer on LinkedIn" target="_blank" rel="noopener noreferrer">${LinkedInIcon({size: 23, className: 'bi bi-linkedin'})}</a></li>
      </ul>
    </div>
  </nav>`;
}
