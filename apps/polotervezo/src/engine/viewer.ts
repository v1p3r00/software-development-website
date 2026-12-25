/**
 * The studio: a neutral photo set with the dressed body in it. Everything that moves is skinned on the CPU
 * (the meshes are small) and the garments are cut and decorated in the fragment shader from rest-pose
 * coordinates, so a size change is a few uniforms and one buffer upload.
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CUFF_ROWS, HOOD_H, HOOD_W, Outfit, SKIRT_ROWS, type Cloth, type FitReport } from './garment';
import { RING_N } from './geom';
import { loadProxy, type BodyParams, type Human, type Measures, type Proxy } from './human';
import { normals, Skeleton, type PoseId, type PoseState } from './pose';
import type { PantsSpec, TopSpec } from './sizes';
import { SHOES, type ShoeId } from './shoes';

export type SkinId = 'caucasian' | 'asian' | 'african';
export interface Look {
  skin: SkinId;
  hair: string;
  hairColor: string;
  eyes: string;
  shoes: ShoeId;
  shoeColor: string;
  soleColor: string;
  sockColor: string;
  underwear: string;
}
/** Everything the studio draws. */
export interface Scene {
  body: BodyParams;
  top: TopSpec;
  pants: PantsSpec;
  look: Look;
  pose: PoseId;
  view: ViewMode;
  heat: boolean;
}
export interface PrintPlace {
  /** width of the print area in cm */
  size: number;
  /** distance of its top edge below the collar, cm */
  drop: number;
}
export type ViewMode = '3d' | 'front' | 'back';

const DESIGNS = ['plain', 'raglan', 'ringer', 'stripes', 'block', 'pocket', 'zip'];
const KINDS = ['tee', 'long', 'hoodie'];

/** shared by every material: where the garments end, in rest-pose metres */
const CUTS = /* glsl */ `
uniform vec4 uHem;    // front hem, back hem, split, centre z
uniform vec4 uNeck;   // half width, shoulder point y, shoulder point z, front drop
uniform vec4 uNeck2;  // back drop, v neck, collar band, kind
uniform vec4 uSleeve; // sleeve end, wrist, cuff band, hem band
uniform vec4 uPants;  // waist front, waist back, leg hem, crotch
uniform vec4 uBody;   // crotch, hip, chest, armpit
uniform vec4 uBody2;  // waist, armpit x, female, heat
uniform float uCuff;  // below this the trouser legs are drawn by their tubes
float hemAt(vec3 r) { return mix(uHem.y, uHem.x, smoothstep(-0.06, 0.06, r.z - uHem.w)); }
float waistAt(vec3 r) { return mix(uPants.y, uPants.x, smoothstep(-0.06, 0.06, r.z - uHem.w)); }
// distance outside the neck opening (negative inside it)
float neckDist(vec3 r) {
  float front = smoothstep(-0.015, 0.015, r.z - uNeck.z);
  float a = uNeck.x;
  float b = max(0.004, mix(uNeck2.x, uNeck.w, front));
  float ax = abs(r.x);
  float dy = max(uNeck.y - r.y, 0.0);
  float fE = (ax * ax) / (a * a) + (dy * dy) / (b * b) - 1.0;
  float dE = fE / max(1e-3, 2.0 * length(vec2(ax / (a * a), dy / (b * b))));
  float dV = (ax / a + dy / b - 1.0) / length(vec2(1.0 / a, 1.0 / b));
  return mix(dE, dV, uNeck2.y * front);
}
`;

const VERT_DECL = /* glsl */ `
attribute vec3 aRest;
attribute vec4 aPart;
varying vec3 vRest;
varying vec4 vPart;
`;

const TOP_CUT = /* glsl */ `
{
  bool gone;
  if (vPart.y > 0.5) gone = vPart.x > uSleeve.x;
  else gone = vRest.y < max(hemAt(vRest), uHem.z) || neckDist(vRest) < 0.0 || vRest.y > uNeck.y + 0.004;
  if (gone) discard;
}
`;
const SKIRT_CUT = /* glsl */ `
if (vRest.y < hemAt(vRest) || vRest.y > uHem.z + 0.02) discard;
`;
// trousers are not drawn where the top hangs over them, so they can never show through it
const PANTS_CUT = /* glsl */ `
{
  float hem = hemAt(vRest);
  float under = hem < uHem.z ? uHem.z + 0.004 : hem + 0.015;
  if (vRest.y > min(waistAt(vRest), under) || vRest.y < max(uPants.z, uCuff)) discard;
}
`;
const CUFF_CUT = /* glsl */ `
if (vRest.y < uPants.z) discard;
`;
/** the body is not drawn where cloth covers it; what stays bare around the hips and chest wears underwear */
const BODY_CUT = /* glsl */ `
{
  float m = 0.014;
  bool gone = false;
  if (vPart.w < 0.5) {
    if (vPart.y > 0.5) gone = vPart.x < uSleeve.x - m;
    else {
      bool top = vRest.y > hemAt(vRest) + m && vRest.y < uNeck.y + 0.02 && neckDist(vRest) > m;
      bool pants = vPart.z < 0.5 && vRest.y < waistAt(vRest) - m && vRest.y > uPants.z + m;
      gone = top || pants;
    }
  }
  if (gone) discard;
}
`;

const HEAT = /* glsl */ `
vec3 heat(float e) {
  vec3 small = vec3(0.78, 0.10, 0.08);
  vec3 tight = vec3(0.93, 0.50, 0.10);
  vec3 good = vec3(0.30, 0.62, 0.36);
  vec3 loose = vec3(0.25, 0.47, 0.80);
  vec3 c = mix(small, tight, smoothstep(-0.07, -0.01, e));
  c = mix(c, good, smoothstep(0.0, 0.04, e));
  return mix(c, loose, smoothstep(0.13, 0.26, e));
}
`;

const TOP_DECL =
  HEAT +
  /* glsl */ `
uniform vec3 uColor;
uniform vec3 uColor2;
uniform float uDesign;
uniform sampler2D tPrintF;
uniform sampler2D tPrintB;
uniform vec4 uPrintF; // centre x, top y, width, height
uniform vec4 uPrintB;
uniform vec2 uHasPrint;
float band(float d, float w) { return 1.0 - smoothstep(w - 0.0012, w + 0.0012, d); }
float line(float d, float at, float w) { return 1.0 - smoothstep(w * 0.5, w * 0.5 + 0.0012, abs(d - at)); }
`;

