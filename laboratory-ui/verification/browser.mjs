import { verifySupport } from './support.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { experiments } from './scenarios.mjs';

const origin = new URL(process.argv[2]).origin;
const manifest = JSON.parse(readFileSync(new URL('../build/vite/.vite/manifest.json', import.meta.url)));
const entries = Object.values(manifest).filter(chunk => chunk.isDynamicEntry && chunk.src.startsWith('src/experiments/'));
const loader = '/lab-assets/' + manifest['src/main.tsx'].file;
const renderer = '/lab-assets/' + manifest['src/render.tsx'].file;
const browser = await chromium.launch({ channel: 'chrome' });

async function verify(page, slug, tasks, language) {
  const lab = page.locator('[data-laboratory-mount]');
  const demo = page.locator('[data-laboratory-demo]');
  await page.locator('#' + slug + '-animation').scrollIntoViewIfNeeded();
  await demo.locator('svg').first().waitFor();
  assert.equal(await demo.locator('button, input').count(), 0, slug);
  assert.doesNotMatch(await demo.innerText(), /undefined|NaN/);
  const still = await demo.innerHTML();
  await page.waitForTimeout(100);
  assert.equal(await demo.innerHTML(), still, slug + ' reduced motion');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.waitForFunction(html => document.querySelector('[data-laboratory-demo]').innerHTML !== html, still);
  const moving = await demo.innerHTML();
  await page.waitForFunction(html => document.querySelector('[data-laboratory-demo]').innerHTML !== html, moving);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await lab.locator('[data-result]').count(), 0, slug);
  await page.locator('#laboratory').scrollIntoViewIfNeeded();
  assert.equal(await page.getByRole('heading', { name: 'Animation', exact: true }).count(), 0);
  if (slug === 'perpetual-motion') {
    for (const [i, task] of tasks.entries()) {
      await lab.locator('[data-task="' + task.id + '"]').waitFor();
      if (i) assert.equal(await lab.locator('[data-result=previous]').innerText(), tasks[i-1].translations[language].explanation);
      assert.equal(await lab.locator('#lab-question').innerText(), task.translations[language].question);
      const answers = lab.locator('button[aria-pressed]');
      assert.equal(await answers.count(), 3);
      const before = await lab.locator('svg').innerHTML();
      await answers.nth(task.prediction % 3).press('Enter');
      await lab.locator('[data-result=retry]').waitFor();
      assert.ok((await lab.innerText()).includes(task.translations[language].hint));
      if (task.id === 'lift') {
        assert.equal(await lab.locator('svg').innerHTML(), before);
        await answers.nth(2).press('Space');
        assert.ok((await lab.innerText()).includes(task.translations[language].hint3));
        assert.equal(await lab.locator('svg').innerHTML(), before);
      }
      await answers.nth(task.prediction - 1).click();
      await lab.locator('[data-result=solved]').waitFor();
      assert.notEqual(await lab.locator('svg').innerHTML(), before);
      assert.ok((await lab.innerText()).includes(task.translations[language].explanation));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await lab.locator('button:not([aria-pressed])').press('Enter');
    await lab.locator('[data-task="lamp"]').waitFor();
    assert.equal(await lab.locator('[data-result]').count(), 0);
    return;
  }
  const inputs = lab.locator('input[type=range]');
  const feedback = lab.locator('[data-result]');
  async function setValue(value) {
    await inputs.evaluate((element, value) => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(element, value);
      element.dispatchEvent(new Event('input', { bubbles: true }));
    }, value);
  }
  await inputs.waitFor();
  assert.equal(await lab.locator('select, button').count(), 0, slug);
  for (const [index, task] of tasks.entries()) {
    const id = slug + '/' + task.id;
    await lab.locator('[data-task="' + task.id + '"]').waitFor();
    assert.equal(await inputs.count(), 1, id);
    assert.ok(await lab.locator('.lever-metrics dd').first().isVisible(), id);
    if (index) {
      assert.ok((await feedback.innerText()).includes(tasks[index - 1].translations[language].explanation), id);
    }
    assert.ok((await lab.innerText()).includes(task.translations[language].question.split('{target}')[0].trim()), id);
    await inputs.press('Home');
    await inputs.press('End');
    await setValue(task.scenario.defaults[task.control]);
    await lab.locator('[data-result]:not([data-result="solved"])').waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), id);
    await setValue(task.prediction);
    await lab.locator('[data-result="solved"]').waitFor();
    assert.ok((await feedback.innerText()).includes(task.translations[language].explanation), id);
    assert.doesNotMatch(await lab.innerText(), /undefined|NaN/);
  }
  assert.ok(await lab.locator('.lever-metrics dd').first().isVisible(), slug);
  const readings = await lab.locator('.lever-metrics dd').allInnerTexts();
  assert.ok(readings.some(value => /[0-9]/.test(value)), slug);
  await lab.locator('button').click();
  await lab.locator('[data-task="' + tasks[0].id + '"]').waitFor();
  assert.equal(await feedback.count(), 0);
  assert.equal(Number(await inputs.inputValue()), tasks[0].scenario.defaults[tasks[0].control]);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), slug);
}

try {
  for (const [language, width] of [['en', 390], ['en', 1280]]) {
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
    const base = origin + '/learning-mode/';
    await page.goto(base + 'finding-water');
    assert.equal(loaded.size, 0);
    // A long lesson should load only the bootstrap while the reader is at the top.
    await page.goto(base + 'lever');
    const animation = page.locator('#lever-animation');
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.ok((await animation.boundingBox()).y > 840 + 400);
    assert.deepEqual([...loaded].filter(path => path.endsWith('.js')), [loader]);
    await animation.evaluate(section => window.scrollBy(0, section.getBoundingClientRect().top - innerHeight - 200));
    await animation.locator('svg').first().waitFor({ state: 'attached' });
    assert.ok(loaded.has(renderer));
    assert.ok((await animation.boundingBox()).y > 840, 'preload before the animation is visible');
    for (const hash of ['#lever-animation', '#laboratory']) {
      await page.goto(base + 'finding-water');
      await page.goto(base + 'lever' + hash);
      await page.locator('[data-laboratory-mount] input').waitFor();
      const heading = await page.locator(hash + ' :is(h2, .lab-intro)').first().boundingBox();
      assert.ok(heading.y >= 0 && heading.y < 420, hash + ' heading should be in the upper half');
    }
    for (const [slug, tasks] of Object.entries(experiments)) {
      loaded.clear();
      await page.goto(base + slug);
      await verify(page, slug, tasks, language);
      const requested = entries.filter(chunk => loaded.has('/lab-assets/' + chunk.file));
      assert.deepEqual(requested.map(chunk => chunk.src.split('/').at(-2)), [slug]);
      assert.deepEqual(errors, []);
      console.log(language, slug, tasks.length);
    }
    await verifySupport(page, origin);
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
