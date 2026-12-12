import { createMonitoring } from './core';

export const startMonitoring = /* @__PURE__ */ createMonitoring(import.meta.env, {
  analytics: () => import('@vercel/analytics'),
  speedInsights: () => import('@vercel/speed-insights'),
});
