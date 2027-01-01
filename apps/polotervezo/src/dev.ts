/** Engine test harness (not part of the app): open /dev.html and drive `window.S` from the console. */
import { DEFAULT_BODY, Human } from './engine/human';
import { defaultPants, defaultTop, pantsDims, suggestPants, suggestTop, topDims, PANTS_SIZES, TOP_SIZES } from './engine/sizes';
import { Studio, type Scene } from './engine/viewer';

const canvas = document.getElementById('c') as HTMLCanvasElement;
const mk = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  return c;
};
(async () => {
  const human = await Human.load('./');
  const prints = { front: mk(), back: mk() };
  const s = new Studio(canvas, human, './', prints);
  const w = window as unknown as Record<string, unknown>;
  const scene: Scene = {
    body: { ...DEFAULT_BODY },
    top: defaultTop(),
    pants: defaultPants(),
    look: { skin: 'caucasian', hair: 'short01', hairColor: '#4a3524', eyes: 'brown', shoes: 'sneaker', shoeColor: '#f4f4f2', soleColor: '#ffffff', sockColor: '#f1f0ec', underwear: '#8d9096' },
    pose: 'stand',
    view: '3d',
    heat: false,
  };
  w.S = s;
  w.scene = scene;
  w.prints = prints;
  Object.assign(w, { defaultTop, defaultPants, DEFAULT_BODY, topDims, pantsDims, suggestTop, suggestPants, TOP_SIZES, PANTS_SIZES });
  /** merge a patch into the scene and draw it */
  w.go = (patch: Partial<Scene>) => {
    Object.assign(scene, patch);
    return s.apply(scene);
  };
  w.zoom = (y: number, dist: number, deg: number, up = 0.05) => {
    const a = (deg * Math.PI) / 180;
    s.controls.target.set(0, y, 0);
    s.persp.position.set(Math.sin(a) * dist, y + dist * up, Math.cos(a) * dist);
    s.controls.update();
    s.render();
  };
  s.apply(scene);
  await new Promise((r) => setTimeout(r, 900));
  s.apply(scene);
  w.ready = true;
})().catch((e) => {
  console.error(e);
  (window as unknown as Record<string, unknown>).err = String(e?.stack ?? e);
});
