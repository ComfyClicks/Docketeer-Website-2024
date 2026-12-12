import { html } from '../../html';
import DemoToggle from './DemoToggle';
import DemoImage from './DemoImage';
import Mobile from './DemoMobile/Mobile';
import styles from './Demo.module.css';

export default function Demo() {
  return html`<div class="${styles.demoDisplayLoaded}" data-demos="true">
    <h2>See Docketeer in Action</h2>
    <div class="${styles.desktop}" data-demo-layout="desktop"><div class="${styles.demoContainer}">${DemoToggle({currentGif: 0})}${DemoImage({currentGif: 0})}</div></div>
    <div class="${styles.mobile}" data-demo-layout="mobile">${Mobile({current: 0})}</div>
  </div>`;
}
