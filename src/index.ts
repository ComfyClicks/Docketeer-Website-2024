import { setupNavigation } from './components/Navbar/navigation';
import { setupDemos } from './components/Demo/controls';
import { setupFeatureReveals } from './components/Features/reveal';
import './global.css';
import './components/Home/Home.module.css';
import './components/GetStarted/GetStarted.module.css';
import './components/Team/Team.module.css';
import { startMonitoring } from './monitoring/monitoring';

const cleanups = [setupNavigation(), setupDemos(), setupFeatureReveals()];
if (import.meta.hot) import.meta.hot.dispose(() => cleanups.forEach(cleanup => cleanup()));


if (import.meta.env.PROD && (import.meta.env.VITE_ENABLE_WEB_ANALYTICS === 'true' || import.meta.env.VITE_ENABLE_SPEED_INSIGHTS === 'true')) {
  void startMonitoring();
}
