import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { parse } from 'yaml';

const directory = new URL('../../mechanics-laboratory/src/main/resources/laboratory/experiments/', import.meta.url);

const root = new URL('../src/experiments/', import.meta.url);
const scenarios = new Map();
for (const discipline of readdirSync(root, { withFileTypes: true }).filter(entry => entry.isDirectory())) {
  for (const slug of readdirSync(new URL(discipline.name + '/', root))) {
    const folder = new URL(discipline.name + '/' + slug + '/', root);
    if (!existsSync(new URL('index.tsx', folder))) continue;
    assert.ok(!scenarios.has(slug), 'Duplicate topic: ' + slug);
    scenarios.set(slug, await import(new URL('scenario.mjs', folder)));
  }
}

export const experiments = {};
for (const file of readdirSync(directory).filter(name => name.endsWith('.yml'))) {
  const slug = file.slice(0, -4);
  const config = parse(readFileSync(new URL(file, directory), 'utf8')).prokhover.laboratory.experiments;
  assert.deepEqual(Object.keys(config), [slug], file);
  const scenario = scenarios.get(slug);
  assert.ok(scenario, 'Missing laboratory: ' + slug);
  assert.deepEqual(Object.keys(scenario.predictions).sort(), config[slug].challenges.map(task => task.id).sort(), slug);
  experiments[slug] = config[slug].challenges.map(task => {
    return { ...task, scenario, prediction: scenario.predictions[task.id] };
  });
}
assert.deepEqual([...scenarios.keys()].sort(), Object.keys(experiments).sort());
