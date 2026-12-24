// Phase portrait: f is evaluated at every pixel on the GPU.
import { LIBRARY } from './glsl.js';
import { T } from './i18n.js';
import { colors } from './theme.js';

export const HUE_SHIFT = 0.5; // positive numbers are red

const VERTEX = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const fragment = (source) => `#version 300 es
precision highp float; precision highp int;
uniform vec2 u_center, u_res; uniform float u_px; uniform int u_mode;
out vec4 color;
${LIBRARY}
${source}
vec3 oklch(float L, float c, float h) {
  float a = c * cos(h), b = c * sin(h);
  float l = L + 0.3963377774*a + 0.2158037573*b;
  float m = L - 0.1055613458*a - 0.0638541728*b;
  float s = L - 0.0894841775*a - 1.2914855480*b;
  l = l*l*l; m = m*m*m; s = s*s*s;
  vec3 rgb = vec3(4.0767416621*l - 3.3077115913*m + 0.2309699292*s,
                 -1.2684380046*l + 2.6097574011*m - 0.3413193965*s,
                 -0.0041960863*l - 0.7034186147*m + 1.7076147010*s);
  return pow(clamp(rgb, 0.0, 1.0), vec3(1.0/2.2));
}
void main() {
  vec2 z = u_center + (gl_FragCoord.xy - 0.5*u_res) * u_px;
  vec2 w = F(z);
  float m = cmod(w);
  if (!(m >= 0.0)) { color = vec4(0.55, 0.56, 0.58, 1.0); return; }
  float a = carg1(w);
  float lg = clamp(log2(m), -200.0, 200.0);
  float L = 0.70 + 0.17 * tanh(lg / 7.0);
  if (u_mode >= 1) L += mix(-0.09, 0.05, fract(lg));
  if (u_mode == 2) L += mix(-0.08, 0.04, fract(a / (2.0*PI) * 12.0));
  color = vec4(oklch(L, 0.135, a + ${HUE_SHIFT}), 1.0);
}`;

export class Portrait {
  /** onRestore is called when the picture has to be drawn again: a phone takes the GPU away from pages now and then. */
  constructor(canvas, onRestore) {
    this.canvas = canvas;
    this.gl = canvas.getContext('webgl2', { antialias: false });
    if (!this.gl) return;
    this.prepare();
    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault()); // otherwise it is never given back
    canvas.addEventListener('webglcontextrestored', () => { this.prepare(); onRestore(); });
  }

  /** Everything stored on the GPU: at the start and after every loss. */
  prepare() {
    const gl = this.gl;
    this.programs = new Map();
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  }

  program(source) {
    const cached = this.programs.get(source);
    if (cached) return cached;
    const gl = this.gl;
    const program = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment(source)]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, text);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.bindAttribLocation(program, 0, 'p');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const log = gl.getAttachedShaders(program).map((s) => gl.getShaderInfoLog(s)).join('\n');
      gl.deleteProgram(program);
      console.error(log, source);
      throw new Error(T`Видеокарта не приняла эту формулу`);
    }
    if (this.programs.size > 30) { // typing produces many formulas, old ones are not needed
      const [key, old] = this.programs.entries().next().value;
      gl.deleteProgram(old);
      this.programs.delete(key);
    }
    this.programs.set(source, program);
    return program;
  }

  /** plot: the result of scene.plot or null; view: { x, y, scale } in units per CSS pixel. */
  draw(plot, view, mode, dpr) {
    const gl = this.gl;
    if (!gl) throw new Error(T`Нужен браузер с WebGL2`);
    if (gl.isContextLost()) return;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(...colors.empty, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (!plot) return;
    const program = this.program(plot.source);
    gl.useProgram(program);
    const u = (name) => gl.getUniformLocation(program, name);
    gl.uniform2f(u('u_center'), view.x, view.y);
    gl.uniform2f(u('u_res'), this.canvas.width, this.canvas.height);
    gl.uniform1f(u('u_px'), view.scale / dpr);
    gl.uniform1i(u('u_mode'), mode);
    for (const { glsl, value } of plot.uniforms) gl.uniform2f(u(glsl), value[0], value[1]);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
