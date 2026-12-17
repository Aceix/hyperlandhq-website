/**
 * The Works ring: product prints hanging from a circular rail, in plain WebGL2.
 *
 * The engine owns motion and drawing only. Layout, text and scroll position
 * belong to WorksSection, which tells the engine where to turn (`setTarget`) and
 * where an opened print must fit (`getSlot`). It draws only while something
 * moves and the section is on screen; at rest it schedules no frames.
 */
import type { Work } from "../../data/works";
import { approach, bezier, clamp, insidePolygon, mix, mod, smoothstep, SoftSpring, Tween } from "./ringMath";
import { DOT_FRAGMENT, DOT_VERTEX, PRINT_FRAGMENT, PRINT_VERTEX } from "./shaders";

export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface RingOptions {
  works: Work[];
  /**
   * `visible` is how much of the canvas shows right now; on phones it changes as
   * the browser's toolbars slide. `stable` is its smallest value, which sizes the
   * ring, so toolbars never rescale it.
   */
  getHeights: () => { visible: number; stable: number };
  /** Where an opened print must fit, relative to the canvas. */
  getSlot: () => Box;
  /** The print facing the viewer changed. */
  onFront: (index: number) => void;
  /** A drag or sideways scroll came to rest on a print. */
  onSettle: (index: number) => void;
  onSelect: (index: number) => void;
  /** Anything was tapped while a print is open. */
  onDismiss: () => void;
  onTilt: (tilted: boolean) => void;
  onLost: () => void;
}

export interface RingEngine {
  setTarget: (position: number) => void;
  open: (index: number) => void;
  close: () => void;
  setTilted: (tilted: boolean) => void;
  setColors: (colors: RingColors) => void;
  setVisible: (visible: boolean) => void;
  destroy: () => void;
}

type Rgb = [number, number, number];
export interface RingColors {
  ground: Rgb;
  dots: Rgb;
  marker: Rgb;
}

const COLUMNS = 12;
const ROWS = 14;
const LENS = Math.tan(Math.PI / 12); // half of a 30 degree vertical field of view
const NEAR = 20;
const FAR = 16000;
const HANG = 504; // reference drop from the rail, in frame px
const MIN_RADIUS = 600; // few prints spread out on this; more prints grow the ring
const MIN_GAP = 48;
const MAX_TILT = (84 * Math.PI) / 180;
const VIEW_TILT = (70 * Math.PI) / 180;
const HISTORY = 256;
/** How long a project takes to open or close, start to finish. */
const OPEN_SECONDS = 0.7;
const ROLL_SECONDS = 0.5; // the other prints rolling away or back, inside that time
const ROLL_STAGGER = 0.03;

const EASE_OPEN = bezier(0.25, 1, 0.5, 1);
const EASE_ROLL = bezier(0.86, 0, 0.07, 1);
const EASE_CLOSE = bezier(0.65, 0.04, 0.4, 1);

interface Print {
  work: Work;
  width: number;
  height: number;
  center: number;
  texture: WebGLTexture;
  crop: [number, number, number, number];
  /** Width in image px of the visible crop; limits how far an opened print may grow. */
  sourceWidth: number;
  roll: Tween;
  sway: number;
  swayVelocity: number;
  flare: number;
  flareVelocity: number;
}

const compile = (gl: WebGL2RenderingContext, vertex: string, fragment: string) => {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`Works ring shader: ${gl.getProgramInfoLog(program)}`);
  }
  const uniforms: Record<string, WebGLUniformLocation> = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
  for (let i = 0; i < count; i++) {
    const { name } = gl.getActiveUniform(program, i)!;
    uniforms[name] = gl.getUniformLocation(program, name)!;
  }
  return { program, uniforms };
};

