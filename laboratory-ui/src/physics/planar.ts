export type Point = { x: number; y: number };
export type Body = { position: Point; velocity: Point };
export type Rotation = { angle: number; angularVelocity: number };
export type Surface = { centre: Point; normal: Point; halfLength: number };

export const gravity = 9.81;
export const radiansPerDegree = Math.PI / 180;

export function integrateRotation(rotation: Rotation, torque: number, inertia: number, dt: number): Rotation {
  const acceleration = torque / inertia;
  return {
    angle: rotation.angle + rotation.angularVelocity * dt + acceleration * dt ** 2 / 2,
    angularVelocity: rotation.angularVelocity + acceleration * dt,
  };
}

// Angles here use the mathematical convention: counterclockwise in a y-up plane.
export function rotate(point: Point, angle: number): Point {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return { x: point.x * cos - point.y * sin, y: point.x * sin + point.y * cos };
}

export function tangentVelocity(point: Point, angularVelocity: number): Point {
  return { x: -point.y * angularVelocity, y: point.x * angularVelocity };
}

export function integrateBody(body: Body, acceleration: Point, dt: number): Body {
  return {
    position: {
      x: body.position.x + body.velocity.x * dt + acceleration.x * dt ** 2 / 2,
      y: body.position.y + body.velocity.y * dt + acceleration.y * dt ** 2 / 2,
    },
    velocity: {
      x: body.velocity.x + acceleration.x * dt,
      y: body.velocity.y + acceleration.y * dt,
    },
  };
}

/** First crossing by a circle against the face of a stationary segment with a unit normal. */
export function firstContact(from: Point, to: Point, radius: number, surfaces: readonly Surface[]): Point | undefined {
  let nearest: Point | undefined;
  let earliest = 1;
  for (const { centre, normal, halfLength } of surfaces) {
    const start = (from.x - centre.x) * normal.x + (from.y - centre.y) * normal.y - radius;
    const end = (to.x - centre.x) * normal.x + (to.y - centre.y) * normal.y - radius;
    if (start < -1e-8 || end > 0 || end >= start) continue;

    const fraction = Math.max(0, start / (start - end));
    if (fraction > earliest) continue;

    const point = {
      x: from.x + (to.x - from.x) * fraction,
      y: from.y + (to.y - from.y) * fraction,
    };
    const alongSegment = (point.x - centre.x) * normal.y - (point.y - centre.y) * normal.x;
    if (Math.abs(alongSegment) <= halfLength) {
      nearest = point;
      earliest = fraction;
    }
  }
  return nearest;
}
