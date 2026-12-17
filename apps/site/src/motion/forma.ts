import { works } from '../apps/website';
import { byKeyboard, calm, SPRING, Spring, springEasing } from '../crumza/lib/motion';

// Sweep an elliptical section along closed curves. Moving its local frame
// preserves the folds on the underside as the viewer turns the sculpture.
const vertex = `#version 300 es
uniform vec2 shape, orbit, size;
uniform float phase;
out vec3 N, P;
out vec2 coord;
const float tau=6.28318530718;
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 spine(float t){
  vec3 a=vec3(1.12*cos(t), 1.04*sin(t),.69*sin(2.*t+phase));
  vec3 b=vec3(cos(t),sin(t),.33*cos(5.*t+phase));
  vec3 c=vec3(1.23*sin(t),.83*sin(2.*t),.76*cos(t));
  return a*(1.-shape.x-shape.y)+b*shape.x+c*shape.y;
}
vec3 surface(float t, float v) {
  vec3 p=spine(t);
  vec3 tangent=normalize(spine(t+.002)-spine(t-.002));
  vec3 r=normalize(cross(tangent,vec3(.001,0.,1.)));
  vec3 b=cross(tangent,r);
  float fold=sin(5.*t+phase);
  float angle=2.*t+phase*.69+.65*sin(t*3.+phase)+shape.x*.73*fold;
  vec2 radius=vec2(.7,.375)+shape.x*vec2(.02,.105)-shape.y*vec2(.16,.075);
  vec2 q=vec2(cos(v),sin(v));
  float fullness=.91+.11*sin(3.*t+phase)+shape.x*fold*.1;
  q=turn(angle)*(radius*q*fullness);
  p+=r*q.x+b*q.y;
  p.yz=turn(.46+.16*sin(phase)+orbit.y)*p.yz;
  p.xz=turn(-.32+.29*sin(phase*.7)+orbit.x)*p.xz;
  p.xy=turn(-.56+.18*cos(phase*.54)+shape.x*.4)*p.xy;
  return p;
}
void main(){
  float t=float(gl_VertexID/97)*tau/240.;
  float v=float(gl_VertexID%97)*tau/96.;
  P=surface(t,v);
  vec3 a=surface(t+.003,v)-surface(t-.003,v);
  vec3 b=surface(t,v+.003)-surface(t,v-.003);
  N=normalize(cross(a,b));
  coord=vec2(t,v);
  gl_Position=vec4(P.xy*size, -P.z*.22,1.-P.z*.055);
}`;
const fragment = `#version 300 es
precision highp float;
in vec3 N,P;
in vec2 coord;
uniform vec2 shape;
out vec4 colour;
void main(){
  vec3 eye=normalize(vec3(-P.xy*.065,1.));
  vec3 n=faceforward(normalize(N),-eye,normalize(N));
  float frequency=124.-shape.x*72.+shape.y*46.;
  float s=coord.x*frequency+sin(coord.y*2.)*.87;
  float rib=smoothstep(-1.,1.,sin(s));
  float weight=1.-smoothstep(.9,3.4,fwidth(s));
  vec3 tangent=normalize(cross(n,normalize(dFdx(P)*dFdy(coord.x)-dFdy(P)*dFdx(coord.x))));
  n=normalize(n+tangent*weight*.08*cos(s));
  vec3 R=reflect(-eye,n);
  float rim=pow(1.-max(0.,dot(n,eye)),3.);
  float light=.32+.18*n.y-.13*n.x+.07*P.y+.075*P.z;
  float box=smoothstep(.32,.93,dot(R,normalize(vec3(-.4,.8,.6))));
  float edge=pow(max(0.,dot(R,normalize(vec3(.93,.28,-.6)))),10.);
  float floorLight=smoothstep(.51,.94,-R.y);
  float band=exp(-pow(abs(R.y-.2*R.x-.22)*8.,2.));
  float studio=clamp(light+.43*box+.26*floorLight+.38*edge+.17*rim+.16*band,0.,1.);
  float occlusion=smoothstep(.03,1.,length(P.xy)*.72+.24*P.z);
  studio*=.56+.44*occlusion;
  studio+=weight*(rib-.62)*.19;
  vec3 shadow=vec3(.038,.045,.061)+shape.x*vec3(.108,.024,.046)+shape.y*vec3(0.,.08,.078);
  vec3 metal=vec3(.46,.48,.5)+shape.x*vec3(.29,.04,-.02)+shape.y*vec3(-.2,.026,-.043);
  vec3 high=vec3(1.,.985,.94)-shape.y*vec3(.23,.03,.079);
  vec3 pigment=mix(shadow,metal,smoothstep(.1,.6,studio));
  pigment=mix(pigment,high,smoothstep(.56,1.,studio));
  colour=vec4(pigment,1.);
}`;

