import {
  BackSide, BoxGeometry, BufferGeometry, CatmullRomCurve3, DirectionalLight, ExtrudeGeometry,
  Float32BufferAttribute, Group, HemisphereLight, Mesh, MeshLambertMaterial,
  MeshPhongMaterial, OrthographicCamera, Scene, Shape, SRGBColorSpace, Texture,
  TubeGeometry, Vector3, WebGLRenderer,
} from "three";

// Pattern landmarks in the 448 × 512 texture, measured from the hanger's centre line.
const cuts = [
  { shoulder: 136, pit: 116, hem: 128, cuff: 201, sleeveLength: 249, length: 487, neck: 94 },
  { shoulder: 125, pit: 109, hem: 122, cuff: 180, sleeveLength: 245, length: 483, neck: 96 },
  { shoulder: 122, pit: 104, hem: 115, cuff: 179, sleeveLength: 237, length: 491, neck: 99 },
];

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const { sin, cos, sqrt, PI } = Math;

export type Cut = number | "shirts" | "suits" | "pants";
type Panel = (columns: number, rows: number, front: boolean, point: (u: number, v: number) => number[]) => void;

function garmentGeometry(cut: Cut) {
  const positions: number[] = [], uvs: number[] = [], indices: number[] = [];
  const shades: number[] = [];

  function panel(cols: number, rows: number, front: boolean, point: (u: number, v: number) => number[]) {
    const start = positions.length / 3;
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        const [x, y, z, tx, ty, shade] = point(i / cols, j / rows);
        positions.push(x, 256 - y, z);
        uvs.push(0.5 + tx / 448, 1 - ty / 512);
        shades.push(shade, shade, shade);
        if (i === cols || j === rows) continue;
        const a = start + j * (cols + 1) + i, b = a + cols + 1;
        if (front) indices.push(a, b, a + 1, b, b + 1, a + 1);
        else indices.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
  }

  if (typeof cut === "number") tee(panel, cuts[cut]);
  else if (cut === "pants") trousers(panel);
  else tailored(panel, cut === "suits");

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setAttribute("color", new Float32BufferAttribute(shades, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function tee(panel: Panel, cut: typeof cuts[number]) {
  // The front and back meet along the shoulders and sides. Between them the
  // neckline and both armholes stay open, with different front/back neck drops.
  function body(u: number, v: number, face: number) {
    const arm = Math.min(1, v / 0.4);
    const lower = Math.max(0, (v - 0.4) / 0.6);
    const width = mix(cut.shoulder, cut.pit, sin(arm * PI / 2)) + (cut.hem - cut.pit) * lower;
    const x = u * width;
    const shoulderX = Math.abs(u) * cut.shoulder;
    const collar = sqrt(Math.max(0, 1 - (shoulderX / 50) ** 2));
    const top = cut.neck + (face === 1 ? 42 : 11) * collar + Math.max(0, shoulderX - 50) * 0.55;
    const pitY = cut.sleeveLength + 22;
    const hem = cut.length + 3 * sin(9 * u) + 2 * cos(15 * u);
    const y = mix(mix(top, pitY, arm), hem, lower);
    const arc = sqrt(Math.max(0, 1 - u ** 2));
    const folds = 6 * sin(12 * u + 2 * v) + 3 * cos(20 * u - v * 4) + 2 * sin(29 * u + v);
    const depth = mix(34 * collar, (50 - 13 * lower + folds) * arc, sqrt(sin(arm * PI / 2)))
      + 30 * sin(PI * arm) * u ** 2;
    // Sample below the front neckline on the reverse. Keep the rib and hem
    // stitching on the outside and darken the seam inside each sleeve.
    const ty = face === 1 ? y + mix(6, -3, v) : y + 62 * (1 - v) ** 3 - 3 * v;
    const shade = 1 - 0.38 * Math.abs(u) ** 8 - (v < 0.035 && collar ? 0.18 : 0);
    const neckline = v < 0.05 && shoulderX < 62;
    return [x, y, face * depth, x * (neckline ? 1.06 : 0.93), ty, shade];
  }

  for (const face of [1, -1]) {
    panel(80, 50, face === 1, (u, v) => body(u * 2 - 1, v, face));
    for (const side of [1, -1]) {
      // Share the armhole vertices with the body and loft out to an open oval cuff.
      panel(20, 20, side !== face, (u, v) => {
        const [ax, ay, az] = body(side, 0.4 * u, face);
        const t = (1 - cos(PI * u)) / 2;
        const x = mix(ax, side * mix(cut.cuff, cut.pit + 11, t), v);
        const y = mix(ay, cut.sleeveLength + 49 * t, v) - 3 * sin(PI * v);
        const z = mix(az, face * 31 * sin(PI * u), v) + face * 6 * sin(PI * v) * sin(2 * PI * u);
        return [x, y, z, x * 0.965, y + mix(7, -6, v), 1 - 0.4 * (1 - v) ** 5];
      });
    }
  }
}

function tailored(panel: Panel, jacket: boolean) {
  const shoulder = jacket ? 121 : 114;
  const pit = jacket ? 96 : 94;
  function body(u: number, v: number, face: number) {
    const arm = Math.min(1, v / 0.4);
    const lower = Math.max(0, (v - 0.4) / 0.6);
    const x = u * (mix(shoulder, pit, sin(arm * PI / 2)) + (jacket ? 21 : 11) * lower ** 1.5);
    const neck = sqrt(Math.max(0, 1 - (u * shoulder / 30) ** 2));
    const top = 71 + (face === 1 ? 20 : 1) * neck + Math.max(0, Math.abs(u) * shoulder - 30) * 0.6;
    const hem = jacket ? 494 - 8 * u ** 4 - 10 * Math.exp(-25 * u ** 2) : 491 - 43 * u ** 4;
    const y = mix(mix(top, 265, arm), hem, lower);
    const drape = sin(13 * u + 2 * v) + 0.5 * cos(24 * u - v * 4);
    const lapel = jacket && face === 1 ? 6 * Math.exp(-(((Math.abs(x) - (285 - y) * 0.26) / 11) ** 2)) : 0;
    const depth = mix(34 * neck, (47 - 14 * lower + (jacket ? 2 : 5) * drape + lapel)
      * sqrt(1 - u ** 2), sqrt(sin(arm * PI / 2))) + 29 * sin(PI * arm) * u ** 2;
    // Use plain cloth on the back to leave buttons, lapels and pockets on the front.
    const tx = face === 1 ? x * 0.93 : 20 + 65 * Math.abs(u);
    const ty = face === 1 ? y + mix(12, -9, v) : (jacket ? 395 + 66 * v : 164 + 276 * v);
    return [x, y, face * depth, tx, ty, 1 - 0.38 * u ** 8];
  }
  for (const face of [1, -1]) {
    panel(80, 50, face === 1, (u, v) => body(2 * u - 1, v, face));
    for (const side of [1, -1]) {
      panel(20, 36, side !== face, (u, v) => {
        const [ax, ay, az] = body(side, 0.4 * u, face);
        const t = (1 - cos(PI * u)) / 2;
        const bend = (jacket ? 12 : 10) * sin(PI * v) * (1 - t);
        const x = mix(ax, side * mix(158, jacket ? 108 : 115, t), v) + side * bend;
        const y = mix(ay, 470 + 3 * t, v);
        const z = mix(az, 22 * face * sin(PI * u), v) - 6 * sin(PI * v);
        const tx = side * mix(mix(106, 110, t), mix(148, 129, t), v ** 0.85);
        return [x, y, z, tx, y + mix(10, -8, v), 1 - 0.32 * t - 0.2 * (1 - v) ** 5];
      });
    }
  }
}

function trousers(panel: Panel) {
  for (const face of [1, -1]) {
    for (const side of [1, -1]) {
      // The single oval waistband separates into two tubular legs at the inseam.
      panel(32, 50, face === side, (u, v) => {
        const hip = Math.min(1, v / 0.3);
        const leg = Math.max(0, (v - 0.3) / 0.7);
        const outer = 76 + 10 * sin(hip * PI / 2) - 2 * leg;
        const inner = 18 * leg ** 0.7;
        const x = side * mix(inner, outer, u);
        const y = mix(69 + 5 * (1 - u) * (1 - hip), 495, v);
        const waist = sqrt(1 - u ** 2);
        const tube = sqrt(1 - (2 * u - 1) ** 2);
        const crease = 3 * cos(4 * PI * u + 0.6 * sin(8 * v));
        const z = mix(waist, tube, hip ** 3) * (28 + crease - 8 * leg);
        const seam = Math.max(0, (v - 0.15) / 0.85);
        const tx = side * mix(26 * sqrt(seam), 68 + 10 * hip, u);
        const ty = face === 1 ? mix(81, 489, v) : mix(241, 489, v);
        const backX = side * mix(16 + leg * 10, 76, u);
        return [x, y, face * z, face === 1 ? tx : backX, ty, 1 - 0.25 * u ** 8];
      });
    }
  }
}

function hanger(clips = false) {
  const wood = new Shape();
  if (clips) {
    wood.moveTo(-72, -46);
    wood.lineTo(72, -46);
    wood.lineTo(72, -55);
    wood.lineTo(-72, -55);
  } else {
    wood.moveTo(-98, -158);
    wood.lineTo(-50, -100);
    wood.bezierCurveTo(-42, -88, -34, -88, -20, -70);
    wood.bezierCurveTo(-10, -54, 10, -54, 20, -70);
    wood.bezierCurveTo(34, -88, 42, -88, 50, -100);
    wood.lineTo(98, -158);
    wood.lineTo(96, -176);
    wood.lineTo(45, -109);
    wood.lineTo(0, -84);
    wood.lineTo(-45, -109);
    wood.lineTo(-96, -176);
  }
  wood.closePath();
  const timber = new ExtrudeGeometry(wood, {
    depth: 8, bevelSize: 2, bevelThickness: 2, bevelSegments: 3,
  });
  const positions = timber.getAttribute("position");
  const uv = timber.getAttribute("uv");
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = -positions.getY(i);
    uv.setXY(i, 0.5 + x * 0.74 / 448, 1 - (74 + (y - 71) * 0.48) / 512);
  }
  const frame = new Mesh(timber, new MeshLambertMaterial({ color: clips ? 0xc5894e : 0xecdac5 }));
  frame.position.set(0, 256, -4);

  const metal = new MeshPhongMaterial({ color: 0x827a72, specular: 0xffffff, shininess: 18 });
  if (clips) {
    for (const side of [1, -1]) {
      const clip = new Mesh(new BoxGeometry(10, 25, 43), metal);
      clip.position.set(side * 55, -67, 4);
      frame.add(clip);
    }
  }
  const points = [[0, clips ? 48 : 70], [0, 45], [14, 33], [17, 21], [11, 11], [0, 8], [-12, 12], [-18, 24]];
  const path = new CatmullRomCurve3(points.map(([x, y]) => new Vector3(x, -y, 6 - x * 0.65)));
  frame.add(new Mesh(new TubeGeometry(path, 40, 2.25, 10), metal));
  return frame;
}

// Render on demand to a shared WebGL surface. Each button keeps only its last
// frame, so a full rack never exhausts the browser's WebGL context limit.
function createStudio() {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return null;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setSize(672, 768, false);
  const camera = new OrthographicCamera(-224, 224, 256, -256, 1, 1500);
  camera.position.z = 800;
  const scene = new Scene();
  const light = new DirectionalLight(0xfff8ef, 2.15);
  light.position.set(-3, 4, 5);
  const model = new Group();
  const patterns: Record<Cut, BufferGeometry> = {
    ...cuts.map((_, i) => garmentGeometry(i)),
    shirts: garmentGeometry("shirts"), suits: garmentGeometry("suits"), pants: garmentGeometry("pants"),
  };
  const material = new MeshLambertMaterial({ vertexColors: true });
  const shirt = new Mesh(patterns[0], material);
  const inside = new Mesh(patterns[0], new MeshLambertMaterial({
    side: BackSide, color: 0x9e9388, vertexColors: true,
  }));
  const frame = hanger();
  const clipFrame = hanger(true);
  model.add(frame, clipFrame, shirt, inside);
  scene.add(model, light, new HemisphereLight(0xfffdfa, 0xc6c1bb, 2.25));

  return {
    draw(target: CanvasRenderingContext2D, map: Texture, cut: Cut, angle: number) {
      frame.visible = cut !== "pants";
      clipFrame.visible = !frame.visible;
      material.map = inside.material.map = frame.material.map = map;
      shirt.geometry = inside.geometry = patterns[cut];
      model.rotation.y = angle;
      renderer.render(scene, camera);
      target.clearRect(0, 0, target.canvas.width, target.canvas.height);
      target.drawImage(canvas, 0, 0, target.canvas.width, target.canvas.height);
    },
    dispose() {
      Object.values(patterns).forEach(pattern => pattern.dispose());
      model.traverse(child => {
        if (child instanceof Mesh) {
          if (child !== shirt && child !== inside) child.geometry.dispose();
          child.material.dispose();
        }
      });
      renderer.dispose();
    },
  };
}

let studio: ReturnType<typeof createStudio> | undefined;
let clients = 0;
let releaseTimer: number | undefined;

export function createPreview(canvas: HTMLCanvasElement, image: HTMLImageElement, cut: Cut) {
  const target = canvas.getContext("2d");
  if (studio === undefined) studio = createStudio();
  const shared = studio;
  if (!shared || !target) return null;
  window.clearTimeout(releaseTimer);
  clients++;
  const texture = new Texture(image);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;

  return {
    draw: (angle: number) => shared.draw(target, texture, cut, angle),
    dispose() {
      texture.dispose();
      if (--clients === 0) {
        // A search or group change can briefly unmount every shirt. Keep the
        // context warm while the next set of textures loads.
        releaseTimer = window.setTimeout(() => {
          shared.dispose();
          studio = undefined;
        }, 1000);
      }
    },
  };
}
