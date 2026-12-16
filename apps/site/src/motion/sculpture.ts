/**
 * An edition of the same rounded panel, folded into three different paths.
 * One mesh, one instanced draw. Each panel travels with the tangent of its
 * path. The local frame twists around that tangent as the spring unwinds.
 */
const panels = 112;
const vertex = `#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
uniform vec2 form;
uniform vec2 orbit;
uniform float phase;
uniform vec2 scale;
out vec3 N;
out vec3 P;
out vec3 local;
out float gap;
const float tau = 6.28318530718;
mat2 turn(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, s, -s, c);
}
vec3 path(float u) {
  float t = tau * u;
  vec3 loop = vec3(1.32*cos(t), 1.15*sin(t), 0.34*sin(2.*t+phase));
  vec3 wave = vec3(3.2*(u-0.5), .58*sin(t+phase), .35*cos(t+phase));
  vec3 stack = vec3(0., 2.35*(u-0.5), 0.);
  return loop*(1.-form.x-form.y)+wave*form.x+stack*form.y;
}
void main() {
  float u = float(gl_InstanceID)/${panels}.0;
  float t = u*tau;
  vec3 centre = path(u);
  vec3 tangent = normalize(path(u+.001) - path(u-.001));
  vec3 radial = normalize(cross(tangent,vec3(0.,0.,1.)));
  vec3 up = cross(radial,tangent);
  float twist = (.5*t + .4 + phase)*(1.-form.x-form.y)
    + (t*.65 + phase)*form.x + (t*.39 + phase)*form.y;
  vec3 size = vec3(.74, .41, .013);
  size.xy += vec2(-.06,.09)*form.x+vec2(.12,.22)*form.y;
  size.z -= form.y*.005;
  vec3 pos = point * size;
  vec3 norm = normal;
  gap = 1. + dot(pos.xy, vec2(cos(twist),-sin(twist)))*.72*(1.-form.x-form.y);
  pos.xy = turn(twist)*pos.xy;
  norm.xy = turn(twist)*norm.xy;
  mat3 frame = mat3(radial,up,tangent);
  P = centre + frame*pos;
  N = frame*norm;
  float pitch = .87 + .11*sin(phase*1.4) - form.x*.46 - form.y*.5 + orbit.y;
  float roll = .36 - .1*sin(phase) - .54*form.x + .13*form.y;
  mat2 x = turn(pitch), y = turn(orbit.x + .13*sin(phase)), z = turn(roll);
  P.yz = x*P.yz;
  P.xz = y*P.xz;
  P.xy = z*P.xy;
  N.yz = x*N.yz;
  N.xz = y*N.xz;
  N.xy = z*N.xy;
  local = point;
  gl_Position = vec4(P.xy*scale, -P.z*.24, 1.-P.z*.055);
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 N;
in vec3 P;
in vec3 local;
in float gap;
uniform vec3 pigment;
out vec4 colour;
void main(){
  vec3 n = normalize(N);
  vec3 eye = normalize(vec3(0.,0.,18.)-P);
  vec3 reflectDir = reflect(-eye,n);
  // Ambient light falls off quickly between the blades. The rim is polished.
  vec2 edge = abs(local.xy) - vec2(.81,.68);
  float distanceToEdge = .15-length(max(edge,0.)*vec2(.79,.47))-min(max(edge.x,edge.y)*.56,0.);
  float exposure = exp(-max(0.,distanceToEdge)*19./max(.3,gap));
  float key = max(0.,dot(n, normalize(vec3(-.6,.9,.5))));
  float sky = .5+.5*n.y;
  float softbox = pow(max(0.,dot(reflectDir,normalize(vec3(.2,.85,.45)))),14.);
  float strip = pow(max(0.,1.-abs(reflectDir.y-.43)),10.);
  float fresnel = pow(1.-max(0.,dot(n,eye)),3.);
  float light = .24+key*.42+sky*.22+P.y*.06 + P.z*.055;
  light *= .34+.8*exposure;
  vec3 dye = mix(pow(pigment,vec3(1.65))*.2, pigment, smoothstep(.06,.61,light));
  dye = mix(dye, sqrt(pigment)*.7+.3, smoothstep(.6,1.14,light));
  float glint = (softbox*.62 + strip*.34 + fresnel*.41)*exposure;
  colour = vec4(mix(dye,vec3(1.),glint),1.);
}`;

// Sweep a bevel around a rounded rectangle. Each ring shares vertices with
// the next, giving the two broad faces, both lips and the narrow edge.
function panel(): { vertices: Float32Array; indices: Uint16Array } {
  const vertices: number[] = [];
  const indices: number[] = [];
  const steps = 10;
  const segments = 4 * (steps + 1);
  const bevel = 4;
  for (let ring = 0; ring <= bevel; ring++) {
    const b = Math.PI * (ring / bevel - 0.5);
    const rim = Math.cos(b);
    for (let corner = 0; corner < 4; corner++) {
      for (let i = 0; i <= steps; i++) {
        const a = (corner + i / steps) * Math.PI * 0.5;
        const x = Math.cos(a);
        const y = Math.sin(a);
        const dx = corner === 0 || corner === 3 ? 0.81 : -0.81;
        const dy = corner < 2 ? 0.68 : -0.68;
        vertices.push(
          dx + x * (0.173 + 0.017 * rim),
          dy + y * (0.29 + 0.03 * rim),
          Math.sin(b),
          x * rim,
          y * rim,
          Math.sin(b),
        );
        if (ring > 0) {
          const v = corner * (steps + 1) + i;
          const p = (ring - 1) * segments + v;
          const q = (ring - 1) * segments + ((v + 1) % segments);
          indices.push(p, q, p + segments, q, q + segments, p + segments);
        }
      }
    }
  }
  const last = bevel * segments;
  for (let i = 1; i < segments - 1; i++) indices.push(0, i + 1, i, last, last + i, last + i + 1);
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

export interface Pose {
  wave: number;
  stack: number;
  phase: number;
  yaw: number;
  pitch: number;
  hex: string;
}

export function sculpture(canvas: HTMLCanvasElement): ((pose: Pose) => void) | null {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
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
  const { vertices, indices } = panel();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  for (let i = 0; i < 2; i++) {
    gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12);
    gl.enableVertexAttribArray(i);
  }
  gl.enable(gl.DEPTH_TEST);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const phase = uniform('phase'),
    scale = uniform('scale'),
    form = uniform('form'),
    orbit = uniform('orbit'),
    pigment = uniform('pigment');
  return (pose) => {
    const { width, height } = canvas;
    const zoom =
      Math.min(width / 4.45, height / (3.92 + Math.min(0.6, Math.abs(pose.pitch) * 0.56 + Math.abs(pose.yaw) * 0.38))) *
      2;
    gl.viewport(0, 0, width, height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(scale, zoom / width, zoom / height);
    gl.uniform2f(form, pose.wave, pose.stack);
    gl.uniform1f(phase, pose.phase);
    gl.uniform2f(orbit, pose.yaw, pose.pitch);
    const rgb = Number.parseInt(pose.hex.slice(1), 16);
    gl.uniform3f(pigment, (rgb >> 16) / 255, ((rgb >> 8) & 255) / 255, (rgb & 255) / 255);
    gl.drawElementsInstanced(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0, panels);
  };
}
