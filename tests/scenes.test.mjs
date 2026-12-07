import assert from 'node:assert/strict';
import test from 'node:test';
import { pointPositions } from '../components/three/geometry.ts';
import { createFrameLoop } from '../components/three/frame-loop.ts';

test('reference scenes have deterministic volumetric points and one tapered pipeline helix', () => {
  const hero = pointPositions('hero');
  assert.equal(hero.length, 3200 * 3);
  assert.deepEqual(hero, pointPositions('hero'));
  const helix = pointPositions('goal');
  assert.equal(helix.length, 1200 * 3);
  assert.deepEqual(helix, pointPositions('goal'));
  for (const points of [hero, helix]) assert.ok(points.every(Number.isFinite));
  for (const index of [0, 100, 600, 1199]) {
    const [x, y, z] = helix.slice(index * 3, index * 3 + 3);
    assert.ok(Math.abs(Math.hypot(x, z) - (6 + index / 1200 * 16)) < 0.00001);
    assert.ok(Math.abs(y - (index / 1200 - 0.5) * 32) < 0.00001);
  }
  assert.ok(Math.abs(helix[3 * 44 + 2]) > 6);
});

test('offscreen/hidden/paused lifecycle has one loop and teardown cancels it', () => {
  let sequence = 0;
  const callbacks = new Map();
  const draws = [];
  const loop = createFrameLoop((callback) => { callbacks.set(++sequence, callback); return sequence; }, (id) => callbacks.delete(id), (delta) => draws.push(delta));
  loop.setActive(true);
  loop.setActive(true);
  assert.equal(callbacks.size, 1);
  const run = (time) => { const [id, callback] = callbacks.entries().next().value; callbacks.delete(id); callback(time); };
  run(1000);
  assert.equal(callbacks.size, 1);
  run(9000);
  assert.equal(draws[1], 0.05);
  loop.setActive(false);
  assert.equal(callbacks.size, 0);
  loop.setActive(true);
  run(99000);
  assert.equal(draws[2], 0);
  loop.dispose();
  assert.equal(callbacks.size, 0);
  loop.setActive(true);
  assert.equal(callbacks.size, 0);
});
