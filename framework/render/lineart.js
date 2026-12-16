// Clean line art, after the anime.js engine: white parts shaded by a soft gradient, thin outlines, the energy
// colour (red by default) for what carries energy, a soft tint and an accent for a deck's second highlights.
// Each mesh draws in one role (ROLE): part, energy, ink, soft or accent; a scene picks it from the mesh's tags.
// One scene pass writes a small G-buffer to two targets at once (light, role, focus, depth; view normals),
// then a full-screen pass draws the fills and the lines.
import * as THREE from "three";

export const ROLE = { part: 0, energy: 1, ink: 2, soft: 3, accent: 4 };

// Energy pulse: a red wave front running out from the engine's axis (radius in world units), shared by
// every material. Only charged parts let it through.
const PULSE = { value: -10 };
// Height range the wave may light (world y): a slice of the column instead of its whole height
const PULSE_BAND = { value: new THREE.Vector2(-1e3, 1e3) };

// Where the wave front is (radius; below 0 = no wave)
export function setPulse(radius) {
  PULSE.value = radius;
}

// The height range the wave may light, [lo, hi] in world y
export function setPulseBand(lo, hi) {
  PULSE_BAND.value.set(lo, hi);
}
// Light direction in view space, shared by every material and set once per frame
const LIGHT_DIR = { value: new THREE.Vector3(0, 1, 0) };

export function lineMaterial(role) {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: {
      lightDir: LIGHT_DIR,
      role: { value: role },
      dim: { value: 0 },
      charge: { value: 0 },
      lag: { value: 0 },
      pulse: PULSE,
      pulseBand: PULSE_BAND,
      // World heights outside which the mesh is cut away; compiled in only with the CLIP_Y define (kit clipY)
      clipY: { value: new THREE.Vector2(-1e6, 1e6) },
    },
    vertexShader: `
      varying vec3 vN; varying vec3 vW;
      void main() {
        vN = normalize(normalMatrix * normal);
        vW = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 lightDir; uniform float role; uniform float dim; uniform float charge; uniform float pulse;
      uniform float lag; uniform vec2 pulseBand; uniform vec2 clipY;
      layout(location = 0) out highp vec4 gLit;
      layout(location = 1) out highp vec4 gNormal;
      varying vec3 vN; varying vec3 vW;
      void main() {
        #ifdef CLIP_Y
        if (vW.y < clipY.x || vW.y > clipY.y) discard;
        #endif
        vec3 n = normalize(vN);
        if (!gl_FrontFacing) n = -n;
        // lag delays the wave on a part, so context reads as flowing from one part to the next
        float d = length(vW.xz) + lag - pulse;
        float wave = charge * step(-0.28, d) * step(d, 0.06) * step(pulseBand.x, vW.y) * step(vW.y, pulseBand.y);
        gLit = vec4(max(dot(n, lightDir), 0.0), (wave > 0.5 ? 1.0 : role) / 4.0, dim * (1.0 - wave), 1.0);
        gNormal = vec4(n * 0.5 + 0.5, 1.0);
      }`,
  });
}

