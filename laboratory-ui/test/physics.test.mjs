import assert from 'node:assert/strict';
import test from 'node:test';
import { firstContact, gravity, integrateBody, integrateRotation, rotate, tangentVelocity } from '../src/physics/planar.ts';
import { hillDistance, hillGears, bicycleTransmission, simulateBicycle, standardBicycle } from '../src/experiments/mechanics/bicycle/model.ts';
import { simulateClock, standardClock } from '../src/experiments/mechanics/timepieces/model.ts';
import { craneMoment, travelTime, simulateCrane, standardCrane, startReach } from '../src/experiments/mechanics/crane/model.ts';
import { millMotion, rollingDefaults, rollingMill } from '../src/experiments/mechanics/gearbox-and-rolling-mill/model.ts';
import { stitching } from '../src/experiments/mechanics/loom-and-sewing-machine/model.ts';
import { flywheelDefaults, simulateFlywheel } from '../src/experiments/mechanics/flywheel/model.ts';
import { waterLevels, simulateWater, waterCycle } from '../src/experiments/mechanics/perpetual-motion/model.ts';
import { simulate } from '../src/physics/simulation.ts';
import { leverForces, simulateLever, standardLever } from '../src/experiments/mechanics/lever/model.ts';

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

test('the crane accelerates, brakes and stops at the requested reach while the load swings', () => {
  const { frames } = simulateCrane(standardCrane);
  assert.deepEqual([...new Set(frames.map(frame => frame.phase))], ['accelerating', 'braking', 'stationary']);
  assert.equal(frames[0].reach, startReach);
  assert.equal(frames.at(-1).reach, standardCrane.targetReach);
  assert.ok(frames.every(frame => frame.reach >= startReach && frame.reach <= standardCrane.targetReach));
  assert.ok(frames.find(frame => frame.rotation.angle < 0));
  assert.ok(frames.find(frame => frame.phase === 'stationary' && frame.rotation.angle > 0));
  const gentle = { ...standardCrane, trolleyAcceleration: 0.6 };
  assert.equal(travelTime(gentle), 10);
  assert.ok(travelTime(gentle) > travelTime(standardCrane));
  assert.ok(simulateCrane(gentle).frames.at(-1).peakSway < frames.at(-1).peakSway);
  assert.ok(Math.abs(frames.find(frame => frame.phase === 'stationary').time - travelTime(standardCrane)) < 0.02);
  const stronger = simulateCrane({ ...standardCrane, trolleyAcceleration: 2.4 }).frames;
  assert.ok(stronger.at(-1).peakSway > frames.at(-1).peakSway);
});

test('load mass changes the static moment while leaving the ideal swing unchanged', () => {
  const light = simulateCrane(standardCrane).frames.at(-1);
  const heavy = simulateCrane({ ...standardCrane, mass: standardCrane.mass * 2 }).frames.at(-1);
  assert.ok(Math.abs(light.peakSway - heavy.peakSway) < 1e-8);
  assert.equal(craneMoment(2, 20), 2 * craneMoment(2, 10));
});

test('changing only the rear sprocket halves the required pedal force over the same climb', () => {
  const [small, large] = hillGears;
  assert.equal(small.inputs.front, large.inputs.front);
  assert.equal(small.inputs.cadence, large.inputs.cadence);
  assert.equal(hillDistance, 4.2);
  assert.equal(hillDistance / small.distancePerTurn, 1);
  assert.equal(hillDistance / large.distancePerTurn, 2);
  assert.equal(small.torqueMultiplier / large.torqueMultiplier, 0.5);
});

test('bicycle gearing trades wheel torque for travel and speed at a set cadence', () => {
  const lower = { front: 32, rear: 32, cadence: 60 };
  const higher = { front: 48, rear: 16, cadence: 60 };
  const low = bicycleTransmission(lower);
  const high = bicycleTransmission(higher);
  assert.equal(high.ratio, 3 * low.ratio);
  assert.ok(Math.abs(high.speed - 3 * low.speed) < 1e-8);
  assert.equal(high.torqueMultiplier, low.torqueMultiplier / 3);
  assert.equal(simulateBicycle(higher).frames.at(-1), 2);
  assert.ok(simulateBicycle({ ...standardBicycle, cadence: 40 }).frames.length >
    simulateBicycle({ ...standardBicycle, cadence: 100 }).frames.length);
});

