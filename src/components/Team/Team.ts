import { html } from '../../html';
import TeamCard from './TeamCard';
import AllOthers from './AllOthers';
import people from './others';
import styles from './Team.module.css';
import currDocketeerTeam from './currDocketeerTeam';

export default function Team() {
  return html`<div class="${styles.teamContainer}">
    <h2>Meet The Docketeer Team!</h2>
    <ul role="list" class="${styles.docketeerXVIIContainer}">${currDocketeerTeam.map(TeamCard)}</ul>
    <h3>Additional contributors</h3>
    <ul role="list" class="${styles.othersContainer}">${people.map(AllOthers)}</ul>
  </div>`;
}
