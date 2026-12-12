import { html } from './html';
import App from './App';
import { preloadHero } from './components/Home/Home';
import github from './assets/github-mark/github-mark-white.png';
import './global.css';

export function render() {
  return html`<link rel="preload" as="image" href="${github}">${preloadHero()}${App()}`.value;
}