test('a longer pendulum extends the time between ticks and produces fewer ticks', () => {
  const short = simulateClock({ ...standardClock, length: 0.4 }).frames.at(-1);
  const long = simulateClock({ ...standardClock, length: 1.4 }).frames.at(-1);
  const metre = simulateClock(standardClock).frames.at(-1);
  assert.ok(long.halfCycle > short.halfCycle);
  assert.ok(long.ticks < short.ticks);
  assert.ok(Math.abs(metre.halfCycle - 1) < 0.02);
});

test('reduction trades output turns for torque and rolling conserves strip volume', () => {
  const result = rollingMill({ driveTeeth: 20, drivenTeeth: 40, thickness: 4 });
  assert.deepEqual(result, { turns: 0.5, torqueRatio: 2, lengthRatio: 2, finalLength: 20 });
  assert.equal(rollingMill({ driveTeeth: 20, drivenTeeth: 40, thickness: 8 }).lengthRatio, 1);
});

test('longer stitches reduce density and increase feed at the same needle rate', () => {
  assert.deepEqual(stitching({ stitchLength: 2, stitchesPerMinute: 60 }), { density: 50, feed: 120 });
  assert.deepEqual(stitching({ stitchLength: 5, stitchesPerMinute: 60 }), { density: 20, feed: 300 });
});

test('a flywheel with four times the inertia has one fourth the speed fluctuation', () => {
  const range = rimMass => {
    const final = simulateFlywheel({ ...flywheelDefaults, rimMass }).frames.at(-1);
    return final.maxSpeed - final.minSpeed;
  };
  assert.ok(Math.abs(range(4) - 4 * range(16)) < 1e-8);
});

test('a flywheel gains energy on the strong push and returns it over the weak push', () => {
  const { frames } = simulateFlywheel({ rimMass: 4, pulse: 3 });
  assert.equal(frames[0].energy, 32);
  assert.equal(frames[60].rotation.angularVelocity, 9.5);
  assert.ok(frames[60].energy > frames[0].energy);
  assert.equal(frames[120].energy, frames[0].energy);
  assert.equal(frames.at(-1).time, 4);
  assert.equal(frames.at(-1).rotation.angularVelocity, 8);
  assert.equal(frames.at(-1).rotation.angle, 35);
});

test('a brighter lamp leaves less water upstairs, even an unlit lamp cannot refill the tank', () => {
  const upper = [0, 1, 2].map(lamp => waterLevels({ lamp, battery: 0 }).upper);
  assert.deepEqual(upper, [4, 3, 2]);
});

test('one pass conserves water and the battery can restore the starting level', () => {
  for (const lamp of [0, 1, 2]) for (const battery of [0, 1, 2]) {
    const { frames } = simulateWater({ lamp, battery });
    assert.equal(frames.length, 1);
    const { upper, lower } = frames[0];
    assert.equal(upper + lower, 5);
    assert.ok(lower >= 0 && upper >= 0);
    if (lamp === 1) assert.equal(upper, 3 + battery);
  }
});

test('the gearbox turns the two rolls in opposite directions and feeds the strip to the right', () => {
  const full = millMotion(rollingDefaults, 2);
  assert.equal(full.inputAngle, 720);
  assert.equal(full.upperAngle, -360);
  assert.equal(full.lowerAngle, 360);
  assert.ok(full.exitTravel > 0);
  assert.equal(full.exitTravel, 2 * full.entryTravel);
  assert.ok(millMotion(rollingDefaults, 2.01).exitTravel > full.exitTravel);
  for (const thickness of [3, 5, 8]) {
    const frame = millMotion({ ...rollingDefaults, thickness }, 1);
    assert.ok(Math.abs(frame.entryTravel * 8 - frame.exitTravel * thickness) < 1e-8);
  }
});

test('water demonstration transfers the full tank and returns exactly the lab result', () => {
  const inputs = { lamp: 1, battery: 0 };
  const { frames } = waterCycle(inputs);
  assert.deepEqual(frames[0], { supply: 5, upper: 0, lower: 0 });
  assert.deepEqual(frames[150], { supply: 2.5, upper: 1.5, lower: 1 });
  assert.ok(frames.every(({ supply, upper, lower }) => Math.abs(supply + upper + lower - 5) < 1e-10));
  assert.deepEqual(frames.at(-1), { supply: 0, ...waterLevels(inputs) });
});
