import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const clamp = (p: number) => Math.max(0, Math.min(1, p));
const ease = (p: number) => {
  p = clamp(p);
  return p * p * (3 - 2 * p);
};
const mix = T.MathUtils.lerp;

export function createLaptop(canvas: HTMLCanvasElement, invalidate: () => void) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(1);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.27;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(36, 1, 0.04, 90);
  const pmrem = new T.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.025);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.85;
  room.dispose();
  pmrem.dispose();
  const root = new T.Group();
  scene.add(root);
  const aluminum = new T.MeshStandardMaterial({
    color: 0x394659,
    metalness: 0.89,
    roughness: 0.27,
  });
  const edge = new T.MeshStandardMaterial({ color: 0x707e95, metalness: 0.86, roughness: 0.22 });
  const black = new T.MeshStandardMaterial({ color: 0x090b10, metalness: 0.22, roughness: 0.58 });
  const keyMat = new T.MeshStandardMaterial({ color: 0x141820, roughness: 0.55, metalness: 0.18 });
  function box(
    parent: T.Group,
    w: number,
    h: number,
    d: number,
    rad: number,
    mat: T.Material,
    x: number,
    y: number,
    z: number,
  ) {
    const mesh = new T.Mesh(new RoundedBoxGeometry(w, h, d, 2, rad), mat);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  box(root, 3.54, 0.115, 2.23, 0.055, edge, 0, 0, 0.03);
  box(root, 3.49, 0.045, 2.18, 0.022, aluminum, 0, 0.061, 0.03);
  box(root, 3.05, 0.029, 1.1, 0.02, black, 0, 0.083, -0.35);
  const keyGeometry = new RoundedBoxGeometry(0.181, 0.032, 0.139, 2, 0.015);
  const keys = new T.InstancedMesh(keyGeometry, keyMat, 15 * 5);
  const dummy = new T.Object3D();
  for (let row = 0; row < 5; row++)
    for (let col = 0; col < 15; col++) {
      dummy.position.set((col - 7) * 0.199, 0.113, -0.77 + row * 0.194);
      dummy.updateMatrix();
      keys.setMatrixAt(row * 15 + col, dummy.matrix);
    }
  root.add(keys);
  box(root, 1.4, 0.012, 0.67, 0.006, edge, 0, 0.088, 0.63);
  box(root, 1.36, 0.009, 0.63, 0.009, aluminum, 0, 0.096, 0.63);
  for (const x of [-1.4, 1.4]) box(root, 0.35, 0.035, 0.25, 0.016, black, x, -0.073, 0.82);
  for (const x of [-1.4, 1.4]) box(root, 0.35, 0.035, 0.25, 0.016, black, x, -0.073, -0.82);
  const lid = new T.Group();
  lid.position.set(0, 0.1, -0.98);
  root.add(lid);
  box(lid, 3.54, 2.22, 0.094, 0.045, edge, 0, 1.11, 0);
  box(lid, 3.49, 2.17, 0.055, 0.027, black, 0, 1.11, 0.043);
  const texCanvas = document.createElement("canvas");
  texCanvas.width = 1152;
  texCanvas.height = 720;
  const ctx = texCanvas.getContext("2d")!;
  const tex = new T.CanvasTexture(texCanvas);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const screenMat = new T.MeshBasicMaterial({ map: tex, toneMapped: false });
  const panel = new T.Mesh(new T.PlaneGeometry(3.37, 2.047), screenMat);
  panel.position.set(0, 1.13, 0.074);
  lid.add(panel);
  const webcam = new T.Mesh(
    new T.CircleGeometry(0.014, 18),
    new T.MeshBasicMaterial({ color: 0x354158 }),
  );
  webcam.position.set(0, 2.184, 0.079);
  lid.add(webcam);
  let photo: HTMLImageElement | null = null;
  function paint() {
    ctx.fillStyle = "#101216";
    ctx.fillRect(0, 0, 1152, 720);
    ctx.fillStyle = "#e9ede9";
    ctx.fillRect(0, 0, 1152, 720);
    if (photo) {
      const ratio = Math.max(656 / photo.width, 590 / photo.height);
      ctx.save();
      ctx.beginPath();
      ctx.rect(496, 87, 656, 590);
      ctx.clip();
      ctx.drawImage(
        photo,
        496 + (656 - photo.width * ratio) / 2,
        87 + (590 - photo.height * ratio) / 2,
        photo.width * ratio,
        photo.height * ratio,
      );
      ctx.restore();
    } else {
      const g = ctx.createLinearGradient(496, 100, 1152, 660);
      g.addColorStop(0, "#515e64");
      g.addColorStop(1, "#a4a8a0");
      ctx.fillStyle = g;
      ctx.fillRect(496, 87, 656, 590);
    }
    ctx.fillStyle = "#1a2629";
    ctx.font = "bold 34px Arial";
    ctx.fillText("FORMA.", 37, 56);
    ctx.font = "20px Arial";
    ctx.fillText("Studio       Proiecte       Contact", 690, 52);
    ctx.strokeStyle = "#b7c1bd";
    ctx.beginPath();
    ctx.moveTo(35, 76);
    ctx.lineTo(1114, 76);
    ctx.stroke();
    ctx.fillStyle = "#5c6e70";
    ctx.font = "18px Arial";
    ctx.fillText("ARHITECTURĂ / DESIGN", 40, 182);
    ctx.fillStyle = "#1a2629";
    ctx.font = "bold 72px Arial";
    ctx.fillText("Spațiu.", 35, 279);
    ctx.fillText("Formă.", 35, 362);
    ctx.fillText("Sens.", 35, 446);
    ctx.fillStyle = "#345352";
    ctx.fillRect(40, 506, 222, 61);
    ctx.fillStyle = "#ffffff";
    ctx.font = "22px Arial";
    ctx.fillText("Explorează  ↗", 59, 545);
    ctx.fillStyle = "#626d6c";
    ctx.font = "16px Arial";
    ctx.fillText("CONCEPT DIGITAL / DIGITAL FLOW", 40, 665);
    tex.needsUpdate = true;
  }
  paint();
  let disposed = false;
  const image = new Image();
  image.onload = () => {
    if (!disposed) {
      photo = image;
      paint();
      invalidate();
    }
  };
  image.src = "/studio/architecture.webp";
  const light = (color: number, intensity: number, x: number, y: number, z: number) => {
    const l = new T.DirectionalLight(color, intensity);
    l.position.set(x, y, z);
    scene.add(l);
  };
  light(0xe4eeff, 3.2, -4, 6, 5);
  light(0x3667ff, 5, 4, 3, -3);
  light(0x9caaff, 1.5, 2, -1, 5);
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const s = shadowCanvas.getContext("2d")!;
  const g = s.createRadialGradient(128, 128, 12, 128, 128, 125);
  g.addColorStop(0, "rgba(0,0,0,.8)");
  g.addColorStop(0.5, "rgba(0,0,0,.36)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  s.fillStyle = g;
  s.fillRect(0, 0, 256, 256);
  const shadowTexture = new T.CanvasTexture(shadowCanvas);
  const shadow = new T.Mesh(
    new T.PlaneGeometry(5.4, 4),
    new T.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.086;
  root.add(shadow);
  function resize(w: number, h: number) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  function render(progress: number, x: number, y: number, wide: boolean) {
    const open = ease(progress / 0.38),
      fly = ease((progress - 0.44) / 0.56);
    lid.rotation.x = mix(0.52, -0.12, open);
    root.rotation.y = mix(-0.43, 0, open) + x * 0.13 * (1 - fly);
    root.rotation.x = y * 0.045 * (1 - fly);
    const fit = Math.max(1, 1.1 / camera.aspect);
    camera.position.set(
      mix(3.1, -0.015, open) * (1 - fly),
      mix(2.6, 1.225, fly),
      mix((wide ? 6.65 : 5.85) * fit, 0.38, fly),
    );
    camera.lookAt(mix(0.05, 0, fly), mix(0.79, 1.21, fly), mix(0, -0.8, fly));
    renderer.render(scene, camera);
  }
  function dispose() {
    disposed = true;
    image.onload = null;
    const geos = new Set<T.BufferGeometry>(),
      mats = new Set<T.Material>();
    scene.traverse((o) => {
      if (o instanceof T.Mesh) {
        geos.add(o.geometry);
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m));
      }
    });
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    tex.dispose();
    shadowTexture.dispose();
    environment.dispose();
    renderer.dispose();
  }
  return { resize, render, dispose };
}
