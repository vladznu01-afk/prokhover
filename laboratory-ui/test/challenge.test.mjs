import assert from 'node:assert/strict';
import test from 'node:test';
import { experiments } from '../verification/scenarios.mjs';
import { assess } from '../src/challenge.ts';
import { handStep, leverForces, liftingSetup, simulateLever } from '../src/experiments/mechanics/lever/model.ts';

const last = simulation => simulation.frames.at(-1);

for (const [slug, goals] of Object.entries(experiments)) {
  for (const goal of goals) {
    test(`${slug}/${goal.id} needs a change and can be solved with one control`, () => {
      const { defaults, read } = goal.scenario;
      assert.ok(Object.hasOwn(defaults, goal.control));
      assert.notEqual(assess(goal, read(defaults, goal.metric)), 'solved');
      assert.equal(assess(goal, read({ ...defaults, [goal.control]: goal.prediction }, goal.metric)), 'solved');
    });
  }
}

const period = experiments.timepieces.find(task => task.id === 'period');
const sway = experiments.crane.find(task => task.id === 'sway');
const lift = experiments.lever.find(task => task.id === 'lift');

test('feedback follows instrument precision, inclusive limits and tolerance', () => {
  assert.equal(assess(period, 1.469), 'solved');
  assert.equal(assess(period, 1.53), 'solved');
  assert.equal(assess(period, 1.46), 'belowGoal');
  assert.equal(assess(period, 1.54), 'aboveGoal');
  assert.equal(assess(sway, 8), 'solved');
  assert.equal(assess(sway, 8.01), 'aboveGoal');
});

test('the first lifting mark beats balance and the observation ends before flight', () => {
  assert.equal(lift.target, leverForces(liftingSetup).loadTorque);
  assert.equal(lift.firstAboveStep, liftingSetup.appliedForce * handStep);
  for (const [effortArm, verdict, direction] of [
    [0.95, 'belowGoal', 1], [1, 'atLimit', 0], [1.05, 'solved', -1], [1.1, 'aboveGoal', -1],
  ]) {
    const inputs = { ...liftingSetup, effortArm };
    assert.equal(assess(lift, leverForces(inputs).effortTorque), verdict);
    const frame = last(simulateLever(inputs, true));
    assert.equal(Math.sign(frame.rotation.angle), direction);
    assert.equal(frame.launchSpeed, 0);
  }
});

test('each follow-up requires a fresh prediction with the settings left by the last task', () => {
  for (const [slug, goals] of Object.entries(experiments)) {
    let inputs;
    for (const [index, goal] of goals.entries()) {
      const { defaults, read } = goal.scenario;
      if (goals[index - 1]?.control !== goal.control) inputs = { ...defaults };
      assert.notEqual(assess(goal, read(inputs, goal.metric)), 'solved', slug + '/' + goal.id);
      inputs[goal.control] = goal.prediction;
      assert.equal(assess(goal, read(inputs, goal.metric)), 'solved', slug + '/' + goal.id);
    }
  }
});