const TOP_COLOR = /* glsl */ `
{
  const float HOOD_W = ${HOOD_W.toFixed(3)};
  const float HOOD_H = ${HOOD_H.toFixed(3)};
  vec3 r = vRest;
  float s = vPart.x;
  bool onArm = vPart.y > 0.5;
  float ax = abs(r.x);
  float kind = uNeck2.w;
  float front = smoothstep(-0.02, 0.02, r.z - uHem.w);
  float dHem = r.y - hemAt(r);
  float dEnd = uSleeve.x - s;
  float nd = neckDist(r);
  vec3 col = uColor;
  vec3 c2 = uColor2;
  float collar = onArm ? 0.0 : band(nd, uNeck2.z);
  float cuff = onArm ? band(dEnd, uSleeve.z) : 0.0;
  float rib = onArm ? 0.0 : band(dHem, uSleeve.w);
  if (uDesign > 0.5 && uDesign < 1.5) {
    // raglan: sleeves and a slanted seam from collar to armpit
    vec2 p0 = vec2(uNeck.x + 0.012, uNeck.y);
    vec2 d = vec2(uBody2.y, uBody.w) - p0;
    vec2 q = vec2(ax, r.y) - p0;
    float outside = step(0.0, d.x * q.y - d.y * q.x) * step(uBody.w - 0.02, r.y);
    col = mix(col, c2, max(outside, onArm ? 1.0 : 0.0));
    col = mix(col, c2, collar);
  } else if (uDesign < 2.5 && uDesign > 1.5) {
    col = mix(col, c2, max(collar, onArm ? band(dEnd, max(uSleeve.z, 0.022)) : 0.0));
    if (kind > 0.5) col = mix(col, c2, rib);
  } else if (uDesign < 3.5 && uDesign > 2.5) {
    float t = onArm ? s + 0.013 : uNeck.y - r.y;
    float stripe = step(0.58, fract(t / 0.052));
    col = mix(col, c2, stripe * (1.0 - collar) * (1.0 - cuff) * (1.0 - rib));
  } else if (uDesign < 4.5 && uDesign > 3.5) {
    float yb = uBody.z + 0.035;
    col = mix(col, c2, smoothstep(yb - 0.0012, yb + 0.0012, r.y));
  } else if (uDesign < 5.5 && uDesign > 4.5) {
    vec2 pc = vec2(0.095, uBody.z + 0.005);
    vec2 pd = abs(vec2(r.x, r.y) - pc) - vec2(0.05, 0.057);
    float inside = step(max(pd.x, pd.y), 0.0) * front;
    col = mix(col, c2, inside);
    col *= 1.0 - 0.22 * inside * step(-0.0035, max(pd.x, pd.y)) * step(r.y, pc.y + 0.05);
  } else if (uDesign > 5.5) {
    float z = front * (onArm ? 0.0 : 1.0) * step(nd, 9.0);
    col = mix(col, col * 0.86, z * band(ax, 0.013));
    col = mix(col, vec3(0.62, 0.63, 0.65), z * band(ax, 0.0035));
    col = mix(col, c2, max(cuff, rib) * step(0.5, kind));
  }
  // ribs, seams and stitches
  float knit = 0.5 + 0.5 * sin((onArm ? s : r.x) * 2200.0);
  col *= 1.0 - 0.07 * collar * (0.6 + 0.4 * knit);
  if (!onArm && uNeck2.z > 0.0) col *= 1.0 - 0.2 * line(nd, uNeck2.z, 0.0016);
  if (kind > 0.5) col *= 1.0 - 0.08 * max(cuff, rib) * (0.5 + 0.5 * knit);
  else col *= 1.0 - 0.16 * max(onArm ? line(dEnd, 0.02, 0.0014) : 0.0, onArm ? 0.0 : line(dHem, 0.022, 0.0014));
  if (kind > 1.5 && !onArm) {
    // hoodie: front pocket and cords
    float py = r.y - (hemAt(r) + uSleeve.w + 0.012);
    float pw = 0.16 - 0.055 * clamp(py / 0.17, 0.0, 1.0);
    float inPocket = step(0.0, py) * step(py, 0.17) * step(ax, pw) * front;
    float edge = max(line(py, 0.17, 0.0025), line(ax, pw, 0.0028)) * inPocket;
    col *= 1.0 - 0.2 * edge - 0.035 * inPocket;
    float cord = line(ax, 0.034, 0.005) * step(0.006, nd) * step(nd, 0.17) * step(r.y, uNeck.y - uNeck.w * 0.6) * front;
    col = mix(col, mix(c2, vec3(0.93), 0.35), cord * 0.9);
    // the hood, folded down on the back: its edge, the shade under it and the seam down its middle
    float hy = uNeck.y + 0.03 - r.y;
    float hf = (ax * ax) / (HOOD_W * HOOD_W) + (hy * hy) / (HOOD_H * HOOD_H);
    float hood = (1.0 - front) * step(0.03, hy);
    col *= 1.0 - 0.2 * hood * (1.0 - smoothstep(0.012, 0.03, abs(hf - 1.0)));
    col *= 1.0 - 0.1 * hood * smoothstep(1.0, 1.02, hf) * (1.0 - smoothstep(1.02, 1.3, hf));
    col *= 1.0 - 0.12 * hood * line(ax, 0.0, 0.003) * step(hf, 1.0);
  }
  // prints
  if (!onArm) {
    float f = smoothstep(0.05, 0.3, vPart.w);
    float bk = smoothstep(0.05, 0.3, -vPart.w);
    vec2 uv = vec2((r.x - uPrintF.x) / uPrintF.z + 0.5, 1.0 - (uPrintF.y - r.y) / uPrintF.w);
    if (uHasPrint.x > 0.5 && uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
      vec4 p = texture2D(tPrintF, uv);
      col = mix(col, p.rgb / max(p.a, 0.001), p.a * f);
    }
    uv = vec2(0.5 - (r.x - uPrintB.x) / uPrintB.z, 1.0 - (uPrintB.y - r.y) / uPrintB.w);
    if (uHasPrint.y > 0.5 && uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
      vec4 p = texture2D(tPrintB, uv);
      col = mix(col, p.rgb / max(p.a, 0.001), p.a * bk);
    }
  }
  col = mix(col, heat(vPart.z), uBody2.w);
  diffuseColor.rgb = col;
}
`;

const PANTS_DECL =
  HEAT +
  /* glsl */ `
uniform vec3 uColor;
uniform float uShorts;
float line(float d, float at, float w) { return 1.0 - smoothstep(w * 0.5, w * 0.5 + 0.0012, abs(d - at)); }
`;
const PANTS_COLOR = /* glsl */ `
{
  vec3 r = vRest;
  vec3 col = uColor;
  float front = smoothstep(-0.02, 0.02, r.z - uHem.w);
  float dW = waistAt(r) - r.y;
  float ax = abs(r.x);
  float wb = 1.0 - smoothstep(0.036, 0.038, dW);
  col *= 1.0 - 0.07 * wb;
  float seams = line(dW, 0.038, 0.0016);
  // fly, pockets, hem
  seams = max(seams, front * line(r.x, 0.019, 0.0016) * step(0.038, dW) * step(dW, 0.165));
  float pk = ax - (0.085 + (dW - 0.038) * 0.55);
  seams = max(seams, front * line(pk, 0.0, 0.0016) * step(0.038, dW) * step(dW, 0.15));
  seams = max(seams, line(r.y - uPants.z, 0.018, 0.0016));
  vec2 bp = abs(vec2(ax - 0.085, dW - 0.125)) - vec2(0.062, 0.07);
  seams = max(seams, (1.0 - front) * (1.0 - smoothstep(0.0008, 0.002, abs(max(bp.x, bp.y)))));
  col *= 1.0 - 0.3 * seams;
  // button
  col = mix(col, vec3(0.55, 0.52, 0.47), front * (1.0 - smoothstep(0.0075, 0.0085, length(vec2(r.x - 0.008, dW - 0.018)))));
  col = mix(col, heat(vPart.z), uBody2.w);
  diffuseColor.rgb = col;
}
`;

const BODY_DECL = /* glsl */ `
uniform vec3 uUnder;
`;
const BODY_COLOR = /* glsl */ `
{
  vec3 r = vRest;
  float torso = step(vPart.y, 0.5) * step(vPart.w, 0.5);
  // briefs sit higher at the back, so a waistband that slides down in a squat shows cloth, not skin
  float briefs = step(uBody.x - 0.045, r.y) * step(r.y, uBody.y + 0.05 + 0.075 * smoothstep(0.04, -0.02, r.z)) * torso;
  float bra = uBody2.z * step(uBody.z - 0.085, r.y) * step(r.y, uBody.z + 0.065) * torso;
  diffuseColor.rgb = mix(diffuseColor.rgb, uUnder, max(briefs, bra));
}
`;

