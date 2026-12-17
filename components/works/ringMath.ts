/** Pure maths for the Works ring. Units: CSS px, seconds, radians. */

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (t: number) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};
/** Fraction of the remaining distance to cover in `dt` when approaching at `rate`. */
export const approach = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);
export const mod = (a: number, n: number) => ((a % n) + n) % n;

/** CSS cubic-bezier(x1, y1, x2, y2), solved for x by bisection. */
export const bezier = (x1: number, y1: number, x2: number, y2: number) => {
  const at = (a: number, b: number, t: number) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      if (at(x1, x2, mid) < x) lo = mid;
      else hi = mid;
    }
    return at(y1, y2, (lo + hi) / 2);
  };
};

/** A timed move that can be redirected from wherever it currently is. */
export class Tween {
  value: number;
  private from: number;
  private to: number;
  private start = 0;
  private duration = 0;
  private ease: (x: number) => number = (x) => x;
  active = false;

  constructor(value: number) {
    this.value = this.from = this.to = value;
  }

  go(to: number, now: number, delay: number, duration: number, ease: (x: number) => number) {
    this.from = this.value;
    this.to = to;
    this.start = now + delay;
    this.duration = duration;
    this.ease = ease;
    this.active = true;
  }

  update(now: number) {
    if (!this.active) return;
    const t = (now - this.start) / this.duration;
    this.value = mix(this.from, this.to, this.ease(clamp(t)));
    if (t >= 1) {
      this.value = this.to;
      this.active = false;
    }
  }
}

/** Critically damped spring whose own goal eases toward the target first. */
export class SoftSpring {
  velocity = 0;
  private goal: number;

  constructor(
    public value: number,
    private omega: number,
    private rate = 5,
  ) {
    this.goal = value;
  }

  step(target: number, dt: number) {
    this.goal += (target - this.goal) * approach(this.rate, dt);
    this.velocity += (this.omega * this.omega * (this.goal - this.value) - 2 * this.omega * this.velocity) * dt;
    this.value += this.velocity * dt;
  }

  snap(target: number) {
    this.value = this.goal = target;
    this.velocity = 0;
  }

  resting(target: number, epsilon: number) {
    return Math.abs(target - this.value) < epsilon && Math.abs(this.velocity) < epsilon * 4;
  }
}

/**
 * Scroll position (in prints) to ring position. The ring dwells on each print
 * for the outer fifth of a step either side, so most scroll positions show one
 * squarely.
 */
export const detent = (raw: number) => {
  const i = Math.floor(raw);
  return i + smoothstep((raw - i - 0.2) / 0.6);
};

/** Is (x, y) inside the polygon given as [x0, y0, x1, y1, ...]? */
export const insidePolygon = (x: number, y: number, p: number[]) => {
  let inside = false;
  for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
    if (p[i + 1] > y !== p[j + 1] > y && x < ((p[j] - p[i]) * (y - p[i + 1])) / (p[j + 1] - p[i + 1]) + p[i]) {
      inside = !inside;
    }
  }
  return inside;
};
