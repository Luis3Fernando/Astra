export const ringFrontHalfPath = (rx: number, ry: number) => `M ${-rx} 0 A ${rx} ${ry} 0 0 0 ${rx} 0`;

export const chordHalfWidth = (radius: number, offsetFromCenter: number) =>
  Math.sqrt(Math.max(radius ** 2 - offsetFromCenter ** 2, 0));

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

export const circleArcPath = (
  center: { x: number; y: number },
  radius: number,
  startDegrees: number,
  endDegrees: number,
) => {
  const start = toRadians(startDegrees);
  const end = toRadians(endDegrees);
  const startX = center.x + radius * Math.cos(start);
  const startY = center.y + radius * Math.sin(start);
  const endX = center.x + radius * Math.cos(end);
  const endY = center.y + radius * Math.sin(end);
  const largeArc = endDegrees - startDegrees > 180 ? 1 : 0;
  return `M ${startX} ${startY} A ${radius} ${radius} 0 ${largeArc} 1 ${endX} ${endY}`;
};
