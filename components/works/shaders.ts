/** A point `x` px along the rail, at curvature uK. uK = 1/uR is the closed ring, 0 a straight line. */
const RAIL = `
uniform mat4 uViewProjection;
uniform float uK;
uniform float uR;
vec3 railNormal(float x) { return vec3(sin(uK * x), 0.0, cos(uK * x)); }
vec3 railPoint(float x) {
  if (uK < 1e-6) return vec3(x, 0.0, uR);
  float s = sin(uK * x * 0.5);
  return vec3(sin(uK * x) / uK, 0.0, uR - 2.0 * s * s / uK);
}`;

export const PRINT_VERTEX = `#version 300 es
layout(location = 0) in vec2 aUv;
${RAIL}
uniform vec2 uSize;
uniform float uX;
uniform vec3 uPaper; // sway, flare, hem lift
out vec2 vUv;
out vec3 vNormal;
void main() {
  float loose = pow(aUv.y, 1.7);
  float x = uX + (aUv.x - 0.5) * uSize.x + uPaper.x * loose;
  vNormal = railNormal(x);
  vec3 p = railPoint(x) + vNormal * uPaper.y * loose;
  p.y = -uSize.y * aUv.y + uPaper.z * aUv.y * aUv.y;
  vUv = aUv;
  gl_Position = uViewProjection * vec4(p, 1.0);
}`;

export const PRINT_FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUv;
in vec3 vNormal;
uniform sampler2D uPhoto; // premultiplied
uniform vec4 uCrop;       // offset, scale
uniform vec2 uSize;
uniform vec3 uGround;
uniform float uRoll;
uniform float uRadius;
out vec4 color;
const vec3 BACKING = vec3(0.929, 0.929, 0.922);
void main() {
  float left = (1.0 - uRoll - vUv.y) * uSize.y; // px left above the rolled edge
  if (left < 0.0) discard;

  vec2 q = abs((vUv - 0.5) * uSize) - uSize * 0.5 + uRadius;
  float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float px = max(fwidth(edge), 1e-4);

  vec4 photo = texture(uPhoto, uCrop.xy + vUv * uCrop.zw);
  vec3 c = photo.rgb + BACKING * (1.0 - photo.a);
  // Hairline, so white screenshots keep an edge on a white page.
  c = mix(c, c * 0.88, smoothstep(-1.5 * px, -0.5 * px, edge));
  c *= 0.9 + 0.12 * dot(normalize(vNormal), normalize(vec3(-0.45, 0.35, 0.82)));

  if (!gl_FrontFacing) {
    // Seen from behind: the photo shows faintly through the paper.
    float g = smoothstep(0.35, 0.9, uGround.g);
    c = mix(c, uGround, mix(0.62, 0.74, g));
  }
  // Only corners need coverage here; multisampling already smooths the straight sides.
  float corner = min(q.x, q.y) > 0.0 ? 1.0 - smoothstep(-0.5 * px, 0.5 * px, edge) : 1.0;
  color = vec4(c, corner);
}`;

/** Regular polygons that always face the camera: the rail's dots and the marker. */
export const DOT_VERTEX = `#version 300 es
layout(location = 0) in float aX;
layout(location = 1) in float aLean;
${RAIL}
uniform float uSides;
uniform float uRadius;
uniform float uTwist;
uniform float uLift;
uniform float uToward;
uniform vec2 uPitch; // cos, sin
uniform float uVeil;
out float vFade;
void main() {
  float a = uTwist + 6.2831853 * float(gl_VertexID) / uSides;
  vec2 c = vec2(cos(a), sin(a)) * uRadius;
  c.x += aLean * (c.y + uRadius);
  vec3 p = railPoint(aX) + vec3(0.0, uLift, 0.0);
  p += vec3(c.x, c.y * uPitch.x, -c.y * uPitch.y);
  p += vec3(0.0, uPitch.y, uPitch.x) * uToward;
  vFade = uVeil * smoothstep(1.5708, 2.6704, abs(aX) / uR);
  gl_Position = uViewProjection * vec4(p, 1.0);
}`;

export const DOT_FRAGMENT = `#version 300 es
precision highp float;
in float vFade;
uniform vec3 uColor;
uniform vec3 uGround;
out vec4 color;
void main() { color = vec4(mix(uColor, uGround, vFade), 1.0); }`;
