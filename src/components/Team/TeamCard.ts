import { html } from '../../html';
import LinkedInIcon from '../LinkedInIcon';
import type { Contributor, FeaturedContributor } from './types';
import githubLogo from '../../assets/github-mark/github-mark-white.png';
import styles from './Team.module.css';

export default function TeamCard(person: Contributor | FeaturedContributor) {
  const { name, linkedin, github } = person;
  const featured = 'img' in person;
  return html`<li class="${featured ? 'card ' + styles.profile : styles.person}">
    ${featured ? html`<img class="${styles.portrait}" src="${person.img}" srcset="${person.imgSrcSet}" sizes="(max-width: 456px) calc(50vw - 26px), 200px" alt="" width="200" height="200" loading="lazy" decoding="async">` : null}
    <p>${name}</p>
    <div class="${styles.links}">
      <a href="${github}" aria-label="${name} on GitHub" target="_blank" rel="noopener noreferrer"><img class="${styles.github}" src="${githubLogo}" alt=""></a>
      <a href="${linkedin}" aria-label="${name} on LinkedIn" target="_blank" rel="noopener noreferrer">${LinkedInIcon({size: 18})}</a>
    </div>
  </li>`;
}
