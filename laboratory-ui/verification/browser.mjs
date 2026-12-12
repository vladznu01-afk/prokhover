import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { experiments } from './scenarios.mjs';

const origin = new URL(process.argv[2]).origin;
const manifest = JSON.parse(readFileSync(new URL('../build/vite/.vite/manifest.json', import.meta.url)));
const entries = Object.values(manifest).filter(chunk => chunk.isDynamicEntry);
const browser = await chromium.launch({ channel: 'chrome' });

async function verify(page, slug, tasks, language) {
  const lab = page.locator('[data-laboratory-mount]');
  await page.locator('[data-laboratory-demo] svg').first().waitFor();
  const inputs = lab.locator('input[type=range]');
  const check = lab.locator('button.lever-primary');
  const feedback = lab.locator('[data-result]');
  await inputs.first().waitFor();
  for (const [index, task] of tasks.entries()) {
    const id = slug + '/' + task.id;
    if (index) await lab.locator('.lab-task-picker select').selectOption(String(index));
    await lab.locator('[data-task="' + task.id + '"]').waitFor();
    assert.equal(await inputs.count(), 1, id);
    assert.equal(await feedback.count(), 0, id);
    assert.ok((await lab.innerText()).includes(task.translations[language].question.split('{target}')[0].trim()), id);
    await check.click();
    assert.notEqual(await feedback.getAttribute('data-result'), 'solved', id);
    await inputs.evaluate((element, value) => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(element, value);
      element.dispatchEvent(new Event('input', { bubbles: true }));
    }, task.prediction);
    await feedback.waitFor({ state: 'detached' });
    await check.click();
    assert.equal(await feedback.getAttribute('data-result'), 'solved', id);
    assert.ok((await feedback.innerText()).includes(task.translations[language].explanation), id);
  }
  await lab.locator('.lever-controls .lever-actions button').last().click();
  assert.equal(await feedback.count(), 0);
  const modes = lab.locator('.lab-modes button');
  await modes.last().click();
  await check.click();
  assert.ok((await lab.locator('.lever-metrics dd').allInnerTexts()).some(value => /[0-9]/.test(value)), slug);
  assert.doesNotMatch(await lab.innerText(), /undefined|NaN/);
  await modes.first().click();
  assert.equal(await feedback.count(), 0);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), slug);
}

try {
  for (const [language, width] of [['ru', 390], ['en', 1280]]) {
    const page = await browser.newPage({ reducedMotion: 'reduce', viewport: { width, height: 840 } });
    page.setDefaultTimeout(5000);
    const errors = [];
    const loaded = new Set();
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) return route.abort();
      if (url.pathname.startsWith('/lab-assets/')) loaded.add(url.pathname);
      return route.continue();
    });
    const base = origin + (language === 'en' ? '/en' : '') + '/learning-mode/';
    await page.goto(base + 'finding-water');
    assert.equal(loaded.size, 0);
    for (const [slug, tasks] of Object.entries(experiments)) {
      loaded.clear();
      await page.goto(base + slug);
      await verify(page, slug, tasks, language);
      const requested = entries.filter(chunk => loaded.has('/lab-assets/' + chunk.file));
      assert.deepEqual(requested.map(chunk => chunk.src.split('/').at(-2)), [slug]);
      assert.deepEqual(errors, []);
      console.log(language, slug, tasks.length);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