/** The card for an entry without a screenshot: its name on brand green. */
const drawCard = async (work: Work, width: number, height: number) => {
  await document.fonts?.load('600 40px "DM Sans"').catch(() => undefined);
  const canvas = document.createElement("canvas");
  const scale = 3;
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);
  ctx.fillStyle = "#148B3B";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = '600 38px "DM Sans", Inter, sans-serif';
  ctx.textBaseline = "alphabetic";
  const words = work.name.split(" ");
  words.forEach((word, i) => ctx.fillText(word, 28, height - 32 - (words.length - 1 - i) * 42));
  ctx.beginPath();
  ctx.arc(35, 38, 7, 0, Math.PI * 2);
  ctx.fill();
  return canvas;
};

const loadPhoto = async (src: string) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  return createImageBitmap(image, { premultiplyAlpha: "premultiply" });
};

/** Throws when WebGL2 is unavailable; the caller then shows the plain grid. */
export const createRing = (canvas: HTMLCanvasElement, options: RingOptions): RingEngine => {
  const context = canvas.getContext("webgl2", { alpha: false, antialias: true, powerPreference: "low-power" });
  if (!context) throw new Error("WebGL2 is unavailable");
  const gl = context;
  const { works } = options;
  const count = works.length;
  const listeners = new AbortController();
  let destroyed = false;

  // --- GPU resources -------------------------------------------------------
  const printProgram = compile(gl, PRINT_VERTEX, PRINT_FRAGMENT);
  const dotProgram = compile(gl, DOT_VERTEX, DOT_FRAGMENT);

  const sheet = gl.createVertexArray();
  gl.bindVertexArray(sheet);
  const grid: number[] = [];
  const indices: number[] = [];
  for (let r = 0; r <= ROWS; r++) for (let c = 0; c <= COLUMNS; c++) grid.push(c / COLUMNS, r / ROWS);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLUMNS; c++) {
      const a = r * (COLUMNS + 1) + c;
      const b = a + COLUMNS + 1;
      indices.push(a, a + 1, b, a + 1, b + 1, b); // clockwise from outside
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(grid), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

  const rail = gl.createVertexArray();
  const railBuffer = gl.createBuffer();
  gl.bindVertexArray(rail);
  gl.bindBuffer(gl.ARRAY_BUFFER, railBuffer);
  for (const location of [0, 1]) {
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 1, gl.FLOAT, false, 8, location * 4);
    gl.vertexAttribDivisor(location, 1);
  }
  gl.bindVertexArray(null);

  const anisotropy = gl.getExtension("EXT_texture_filter_anisotropic");
  const placeholder = new Uint8Array([224, 224, 222, 255]);

  const prints: Print[] = works.map((work) => {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, placeholder);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return {
      work,
      width: 0,
      height: 0,
      center: 0,
      texture,
      crop: [0, 0, 1, 1],
      sourceWidth: Infinity,
      roll: new Tween(0),
      sway: 0,
      swayVelocity: 0,
      flare: 0,
      flareVelocity: 0,
    };
  });

  const frameSize = (work: Work) => work.print ?? { width: 420, height: 300 };

  prints.forEach(async (print) => {
    const { work } = print;
    const size = frameSize(work);
    try {
      const source = work.image ? await loadPhoto(work.image) : await drawCard(work, size.width, size.height);
      if (destroyed) return;
      gl.bindTexture(gl.TEXTURE_2D, print.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      if (anisotropy) gl.texParameterf(gl.TEXTURE_2D, anisotropy.TEXTURE_MAX_ANISOTROPY_EXT, 8);

      // Cover: crop the image to the print's shape, never stretch it.
      const shape = size.width / size.height;
      const image = source.width / source.height;
      const w = Math.min(1, shape / image);
      const h = Math.min(1, image / shape);
      const focus = work.focus ?? { x: 0.5, y: 0.5 };
      print.crop = [(1 - w) * focus.x, (1 - h) * focus.y, w, h];
      print.sourceWidth = source.width * w;
      if ("close" in source) source.close();
      wake();
    } catch {
      // The print keeps its placeholder; the rest of the ring is unaffected.
    }
  });

  // --- Layout --------------------------------------------------------------
  let W = 0;
  let H = 0;
  let S = 1; // frame px to CSS px
  let U = 1; // scale of small details
  let hang = HANG;
  let circumference = 1;
  let R = 1;
  let middle = 0; // centre of the free area, in px below the centre of the stage
  let railY = 0; // where the rail's front belongs, likewise
  let lens = 1; // distance at which one unit is one px
  let dots = new Float32Array(0); // rail positions
  let dotData = new Float32Array(0); // x, lean

  let visibleHeight = 0;

  /** Centre the hanging prints between the heading (or navbar) and the controls. */
  const placeRail = () => {
    visibleHeight = options.getHeights().visible;
    const tallest = Math.max(...prints.map((print) => print.height));
    const top = W / visibleHeight <= 1.05 ? 150 : 64 + 34 * U;
    const bottom = visibleHeight - (visibleHeight <= 520 ? 64 : 88);
    middle = (top + bottom) / 2 - H / 2;
    railY = Math.max(top, (top + bottom - tallest) / 2) - H / 2;
  };

  const layout = () => {
    const { stable } = options.getHeights();
    const tall = W / stable <= 1.05;
    S = tall
      ? Math.min((0.5 * stable) / HANG, W / 540)
      : Math.min(W / 1180, (0.66 * stable) / HANG);
    U = Math.max(S, 0.68);
    hang = HANG * S;
    lens = H / 2 / LENS;

    const widths = works.reduce((sum, work) => sum + frameSize(work).width, 0) * S;
    // Tall screens keep the ring tight, so the neighbouring prints stay in sight.
    const gap = Math.max(MIN_GAP * S, tall ? 0 : (2 * Math.PI * MIN_RADIUS * S - widths) / count);
    let cursor = 0;
    for (const print of prints) {
      const size = frameSize(print.work);
      print.width = size.width * S;
      print.height = size.height * S;
      print.center = cursor + print.width / 2;
      cursor += print.width + gap;
    }
    circumference = cursor;
    R = circumference / (2 * Math.PI);

    const positions: number[] = [];
    prints.forEach((print, i) => {
      const next = i + 1 < count ? prints[i + 1].center : prints[0].center + circumference;
      const steps = Math.max(1, Math.round((next - print.center) / (16 * U)));
      for (let s = 0; s < steps; s++) positions.push(print.center + ((next - print.center) * s) / steps);
    });
    placeRail();
    dots = new Float32Array(positions);
    dotData = new Float32Array(positions.length * 2);
    gl.bindBuffer(gl.ARRAY_BUFFER, railBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, dotData.byteLength, gl.DYNAMIC_DRAW);
  };

  const centerOf = (i: number) => prints[mod(i, count)].center + circumference * Math.floor(i / count);
  const toPx = (position: number) => {
    const i = Math.floor(position);
    return mix(centerOf(i), centerOf(i + 1), position - i);
  };
  /** Signed distance along the rail from the front, the short way round. */
  const fromFront = (x: number) => mod(x - ringX + circumference / 2, circumference) - circumference / 2;

  // --- Motion state --------------------------------------------------------
  let clock = 0;
  let target = 0;
  let goal = 0;
  let position = 0;
  let velocity = 0;
  let ringX = 0;
  let previousX: number | null = null;
  let previousSpeed = 0;
  let front = 0;

  let tilt = 0;
  let tilted = false;
  const pitch = new SoftSpring(0, 5);
  const lift = new SoftSpring(0, 3.2);
  const distance = new SoftSpring(0, 3);

  let opened: number | null = null;
  /** The print the project view belongs to; outlives `opened` while it closes. */
  let shown: number | null = null;
  const progress = new Tween(0);
  let openedAt = 0;
  let veilFloor = 0;
  let veilStage = 0;
  let veil = 0;

  let ripple = 0;
  let rippleVelocity = 0;
  const history = new Float32Array(HISTORY);
  let historyHead = 0;

  let colors: RingColors = { ground: [1, 1, 1], dots: [0.8, 0.8, 0.8], marker: [0, 0.5, 0.2] };

  const cameraGoals = () => {
    const steep = 1 - Math.cos(tilt);
    const spread = 2 * R * Math.sin(tilt);
    const fit = 0.78 * 2 * LENS; // leaves room for the navbar and controls
    return {
      lift: mix(railY - 0.0714 * hang, -0.17 * hang, steep),
      distance: Math.max(
        R + lens,
        (spread + hang * Math.cos(tilt)) / fit,
        W < H ? (spread * H) / W / (0.92 * 2 * LENS) : 0,
      ),
    };
  };

  const step = (dt: number) => {
    // A print clicked at the side must reach the front within OPEN_SECONDS.
    const opening = opened !== null;
    const stiffness = opening ? 420 : drag ? 140 : 42;
    goal = drag ? target : goal + (target - goal) * approach(opening ? 24 : 7, dt);
    velocity += (stiffness * (goal - position) - 2 * Math.sqrt(stiffness) * velocity) * dt;
    position += velocity * dt;
    ringX = toPx(position);

    const camera = cameraGoals();
    pitch.step(tilt, dt);
    lift.step(camera.lift, dt);
    distance.step(camera.distance, dt);

    // Veil: rolls up the far side of the ring so the opened line shows no seam.
    const flat = progress.value ** 2;
    const veilGoal =
      opened !== null ? Math.max(veilFloor, smoothstep((clock - openedAt) / ROLL_SECONDS)) : clamp(14 * flat);
    veilStage += (veilGoal - veilStage) * approach(veilGoal > veilStage ? 30 : 14, dt);
    veil += (veilStage - veil) * approach(veilStage > veil ? 30 : 14, dt);

    // Paper
    const speed = previousX === null ? 0 : (ringX - previousX) / dt;
    // No swing while a project opens: the fast turn would leave it swaying long after.
    const acceleration = previousX === null || opening ? 0 : clamp((speed - previousSpeed) / dt, -30000, 30000);
    previousX = ringX;
    previousSpeed = speed;
    const pull = opening ? 0 : (speed / R) ** 2 * R;
    for (const p of prints) {
      const w = 2 * Math.PI * Math.sqrt(hang / p.height);
      p.swayVelocity += (0.85 * acceleration - w * w * p.sway - 0.68 * w * p.swayVelocity) * dt;
      p.sway = clamp(p.sway + p.swayVelocity * dt, -0.6 * p.height, 0.6 * p.height);
      p.flareVelocity += (pull - w * w * p.flare - 1.4 * w * p.flareVelocity) * dt;
      p.flare = clamp(p.flare + p.flareVelocity * dt, 0, 0.8 * p.height);
    }
    const w = 2 * Math.PI * 2.4;
    rippleVelocity += (0.1 * acceleration - w * w * ripple - 0.6 * w * rippleVelocity) * dt;
    ripple += rippleVelocity * dt;
    historyHead = (historyHead + 1) % HISTORY;
    history[historyHead] = ripple;
  };

  const resting = () => {
    const camera = cameraGoals();
    return (
      !drag &&
      !progress.active &&
      Math.abs(target - position) < 2e-4 &&
      Math.abs(velocity) < 2e-3 &&
      pitch.resting(tilt, 2e-4) &&
      lift.resting(camera.lift, 0.05) &&
      distance.resting(camera.distance, 0.1) &&
      Math.abs(veil - (opened !== null ? 1 : 0)) < 2e-3 &&
      Math.abs(ripple) + Math.abs(rippleVelocity) < 0.05 &&
      prints.every(
        (p) =>
          !p.roll.active &&
          Math.abs(p.sway) + Math.abs(p.flare) < 0.1 &&
          Math.abs(p.swayVelocity) + Math.abs(p.flareVelocity) < 0.5,
      )
    );
  };

  /** Jump every moving value to where it is heading. */
  const snapToRest = () => {
    const camera = cameraGoals();
    goal = position = target;
    velocity = 0;
    ringX = toPx(position);
    previousX = null;
    previousSpeed = 0;
    pitch.snap(tilt);
    lift.snap(camera.lift);
    distance.snap(camera.distance);
    veil = veilStage = opened !== null ? 1 : 0;
    ripple = rippleVelocity = 0;
    history.fill(0);
    for (const p of prints) p.sway = p.swayVelocity = p.flare = p.flareVelocity = 0;
  };

  // --- Camera --------------------------------------------------------------
  const viewProjection = new Float32Array(16);
  let curvature = 1;
  let cosPitch = 1;
  let sinPitch = 0;

  const updateCamera = () => {
    const P = progress.value;
    curvature = (1 - P * P) / R;

    let zoom = 1;
    let openLift = 0;
    let pan = 0;
    if (P > 0 && shown !== null) {
      const p = prints[shown];
      const slot = options.getSlot();
      // Cap the zoom so low-resolution screenshots do not turn to mush.
      const sharp = Math.max(1, (1.4 * p.sourceWidth) / p.width);
      const rail = 20 * U;
      zoom = Math.min(slot.width / p.width, slot.height / (p.height + rail), sharp);
      const top = slot.top + (slot.height - (p.height + rail) * zoom) / 2 + rail * zoom;
      openLift = (top - H / 2) / zoom;
      pan = (W / 2 - (slot.left + slot.width / 2)) / zoom;
    }
    const angle = mix(pitch.value, 0, P);
    const steep = 1 - Math.cos(pitch.value);
    const shift = mix(mix(0.0714 * hang, middle, steep), 0, P);
    const reach = mix(distance.value, R + lens / zoom, P);
    const eyeX = mix(0, pan, P);
    const height = mix(lift.value, openLift, P);
    cosPitch = Math.cos(angle);
    sinPitch = Math.sin(angle);
    const eyeY = height + sinPitch * reach;
    const eyeZ = cosPitch * reach;

    const sx = (2 * lens) / W;
    const sy = (2 * lens) / H;
    const down = (2 * shift) / H;
    const za = (FAR + NEAR) / (NEAR - FAR);
    const zb = (2 * FAR * NEAR) / (NEAR - FAR);
    // Rows before translation: x = right, y = up, w = distance ahead of the eye.
    const row = (a: number, b: number, c: number) => [a, b, c, -(a * eyeX + b * eyeY + c * eyeZ)];
    const ahead = row(0, -sinPitch, -cosPitch);
    const x = row(sx, 0, 0);
    const y = row(0, sy * cosPitch, -sy * sinPitch).map((v, i) => v - down * ahead[i]);
    const z = ahead.map((v) => -za * v);
    z[3] += zb;
    for (let c = 0; c < 4; c++) {
      viewProjection[c * 4] = x[c];
      viewProjection[c * 4 + 1] = y[c];
      viewProjection[c * 4 + 2] = z[c];
      viewProjection[c * 4 + 3] = ahead[c];
    }
  };

  /** Screen position of a point `x` along the rail and `y` above it. */
  const project = (x: number, y: number) => {
    const s = Math.sin((curvature * x) / 2);
    const px = curvature < 1e-6 ? x : Math.sin(curvature * x) / curvature;
    const pz = curvature < 1e-6 ? R : R - (2 * s * s) / curvature;
    const m = viewProjection;
    const w = m[3] * px + m[7] * y + m[11] * pz + m[15];
    return [
      ((m[0] * px + m[4] * y + m[8] * pz + m[12]) / w + 1) * (W / 2),
      (1 - (m[1] * px + m[5] * y + m[9] * pz + m[13]) / w) * (H / 2),
    ];
  };

  // --- Drawing -------------------------------------------------------------
  const draw = () => {
    updateCamera();
    const { ground } = colors;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(ground[0], ground[1], ground[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.frontFace(gl.CW);

    // Prints. Alpha-to-coverage gives rounded corners smooth edges without sorting.
    gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    let { program, uniforms: u } = printProgram;
    gl.useProgram(program);
    gl.uniformMatrix4fv(u.uViewProjection, false, viewProjection);
    gl.uniform1f(u.uK, curvature);
    gl.uniform1f(u.uR, R);
    gl.uniform3fv(u.uGround, ground);
    gl.uniform1f(u.uRadius, 8 * S);
    gl.bindVertexArray(sheet);
    for (const p of prints) {
      const x = fromFront(p.center);
      const far = smoothstep((Math.abs(x) / R - Math.PI / 2) / (0.35 * Math.PI));
      const roll = Math.max(p.roll.value, veil * far);
      if (roll >= 0.993) continue;
      const sway = 0.2 * p.height * Math.tanh(p.sway / (0.2 * p.height));
      const flare = 0.34 * p.height * Math.tanh(p.flare / (0.34 * p.height));
      gl.bindTexture(gl.TEXTURE_2D, p.texture);
      gl.uniform2f(u.uSize, p.width, p.height);
      gl.uniform1f(u.uX, x);
      gl.uniform3f(u.uPaper, sway, flare, ((sway * sway + flare * flare) / (2 * p.height)) * 0.7);
      gl.uniform4fv(u.uCrop, p.crop);
      gl.uniform1f(u.uRoll, roll);
      gl.drawElements(gl.TRIANGLES, COLUMNS * ROWS * 6, gl.UNSIGNED_SHORT, 0);
    }
    gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);

    // Rail. The ripple reaches each dot later the further it is from the front.
    for (let i = 0; i < dots.length; i++) {
      const x = fromFront(dots[i]);
      const delay = Math.min(HISTORY - 1, Math.round((Math.abs(x) / (R * Math.PI)) * 0.5 * 120));
      dotData[i * 2] = x;
      dotData[i * 2 + 1] = Math.tanh(history[mod(historyHead - delay, HISTORY)]) * 0.54;
    }
    ({ program, uniforms: u } = dotProgram);
    gl.useProgram(program);
    gl.uniformMatrix4fv(u.uViewProjection, false, viewProjection);
    gl.uniform1f(u.uK, curvature);
    gl.uniform1f(u.uR, R);
    gl.uniform1f(u.uLift, 12.5 * U);
    gl.uniform2f(u.uPitch, cosPitch, sinPitch);
    gl.uniform1f(u.uVeil, veil);
    gl.uniform3fv(u.uGround, ground);
    gl.bindVertexArray(rail);
    gl.bindBuffer(gl.ARRAY_BUFFER, railBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, dotData);
    const polygon = (color: Rgb, sides: number, twist: number, radius: number, toward: number, instances: number) => {
      gl.uniform3fv(u.uColor, color);
      gl.uniform1f(u.uSides, sides);
      gl.uniform1f(u.uTwist, twist);
      gl.uniform1f(u.uRadius, radius);
      gl.uniform1f(u.uToward, toward);
      gl.drawArraysInstanced(gl.TRIANGLE_FAN, 0, sides, instances);
    };
    polygon(colors.dots, 10, 0, 3.3 * U, 0, dots.length);

    // Marker: a hollow square fixed at the front.
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array([0, 0]));
    polygon(colors.marker, 4, Math.PI / 4, (16 * U) / Math.SQRT2, 5 * U, 1);
    polygon(ground, 4, Math.PI / 4, (9 * U) / Math.SQRT2, 6 * U, 1);
    gl.bindVertexArray(null);
  };

  // --- Frame loop ----------------------------------------------------------
  let frame = 0;
  let visible = false;
  let last = 0;

  const tick = (now: number) => {
    frame = 0;
    const dt = last ? clamp((now - last) / 1000, 1 / 240, 1 / 20) : 1 / 60;
    last = now;
    for (let i = 0; i < 2; i++) {
      clock += dt / 2;
      progress.update(clock);
      for (const p of prints) p.roll.update(clock);
      step(dt / 2);
    }
    if (resting()) {
      snapToRest();
      last = 0;
    } else {
      frame = requestAnimationFrame(tick);
    }
    draw();
    if (opened === null) {
      const next = clamp(Math.round(position), 0, count - 1);
      if (next !== front) {
        front = next;
        options.onFront(front);
      }
    }
  };

  function wake() {
    if (!frame && visible && W > 0 && !destroyed) frame = requestAnimationFrame(tick);
  }

  // --- Pointer -------------------------------------------------------------
  let drag: {
    id: number;
    x: number;
    y: number;
    from: number;
    tiltFrom: number;
    step: number;
    moved: boolean;
    touch: boolean;
    samples: { t: number; x: number }[];
  } | null = null;
  let pressed: typeof drag = null;

  /** Distance in px between the front print and its neighbour. */
  const stepPx = () => {
    const i = clamp(Math.round(position), 0, Math.max(0, count - 2));
    return centerOf(i + 1) - centerOf(i);
  };
  /** Let the ring pull slightly past its first and last print, then resist. */
  const bounded = (p: number) => {
    const over = p < 0 ? p : p > count - 1 ? p - (count - 1) : 0;
    return p - over + 0.3 * Math.tanh(over / 0.6);
  };

  const hit = (x: number, y: number) => {
    let best: number | null = null;
    let nearest = Infinity;
    prints.forEach((p, i) => {
      const from = fromFront(p.center);
      const angle = Math.abs(from) / R;
      if (Math.cos(angle) < 0.15 || angle >= nearest) return;
      const outline: number[] = [];
      for (let s = 0; s <= 8; s++) outline.push(...project(from + (s / 8 - 0.5) * p.width, 0));
      for (let s = 8; s >= 0; s--) outline.push(...project(from + (s / 8 - 0.5) * p.width, -p.height));
      if (insidePolygon(x, y, outline)) {
        best = i;
        nearest = angle;
      }
    });
    return best;
  };
  const local = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    return [e.clientX - rect.left, e.clientY - rect.top] as const;
  };

  const on = <K extends keyof HTMLElementEventMap>(
    type: K,
    handler: (e: HTMLElementEventMap[K]) => void,
    passive = true,
  ) => canvas.addEventListener(type, handler as EventListener, { signal: listeners.signal, passive });

  on("pointerdown", (e) => {
    if (e.button !== 0 || pressed) return;
    pressed = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      from: position,
      tiltFrom: tilt,
      step: stepPx(),
      moved: false,
      touch: e.pointerType === "touch",
      samples: [],
    };
  });

  on("pointermove", (e) => {
    if (!pressed) {
      if (e.pointerType === "mouse") {
        canvas.style.cursor = opened !== null || hit(...local(e)) !== null ? "pointer" : "grab";
      }
      return;
    }
    if (e.pointerId !== pressed.id || opened !== null) return;
    const dx = e.clientX - pressed.x;
    const dy = e.clientY - pressed.y;
    if (!pressed.moved) {
      if (Math.hypot(dx, dy) < 6) return;
      // A vertical swipe is the page scrolling. Let go of it completely: treating
      // it as a drag would end in onSettle and yank the page to a print.
      if (pressed.touch && Math.abs(dx) <= Math.abs(dy)) {
        pressed = null;
        return;
      }
      pressed.moved = true;
      drag = pressed;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    }
    target = bounded(pressed.from - dx / pressed.step);
    pressed.samples.push({ t: e.timeStamp, x: target });
    if (pressed.samples.length > 6) pressed.samples.shift();
    // Touch keeps its vertical axis for scrolling the page.
    if (!pressed.touch) {
      tilt = clamp(pressed.tiltFrom + (dy * 0.28 * Math.PI) / 180, 0, MAX_TILT);
      reportTilt();
    }
    wake();
  });

  const release = (e: PointerEvent) => {
    if (!pressed || e.pointerId !== pressed.id) return;
    const was = pressed;
    pressed = drag = null;
    canvas.style.cursor = "grab";
    if (e.type === "pointercancel") {
      // The browser took the gesture over, so the page's scroll decides again.
      target = clamp(Math.round(target), 0, count - 1);
      wake();
    } else if (was.moved) {
      const first = was.samples[0];
      const end = was.samples[was.samples.length - 1];
      const recent = first && end && e.timeStamp - end.t < 80 && end.t > first.t;
      const speed = recent ? ((end.x - first.x) / (end.t - first.t)) * 1000 : 0;
      settle(Math.round(target + (Math.abs(speed) > 0.4 ? speed * 0.3 : 0)));
    } else {
      if (opened !== null) options.onDismiss();
      else {
        const index = hit(...local(e));
        if (index !== null) options.onSelect(index);
      }
    }
  };
  on("pointerup", release);
  on("pointercancel", release);

  const settle = (index: number) => {
    target = goal = clamp(index, 0, count - 1);
    wake();
    options.onSettle(target);
  };

  // Sideways trackpad scrolling turns the ring; vertical scrolling is the page's.
  let wheelIdle = 0;
  on(
    "wheel",
    (e) => {
      if (opened !== null || e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      target = bounded(target + e.deltaX / stepPx());
      wake();
      clearTimeout(wheelIdle);
      wheelIdle = window.setTimeout(() => settle(Math.round(target)), 160);
    },
    false,
  );

  const reportTilt = () => {
    const now = tilt > 0.14;
    if (now !== tilted) {
      tilted = now;
      options.onTilt(tilted);
    }
  };

  canvas.addEventListener(
    "webglcontextlost",
    (e) => {
      e.preventDefault();
      if (!destroyed) options.onLost();
    },
    { signal: listeners.signal },
  );

  // --- Size ----------------------------------------------------------------
  const resize = new ResizeObserver(() => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    if (w === W && h === H) {
      // Only the visible part changed (a phone toolbar). The canvas keeps its size;
      // the ring glides to its new centre.
      if (options.getHeights().visible !== visibleHeight) {
        placeRail();
        wake();
      }
      return;
    }
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    W = w;
    H = h;
    layout();
    const camera = cameraGoals();
    lift.snap(camera.lift);
    distance.snap(camera.distance);
    ringX = toPx(position);
    previousX = null; // a layout change must not kick the paper
    previousSpeed = 0;
    draw(); // resizing cleared the canvas
    wake();
  });
  resize.observe(canvas);
  if (canvas.parentElement) resize.observe(canvas.parentElement);

  // --- Public API ----------------------------------------------------------
  const nearestFirst = (index: number) => {
    const away = (p: Print) => {
      const d = Math.abs(p.center - prints[index].center);
      return Math.min(d, circumference - d);
    };
    return [...prints].sort((a, b) => away(a) - away(b));
  };

  return {
    setTarget(next) {
      if (drag || opened !== null) return;
      target = clamp(next, 0, count - 1);
      wake();
    },

    open(index) {
      opened = shown = index;
      openedAt = clock;
      veilFloor = veil;
      target = index;
      tilt = 0;
      reportTilt();
      progress.go(1, clock, 0, OPEN_SECONDS, EASE_OPEN);
      nearestFirst(index).forEach((p, rank) => {
        if (rank === 0) p.roll.go(0, clock, 0, 0.3, EASE_OPEN);
        else p.roll.go(1, clock, ROLL_STAGGER * Math.min(rank, 6), ROLL_SECONDS, EASE_ROLL);
      });
      wake();
    },

    close() {
      if (opened === null) return;
      nearestFirst(opened).forEach((p, rank) => {
        if (p.roll.value > 0 || p.roll.active) p.roll.go(0, clock, ROLL_STAGGER * Math.min(rank, 6), ROLL_SECONDS, EASE_CLOSE);
      });
      opened = null;
      progress.go(0, clock, 0, OPEN_SECONDS, EASE_CLOSE);
      wake();
    },

    setTilted(next) {
      tilt = next ? VIEW_TILT : 0;
      reportTilt();
      wake();
    },

    setColors(next) {
      colors = next;
      // Drawn at once so a theme transition captures the new colours.
      if (W > 0) draw();
    },

    setVisible(next) {
      visible = next;
      if (visible) wake();
      else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      }
    },

    destroy() {
      destroyed = true;
      cancelAnimationFrame(frame);
      clearTimeout(wheelIdle);
      listeners.abort();
      resize.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
};
