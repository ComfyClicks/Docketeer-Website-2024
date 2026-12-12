import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { createMonitoring, filterTelemetry } from '../../src/monitoring/core.ts';

function setup(t: TestContext) {
  const location = { origin: 'https://docketeer.io' };
  const privacy = { doNotTrack: '0', globalPrivacyControl: false };
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', { configurable: true, value: { location } });
  t.after(() => {
    if (previousWindow) Object.defineProperty(globalThis, 'window', previousWindow);
    else Reflect.deleteProperty(globalThis, 'window');
  });
  t.mock.getter(globalThis, 'navigator', () => privacy as unknown as Navigator);
  const environment = { PROD: true, VITE_ENABLE_WEB_ANALYTICS: 'true', VITE_ENABLE_SPEED_INSIGHTS: 'true' };
  const analytics = t.mock.fn((_options: Parameters<typeof import('@vercel/analytics').inject>[0]) => {});
  const speed = t.mock.fn((_options: Parameters<typeof import('@vercel/speed-insights').injectSpeedInsights>[0]) => {});
  const loaders = {
    analytics: t.mock.fn(async () => ({ inject: analytics })),
    speedInsights: t.mock.fn(async () => ({ injectSpeedInsights: speed })),
  };
  return { location, privacy, environment, analytics, speed, loaders, start: createMonitoring(environment, loaders) };
}

test('removes query, fragment and route details without mutating the input', () => {
  const event = { type: 'vital', url: 'https://docketeer.io/?email=private#secret', route: '/?secret' };
  assert.deepEqual(filterTelemetry(event), { type: 'vital', url: 'https://docketeer.io/', route: '/' });
  assert.ok(event.url.includes('email=private'));
});

for (const url of ['not a url', 'https://other.example/', 'https://docketeer.io/private', 'https://user:secret@docketeer.io/']) {
  test(`drops unsupported event URL ${url}`, () => {
    assert.equal(filterTelemetry({ type: 'pageview', url }), null);
  });
}

test('drops custom analytics events', () => {
  assert.equal(filterTelemetry({ type: 'event', url: 'https://docketeer.io/' }), null);
});

test('initializes both selected SDKs once and passes filtering/sampling options', async t => {
  const { start, analytics, speed } = setup(t);
  await Promise.all([start(), start()]);
  assert.equal(analytics.mock.callCount(), 1);
  assert.equal(speed.mock.callCount(), 1);
  assert.deepEqual(analytics.mock.calls[0].arguments, [{ mode: 'production', debug: false, beforeSend: filterTelemetry }]);
  assert.deepEqual(speed.mock.calls[0].arguments, [{ debug: false, sampleRate: 0.1, softNavs: false, route: '/', beforeSend: filterTelemetry }]);
});

for (const condition of ['development', 'preview', 'disabled', 'dnt', 'gpc']) {
  test(`does not initialize monitoring for ${condition}`, async t => {
    const { start, environment, location, privacy, analytics, speed, loaders } = setup(t);
    if (condition === 'development') environment.PROD = false;
    if (condition === 'preview') location.origin = 'https://docketeer-preview.vercel.app';
    if (condition === 'disabled') {
      environment.VITE_ENABLE_WEB_ANALYTICS = 'false';
      environment.VITE_ENABLE_SPEED_INSIGHTS = 'false';
    }
    if (condition === 'dnt') privacy.doNotTrack = '1';
    if (condition === 'gpc') privacy.globalPrivacyControl = true;
    await start();
    assert.equal(analytics.mock.callCount(), 0);
    assert.equal(speed.mock.callCount(), 0);
    assert.equal(loaders.analytics.mock.callCount(), 0);
    assert.equal(loaders.speedInsights.mock.callCount(), 0);
  });
}

test('each integration can be enabled independently', async t => {
  const { start, environment, analytics, speed } = setup(t);
  environment.VITE_ENABLE_SPEED_INSIGHTS = 'false';
  await start();
  assert.equal(analytics.mock.callCount(), 1);
  assert.equal(speed.mock.callCount(), 0);
});

test('optional SDK initialization failure does not reject site startup', async t => {
  const { start, analytics, speed } = setup(t);
  analytics.mock.mockImplementationOnce(() => { throw new Error('SDK failure'); });
  const warning = t.mock.method(console, 'warn', () => {});
  assert.equal(await start(), undefined);
  assert.equal(speed.mock.callCount(), 1);
  assert.deepEqual(warning.mock.calls[0].arguments, ['[Docketeer] Optional monitoring could not initialize.']);
});
