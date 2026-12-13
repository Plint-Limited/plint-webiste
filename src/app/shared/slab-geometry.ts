export interface SlabFaces {
  readonly top: string;
  readonly left: string;
  readonly right: string;
}

/** Isometric projection from the prototype: converts x, y, z into screen x and y. */
export function isometricPoint(
  centerX: number,
  centerY: number,
  x: number,
  y: number,
  z: number,
): readonly [number, number] {
  return [centerX + (x - y) * 0.866, centerY + (x + y) * 0.5 - z];
}

/** Draws the three visible faces of a slab as SVG polygon point strings. */
export function slabFaces(
  centerX: number,
  centerY: number,
  halfSize: number,
  baseZ: number,
  height: number,
): SlabFaces {
  const topZ = baseZ + height;
  const point = (x: number, y: number, z: number): readonly [number, number] =>
    isometricPoint(centerX, centerY, x, y, z);
  const polygon = (points: readonly (readonly [number, number])[]): string =>
    points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const a = halfSize;

  return {
    right: polygon([
      point(a, a, topZ),
      point(a, -a, topZ),
      point(a, -a, baseZ),
      point(a, a, baseZ),
    ]),
    left: polygon([point(-a, a, topZ), point(a, a, topZ), point(a, a, baseZ), point(-a, a, baseZ)]),
    top: polygon([point(-a, -a, topZ), point(a, -a, topZ), point(a, a, topZ), point(-a, a, topZ)]),
  };
}