const COMPOSITE = `
  uniform sampler2D tLit; uniform sampler2D tNorm; uniform sampler2D tDepth;
  uniform vec2 res; uniform vec2 uvScale; uniform float px; uniform float near; uniform float far;
  uniform vec3 lo; uniform vec3 hi; uniform vec3 line; uniform vec3 energyLo; uniform vec3 energyHi; uniform vec3 energyLine;
  uniform vec3 softLo; uniform vec3 softHi; uniform vec3 softLine; uniform float stipple;
  uniform vec3 accentLo; uniform vec3 accentHi; uniform vec3 accentLine;
  uniform float dimInk; uniform float dimAlpha;
  varying vec2 vUv;

  float viewZ(vec2 uv) {
    float z = texture2D(tDepth, uv).x * 2.0 - 1.0;
    return 2.0 * near * far / (far + near - z * (far - near));
  }

  void main() {
    // A frame drawn at a reduced scale fills only the lower-left part of the targets
    vec2 uv = vUv * uvScale;
    // Neighbours stay inside the drawn part, as the canvas's edge clamps them at the full scale
    vec2 lim = uvScale - 0.5 / res;
    vec4 L = texture2D(tLit, uv);
    vec3 n0 = texture2D(tNorm, uv).xyz * 2.0 - 1.0;
    float d0 = viewZ(uv);

    // Two line weights: silhouettes and depth jumps drawn wide, creases and chamfers drawn fine
    float sil = 0.0, crease = 0.0;
    float eDim = L.b;
    // How many directions find an edge: about half of them along a clean outline, nearly all inside detail
    // smaller than the line weight (a far lattice), whose lines then step back instead of merging into a mass
    float hits = 0.0;
    // The role the line takes: an outline pixel outside every part takes the part that drew it, so a thin
    // energized wire keeps its colour across the whole line
    float edgeG = L.g;
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.785398;
      vec2 dir = vec2(cos(a), sin(a));
      vec2 o1 = clamp(uv + dir * 1.5 * px / res, vec2(0.0), lim) - uv;
      vec4 l1 = texture2D(tLit, uv + o1);
      float k = abs(l1.a - L.a);
      if (l1.a > 0.5 && L.a > 0.5) k = max(k, smoothstep(0.012, 0.03, abs(viewZ(uv + o1) - d0) / d0));
      hits += step(0.5, k);
      if (k > sil) { sil = k; edgeG = L.a > 0.5 ? L.g : l1.g; eDim = l1.a > 0.5 && L.a > 0.5 ? min(L.b, l1.b) : (L.a > 0.5 ? L.b : l1.b); }
      vec2 o2 = clamp(uv + dir * 0.8 * px / res, vec2(0.0), lim) - uv;
      vec4 l2 = texture2D(tLit, uv + o2);
      if (l2.a > 0.5 && L.a > 0.5) {
        vec3 n = texture2D(tNorm, uv + o2).xyz * 2.0 - 1.0;
        // From about 32° between faces: a curve's facets (12 segments or more) draw no line, real edges do
        crease = max(crease, smoothstep(0.15, 0.32, 1.0 - dot(n, n0)));
        crease = max(crease, step(0.05, abs(l2.g - L.g)));
      }
    }
    float e = max(sil, crease * 0.7) * (1.0 - 0.45 * smoothstep(4.5, 7.5, hits));

    float role = floor(L.g * 4.0 + 0.5);
    bool accent = role > 3.5;
    bool soft = role > 2.5 && !accent;
    bool energy = (role > 0.5 && role < 1.5) || soft || accent;
    float lineRole = floor(edgeG * 4.0 + 0.5);
    bool lineAccent = lineRole > 3.5;
    bool lineSoft = lineRole > 2.5 && !lineAccent;
    bool lineEnergy = (lineRole > 0.5 && lineRole < 1.5) || lineSoft || lineAccent;
    vec3 ink = lineAccent ? accentLine : lineSoft ? softLine : lineEnergy ? energyLine : line;
    ink = mix(ink, mix(line, hi, dimInk), eDim);
    vec4 c = vec4(0.0);
    if (L.a > 0.5) {
      float t = smoothstep(0.05, 0.95, L.r);
      vec3 fill = accent ? mix(accentLo, accentHi, t) : soft ? mix(softLo, softHi, t) : energy ? mix(energyLo, energyHi, t) : mix(lo, hi, t);
      bool inkRole = role > 1.5 && role < 2.5;
      if (inkRole) fill = mix(line, lo, 0.25);
      fill = mix(fill, mix(lo, hi, t), L.b * (energy ? 1.0 : 0.0));
      // Dot shading (engraving look, off unless an edition asks): a staggered dot screen in the line colour,
      // dots growing as the face turns from the light
      if (stipple > 0.0 && !inkRole) {
        vec2 g = gl_FragCoord.xy / (2.6 * px);
        g.x += 0.5 * mod(floor(g.y), 2.0);
        float shade = clamp((0.62 - t) / 0.62, 0.0, 1.0);
        float r = 0.42 * sqrt(shade);
        float dt = 1.0 - smoothstep(r - 0.08, r + 0.08, length(fract(g) - 0.5));
        fill = mix(fill, ink, dt * 0.45 * stipple * (1.0 - L.b));
      }
      c = vec4(fill, 1.0);
    }
    float a = clamp(e, 0.0, 1.0) * (1.0 - dimAlpha * eDim);
    c.rgb = mix(c.rgb, ink, a);
    c.a = max(c.a, a);
    gl_FragColor = vec4(c.rgb * c.a, c.a); // premultiplied
  }`;