const SHOE_DECL = /* glsl */ `
uniform vec4 uShoe; // sole top, shaft top, sock top (cm above the ground)
uniform vec3 uUpper;
uniform vec3 uSole;
uniform vec3 uSock;
`;
const SHOE_CUT = /* glsl */ `
if (vPart.x > 0.5 && vPart.x < 1.5 && vRest.y > uShoe.z) discard;
`;
const SHOE_COLOR = /* glsl */ `
{
  float y = vRest.y;
  vec3 col;
  if (vPart.x > 1.5) col = mix(uSole, vec3(0.9), 0.5);
  else if (vPart.x > 0.5) col = y < uShoe.y ? uUpper : uSock;
  else col = y < uShoe.x ? uSole : uUpper;
  // a seam where the sole meets the upper, and the shaft's top edge
  col *= 1.0 - 0.25 * (1.0 - smoothstep(0.0, 0.12, abs(y - uShoe.x))) * step(vPart.x, 0.5);
  diffuseColor.rgb = col;
}
`;

type U = Record<string, THREE.IUniform>;

/** the posed figure's extent: lowest and highest point, and its reach from the centre line */
interface Span {
  lo: number;
  hi: number;
  reach: number;
}

/** how long the figure takes to move from one pose to the next */
const POSE_MS = 520;
/** people who asked their device for less motion get the new pose at once */
const STILL = window.matchMedia('(prefers-reduced-motion: reduce)');

function patch(mat: THREE.Material, key: string, uniforms: U, decl: string, body: string) {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${VERT_DECL}`).replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = aRest;\nvPart = aPart;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vRest;\nvarying vec4 vPart;\n${CUTS}${decl}`).replace('#include <map_fragment>', `#include <map_fragment>\n${body}`);
  };
  mat.customProgramCacheKey = () => key;
}

interface Part {
  mesh: THREE.Mesh;
  pos: Float32Array;
  nrm: Float32Array;
  geo: THREE.BufferGeometry;
}

