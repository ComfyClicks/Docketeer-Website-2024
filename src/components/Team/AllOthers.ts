import { html } from '../../html';
import LinkedInIcon from '../LinkedInIcon';
import type { Contributor } from './types';
import githubLogo from '../../assets/github-mark/github-mark-white.png';
import styles from './Team.module.css';

export default function AllOthers({ name, linkedin, github }: Contributor) {
  return html`<li><p class="${styles.person}">${name}<span class="${styles.links}"><a href="${github}" aria-label="${name} on GitHub"><img class="${styles.github}" src="${githubLogo}" alt=""></a> <a href="${linkedin}" aria-label="${name} on LinkedIn">${LinkedInIcon({size: 14, className: styles.linkedin})}</a></span></p></li>`;
}