// Paper: white parts, grey lines. Blueprint: dark parts, white lines (the closing stop). Red stays energy.
// Accent: a second highlight an edition may colour (--art-accent-*); by default it looks like soft.
const PAPER = { lo: "#ecebef", hi: "#ffffff", line: "#6f6a72", energyLo: "#e81c35", energyHi: "#ff7c8a", energyLine: "#9e1028", softLo: "#fbd9de", softHi: "#fff6f7", softLine: "#f08494", accentLo: "#fbd9de", accentHi: "#fff6f7", accentLine: "#f08494" };
const BLUEPRINT = { lo: "#1e1e1e", hi: "#2a2a2a", line: "#f4f4f4", energyLo: "#c81a30", energyHi: "#ff6b7a", energyLine: "#ff8a96", softLo: "#3a2028", softHi: "#4a2a34", softLine: "#ff8fa0", accentLo: "#3a2028", accentHi: "#4a2a34", accentLine: "#ff8fa0" };

// A theme repaints the scene from CSS: --art-<key> on :root for paper, --art-dark-<key> for blueprint
// (keys in kebab case: --art-energy-lo). Unset keys keep the colours above. The energy keys were once
// --art-red-*: those names still work.
function palette(base, prefix) {
  const css = getComputedStyle(document.documentElement);
  const read = (k) => css.getPropertyValue(`--${prefix}-${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`).trim();
  const value = (k) => read(k) || (k.startsWith("energy") ? read(k.replace("energy", "red")) : "");
  return Object.fromEntries(Object.keys(base).map((k) => [k, value(k) || base[k]]));
}

