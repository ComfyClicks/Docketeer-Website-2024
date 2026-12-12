import { html } from '../../html';
import styles from './GetStarted.module.css';
import githubLogo from '../../assets/github-mark/github-mark-white.png';
import dockerhubLogo from '../../assets/optimized/dockerhub-14.webp';
import dockerhubLogoMedium from '../../assets/optimized/dockerhub-28.webp';
import dockerhubLogoLarge from '../../assets/optimized/dockerhub-42.webp';

export default function GetStarted() {
  return html`<div class="${styles.getStartedDisplay}">
    <h2>Get Started</h2>
    <p>Install Docketeer from the Docker Desktop Extensions Marketplace or follow the installation instructions on GitHub.</p>
    <div class="actionLinks">
      <a class="siteButton siteButtonPrimary" href="https://hub.docker.com/extensions/docketeerxiv/docketeer-extension" target="_blank" rel="noopener noreferrer">Install from Docker Hub <img class="${styles.dockerLogo}" src="${dockerhubLogo}" srcset="${dockerhubLogoMedium} 2x, ${dockerhubLogoLarge} 3x" alt="" width="14" height="10"></a>
      <a class="siteButton" href="https://github.com/open-source-labs/Docketeer-Extension" target="_blank" rel="noopener noreferrer">View on GitHub <img class="${styles.logo}" src="${githubLogo}" alt=""></a>
    </div>
  </div>`;
}
