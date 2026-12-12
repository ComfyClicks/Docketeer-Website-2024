import { html } from '../../html';
import { demos } from './demoData';
import DemoMedia from './DemoMedia';
import styles from './Demo.module.css';

export default function DemoImage({ currentGif }: { currentGif: number }) {
  const demo = demos[currentGif];
  return html`<div class="${styles.gifContainer}">${DemoMedia({title: demo.title, className: styles.gifs, media: demo.media})}</div>`;
}
