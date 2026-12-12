// Living Steam: a small WebGL layer (no library) drawn over the signature
// photo. Soft wisps rise from the dish and lean toward the pointer; `fog`
// (0 → 1) fills the frame with a white mist, used to hide a dish change.
// Drawn at half resolution: steam is soft, and it keeps the GPU cost low.

const VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uOrigin; // where the steam rises from, 0..1, y up
uniform vec2 uLean;   // pointer, 0..1, y up
uniform float uFog;

// sin-free hash: stays smooth on GPUs with low float precision
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  float t = uTime;

  // Steam: a column above the dish, widening and swaying as it rises.
  vec2 p = vec2((uv.x - uOrigin.x) * aspect, uv.y - uOrigin.y);
  float h = max(p.y, 0.0);
  p.x -= (uLean.x - uOrigin.x) * aspect * 0.35 * h + sin(h * 5.0 - t * 0.7) * 0.06 * h;
  vec2 q = vec2(p.x * 3.2, p.y * 2.2 - t * 0.38);
  float w = fbm(q + 1.4 * fbm(q * 1.3 + vec2(0.0, -t * 0.12)));
  float width = 0.1 + h * 0.42;
  float column = exp(-(p.x * p.x) / (width * width));
  float rise = smoothstep(-0.12, 0.04, p.y) * (1.0 - smoothstep(0.2, 0.55, p.y));
  float body = column * rise;
  // fbm sits around 0.25–0.6, so the thresholds live in that band.
  float core = smoothstep(0.34, 0.5, w); // bright wisps
  float edge = smoothstep(0.2, 0.34, w); // soft shaded edges
  float steamA = body * (0.3 * edge + 0.48 * core);

  // Mist over the whole frame for a dish change.
  float m = fbm(uv * vec2(aspect, 1.0) * 2.4 + vec2(t * 0.05, -t * 0.18));
  float fog = clamp(uFog * 1.7 - (1.0 - m) * 0.7, 0.0, 1.0);

  // Wisps: white cores over a faint cool shade, so they read on white marble.
  vec3 col = mix(vec3(0.62, 0.64, 0.67), vec3(1.0), core);
  float a = steamA;
  col = mix(col, vec3(1.0), fog);
  a = max(a, fog);
  gl_FragColor = vec4(col * a, a);
}
`

function compile(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
}

// Starts the steam on `canvas`. Returns { set(values), destroy() } or null
// when WebGL is not available.
export function createSteam(canvas) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true })
  if (!gl) return null
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX)
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT)
  if (!vs || !fs) return null
  const program = gl.createProgram()
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const aPos = gl.getAttribLocation(program, 'aPos')
  gl.enableVertexAttribArray(aPos)
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

  const u = (name) => gl.getUniformLocation(program, name)
  const loc = { res: u('uRes'), time: u('uTime'), origin: u('uOrigin'), lean: u('uLean'), fog: u('uFog') }
  const state = { origin: [0.66, 0.5], lean: [0.66, 0.9], fog: 0, running: false }
  let lean = [...state.lean]
  let frame = 0
  const start = performance.now()

  const resize = () => {
    const scale = 0.5
    const w = Math.max(1, Math.round(canvas.clientWidth * scale))
    const h = Math.max(1, Math.round(canvas.clientHeight * scale))
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
      gl.viewport(0, 0, w, h)
    }
  }

  const draw = () => {
    resize()
    lean = lean.map((v, i) => v + (state.lean[i] - v) * 0.04)
    gl.uniform2f(loc.res, canvas.width, canvas.height)
    gl.uniform1f(loc.time, (performance.now() - start) / 1000)
    gl.uniform2f(loc.origin, state.origin[0], state.origin[1])
    gl.uniform2f(loc.lean, lean[0], lean[1])
    gl.uniform1f(loc.fog, state.fog)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    if (state.running) frame = requestAnimationFrame(draw)
  }

  return {
    set(values) {
      const wasRunning = state.running
      Object.assign(state, values)
      if (state.running && !wasRunning) frame = requestAnimationFrame(draw)
      if (!state.running) cancelAnimationFrame(frame)
    },
    destroy() {
      state.running = false
      cancelAnimationFrame(frame)
      // Free the GPU objects but keep the context: a canvas gets one context
      // for life, and React may start this again on the same canvas.
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    },
  }
}
