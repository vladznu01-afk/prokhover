import assert from 'node:assert/strict';
import test from 'node:test';
import { firstContact, gravity, integrateBody, integrateRotation, rotate, tangentVelocity } from '../src/physics/planar.ts';
import { simulate } from '../src/physics/simulation.ts';
import { leverForces, simulateLever, standardLever } from '../src/lever-model.ts';

test('rotation and gravity integrate position and velocity in SI units', () => {
  assert.deepEqual(integrateRotation({ angle: 0, angularVelocity: 0 }, 12, 3, 0.5),
    { angle: 0.5, angularVelocity: 2 });
  const point = rotate({ x: -1, y: 0 }, -Math.PI / 2);
  assert.ok(Math.abs(point.x) < 1e-8);
  assert.equal(point.y, 1);
  assert.equal(tangentVelocity(point, -2).x, 2);
  const falling = integrateBody({ position: { x: 0, y: 1 }, velocity: { x: 2, y: 0 } }, { x: 0, y: -gravity }, 0.2);
  assert.equal(falling.position.x, 0.4);
  assert.ok(Math.abs(falling.position.y - (1 - 0.02 * gravity)) < 1e-8);
});

test('the first contact respects the segment boundaries', () => {
  const floor = { centre: { x: 0, y: 0 }, normal: { x: 0, y: 1 }, halfLength: Infinity };
  const board = { ...floor, centre: { x: 0, y: 1 }, halfLength: 1 };
  assert.deepEqual(firstContact({ x: 0, y: 3 }, { x: 0, y: 0 }, 0.25, [floor, board]), { x: 0, y: 1.25 });
  assert.deepEqual(firstContact({ x: 2, y: 3 }, { x: 2, y: 0 }, 0.25, [board, floor]), { x: 2, y: 0.25 });
});

test('fixed simulation steps end at the first finished frame', () => {
  const result = simulate(0, (index, dt) => {
    assert.equal(dt, 1 / 120);
    return index + 1;
  }, index => index === 3);
  assert.deepEqual(result.frames, [0, 1, 2, 3]);
});

test('balanced and downward lever runs do not launch the stone', () => {
  const balanced = { ...standardLever, appliedForce: 50 };
  assert.equal(leverForces(balanced).outcome, 'balance');
  const held = simulateLever(balanced).frames;
  assert.equal(held.length, 1);
  assert.equal(held[0].phase, 'balanced');

  const lowered = simulateLever({ ...standardLever, appliedForce: 30 }).frames.at(-1);
  assert.ok(lowered.rotation.angle > 0);
  assert.equal(lowered.phase, 'stopped');
  assert.equal(lowered.launchSpeed, 0);
});

test('greater torque produces a faster release and higher trajectory before landing', () => {
  const settings = { loadWeight: 40, loadArm: 0.95, effortArm: 1.3, appliedForce: 60 };
  const weak = simulateLever(settings).frames;
  const strong = simulateLever({ ...settings, appliedForce: 180 }).frames;
  for (const frames of [weak, strong]) {
    const released = frames.find(frame => frame.phase === 'airborne');
    assert.ok(released.stone.velocity.y > 0);
    assert.equal(released.rotation.angularVelocity, 0);
    assert.equal(frames.at(-1).phase, 'landed');
    assert.deepEqual(frames.at(-1).stone.velocity, { x: 0, y: 0 });
  }
  assert.ok(strong.at(-1).launchSpeed > weak.at(-1).launchSpeed);
  const apex = frames => Math.max(...frames.map(frame => frame.stone.position.y));
  assert.ok(apex(strong) > apex(weak));
});