function surface(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  const program = gl?.createProgram();
  if (!gl || !program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const mesh = new Uint16Array(240 * 96 * 6);
  let at = 0;
  for (let u = 0; u < 240; u++)
    for (let v = 0; v < 96; v++) {
      const i = u * 97 + v;
      mesh.set([i, i + 97, i + 1, i + 1, i + 97, i + 98], at);
      at += 6;
    }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST);
  const uniform = (key: string) => gl.getUniformLocation(program, key);
  const shape = uniform('shape'),
    orbit = uniform('orbit'),
    size = uniform('size'),
    phase = uniform('phase');
  return (t: number, x: number, y: number, bloom: number, tidal: number) => {
    const { width, height } = canvas;
    const scale = Math.min(width, height) * 0.495;
    gl.viewport(0, 0, width, height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(size, scale / width, scale / height);
    gl.uniform2f(shape, bloom, tidal);
    gl.uniform2f(orbit, x, y);
    gl.uniform1f(phase, t);
    gl.drawElements(gl.TRIANGLES, mesh.length, gl.UNSIGNED_SHORT, 0);
  };
}

export function forma(root: HTMLElement) {
  const canvas = root.querySelector('canvas');
  const poster = root.querySelector('img');
  const spin = root.querySelector<HTMLButtonElement>('[data-spin]');
  const title = root.querySelector('h3');
  const material = root.querySelector('[data-material]');
  const counter = root.querySelector('[data-work-index]');
  const info = root.querySelector('[data-work-info]');
  const description = root.querySelector<HTMLElement>('[data-work-description]');
  if (!canvas || !poster || !spin || !title || !counter || !info || !description || !material) return;
  let draw: ReturnType<typeof surface> = null;
  let attempted = false,
    visible = false,
    paused = false,
    frame = 0,
    time = 0,
    phase = 1.45,
    index = 0;
  let drag: { x: number; y: number; id: number } | undefined;
  const paint = (now: number) => {
    frame = 0;
    if (!visible || document.hidden || !draw) {
      time = 0;
      return;
    }
    const active = !calm(root) && !paused && !drag;
    if (active && time) phase += Math.min(60, now - time) * 0.00032;
    time = active ? now : 0;
    draw(phase, yaw.value, pitch.value, bloom.value, tidal.value);
    if (active) frame = requestAnimationFrame(paint);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(paint);
  };
  const axis = () => new Spring(0, { config: SPRING.smooth, precision: 0.0002, onUpdate: schedule });
  const bloom = axis(),
    tidal = axis(),
    yaw = axis(),
    pitch = axis();
  const sync = () => {
    spin.hidden = !draw || calm(root);
    spin.toggleAttribute('data-paused', paused);
    spin.textContent = paused ? 'Play' : 'Pause';
    spin.setAttribute('aria-label', paused ? 'Play sculpture' : 'Pause sculpture');
    canvas.hidden = !draw;
    poster.hidden = !!draw;
    if (calm(root)) for (const axis of [bloom, tidal, yaw, pitch]) axis.jump(axis.target);
    schedule();
  };
  new ResizeObserver(() => {
    const dpr = Math.min(2, devicePixelRatio);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    schedule();
  }).observe(canvas);
  new IntersectionObserver(
    ([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible && !attempted) {
        attempted = true;
        draw = surface(canvas);
        sync();
      } else schedule();
    },
    { rootMargin: '-70px 0px 0px' },
  ).observe(root);
  document.addEventListener('visibilitychange', schedule);
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    draw = null;
    sync();
  });
  canvas.addEventListener('webglcontextrestored', () => {
    draw = surface(canvas);
    sync();
  });
  new MutationObserver(sync).observe(document.documentElement, { attributeFilter: ['data-motion'] });
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', sync);
  info.addEventListener('click', () => {
    description.hidden = !description.hidden;
    info.setAttribute('aria-expanded', String(!description.hidden));
    if (!description.hidden && !calm(root) && !byKeyboard())
      description.animate({ opacity: [0, 1], translate: ['0 7px', '0 0'] }, springEasing(SPRING.snappy));
  });
  spin.addEventListener('click', () => {
    paused = !paused;
    sync();
  });
  for (const button of root.querySelectorAll<HTMLButtonElement>('.ws-browse button')) {
    button.addEventListener('click', () => {
      index = (index + Number(button.value) + works.length) % works.length;
      const piece = works[index];
      if (!piece) return;
      const method = byKeyboard() || calm(root) ? 'jump' : 'to';
      bloom[method](Number(index === 1));
      tidal[method](Number(index === 2));
      root.dataset.work = String(index);
      title.textContent = piece.name;
      description.textContent = piece.caption;
      material.textContent = piece.material;
      counter.textContent = `0${index + 1} / 0${works.length}`;
      if (method === 'to') {
        title.animate(
          { clipPath: ['inset(0 0 100% 0)', 'inset(0 0 0 0)'], translate: ['0 10px', '0 0'] },
          springEasing(SPRING.smooth),
        );
      }
      poster.src = `/art/${piece.poster}.svg`;
    });
  }
  canvas.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0 || drag) return;
    drag = { x: event.clientX, y: event.clientY, id: event.pointerId };
    canvas.setPointerCapture(event.pointerId);
    yaw.stop();
    pitch.stop();
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    yaw.jump(yaw.value + (event.clientX - drag.x) * 0.009);
    pitch.jump(pitch.value + (event.clientY - drag.y) * 0.009);
    drag.x = event.clientX;
    drag.y = event.clientY;
  });
  canvas.addEventListener('lostpointercapture', () => {
    drag = undefined;
    schedule();
  });
}
