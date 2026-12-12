import { html } from './html';
import Page from './components/Page';

export default function App() {
  return html`<div>${Page()}</div>`;
}
