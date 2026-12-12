import assert from 'node:assert/strict';
import test from 'node:test';
import { assess, challenges } from '../src/challenge.ts';
import { leverForces, liftingSetup, simulateLever } from '../src/lever-model.ts';
import { simulateCrane, standardCrane } from '../src/crane-model.ts';
import { bicycleTransmission, standardBicycle } from '../src/bicycle-model.ts';
import { simulateClock, standardClock } from '../src/clock-model.ts';
import {
  energyDefaults, flywheelDefaults, rollingDefaults, sewingDefaults,
  rollingMill, simulateEnergy, simulateFlywheel, stitching,
} from '../src/mechanics-models.ts';

const last = simulation => simulation.frames.at(-1);

const trials = {
  lever: [liftingSetup, 1.05, inputs => leverForces(inputs).effortTorque],
  crane: [standardCrane, 0.6, inputs => last(simulateCrane(inputs)).peakSway],
  bicycle: [standardBicycle, 18, inputs => bicycleTransmission(inputs).distancePerTurn],
  clock: [standardClock, 0.55, inputs => 2 * last(simulateClock(inputs)).halfCycle],
  rolling: [rollingDefaults, 5, inputs => rollingMill(inputs).lengthRatio],
  sewing: [sewingDefaults, 4, inputs => stitching(inputs).density],
  flywheel: [flywheelDefaults, 12, inputs => {
    const frame = last(simulateFlywheel(inputs));
    return frame.maxSpeed - frame.minSpeed;
  }],
  energy: [energyDefaults, 6.4, inputs => last(simulateEnergy(inputs)).energy],
};

for (const [name, goal] of Object.entries(challenges)) {
  test(`${name} needs a change and can be solved with one control`, () => {
    const [defaults, prediction, read] = trials[name];
    assert.notEqual(assess(goal, read(defaults)), 'solved');
    assert.equal(assess(goal, read({ ...defaults, [goal.control]: prediction })), 'solved');
  });
}

test('feedback follows instrument precision, inclusive limits and tolerance', () => {
  assert.equal(assess(challenges.clock, 1.469), 'solved');
  assert.equal(assess(challenges.clock, 1.53), 'solved');
  assert.equal(assess(challenges.clock, 1.46), 'belowGoal');
  assert.equal(assess(challenges.clock, 1.54), 'aboveGoal');
  assert.equal(assess(challenges.crane, 8), 'solved');
  assert.equal(assess(challenges.crane, 8.01), 'aboveGoal');
});

test('the first lifting mark beats balance and the observation ends before flight', () => {
  for (const [effortArm, verdict, direction] of [
    [0.95, 'belowGoal', 1], [1, 'atLimit', 0], [1.05, 'solved', -1], [1.1, 'aboveGoal', -1],
  ]) {
    const inputs = { ...liftingSetup, effortArm };
    assert.equal(assess(challenges.lever, leverForces(inputs).effortTorque), verdict);
    const frame = last(simulateLever(inputs, true));
    assert.equal(Math.sign(frame.rotation.angle), direction);
    assert.equal(frame.launchSpeed, 0);
  }
});
