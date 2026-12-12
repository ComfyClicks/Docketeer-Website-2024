import { html } from '../html';
import Navbar from './Navbar/Navbar';
import Home from './Home/Home';
import Features from './Features/Features';
import Demo from './Demo/Demo';
import GetStarted from './GetStarted/GetStarted';
import Team from './Team/Team';
import { LinkedInDefinitions } from './LinkedInIcon';

export default function Page() {
  return html`<div class="pageContainer">${LinkedInDefinitions()}
    <a class="skipLink" href="#main-content">Skip to content</a>
    <header id="navigation-root">${Navbar()}</header>
    <main>
      <div id="home" tabindex="-1" class="pageSection">${Home()}</div>
      <div id="features" tabindex="-1" class="pageSection">${Features()}</div>
      <div id="demo" tabindex="-1" class="pageSection"><div id="demo-root">${Demo()}</div></div>
      <div id="getstarted" tabindex="-1" class="pageSection">${GetStarted()}</div>
      <div id="team" tabindex="-1" class="pageSection">${Team()}</div>
    </main>
  </div>`;
}
