/** The build, live canvas and downloaded artwork all use the same SVG. */
export const printNames = ['Folio', 'Orbit', 'Solar', 'Iris', 'Reef', 'Steel'] as const;
export type Print = (typeof printNames)[number];
export const twistLimit = 150;
export const printDefaults = { depth: 50, twist: 0 };
export interface PrintOptions {
  depth: number;
  /** Signed degrees about the original composition. */
  twist: number;
}

type Stop = [offset: number, colour: string, opacity?: number];
const n = (x: number) => Math.round(x * 100) / 100;

// Use coordinates in the artboard for both the silhouettes and the light.
// This keeps a highlight anchored as the object underneath changes shape.
function studio() {
  let defs = '';
  let body = '';
  let id = 0;
  function paint(type: 'linearGradient' | 'radialGradient', attrs: string, stops: Stop[]) {
    const key = `g${id++}`;
    const values = stops
      .map(
        ([at, colour, alpha = 1]) =>
          `<stop offset="${at}" stop-color="#${colour}"${alpha === 1 ? '' : ` stop-opacity="${alpha}"`}/>`,
      )
      .join('');
    defs += `<${type} id="${key}" gradientUnits="userSpaceOnUse" ${attrs}>${values}</${type}>`;
    return `url(#${key})`;
  }
  const linear = (x: number, y: number, xx: number, yy: number, stops: Stop[]) =>
    paint('linearGradient', `x1="${n(x)}" y1="${n(y)}" x2="${n(xx)}" y2="${n(yy)}"`, stops);
  const radial = (x: number, y: number, rx: number, ry: number, angle: number, stops: Stop[]) =>
    paint(
      'radialGradient',
      `cx="0" cy="0" r="1" gradientTransform="translate(${n(x)} ${n(y)}) rotate(${n(angle)}) scale(${n(rx)} ${n(ry)})"`,
      stops,
    );
  const light = (colour: string, strength: number, x: number, y: number, rx: number, ry: number, angle = 0) =>
    radial(x, y, rx, ry, angle, [
      [0, colour, strength],
      [0.4, colour, n(strength * 0.58)],
      [0.76, colour, n(strength * 0.14)],
      [1, colour, 0],
    ]);
  function raw(markup: string) {
    body += markup;
  }
  function define(markup: string) {
    defs += markup;
  }
  function path(d: string, ...paints: string[]) {
    for (const fill of paints) raw(`<path d="${d}" fill="${fill}"/>`);
  }
  // The glass flutes sample the same scene at a different angle on each strip.
  function backdrop() {
    define(`<g id="behind">${body}</g>`);
    body = '<use href="#behind"/>';
  }
  function place(id: string, x: number, y: number, angle: number, scaleX = 1) {
    const scale = scaleX === 1 ? '' : ` scale(${Math.round(scaleX * 10000) / 10000} 1)`;
    raw(`<use href="#${id}" transform="translate(${n(x)} ${n(y)}) rotate(${n(angle)})${scale}"/>`);
  }
  const sky = (...paints: string[]) => path('M0 0H1000V1000H0Z', ...paints);
  function disc(x: number, y: number, r: number, ...paints: string[]) {
    for (const fill of paints) body += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}"/>`;
  }
  // A small tile breaks up banding in long gradients without filtering the entire image.
  const grain = `<filter id="paper" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency=".71" stitchTiles="stitch" numOctaves="3"/>
    <feColorMatrix values="1.3 1 .7 0 -1 1.3 1 .7 0 -1 1.3 1 .7 0 -1 0 0 0 0 1"/>
  </filter>
  <pattern id="grain" width="112" height="112" patternUnits="userSpaceOnUse">
    <rect width="112" height="112" filter="url(#paper)"/>
  </pattern>`;
  const exportSvg = (name: Print) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="2560" height="2560"><title>${name}</title><defs>${defs}${grain}</defs>${body}<path d="M0 0H1000V1000H0Z" fill="url(#grain)" opacity=".042"/></svg>`;
  return { linear, radial, light, path, sky, disc, exportSvg, raw, define, backdrop, place };
}
type Studio = ReturnType<typeof studio>;

const { cos, sin } = Math;

// The sun stays behind the first thread of each fold so the cloth can turn back on itself.
function solar({ sky, radial, linear, light, disc, raw }: Studio, d: number, t: number) {
  const x = 560;
  const y = 406 - 45 * d;
  sky(
    radial(x, y - 60, 825, 780, 30, [
      [0, '813e30'],
      [0.39, '572a26'],
      [0.77, '29191e'],
      [1, '100f15'],
    ]),
    light('d68354', 0.24, x, y, 520, 540),
  );
  disc(
    x,
    y,
    236 + 25 * d,
    linear(x - 100, y - 215, x + 30, y + 205, [
      [0, 'ffdfad'],
      [0.34, 'eeb87d'],
      [0.68, 'bb6342'],
      [1, '622e2a'],
    ]),
    light('ffefcb', 0.59, x + 100, y - 184, 250, 254),
  );
  const threads = linear(20, 340, 940, 600, [
    [0, 'b5694f'],
    [0.17, 'fad2a0'],
    [0.34, 'a0553c'],
    [0.5, '552125'],
    [0.64, 'b45735'],
    [0.74, 'f29e5b'],
    [0.86, 'ffd699'],
    [1, 'ab6347'],
  ]);
  const silk = linear(0, 380, 900, 620, [
    [0, '311923'],
    [0.14, '8a3c2c'],
    [0.36, '4f2124'],
    [0.64, '1c1218'],
    [0.85, '722f26'],
    [1, '351b1f'],
  ]);
  let lines = '';
  for (let i = 0; i < 75; i++) {
    const s = i / 74,
      y = 412 + s * 830;
    const q = 336 * (1 + 0.14 * d) * cos(s * 5.14 + t + 0.3);
    const a = 572 + q * 0.4 + 72 * sin(t) * cos(s * 4);
    const p = `M-140 ${n(y)} C154 ${n(y - q)} ${n(a - 255)} ${n(y + q * 0.95)} ${n(a)} ${n(y + q * 0.41)} S873 ${n(y - 357 - q * 0.15)} 1140 ${n(y - 255)}`;
    if (i % 8 === 0) {
      if (lines) raw(`<path d="${lines}" fill="none" stroke="${threads}" stroke-width="2.87"/>`);
      lines = '';
      raw(`<path d="${p} V1520 H-140Z" fill="${silk}"/>`);
    }
    lines += p;
  }
  raw(`<path d="${lines}" fill="none" stroke="${threads}" stroke-width="2.87"/>`);
  sky(
    light('ffab6a', 0.3, 780, 510, 340, 120, -48),
    light('ffcb8f', 0.18, 240, 740, 140, 390, 58),
    linear(0, 520, 0, 1030, [
      [0, '130e15', 0],
      [1, '0d0a0f', 0.74],
    ]),
  );
}

// A rounded sheet has a soft edge on each side. Continue both gradients round the corner.
function folio({ sky, linear, light, place, radial, define }: Studio, d: number, t: number) {
  sky(
    linear(200, 10, 850, 930, [
      [0, 'bfbcb9'],
      [0.7, 'faf6ed'],
      [1, '72747c'],
    ]),
  );
  const steps: Stop[] = [
    [0, 'fffefa'],
    [0.16, 'efede8'],
    [0.54, 'cfced0'],
    [0.84, '96979e'],
    [1, '6a6c78'],
  ];
  const ivory = linear(0, 0, 0, 46, steps);
  const edge = linear(0, 0, -43, 0, steps);
  const corner = radial(
    -126,
    126,
    126,
    126,
    0,
    [...steps].reverse().map(([a, c]) => [n(1 - a * 0.356), c]),
  );
  // Neighbouring pages hide the interior. Keep only a wide band around the lit edges.
  define(`<g id="page">
   <path d="M-2400 44H-125V126H-42V2400H-145V145H-2400Z" fill="#6a6c78"/>
   <path d="M-130 0H-126A126 126 0 0 1 0 126V130H-130Z" fill="${corner}"/>
   <path d="M-2400 0H-126V46H-2400Z" fill="${ivory}"/>
   <path d="M-43 126H0V2400H-43Z" fill="${edge}"/>
   <path d="M-2400 0H-126A126 126 0 0 1 0 126V2400" fill="none" stroke="#fff" stroke-width="1.8"/>
 </g>`);
  // The spine bows sideways as the page angles fan out. Offset the two phases
  // so the crease travels along the stack instead of turning the whole book.
  const fan = sin(t * 0.64);
  // As the pages fold back, ease the tilt so each lit edge still overlaps the next.
  const tilt = d * (18 - 11 * Math.min(0, fan) ** 2);
  for (let i = 0; i < 56; i++) {
    const r = (i - 26) / 24;
    const x = 668 - 603 * r + 93 * sin(r * 3 + 0.68 * t) + 173 * fan * cos(4 * r + 0.48 * t);
    const y = 326 + 618 * r + 94 * sin(3 * r - 1 + t * 0.79) + 111 * fan * cos(3.6 * r + 0.48 * t);
    const angle = 20 + (50 - fan * 10) * sin(1.48 * r - 0.22 + t * 0.4) + tilt + fan * 16 * sin(4 * r);
    place('page', x, y, angle);
  }
  sky(
    light('303044', 0.41, 74, 111, 760, 330, -31),
    light('fff3dc', 0.36, 365, 307, 610, 240, -28),
    light('292939', 0.77, 972, 872, 904, 543, -39),
  );
}

function orbit({ sky, path, disc, linear, light, radial, define, raw, backdrop }: Studio, d: number, t: number) {
  const x = 445,
    y = 457 - d * 65;
  path(
    'M-800 -800H1800V1800H-800Z',
    radial(650, 400, 780, 650, -52, [
      [0, '5f8493'],
      [0.39, '305462'],
      [0.7, '132734'],
      [1, '090f16'],
    ]),
    light('bfe9de', 0.43, x, y - 160, 530, 390, -36),
  );
  disc(
    x,
    y,
    347,
    radial(x - 62, y + 45, 450, 460, -10, [
      [0, '0b1220'],
      [0.52, '122734'],
      [0.67, '345964'],
      [0.76, '8ab7b8'],
      [0.84, 'd7e5d8'],
      [0.94, 'e9ded0'],
    ]),
    light('f1ffeb', 0.8, x + 136, y - 310, 294, 162, 20),
  );
  path('M-800 -800H1800V1800H-800Z', light('f7eccf', 0.34, x + 189, y - 245, 260, 145, 39));
  backdrop();
  const width = 48 + 16 * d,
    start = 485;
  const rib = linear(0, 0, width, 0, [
    [0, 'e5f9ee', 0.55],
    [0.036, 'cdffff', 0.13],
    [0.12, '89d7ed', 0.09],
    [0.32, 'bbf6fa', 0.02],
    [0.55, '091425', 0.04],
    [0.86, '051321', 0.22],
    [0.97, '081a22', 0.36],
    [1, 'd5ffff', 0.23],
  ]);
  // Rotate the glass and counter-rotate what each strip samples. Extend the
  // slits past the corners of the square when they cross the frame diagonally.
  const angle = n((t * 180) / Math.PI);
  const extra = Math.ceil(500 * (Math.abs(sin(t)) + Math.abs(cos(t)) - 1));
  define(`<clipPath id="slit"><rect y="${-extra}" width="${n(width)}" height="${1000 + extra * 2}"/></clipPath>`);
  raw(`<g transform="rotate(${angle} 500 500)">`);
  for (let i = 0; start + width * i < 1000 + extra; i++) {
    const p = start + width * i;
    const a = (p - 65 + 0.13 * width * i) * 0.36;
    raw(
      `<g transform="translate(${n(p)} 0)" clip-path="url(#slit)"><use href="#behind" transform="translate(${-n(a)} ${n(33 + 4 * i)}) scale(.36 .985) rotate(${-angle} 500 500)"/><path d="M0 ${-extra}h${n(width)}V${1000 + extra}H0Z" fill="${rib}"/></g>`,
    );
  }
  raw('</g>');
  sky(light('cfefe7', 0.17, 811, 188, 326, 62, 38), light('081220', 0.66, 1020, 1000, 680, 970, 42));
}

// The front edge of each translucent petal moves at a slightly different rate.
function iris({ sky, light, linear, radial, place, define }: Studio, d: number, t: number) {
  sky(
    radial(80, 40, 1260, 955, 18, [
      [0, 'e6d6d5'],
      [0.23, 'aa96a8'],
      [0.47, '554259'],
      [1, '1c182b'],
    ]),
  );
  const veil = radial(-220, -85, 998, 593, -21, [
    [0, 'ffe5da', 0.93],
    [0.3, 'ddafb9', 0.73],
    [0.53, 'a27899', 0.64],
    [0.77, '483551', 0.87],
    [1, '231b35', 0.89],
  ]);
  const sheen = linear(0, 0, -270, 765, [
    [0, 'fff9ed', 1],
    [0.14, 'ffe8de', 0.76],
    [0.34, 'eed4d9', 0.52],
    [0.72, 'cd9eae', 0.39],
    [1, '643b60', 0.12],
  ]);
  define(`<path id="veil" d="M0 0C344 0 674 447 830 1330L1140 2900H-2900L-1660 1330C-1381 968 -1080 525 -804 387C-446 209 -219 0 0 0Z" fill="${veil}" stroke="${sheen}" stroke-width="3"/>`);
  for (let i = 0; i < 18; i++) {
    const u = i / 17;
    const a = -29 + 72 * u + 20 * sin(u * 4.8 + 0.68 * t) + sin(t * 0.62) * (12 - 13 * u) - 13 * (1 - cos(t)) * u * u;
    const x = -190 + 1470 * u + 154 * sin(t * 0.64) * sin(u * 5.1);
    const y = -467 + 1425 * u + sin(5 * u + t) * 158 - 101 * d;
    place('veil', x, y, a, 1 + 0.08 * d);
  }
  sky(light('251832', 0.74, 953, 927, 812, 421, -24), light('ffe9dd', 0.38, 722, 2, 553, 559, 76));
}

// The changing gap between the wave crests moves the band of reflected light.
function reef({ sky, linear, light, radial, place, define }: Studio, d: number, t: number) {
  sky(
    radial(768, 80, 950, 780, -33, [
      [0, 'b3d4d2'],
      [0.3, '5b929a'],
      [0.7, '1b4557'],
      [1, '0b232f'],
    ]),
  );
  const satin = radial(0, 0, 1120, 680, 0, [
    [0, '0f1829'],
    [0.5, '0d2337'],
    [0.7, '15364e'],
    [0.86, '214e64'],
    [0.961, '497e89'],
    [0.998, 'b1c7c7'],
    [1, 'c0d6da'],
  ]);
  const gleam = linear(-1130, 0, 1050, 0, [
    [0, '10283a', 0.86],
    [0.29, '0b283f', 0.51],
    [0.6, '16384c', 0],
    [0.83, 'b7f2e9', 0.27],
    [1, '183857', 0.54],
  ]);
  // Each new wave covers the middle of the previous one.
  const rim = 'M-1120 0a1120 680 0 1 0 2240 0a1120 680 0 1 0 -2240 0M-788 0a788 380 0 1 1 1576 0a788 380 0 1 1 -1576 0';
  define(`<g id="crest"><path d="${rim}" fill="${satin}"/><path d="${rim}" fill="${gleam}"/></g>`);
  for (let i = 0; i < 22; i++) {
    const u = i / 21;
    const x = 396 + 313 * cos(4 * u + t);
    const y = 348 + 1520 * u + 55 * cos(5 * u + t) + 77 * sin(t) * sin(u * 9);
    const a = (30 + 16 * sin(t * 0.6)) * sin(6 * u + t) + d * 12;
    place('crest', x, y, a);
  }
  sky(
    light('06152b', 0.8, 832, 1012, 1037, 533, -45),
    light('6ba7ad', 0.4, 150, 145, 760, 334, -49),
    light('b3e1e7', 0.32, 714, 199, 671, 231, -57),
  );
}

// A bright upper lip and recessed cut share the same arch. Both catch the same light.
function steel({ sky, linear, light, raw, radial }: Studio, d: number, t: number) {
  sky(
    radial(400, 280, 620, 490, 0, [
      [0, '676464'],
      [1, '141417'],
    ]),
  );
  const steel = linear(-501, -129, 815, 368, [
    [0, '272729'],
    [0.285, '54565a'],
    [0.41, 'c2beba'],
    [0.535, '837e7a'],
    [0.7, '343336'],
    [0.869, '1b1b20'],
    [1, '0f0e12'],
  ]);
  const tip = linear(-398, 435, 259, -286, [
    [0, '111116'],
    [0.17, '434044'],
    [0.37, 'a4948c'],
    [0.6, 'e6ded3'],
    [0.8, '918f8b'],
    [1, '3a3b3c'],
  ]);
  const wall = linear(-423, 600, 341, -140, [
    [0, '111318'],
    [0.44, '07070a'],
    [0.7, '363533'],
    [1, '242426'],
  ]);
  const bend = sin(t * 0.6);
  const skew = 435 * bend;
  // Bend both legs along the same cubic so the gaps stay even through the turn.
  const arch = (r: number) => {
    const h = n(r * (1 + 0.33 * bend));
    const left = n(-r + skew);
    const right = n(r + skew);
    return `M${left} 1500V844C${left} 318 -${r} 290 -${r} 0A${r} ${h} 0 0 1 ${r} 0C${r} 290 ${right} 318 ${right} 844V1500`;
  };
  raw(`<g transform="translate(590 ${n(426 + 117 * d)}) rotate(34)">`);
  for (let i = 0; i <= 25; i++) {
    const r = 945 - 34 * i;
    const p = arch(r) + (i === 25 ? '' : `Z${arch(r - 56)}Z`);
    raw(
      `<path d="${p}" fill-rule="evenodd" fill="${wall}" stroke="${tip}" stroke-width="4"/><path d="${p}" fill-rule="evenodd" transform="translate(0 9)" fill="${steel}" stroke="${wall}" stroke-width="7"/>`,
    );
  }
  raw('</g>');
  sky(light('08080b', 0.86, 870, 875, 1020, 437, -38), light('2d2624', 0.25, 24, 118, 406, 643, 52));
}

export function renderPrint(
  name: Print,
  { depth = printDefaults.depth, twist = printDefaults.twist }: Partial<PrintOptions> = {},
) {
  const art = studio();
  const styles = { Folio: folio, Orbit: orbit, Solar: solar, Iris: iris, Reef: reef, Steel: steel };
  const angle = Math.max(-twistLimit, Math.min(twistLimit, twist));
  styles[name](art, Math.max(-1, Math.min(1, (depth - 50) / 50)), (angle * Math.PI) / 180);
  return art.exportSvg(name);
}
