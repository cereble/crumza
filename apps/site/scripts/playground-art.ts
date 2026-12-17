import { printNames, renderPrint } from '../src/prints.ts';

/** The gallery prints double as downloadable, self-contained SVGs. */
function gradient(id: string, colours: string[]): string {
  const stops = colours.map((colour, i) => `<stop offset="${i / (colours.length - 1)}" stop-color="${colour}"/>`);
  return `<linearGradient id="${id}" x2="0.86" y2="1">${stops.join('')}</linearGradient>`;
}

const prints = Object.fromEntries(printNames.map((name) => [name.toLowerCase(), renderPrint(name)]));

// The same low sun and ridgeline composition at three different times of day.
function landscape(seed: number, sky: string[], sun: string, ridges: string[]): string {
  const x = [392, 212, 484][seed] ?? 392;
  const mountains = ridges.map((colour, i) => {
    const height = (p: number) =>
      Math.round(
        194 +
          34 * i +
          Math.sin(p / 112 + seed * 7 + i * 4) * 44 +
          Math.sin(p / 40 + seed * 3 + i * 4) * 12 +
          Math.sin(p / 15 + i) * 5 +
          Math.sin(p / 6.1 + i) * 2 +
          Math.sin(p * 3.8 + seed) * 1.6,
      );
    let path = `M0 480V${height(0)}`;
    for (let j = 4; j <= 720; j += 4) path += `L${j} ${height(j)}`;
    return `<path fill="${colour}" d="${path}V480Z"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 480" width="720" height="480">
    <defs>${gradient('sky', sky)}<radialGradient id="air"><stop stop-color="${sun}" stop-opacity=".68"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>
    <rect width="720" height="480" fill="url(#sky)"/>
    <circle cx="${x}" cy="166" r="236" fill="url(#air)"/>
    <circle cx="${x}" cy="166" r="56" fill="${sun}"/>
    ${mountains.join('')}</svg>`;
}
const covers = {
  daybreak: landscape(0, ['#ef767a', '#ffac71', '#ffca96'], '#fff7c2', [
    '#f48a5a',
    '#d34d3c',
    '#9d2842',
    '#621b3f',
    '#371837',
    '#211528',
    '#170f20',
  ]),
  drift: landscape(1, ['#273784', '#968bf9', '#ffb8e5'], '#fff3ef', [
    '#8d77dd',
    '#6c53c6',
    '#483398',
    '#2e2679',
    '#251b57',
    '#131446',
    '#101137',
  ]),
  canopy: landscape(2, ['#398e9f', '#9de6c9', '#e0eba7'], '#faffce', [
    '#5eb7a0',
    '#379887',
    '#238575',
    '#17645c',
    '#0a4a4c',
    '#0a303a',
    '#071d2c',
  ]),
};
// The transparent sculptures in the slide deck and the WebGL fallback are built offline.
const inks = {
  Orbit: ['#171e34', '#283352', '#435879', '#788aaf', '#a5b2d1', '#697ca4', '#364263', '#1d253e'],
  Iris: ['#302337', '#584358', '#8c6680', '#b08a9a', '#dcbfc1', '#bd99a9', '#806782', '#493750'],
  Reef: ['#183032', '#294342', '#4a6866', '#7f9790', '#afbeb0', '#718c85', '#435f5c', '#213a39'],
};
const tau = Math.PI * 2;
const { sin, cos, hypot } = Math;
const n = (value: number) => Number(value.toFixed(2));
type Point = [number, number, number];
type Curve = (t: number) => Point;

// Project a stack of polished cross-sections along a spatial curve. Back faces paint first.
function coil(path: Curve, width: number, count: number, twist: number): string {
  const layers = Array.from({ length: count }, (_, i) => {
    const t = (i / count) * tau;
    const [x, y, z] = path(t);
    const [x1, y1, z1] = path(t + 0.001);
    const dx = x1 - x,
      dy = y1 - y,
      dz = z1 - z;
    const angle = Math.atan2(dy, dx);
    const depth = dz / hypot(dx, dy, dz);
    const r = width * (1 + z / 1200) * (1 + 0.13 * Math.cos(t * 3 + twist));
    const axis = t * 1.5 + twist;
    const d = Math.max(0.08, Math.abs(depth));
    const transform = `translate(${n(x)} ${n(y)}) rotate(${n((angle * 360) / tau)}) scale(${n((d * r) / 100)} ${n(r / 100)}) rotate(${n((axis * 360) / tau)})`;
    return { z, layer: `<use href="#foil" transform="${transform}"/>` };
  });
  return layers
    .sort((a, b) => a.z - b.z)
    .map(({ layer }) => layer)
    .join('');
}

function sculpture({
  count,
  bend,
  rotation,
  path,
  ink = 'Orbit',
}: {
  count: number;
  bend: number;
  rotation: number;
  path: Curve;
  ink?: keyof typeof inks;
}) {
  const gradient = inks[ink].map((colour, i) => `<stop offset="${n(i / 7)}" stop-color="${colour}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-300 -300 600 600" width="1440" height="1440">
    <defs>
      <linearGradient id="ink" x1="0" y1=".33" x2="1" y2=".67">${gradient}</linearGradient>
      <linearGradient id="blade-light" x1="0" x2=".23" y2="1">${gradient}</linearGradient>
      <g id="foil"><rect x="-100" y="-85" width="200" height="170" rx="58" fill="url(#ink)" stroke="url(#blade-light)" stroke-width="4"/></g>
    </defs>
    <g transform="rotate(${rotation}) scale(.75)">${coil(path, 118, count, bend)}</g>
  </svg>`;
}

export const slideArt = {
  tide: sculpture({
    count: 126,
    rotation: -30,
    bend: 1.3,
    path: (t) => [221 * cos(t), 194 * sin(t), 120 * sin(2 * t + 0.7)],
  }),
  silk: sculpture({
    count: 145,
    ink: 'Iris',
    rotation: 26,
    bend: 2.8,
    path: (t) => [198 * sin(t), 230 * sin(2 * t), 174 * cos(t)],
  }),
  ridge: sculpture({
    count: 176,
    ink: 'Reef',
    rotation: 50,
    bend: 0.16,
    path: (t) => [200 * cos(t) - 46 * cos(2 * t), 196 * sin(t) + 48 * sin(2 * t), 80 * cos(3 * t)],
  }),
};
export const playgroundArt: Record<string, string> = { ...prints, ...covers, ...slideArt };