// stipple: dot shading strength, 0–1 (or --art-stipple on :root; --art-dark-stipple for blueprint, which
// defaults to the paper value)
export function createLineArt(renderer, { stipple } = {}) {
  // render() clears each target itself, once
  renderer.autoClear = false;
  const P = palette(PAPER, "art");
  const B = palette(BLUEPRINT, "art-dark");
  const root = getComputedStyle(document.documentElement);
  const css = parseFloat(root.getPropertyValue("--art-stipple"));
  const dots = stipple ?? (Number.isFinite(css) ? css : 0);
  const cssDark = parseFloat(root.getPropertyValue("--art-dark-stipple"));
  const dotsDark = Number.isFinite(cssDark) ? cssDark : dots;
  // How far a faded part's lines step back: towards the fill colour, and in opacity (--art-dim-ink, --art-dim-alpha)
  const num = (name, fallback) => {
    const n = parseFloat(root.getPropertyValue(name));
    return Number.isFinite(n) ? n : fallback;
  };
  // textures[0]: light, role, focus, coverage; textures[1]: view normals (n × 0.5 + 0.5). Eight bits a channel
  // hold all of it, and every GPU can draw into them (half floats need an extension some phones lack)
  const gbuf = new THREE.WebGLRenderTarget(1, 1, { type: THREE.UnsignedByteType, count: 2 });
  gbuf.depthTexture = new THREE.DepthTexture(1, 1, THREE.FloatType);
  const lightWorld = new THREE.Vector3(-0.5, 0.8, 0.45).normalize();
  // The composite writes straight to the canvas, so colours stay in sRGB
  const col = (c) => ({ value: new THREE.Color(c).convertLinearToSRGB() });

  const uniforms = {
    tLit: { value: gbuf.textures[0] }, tNorm: { value: gbuf.textures[1] }, tDepth: { value: gbuf.depthTexture },
    res: { value: new THREE.Vector2(1, 1) }, uvScale: { value: new THREE.Vector2(1, 1) }, px: { value: 1 }, near: { value: 0.1 }, far: { value: 100 },
    lo: col(P.lo), hi: col(P.hi), line: col(P.line), energyLo: col(P.energyLo), energyHi: col(P.energyHi), energyLine: col(P.energyLine),
    softLo: col(P.softLo), softHi: col(P.softHi), softLine: col(P.softLine),
    accentLo: col(P.accentLo), accentHi: col(P.accentHi), accentLine: col(P.accentLine),
    stipple: { value: dots },
    dimInk: { value: num("--art-dim-ink", 0.6) },
    dimAlpha: { value: num("--art-dim-alpha", 0.5) },
  };
  // Colours of both palettes, ready to blend (setTheme)
  const paper = {};
  const blueprint = {};
  Object.keys(P).forEach((k) => {
    paper[k] = uniforms[k].value.clone();
    blueprint[k] = col(B[k]).value;
  });

  // 0 = paper, 1 = blueprint
  function setTheme(t) {
    Object.keys(paper).forEach((k) => uniforms[k].value.copy(paper[k]).lerp(blueprint[k], t));
    uniforms.stipple.value = dots + (dotsDark - dots) * t;
  }

  const quad = new THREE.PlaneGeometry(2, 2);
  const QUAD_VS = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
  const pass = (material) => {
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(quad, material));
    return s;
  };
  const post = pass(
    new THREE.ShaderMaterial({ uniforms, vertexShader: QUAD_VS, fragmentShader: COMPOSITE, blending: THREE.NoBlending, depthTest: false, depthWrite: false }),
  );
  // A frame drawn at a reduced scale is composited into its own target, then stretched over the canvas (premultiplied
  // colours, filtered): one read a pixel, against the composite's forty
  const comp = new THREE.WebGLRenderTarget(1, 1, { type: THREE.UnsignedByteType, depthBuffer: false });
  const blitUniforms = { tComp: { value: comp.texture }, uvScale: uniforms.uvScale };
  const blit = pass(
    new THREE.ShaderMaterial({
      uniforms: blitUniforms,
      vertexShader: QUAD_VS,
      fragmentShader: "uniform sampler2D tComp; uniform vec2 uvScale; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tComp, vUv * uvScale); }",
      blending: THREE.NoBlending,
      depthTest: false,
      depthWrite: false,
    }),
  );
  const postCam = new THREE.Camera();

  // Call after renderer.setSize: the targets match the canvas pixel for pixel (three floors w × dpr)
  const drawing = new THREE.Vector2();
  let full = 1;
  function setSize() {
    full = renderer.getPixelRatio();
    const { x: W, y: H } = renderer.getDrawingBufferSize(drawing);
    gbuf.setSize(W, H);
    comp.setSize(W, H);
    uniforms.res.value.set(W, H);
  }

  // k: the scale to draw at, 0–1 of the canvas's pixels (1: straight to the canvas). Lines keep their width in
  // CSS pixels whatever the scale
  function render(scene, camera, k = 1) {
    camera.updateMatrixWorld();
    LIGHT_DIR.value.copy(lightWorld).transformDirection(camera.matrixWorldInverse);
    uniforms.near.value = camera.near;
    uniforms.far.value = camera.far;
    const W = drawing.x;
    const H = drawing.y;
    const w = k < 1 ? Math.max(1, Math.round(W * k)) : W;
    const h = k < 1 ? Math.max(1, Math.round(H * k)) : H;
    uniforms.uvScale.value.set(w / W, h / H);
    uniforms.px.value = full * (w / W);

    renderer.setClearColor(0x000000, 0);
    gbuf.viewport.set(0, 0, w, h);
    renderer.setRenderTarget(gbuf);
    renderer.clear();
    renderer.render(scene, camera);
    if (w === W && h === H) {
      renderer.setRenderTarget(null);
      renderer.clear();
      renderer.render(post, postCam);
      return;
    }
    comp.viewport.set(0, 0, w, h);
    renderer.setRenderTarget(comp);
    renderer.clear();
    renderer.render(post, postCam);
    renderer.setRenderTarget(null);
    renderer.clear();
    renderer.render(blit, postCam);
  }

  return { render, setSize, setTheme };
}
