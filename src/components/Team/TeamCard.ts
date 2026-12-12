import { html } from '../../html';
import LinkedInIcon from '../LinkedInIcon';
import type { FeaturedContributor } from './types';
import githubLogo from '../../assets/github-mark/github-mark-white.png';
import styles from './Team.module.css';

export default function TeamCard({ img, imgSrcSet, name, linkedin, github }: FeaturedContributor) {
  return html`<li class="${styles.osp4box}"><img class="${styles.osp4Pic}" src="${img}" srcset="${imgSrcSet}" sizes="200px" alt="" width="200" height="200" loading="lazy" decoding="async"><p>${name}</p><a href="${github}" aria-label="${name} on GitHub" target="_blank" rel="noopener noreferrer"><img class="${styles.github}" src="${githubLogo}" alt=""></a><a href="${linkedin}" aria-label="${name} on LinkedIn" target="_blank" rel="noopener noreferrer">${LinkedInIcon({size: 18, className: 'bi bi-linkedin'})}</a></li>`;
}
