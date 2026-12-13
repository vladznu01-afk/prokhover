import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const origin = new URL(process.argv[2]).origin;
const browser = await chromium.launch({ channel: 'chrome' });
const scenes = [
  ['gearbox-and-rolling-mill', '[data-rolling-drive] g', false],
  ['timepieces', '[data-clock-angle]', true],
  ['flywheel', '[data-rotor-angle]', false],
  ['perpetual-motion', '[data-rotor-angle]', true],
];

try {
  const page = await browser.newPage({ viewport: { width: 1100, height: 900 }, reducedMotion: 'no-preference' });
  await page.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  for (const [slug, selector, finite] of scenes) {
    await page.goto(origin + '/learning-mode/' + slug);
    const demo = page.locator('[data-laboratory-demo]');
    const controls = demo.locator('.demo-controls').first();
    const transform = () => demo.locator(selector).first().getAttribute('transform');
    await controls.evaluate(element => element.scrollIntoView({ block: "start" }));
    await page.waitForFunction(selector => {
      const element = document.querySelector('[data-laboratory-demo] ' + selector);
      return element && element.getBoundingClientRect().top < innerHeight;
    }, selector);
    await page.waitForTimeout(250);
    await controls.getByText('Пауза', { exact: true }).click();
    const still = await transform();
    const readings = await demo.locator('dd').allTextContents();
    await page.waitForTimeout(300);
    assert.equal(await transform(), still, slug);
    await controls.getByText('Вдвое медленнее').click();
    await controls.getByText('Продолжить').click();
    await page.waitForTimeout(500);
    assert.notEqual(await transform(), still, slug);
    await controls.getByText('Вдвое медленнее').click();
    await controls.getByText('Сначала').click();
    await page.waitForTimeout(100);
    if (finite) await page.waitForTimeout(17000);
    await page.waitForTimeout(100);
    const after = await transform();
    await page.waitForTimeout(250);
    assert.equal(after === await transform(), finite, slug);
    assert.deepEqual(await demo.locator('dd').allTextContents(), readings, slug);
    if (finite) {
      await controls.getByText('Сначала').click();
      await page.waitForTimeout(400);
      assert.notEqual(await transform(), after, slug);
    }
    console.log(slug, 'playback ok');
  }
} finally {
  await browser.close();
}
