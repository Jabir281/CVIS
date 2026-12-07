export type SceneKind = 'hero' | 'goal' | 'brain';
/** Both the WebGL view and the fallback poster use the same samples. */
export function randomSequence(seed = 2026): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/** Ported from the approved Stitch equations, including the tapered Apply helix. */
export function pointPositions(kind: 'hero' | 'goal'): Float32Array {
  const count = kind === 'hero' ? 3200 : 1200;
  const points = new Float32Array(count * 3);
  const random = randomSequence();
  for (let index = 0; index < count; index++) {
    let x: number, y: number, z: number;
    if (kind === 'goal') {
      const t = index / count * Math.PI * 12;
      const radius = 6 + index / count * 16;
      x = Math.cos(t) * radius;
      y = (index / count - 0.5) * 32;
      z = Math.sin(t) * radius;
    } else {
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(random() * 2 - 1);
      const radius = 21 + Math.sin(theta * 4) * Math.cos(phi * 3) * 3.5 + (random() - 0.5) * 5;
      x = radius * Math.sin(phi) * Math.cos(theta);
      y = radius * Math.sin(phi) * Math.sin(theta) * 0.92;
      z = radius * Math.cos(phi);
    }
    points.set([x, y, z], index * 3);
  }
  return points;
}