function part(count: number, tris: ArrayLike<number>, mat: THREE.Material, extra = true): Part {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const nrm = new Float32Array(count * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  if (extra) {
    geo.setAttribute('aRest', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute('aPart', new THREE.BufferAttribute(new Float32Array(count * 4), 4));
  }
  geo.setIndex(new THREE.BufferAttribute(count > 65535 ? new Uint32Array(tris) : new Uint16Array(tris), 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 3);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return { mesh, pos, nrm, geo };
}
const touch = (p: Part, ...names: string[]) => {
  for (const n of names) (p.geo.getAttribute(n) as THREE.BufferAttribute).needsUpdate = true;
};

interface Worn {
  proxy: Proxy;
  rest: Float32Array;
  part: Part;
  bone: 'head' | 'feet';
}

export class Studio {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  persp = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 50);
  controls: OrbitControls;
  skeleton: Skeleton;
  outfit: Outfit;
  measures!: Measures;
  fit!: FitReport;
  view: ViewMode = '3d';
  /** called after every frame that changed the picture (for overlays) */
  onFrame: (() => void) | null = null;

  private body: Part;
  private top: Part;
  private skirt: Part;
  private cuffs: Part;
  private pants: Part;
  private posed: Float32Array;
  private bnrm: Float32Array;
  private bodyIndexAll: Uint16Array;
  private worn = new Map<string, Worn>();
  private hair: Worn | null = null;
  private shoes: Worn | null = null;
  private stool: THREE.Group;
  private u: U;
  private topU: U;
  private pantsU: U;
  private bodyU: U;
  private shoeU: U;
  private shoeDepth: THREE.MeshDepthMaterial;
  private skinMat: THREE.MeshStandardMaterial;
  private hairMat: THREE.MeshStandardMaterial;
  private shoeMat: THREE.MeshStandardMaterial;
  private eyeMat: THREE.MeshStandardMaterial;
  private tex = new Map<string, THREE.Texture>();
  private loader = new THREE.TextureLoader();
  private proxies = new Map<string, Promise<Proxy>>();
  private params!: BodyParams;
  private poseId: PoseId = 'stand';
  private topSpec!: TopSpec;
  private pantsSpec!: PantsSpec;
  private look!: Look;
  private lookKey = '';
  private raf = 0;
  private until = 0;
  /** the move from the pose on screen to the one that was asked for */
  private anim: { from: PoseState; to: PoseState; pose: PoseId; cloth: Cloth; cut: Cloth; span: Span; goal: Span; t0: number; e: number } | null = null;
  private shown: { pose: PoseId; view: ViewMode } | null = null;
  private stoolAt: [number, number, number] | null = null;
  private stoolMat!: THREE.MeshStandardMaterial;
  /** the sharpest the picture is drawn, in device pixels per CSS pixel */
  private full = Math.min(window.devicePixelRatio || 1, 2);
  private ratio = this.full;
  /** share of the full sharpness that is drawn while the camera turns; frame times set it */
  private motion = 1;
  private motionCap = 1;
  private turning = false;
  private changed = false;
  private camWas = new THREE.Vector3();
  private calm = 0;
  private lastTick = 0;
  private slow = 0;
  private quick = 0;
  private raised = 0;
  private size = { w: 1, h: 1 };
  private printF: THREE.CanvasTexture;
  private printB: THREE.CanvasTexture;
  private place: Record<'front' | 'back', PrintPlace> = { front: { size: 28, drop: 7 }, back: { size: 30, drop: 8 } };
  private disposed = false;
  private ro: ResizeObserver;

  human: Human;
  private canvas: HTMLCanvasElement;
  private base: string;

  constructor(canvas: HTMLCanvasElement, human: Human, base: string, prints: { front: HTMLCanvasElement; back: HTMLCanvasElement }) {
    this.canvas = canvas;
    this.human = human;
    this.base = base;
    const h = human;
    const renderer = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' }));
    renderer.setPixelRatio(this.full);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // the light never moves, so the shadows are drawn again only when the figure changes, not when the camera turns
    renderer.shadowMap.autoUpdate = false;

    // a white room for soft, colourless light from every side, and one large key light for the shadows
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
    this.scene.environmentIntensity = 0.7;
    pmrem.dispose();
    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(1.6, 3.4, 2.6);
    key.target.position.set(0, 0.9, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    const sc = key.shadow.camera;
    sc.left = -1.5;
    sc.right = 1.5;
    sc.top = 1.6;
    sc.bottom = -1.4;
    sc.near = 0.5;
    sc.far = 9;
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.012;
    this.scene.add(key, key.target);
    // a weaker light from behind, so the back view is not left in the dark
    const fill = new THREE.DirectionalLight(0xffffff, 0.6);
    fill.position.set(-1.8, 2.4, -2.8);
    fill.target.position.set(0, 0.9, 0);
    this.scene.add(fill, fill.target);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(4, 48), new THREE.ShadowMaterial({ opacity: 0.2 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    this.skeleton = new Skeleton(h);
    this.outfit = new Outfit(h);
    const o = this.outfit;

    const v4 = () => ({ value: new THREE.Vector4(0, 0, 0, 0) });
    this.u = { uHem: v4(), uNeck: v4(), uNeck2: v4(), uSleeve: v4(), uPants: v4(), uBody: v4(), uBody2: v4(), uCuff: { value: 0 } };
    this.printF = new THREE.CanvasTexture(prints.front);
    this.printB = new THREE.CanvasTexture(prints.back);
    for (const t of [this.printF, this.printB]) {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
    }
    this.topU = { ...this.u, uColor: { value: new THREE.Color() }, uColor2: { value: new THREE.Color() }, uDesign: { value: 0 }, tPrintF: { value: this.printF }, tPrintB: { value: this.printB }, uPrintF: v4(), uPrintB: v4(), uHasPrint: { value: new THREE.Vector2() } };
    this.pantsU = { ...this.u, uColor: { value: new THREE.Color() }, uShorts: { value: 0 } };
    this.bodyU = { ...this.u, uUnder: { value: new THREE.Color() } };

    const cloth = (key: string, uniforms: U, decl: string, cut: string, color: string) => {
      const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0, sheen: 0.35, sheenRoughness: 0.75, sheenColor: 0xffffff, side: THREE.DoubleSide });
      patch(m, key, uniforms, decl, cut + color);
      const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
      patch(d, `${key}-depth`, this.u, '', cut);
      return [m, d] as const;
    };
    const [topMat, topDepth] = cloth('top', this.topU, TOP_DECL, TOP_CUT, TOP_COLOR);
    const [skirtMat, skirtDepth] = cloth('skirt', this.topU, TOP_DECL, SKIRT_CUT, TOP_COLOR);
    const [pantsMat, pantsDepth] = cloth('pants', this.pantsU, PANTS_DECL, PANTS_CUT, PANTS_COLOR);
    pantsMat.sheen = 0.15;
    const [cuffMat, cuffDepth] = cloth('cuff', this.pantsU, PANTS_DECL, CUFF_CUT, PANTS_COLOR);
    cuffMat.sheen = 0.15;

    this.skinMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62, metalness: 0 });
    patch(this.skinMat, 'body', this.bodyU, BODY_DECL, BODY_CUT + BODY_COLOR);
    const bodyDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
    patch(bodyDepth, 'body-depth', this.u, '', BODY_CUT);

    this.body = part(h.rv.length, h.tris, this.skinMat);
    this.body.geo.setAttribute('uv', new THREE.BufferAttribute(h.uv, 2));
    this.body.mesh.customDepthMaterial = bodyDepth;
    this.bodyIndexAll = new Uint16Array(h.tris);
    this.posed = new Float32Array(h.bodyN * 3);
    this.bnrm = new Float32Array(h.bodyN * 3);
    // what never changes about a body vertex: how much of it is arm, foot and head
    {
      const a = this.body.geo.getAttribute('aPart').array as Float32Array;
      for (let i = 0; i < h.rv.length; i++) {
        const v = h.rv[i];
        a[i * 4 + 1] = h.reg.armL[v] + h.reg.armR[v];
        a[i * 4 + 2] = h.reg.foot[v];
        a[i * 4 + 3] = h.reg.head[v];
      }
    }
    this.top = part(o.topVerts.length, o.topTris, topMat);
    this.top.mesh.customDepthMaterial = topDepth;
    this.skirt = part((SKIRT_ROWS + 1) * RING_N, o.skirtTris, skirtMat);
    this.skirt.mesh.customDepthMaterial = skirtDepth;
    this.pants = part(o.pantsVerts.length, o.pantsTris, pantsMat);
    this.pants.mesh.customDepthMaterial = pantsDepth;
    this.cuffs = part(2 * (CUFF_ROWS + 1) * RING_N, o.cuffTris, cuffMat);
    this.cuffs.mesh.customDepthMaterial = cuffDepth;
    this.cuffs.mesh.renderOrder = 1;
    this.scene.add(this.cuffs.mesh);
    this.top.mesh.renderOrder = 2;
    this.skirt.mesh.renderOrder = 2;
    this.pants.mesh.renderOrder = 1;
    this.scene.add(this.body.mesh, this.pants.mesh, this.top.mesh, this.skirt.mesh);

    this.hairMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0, side: THREE.DoubleSide, alphaTest: 0.32, alphaToCoverage: true });
    this.shoeU = { ...this.u, uShoe: v4(), uUpper: { value: new THREE.Color() }, uSole: { value: new THREE.Color() }, uSock: { value: new THREE.Color() } };
    this.shoeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, metalness: 0 });
    patch(this.shoeMat, 'shoe', this.shoeU, SHOE_DECL, SHOE_CUT + SHOE_COLOR);
    this.shoeDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
    patch(this.shoeDepth, 'shoe-depth', this.shoeU, SHOE_DECL, SHOE_CUT);
    this.eyeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.12, metalness: 0, alphaTest: 0.5 });
    const fine = (name: string) => new THREE.MeshStandardMaterial({ map: this.texture(`tex/${name}.webp`), transparent: true, alphaTest: 0.08, depthWrite: false, roughness: 0.7, side: THREE.DoubleSide });
    for (const [name, mat] of [
      ['eyes', this.eyeMat],
      ['brows', fine('brows')],
      ['lashes', fine('lashes')],
    ] as const) {
      const px = h.extras[name];
      if (!px) continue;
      const w = this.wear(px, mat, 'head');
      w.part.mesh.castShadow = false;
      if (name !== 'eyes') w.part.mesh.receiveShadow = false;
      this.worn.set(name, w);
    }

    // a plain stool for the sitting pose
    const sm = new THREE.MeshStandardMaterial({ color: 0xdedfe0, roughness: 0.7 });
    this.stoolMat = sm;
    this.stool = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.045, 40), sm);
    seat.position.y = -0.0225;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 20), sm);
    leg.position.y = -0.545;
    leg.name = 'leg';
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.025, 40), sm);
    foot.name = 'foot';
    for (const m of [seat, leg, foot]) {
      m.castShadow = true;
      m.receiveShadow = true;
      this.stool.add(m);
    }
    this.stool.visible = false;
    this.scene.add(this.stool);

    this.controls = new OrbitControls(this.persp, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.09;
    this.controls.enablePan = false;
    this.controls.minDistance = 1.2;
    this.controls.maxDistance = 9;
    this.controls.minPolarAngle = 0.25;
    this.controls.maxPolarAngle = Math.PI / 2 + 0.12;
    this.controls.addEventListener('change', () => this.turn());
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas.parentElement ?? canvas);
    this.resize();
  }

  private texture(path: string) {
    let t = this.tex.get(path);
    if (!t) {
      t = this.loader.load(this.base + path, () => this.draw());
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      this.tex.set(path, t);
    }
    return t;
  }

  private wear(proxy: Proxy, mat: THREE.Material, bone: 'head' | 'feet'): Worn {
    const count = proxy.rv.length;
    const p = part(count, proxy.tris, mat, bone === 'feet');
    p.geo.setAttribute('uv', new THREE.BufferAttribute(proxy.uv, 2));
    this.scene.add(p.mesh);
    return { proxy, rest: new Float32Array(proxy.count * 3), part: p, bone };
  }
  private unwear(w: Worn | null) {
    if (!w) return;
    this.scene.remove(w.part.mesh);
    w.part.geo.dispose();
  }

  /* ------------------------------------------------------------ state */

  setBody(p: BodyParams): Measures {
    this.params = p;
    this.measures = this.human.update(p);
    this.outfit.measureBody();
    for (const w of this.worn.values()) this.human.fit(w.proxy, w.rest);
    if (this.hair) this.human.fit(this.hair.proxy, this.hair.rest);
    this.fitShoes();
    // rest positions and the arm coordinate of every body vertex
    const h = this.human;
    const rest = this.body.geo.getAttribute('aRest').array as Float32Array;
    const prt = this.body.geo.getAttribute('aPart').array as Float32Array;
    for (let i = 0; i < h.rv.length; i++) {
      const v = h.rv[i];
      rest[i * 3] = h.P[v * 3];
      rest[i * 3 + 1] = h.P[v * 3 + 1];
      rest[i * 3 + 2] = h.P[v * 3 + 2];
      prt[i * 4] = this.outfit.armS[v];
    }
    touch(this.body, 'aRest', 'aPart');
    this.skin();
    return this.measures;
  }
  setPose(id: PoseId) {
    this.poseId = id;
  }
  setClothes(top: TopSpec, pants: PantsSpec) {
    this.topSpec = top;
    this.pantsSpec = pants;
  }
  setPrint(place: Record<'front' | 'back', PrintPlace>, has: { front: boolean; back: boolean }) {
    this.place = place;
    (this.topU.uHasPrint.value as THREE.Vector2).set(has.front ? 1 : 0, has.back ? 1 : 0);
    this.printF.needsUpdate = true;
    this.printB.needsUpdate = true;
    this.placePrints();
    this.draw();
  }
  /** where the two print squares sit on the top, in rest-pose metres */
  private placePrints() {
    const c = this.outfit.cuts;
    if (!c) return;
    const f = this.place.front;
    const bk = this.place.back;
    (this.topU.uPrintF.value as THREE.Vector4).set(0, c.collarY - f.drop / 100, f.size / 100, f.size / 100);
    (this.topU.uPrintB.value as THREE.Vector4).set(0, c.neckY - c.neckDropB - bk.drop / 100, bk.size / 100, bk.size / 100);
  }
  setHeat(on: boolean) {
    (this.u.uBody2.value as THREE.Vector4).w = on ? 1 : 0;
    this.draw();
  }

  private skin() {
    const p = this.params;
    const age = p.age < 36 ? 'young' : p.age < 62 ? 'middleage' : 'old';
    const tone = this.look?.skin ?? 'caucasian';
    const map = this.texture(`tex/skin-${age}-${tone}-${p.gender >= 0.5 ? 'male' : 'female'}.jpg`);
    if (this.skinMat.map !== map) {
      this.skinMat.map = map;
      this.skinMat.needsUpdate = true;
    }
  }

  /** Hair, eyes, shoes, skin and their colours. Loads what is missing, then redraws. */
  async setLook(look: Look, redraw = true) {
    this.look = look;
    const key = `${look.hair}|${SHOES[look.shoes].mesh}`;
    this.skin();
    const iris = this.texture(`tex/eyes-${look.eyes}.webp`);
    if (this.eyeMat.map !== iris) {
      this.eyeMat.map = iris;
      this.eyeMat.needsUpdate = true;
    }
    this.hairMat.color.set(look.hairColor).multiplyScalar(1.9);
    (this.bodyU.uUnder.value as THREE.Color).set(look.underwear);
    const shoe = SHOES[look.shoes];
    (this.shoeU.uShoe.value as THREE.Vector4).set(shoe.sole, shoe.shaft, shoe.sock, 0);
    (this.shoeU.uUpper.value as THREE.Color).set(look.shoeColor);
    (this.shoeU.uSole.value as THREE.Color).set(look.soleColor);
    (this.shoeU.uSock.value as THREE.Color).set(look.sockColor);
    this.shoeMat.roughness = shoe.rough;
    if (key !== this.lookKey) {
      this.lookKey = key;
      const get = (file: string) => {
        let p = this.proxies.get(file);
        if (!p) this.proxies.set(file, (p = loadProxy(`${this.base}data/${file}.bin`)));
        return p;
      };
      const [hair, shoes] = await Promise.all([look.hair === 'none' ? null : get(`hair-${look.hair}`), shoe.mesh ? get(`shoes-${shoe.mesh}`) : null]);
      if (this.disposed || key !== this.lookKey) return;
      this.unwear(this.hair);
      this.unwear(this.shoes);
      this.hair = this.shoes = null;
      if (hair) {
        this.hairMat.map = this.texture(`tex/hair-${look.hair}.webp`);
        this.hairMat.needsUpdate = true;
        this.hair = this.wear(hair, this.hairMat, 'head');
        this.human.fit(hair, this.hair.rest);
      }
      if (shoes) {
        this.shoes = this.wear(shoes, this.shoeMat, 'feet');
        this.shoes.part.mesh.customDepthMaterial = this.shoeDepth;
        this.tagShoe(this.shoes);
      }
      redraw = true;
    }
    this.fitShoes();
    if (redraw && this.params && this.topSpec) this.refresh();
  }

  /** Marks each shoe vertex as shoe (0), sock (1) or lace (2): they are separate pieces of the mesh. */
  private tagShoe(w: Worn) {
    const px = w.proxy;
    const parent = new Int32Array(px.count).map((_, i) => i);
    const find = (x: number) => {
      while (parent[x] !== x) x = parent[x] = parent[parent[x]];
      return x;
    };
    for (let i = 0; i < px.tris.length; i += 3) {
      const a = find(px.rv[px.tris[i]]);
      const b = find(px.rv[px.tris[i + 1]]);
      const c = find(px.rv[px.tris[i + 2]]);
      parent[a] = c;
      parent[b] = c;
    }
    const size = new Map<number, number>();
    for (let i = 0; i < px.count; i++) size.set(find(i), (size.get(find(i)) ?? 0) + 1);
    this.shoeTag = new Uint8Array(px.count);
    for (let i = 0; i < px.count; i++) {
      const n = size.get(find(i))!;
      this.shoeTag[i] = n > 400 ? 0 : n > 100 ? 1 : 2;
    }
  }
  private shoeTag = new Uint8Array(0);

  /** Fits the shoes to the feet, builds up the shaft, and hides the parts of the feet inside them. */
  private fitShoes() {
    const h = this.human;
    const w = this.shoes;
    const idx = this.body.geo.getIndex()!;
    const arr = idx.array as Uint16Array;
    if (!w || !this.params) {
      arr.set(this.bodyIndexAll);
      this.body.geo.setDrawRange(0, arr.length);
      idx.needsUpdate = true;
      return;
    }
    const shoe = SHOES[this.look.shoes];
    const px = w.proxy;
    h.fit(px, w.rest);
    const cm = (h.k * 10) / 100; // one centimetre of an average body, in this body's metres
    let lo = Infinity;
    for (let i = 0; i < px.count; i++) lo = Math.min(lo, w.rest[i * 3 + 1]);
    // the sock's axis on each foot
    const ax = [0, 0, 0, 0];
    const n = [0, 0];
    for (let i = 0; i < px.count; i++) {
      if (this.shoeTag[i] !== 1) continue;
      const sd = w.rest[i * 3] >= 0 ? 0 : 1;
      ax[sd * 2] += w.rest[i * 3];
      ax[sd * 2 + 1] += w.rest[i * 3 + 2];
      n[sd]++;
    }
    for (let i = 0; i < px.count; i++) {
      if (this.shoeTag[i] !== 1) continue;
      const k = i * 3;
      const y = (w.rest[k + 1] - lo) / cm;
      const sd = w.rest[k] >= 0 ? 0 : 1;
      // below the shaft's top edge the tube is the shoe's own leather or canvas: thicker than a sock
      const grow = (y < shoe.shaft + 0.6 ? 0.0055 : 0.0012) * (h.k * 10);
      const dx = w.rest[k] - ax[sd * 2] / n[sd];
      const dz = w.rest[k + 2] - ax[sd * 2 + 1] / n[sd];
      const l = Math.hypot(dx, dz) || 1;
      w.rest[k] += (dx / l) * grow;
      w.rest[k + 2] += (dz / l) * grow;
    }
    const rest = w.part.geo.getAttribute('aRest').array as Float32Array;
    const prt = w.part.geo.getAttribute('aPart').array as Float32Array;
    for (let i = 0; i < px.rv.length; i++) {
      const v = px.rv[i];
      rest[i * 3 + 1] = (w.rest[v * 3 + 1] - lo) / cm;
      prt[i * 4] = this.shoeTag[v];
    }
    touch(w.part, 'aRest', 'aPart');
    // feet and ankles inside the shoe and sock are not drawn
    let count = 0;
    if (px.hide) {
      const hide = new Uint8Array(h.nv);
      const top = shoe.sock - 1.2;
      for (const v of px.hide) if (v < h.bodyN && (h.P[v * 3 + 1] - lo) / cm < top) hide[v] = 1;
      const t = this.bodyIndexAll;
      for (let i = 0; i < t.length; i += 3) {
        if (hide[h.rv[t[i]]] && hide[h.rv[t[i + 1]]] && hide[h.rv[t[i + 2]]]) continue;
        arr[count++] = t[i];
        arr[count++] = t[i + 1];
        arr[count++] = t[i + 2];
      }
    } else {
      arr.set(this.bodyIndexAll);
      count = arr.length;
    }
    this.body.geo.setDrawRange(0, count);
    idx.needsUpdate = true;
  }

  private sceneKey = { body: '', look: '' };
  /** Draws a scene: only what changed since the last call is rebuilt. */
  apply(sc: Scene): { measures: Measures; fit: FitReport } {
    const body = JSON.stringify(sc.body);
    const look = JSON.stringify(sc.look);
    if (look !== this.sceneKey.look) {
      this.sceneKey.look = look;
      this.look = sc.look;
    }
    if (body !== this.sceneKey.body) {
      this.sceneKey.body = body;
      this.setBody(sc.body);
    }
    this.poseId = sc.pose;
    this.topSpec = sc.top;
    this.pantsSpec = sc.pants;
    this.view = sc.view;
    (this.u.uBody2.value as THREE.Vector4).w = sc.heat ? 1 : 0;
    void this.setLook(sc.look, false);
    this.refresh();
    return { measures: this.measures, fit: this.fit };
  }

  /**
   * The tube below the crotch follows whichever leg is nearest, so in a stride neighbouring points go
   * different ways. Sharing each point's movement with its neighbours round the ring turns that jump
   * into a soft span between the legs.
   */
  private easeSkirt() {
    const o = this.outfit;
    const p = this.skirt;
    const rest = o.skirtRest;
    const rows = rest.length / 3 / RING_N;
    if (this.skirtTmp.length < RING_N * 3) this.skirtTmp = new Float32Array(RING_N * 3);
    const d = this.skirtTmp;
    for (let r = 0; r < rows; r++) {
      const base = r * RING_N * 3;
      // a little at the join, to take the steps out of its edge, and more the further the cloth hangs free
      const passes = Math.round(4 + 16 * THREE.MathUtils.smoothstep(o.cuts.split - rest[base + 1], 0, 0.05));
      for (let k = 0; k < RING_N * 3; k++) d[k] = p.pos[base + k] - rest[base + k];
      for (let pass = 0; pass < passes; pass++) {
        let px = d[(RING_N - 1) * 3];
        let py = d[(RING_N - 1) * 3 + 1];
        let pz = d[(RING_N - 1) * 3 + 2];
        const fx = d[0];
        const fy = d[1];
        const fz = d[2];
        for (let a = 0; a < RING_N; a++) {
          const k = a * 3;
          const last = a === RING_N - 1;
          const nx = last ? fx : d[k + 3];
          const ny = last ? fy : d[k + 4];
          const nz = last ? fz : d[k + 5];
          const cx = d[k];
          const cy = d[k + 1];
          const cz = d[k + 2];
          d[k] = (px + 2 * cx + nx) / 4;
          d[k + 1] = (py + 2 * cy + ny) / 4;
          d[k + 2] = (pz + 2 * cz + nz) / 4;
          px = cx;
          py = cy;
          pz = cz;
        }
      }
      for (let k = 0; k < RING_N * 3; k++) p.pos[base + k] = rest[base + k] + d[k];
    }
    normals(p.pos, o.skirtTris, p.nrm);
    touch(p, 'position', 'normal');
  }
  private skirtTmp = new Float32Array(0);

  /** Poses the body, cuts the clothes for it and uploads everything. Returns the fit verdict. */
  refresh(): FitReport {
    const sk = this.skeleton;
    const o = this.outfit;
    const pose = this.view === '3d' ? this.poseId : 'apose';
    const was = this.shown;
    // a new pose in the 3D view is reached by moving there, not by a jump
    const glide = !!was && was.view === '3d' && this.view === '3d' && was.pose !== pose && !STILL.matches;
    const from = glide ? sk.state() : null;
    const cloth = glide ? o.capture() : null;
    sk.pose(pose);
    // the verdict is for the pose that was asked for, whatever is still on its way there
    this.fit = o.build(this.topSpec, this.pantsSpec, sk.info);
    if (sk.info.seat > 0) this.stoolAt = [sk.info.seatAt[0], sk.info.seat, sk.info.seatAt[1]];
    this.shown = { pose, view: this.view };
    if (from && cloth) this.anim = { from, to: sk.state(), pose, cloth, cut: o.capture(), span: { ...this.bounds }, goal: this.span(), t0: performance.now(), e: 0 };
    else if (this.anim && this.view === '3d') {
      // same pose, new body or clothes: the move goes on towards the new cut
      this.anim.to = sk.state();
      this.anim.cut = o.capture();
      this.anim.goal = this.span();
    } else this.anim = null;
    if (this.anim) this.advance(performance.now());
    else this.show(false);
    this.draw();
    return this.fit;
  }

  /** Skins the body for the pose that is set and measures how much room the figure takes. */
  private span(): Span {
    const h = this.human;
    this.skeleton.skinBody(h.P, this.posed);
    let hi = 0;
    let reach = 0;
    for (let v = 0, n = h.bodyN * 3; v < n; v += 3) {
      if (this.posed[v + 1] > hi) hi = this.posed[v + 1];
      const r = this.posed[v] * this.posed[v] + this.posed[v + 2] * this.posed[v + 2];
      if (r > reach) reach = r;
    }
    return { lo: 0, hi: hi + 0.03, reach: Math.max(0.42, Math.sqrt(reach) + 0.04) };
  }

  /** Sets the body and clothes for this moment of a move between two poses. */
  private advance(now: number) {
    const a = this.anim;
    if (!a) return;
    const sk = this.skeleton;
    const t = (now - a.t0) / POSE_MS;
    if (t >= 1) {
      this.anim = null;
      sk.pose(a.pose);
      this.outfit.blend(a.cloth, a.cut, 1);
    } else {
      // slow away, quick through the middle, slow to a stop
      const e = t <= 0 ? 0 : t * t * (3 - 2 * t);
      a.e = e;
      sk.mix(a.from, a.to, e);
      this.outfit.blend(a.cloth, a.cut, e);
    }
    this.show(true);
  }

  /** Skins the body and everything on it for the pose and clothes that are set, and uploads it. */
  private show(moving: boolean) {
    const h = this.human;
    const sk = this.skeleton;
    const o = this.outfit;

    // body
    const span = this.span();
    const a = this.anim;
    // on the way to a pose the camera goes straight from the old framing to the new one, whatever the arms pass through
    this.bounds = a ? { lo: 0, hi: a.span.hi + (a.goal.hi - a.span.hi) * a.e, reach: a.span.reach + (a.goal.reach - a.span.reach) * a.e } : span;
    normals(this.posed, h.btris, this.bnrm);
    for (let i = 0; i < h.rv.length; i++) {
      const v = h.rv[i] * 3;
      const k = i * 3;
      this.body.pos[k] = this.posed[v];
      this.body.pos[k + 1] = this.posed[v + 1];
      this.body.pos[k + 2] = this.posed[v + 2];
      this.body.nrm[k] = this.bnrm[v];
      this.body.nrm[k + 1] = this.bnrm[v + 1];
      this.body.nrm[k + 2] = this.bnrm[v + 2];
    }
    touch(this.body, 'position', 'normal');

    // clothes
    const fill = (p: Part, rest: Float32Array, follow: Uint32Array, tris: ArrayLike<number>, partOf: (i: number, out: Float32Array, k: number) => void) => {
      sk.skinLike(rest, follow, p.pos);
      normals(p.pos, tris, p.nrm);
      (p.geo.getAttribute('aRest').array as Float32Array).set(rest);
      const a = p.geo.getAttribute('aPart').array as Float32Array;
      for (let i = 0; i < follow.length; i++) partOf(i, a, i * 4);
      touch(p, 'position', 'normal', 'aRest', 'aPart');
    };
    fill(this.top, o.topRest, o.topVerts, o.topTris, (i, a, k) => {
      a[k] = o.topArm[i * 2];
      a[k + 1] = o.topArm[i * 2 + 1];
      a[k + 2] = o.topEase[i];
      a[k + 3] = o.topNz[i];
    });
    fill(this.pants, o.pantsRest, o.pantsVerts, o.pantsTris, (i, a, k) => {
      a[k + 2] = o.pantsEase[i];
    });
    this.cuffs.mesh.visible = o.cuffOn;
    this.u.uCuff.value = o.cuffOn ? o.cuffY : 0;
    if (o.cuffOn)
      fill(this.cuffs, o.cuffRest, o.cuffFollow, o.cuffTris, (i, a, k) => {
        a[k + 2] = o.cuffEase[i];
      });
    this.skirt.mesh.visible = o.skirtOn;
    if (o.skirtOn) {
      fill(this.skirt, o.skirtRest, o.skirtFollow, o.skirtTris, (i, a, k) => {
        a[k + 2] = o.skirtEase[i];
        a[k + 3] = Math.sin(((i % RING_N) / RING_N) * Math.PI * 2);
      });
      this.easeSkirt();
    }

    // hair and face move with the head, shoes with the feet
    const L0 = h.lm;
    const carry = (w: Worn) => {
      const px = w.proxy;
      const tmp = this.carryBuf(px.count * 3);
      if (w === this.hair) {
        // long hair lies on the clothes, not inside them
        const top = L0.neckY + 0.02;
        for (let i = 0; i < px.count; i++) {
          const k = i * 3;
          const y = w.rest[k + 1];
          let x = w.rest[k];
          let z = w.rest[k + 2];
          if (y < top && y > L0.crotchY) {
            const [cx, cz] = o.topRadius(y, 0);
            const th = Math.atan2(z - cz, x - cx);
            const need = (o.topRadius(y, th)[2] + 0.012) * Math.min(1, (top - y) / 0.05);
            const r = Math.hypot(x - cx, z - cz);
            if (r < need) {
              x = cx + Math.cos(th) * need;
              z = cz + Math.sin(th) * need;
            }
          }
          tmp[k] = x;
          tmp[k + 1] = y;
          tmp[k + 2] = z;
        }
        sk.rigid('head', tmp, tmp);
      } else if (w.bone === 'head') sk.rigid('head', w.rest, tmp);
      else {
        // the shoe moves with the foot; its collar, above the ankle, stays with the shin
        const m = sk.mats;
        const id = (n: string) => h.boneId.get(n)! * 12;
        const foot = [id('foot.L'), id('foot.R')];
        const shin = [id('lowerleg02.L'), id('lowerleg02.R')];
        const ankle = h.lm.ankle[1];
        for (let i = 0; i < px.count; i++) {
          const k = i * 3;
          const x = w.rest[k];
          const y = w.rest[k + 1];
          const z = w.rest[k + 2];
          const side = x >= 0 ? 0 : 1;
          const b = foot[side];
          const c = shin[side];
          const t = Math.min(1, Math.max(0, (y - ankle + 0.012) / 0.04));
          const u = 1 - t;
          tmp[k] = (m[b] * x + m[b + 1] * y + m[b + 2] * z + m[b + 3]) * u + (m[c] * x + m[c + 1] * y + m[c + 2] * z + m[c + 3]) * t;
          tmp[k + 1] = (m[b + 4] * x + m[b + 5] * y + m[b + 6] * z + m[b + 7]) * u + (m[c + 4] * x + m[c + 5] * y + m[c + 6] * z + m[c + 7]) * t;
          tmp[k + 2] = (m[b + 8] * x + m[b + 9] * y + m[b + 10] * z + m[b + 11]) * u + (m[c + 8] * x + m[c + 9] * y + m[c + 10] * z + m[c + 11]) * t;
        }
      }
      for (let i = 0; i < px.rv.length; i++) {
        const v = px.rv[i] * 3;
        w.part.pos[i * 3] = tmp[v];
        w.part.pos[i * 3 + 1] = tmp[v + 1];
        w.part.pos[i * 3 + 2] = tmp[v + 2];
      }
      normals(w.part.pos, px.tris, w.part.nrm);
      // seams split the render vertices; weld their normals through the proxy vertex
      const acc = this.carryBuf2(px.count * 3);
      acc.fill(0, 0, px.count * 3);
      for (let i = 0; i < px.rv.length; i++) {
        const v = px.rv[i] * 3;
        acc[v] += w.part.nrm[i * 3];
        acc[v + 1] += w.part.nrm[i * 3 + 1];
        acc[v + 2] += w.part.nrm[i * 3 + 2];
      }
      for (let i = 0; i < px.rv.length; i++) {
        const v = px.rv[i] * 3;
        const l = Math.hypot(acc[v], acc[v + 1], acc[v + 2]) || 1;
        w.part.nrm[i * 3] = acc[v] / l;
        w.part.nrm[i * 3 + 1] = acc[v + 1] / l;
        w.part.nrm[i * 3 + 2] = acc[v + 2] / l;
      }
      touch(w.part, 'position', 'normal');
    };
    for (const w of this.worn.values()) carry(w);
    if (this.hair) carry(this.hair);
    if (this.shoes) carry(this.shoes);

    // uniforms
    const c = o.cuts;
    const t = this.topSpec;
    const L = h.lm;
    const kind = KINDS.indexOf(t.kind);
    (this.u.uHem.value as THREE.Vector4).set(c.hemF, c.hemB, c.split, c.zc);
    (this.u.uNeck.value as THREE.Vector4).set(c.neckHW, c.neckY, c.neckZ, c.neckDropF);
    (this.u.uNeck2.value as THREE.Vector4).set(c.neckDropB, t.neck === 'v' && kind < 2 ? 1 : 0, kind === 2 ? 0.0 : c.rib, kind);
    (this.u.uSleeve.value as THREE.Vector4).set(c.sleeveEnd, c.wristS, kind === 0 ? 0 : 0.055, kind === 2 ? 0.06 : 0);
    (this.u.uPants.value as THREE.Vector4).set(c.waistF, c.waistB, c.legHem, c.crotchY);
    (this.u.uBody.value as THREE.Vector4).set(L.crotchY, L.hipY, L.chestY, L.armpitY);
    const b2 = this.u.uBody2.value as THREE.Vector4;
    b2.set(L.waistY, h.P[this.armpitVertex() * 3], this.params.gender < 0.5 ? 1 : 0, b2.w);
    (this.topU.uColor.value as THREE.Color).set(t.color);
    (this.topU.uColor2.value as THREE.Color).set(t.color2);
    this.topU.uDesign.value = DESIGNS.indexOf(t.design);
    (this.pantsU.uColor.value as THREE.Color).set(this.pantsSpec.color);
    this.placePrints();

    // the stool fades in as the figure sits down and out as it gets up
    const at = this.stoolAt;
    const seated = at ? sk.info.seated : 0;
    this.stool.visible = seated > 0.02;
    if (at && this.stool.visible) {
      const y = at[1];
      this.stool.position.set(at[0], y, at[2]);
      const leg = this.stool.getObjectByName('leg')!;
      leg.scale.y = y - 0.045;
      leg.position.y = -0.045 - (y - 0.045) / 2;
      this.stool.getObjectByName('foot')!.position.y = -y + 0.0125;
      this.stoolMat.transparent = seated < 0.999;
      this.stoolMat.opacity = seated;
      for (const m of this.stool.children) m.castShadow = seated > 0.5;
    }
    this.frame(false, moving);
  }

  private armpitV = -1;
  private armpitVertex() {
    if (this.armpitV < 0) {
      const h = this.human;
      let best = -1;
      for (let v = 0; v < h.bodyN; v++) if (h.reg.armL[v] > 0.35 && h.reg.armL[v] < 0.65 && (best < 0 || h.base[v * 3 + 1] < h.base[best * 3 + 1])) best = v;
      this.armpitV = best;
    }
    return this.armpitV;
  }
  private cb = new Float32Array(0);
  private cb2 = new Float32Array(0);
  private carryBuf(n: number) {
    if (this.cb.length < n) this.cb = new Float32Array(n);
    return this.cb;
  }
  private carryBuf2(n: number) {
    if (this.cb2.length < n) this.cb2 = new Float32Array(n);
    return this.cb2;
  }

  /* ------------------------------------------------------------ camera */

  get camera(): THREE.Camera {
    return this.view === '3d' ? this.persp : this.ortho;
  }
  private framed = '';
  private bounds: Span = { lo: 0, hi: 1.78, reach: 0.45 };
  /** Points the camera at the whole figure. `force` also resets the angle. */
  frame(force: boolean, moving = false) {
    const b = this.bounds;
    const H = b.hi - b.lo;
    const aspect = this.size.w / this.size.h;
    const key = `${this.view}|${b.lo.toFixed(2)}|${b.hi.toFixed(2)}|${b.reach.toFixed(1)}|${aspect.toFixed(2)}`;
    // while a pose is on its way the camera follows every frame, so it glides with the figure
    if (!force && !moving && key === this.framed) return;
    const first = !this.framed;
    this.framed = key;
    const cy = (b.lo + b.hi) / 2;
    if (this.view === '3d') {
      const fov = (this.persp.fov * Math.PI) / 180;
      const fitH = (H * 1.14) / 2 / Math.tan(fov / 2);
      const fitW = (b.reach * 2.15) / 2 / Math.tan(fov / 2) / aspect;
      const dist = Math.max(fitH, fitW);
      this.controls.enabled = true;
      if (force || first) {
        this.controls.target.set(0, cy, 0);
        this.persp.position.set(Math.sin(0.42) * dist, cy + dist * 0.07, Math.cos(0.42) * dist);
      } else {
        // keep the angle the person chose, move only as far as the new pose needs
        const d = this.persp.position.clone().sub(this.controls.target);
        d.setLength(dist);
        this.controls.target.set(0, cy, 0);
        this.persp.position.copy(this.controls.target).add(d);
      }
      this.controls.update();
    } else {
      this.controls.enabled = false;
      const half = Math.max((H * 1.14) / 2, (b.reach * 2.3) / 2 / aspect);
      this.ortho.top = half;
      this.ortho.bottom = -half;
      this.ortho.left = -half * aspect;
      this.ortho.right = half * aspect;
      this.ortho.position.set(0, cy + H * 0.015, this.view === 'front' ? 6 : -6);
      this.ortho.lookAt(0, cy + H * 0.015, 0);
      this.ortho.updateProjectionMatrix();
    }
  }
  setView(v: ViewMode) {
    if (v === this.view) return;
    this.view = v;
    this.refresh();
  }
  /** a preset angle in the 3D view: 0 front, 90 the model's left side, 180 back */
  lookFrom(deg: number) {
    const t = this.controls.target;
    const d = this.persp.position.distanceTo(t);
    const a = (deg * Math.PI) / 180;
    this.persp.position.set(t.x + Math.sin(a) * d, t.y + d * 0.05, t.z + Math.cos(a) * d);
    this.controls.update();
    this.draw();
  }
  /** metres → CSS pixels on the canvas */
  project(x: number, y: number, z: number): [number, number] {
    const v = new THREE.Vector3(x, y, z).project(this.camera);
    return [((v.x + 1) / 2) * this.size.w, ((1 - v.y) / 2) * this.size.h];
  }
  /** CSS pixels per metre in the flat views */
  get scale2d() {
    return this.size.h / (this.ortho.top - this.ortho.bottom);
  }

  resize() {
    const el = this.canvas.parentElement ?? this.canvas;
    const w = Math.max(1, el.clientWidth);
    const hgt = Math.max(1, el.clientHeight);
    if (w === this.size.w && hgt === this.size.h) return;
    this.size = { w, h: hgt };
    this.renderer.setSize(w, hgt, false);
    this.persp.aspect = w / hgt;
    this.persp.updateProjectionMatrix();
    if (this.params) this.frame(false);
    this.render();
  }

  /** Asks for a frame after something in the scene changed; keeps drawing for `ms` more. */
  draw(ms = 0) {
    this.renderer.shadowMap.needsUpdate = true;
    this.changed = true;
    this.loop(ms);
  }
  /** The camera moved. Nothing else did, so the shadows stand; frames go on until the swing has died down. */
  private turn() {
    this.turning = true;
    this.loop(260);
  }
  private loop(ms: number) {
    this.until = Math.max(this.until, performance.now() + ms);
    if (this.raf || this.disposed) return;
    const tick = (now: number) => {
      this.raf = 0;
      if (this.disposed) return;
      if (this.anim) {
        this.advance(performance.now());
        this.renderer.shadowMap.needsUpdate = true;
        this.changed = true;
      }
      // how far the camera went since the last frame, as an angle seen from the figure
      const cam = this.persp.position;
      const went = this.camWas.distanceTo(cam) / Math.max(0.1, cam.distanceTo(this.controls.target));
      this.camWas.copy(cam);
      // the last of a swing is too slow to show a stutter, so it is drawn sharp already
      this.calm = went > 0.002 ? 0 : this.calm + 1;
      const brisk = this.turning && this.calm < 3;
      // only frames where nothing but the camera moved say how fast this device draws
      if (brisk && !this.changed) this.pace(now);
      else this.lastTick = 0;
      this.changed = false;
      if (this.turning) this.sharpness(brisk ? this.full * this.motion : this.full);
      this.render();
      if (this.raf) return;
      if (this.anim || performance.now() < this.until) this.raf = requestAnimationFrame(tick);
      else this.settle();
    };
    this.raf = requestAnimationFrame(tick);
  }
  /**
   * Keeps turning smooth: when frames come late the moving picture is drawn with fewer pixels, and
   * with more again once there is time to spare. The still picture is always drawn at full sharpness.
   */
  private pace(now: number) {
    const dt = this.lastTick ? now - this.lastTick : 0;
    this.lastTick = now;
    if (dt <= 0 || dt > 250) return;
    const floor = (this.full > 1 ? 1 : 0.75) / this.full;
    if (dt > 24) {
      this.quick = 0;
      if (++this.slow < 3 || this.motion <= floor) return;
      this.slow = 0;
      // slow again right after a step up: that step was too much, do not try it again
      if (this.raised > 0) this.motionCap = this.motion / 1.15;
      this.raised = 0;
      this.motion = Math.max(floor, Math.min(this.motionCap, this.motion * 0.8));
      this.lastTick = 0;
    } else {
      this.slow = 0;
      if (this.raised > 0) this.raised--;
      if (dt > 18.5 || ++this.quick < 50 || this.motion >= this.motionCap) return;
      this.quick = 0;
      this.motion = Math.min(this.motionCap, this.motion * 1.15);
      this.raised = 40;
      this.lastTick = 0;
    }
  }
  private sharpness(r: number) {
    if (Math.abs(r - this.ratio) < 0.01) return;
    this.ratio = r;
    this.renderer.setPixelRatio(r);
  }
  /** The camera has come to rest: one last frame at full sharpness. */
  private settle() {
    this.turning = false;
    this.lastTick = 0;
    this.slow = 0;
    this.quick = 0;
    if (this.ratio === this.full) return;
    this.sharpness(this.full);
    this.render();
  }
  render() {
    if (this.view === '3d') this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.onFrame?.();
  }
  /** the current picture on a plain backdrop, as a PNG data URL */
  snapshot(bg = '#e9e9e7'): string {
    this.sharpness(this.full);
    this.render();
    const c = document.createElement('canvas');
    c.width = this.canvas.width;
    c.height = this.canvas.height;
    const g = c.getContext('2d')!;
    g.fillStyle = bg;
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(this.canvas, 0, 0);
    return c.toDataURL('image/png');
  }
  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.controls.dispose();
    this.renderer.dispose();
  }
}
