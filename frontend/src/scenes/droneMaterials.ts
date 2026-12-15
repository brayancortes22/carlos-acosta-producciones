import * as THREE from 'three';

/** Genera textura micro-tejida de fibra de carbono en memoria para materiales PBR. */
export function createCarbonBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#404040';
    ctx.fillRect(0, 0, 64, 64);
    for (let y = 0; y < 64; y += 8) {
      for (let x = 0; x < 64; x += 8) {
        const checker = ((x / 8) + (y / 8)) % 2 === 0;
        ctx.fillStyle = checker ? '#909090' : '#262626';
        ctx.fillRect(x, y, 7, 7);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  return tex;
}

/** Genera disco translúcido con desenfoque radial suave para simular hélice girando a altas RPM. */
export function createRotorBlurTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const rad = ctx.createRadialGradient(cx, cy, size * 0.08, cx, cy, size * 0.49);
    rad.addColorStop(0.0, 'rgba(148, 163, 184, 0)');
    rad.addColorStop(0.35, 'rgba(148, 163, 184, 0.09)');
    rad.addColorStop(0.84, 'rgba(203, 213, 225, 0.16)');
    rad.addColorStop(0.95, 'rgba(226, 232, 240, 0.08)');
    rad.addColorStop(1.0, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.49, 0, Math.PI * 2);
    ctx.fill();
  }
  return new THREE.CanvasTexture(canvas);
}

/** Mejora materiales del modelo GLB de Blender con fibra de carbono, vidrio óptico y clearcoat real. */
export function upgradeDroneGlbMaterials(
  root: THREE.Object3D,
  carbonTex: THREE.CanvasTexture,
  blurTex: THREE.CanvasTexture,
): THREE.Group[] {
  const rotors: THREE.Group[] = [];

  root.traverse((obj) => {
    if (obj.name.startsWith('Rotor_') && obj.children.length > 0 && !(obj instanceof THREE.Mesh)) {
      const group = obj as THREE.Group;
      const blurGeo = new THREE.PlaneGeometry(1.05, 1.05);
      const blurMat = new THREE.MeshBasicMaterial({
        map: blurTex,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const blurDisc = new THREE.Mesh(blurGeo, blurMat);
      blurDisc.rotation.x = -Math.PI / 2;
      blurDisc.position.y = 0.005;
      group.add(blurDisc);
      rotors.push(group);
    }

    if (!(obj instanceof THREE.Mesh)) return;
    const mat = obj.material;
    if (!(mat instanceof THREE.MeshStandardMaterial)) return;

    if (mat.name === 'Mat_CarbonMatte') {
      mat.bumpMap = carbonTex;
      mat.bumpScale = 0.006;
      mat.roughnessMap = carbonTex;
      mat.roughness = 0.36;
      mat.metalness = 0.45;
    } else if (mat.name === 'Mat_OpticsGlass') {
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x05182e,
        metalness: 0.15,
        roughness: 0.03,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        ior: 1.62,
        reflectivity: 0.95,
      });
      obj.material = glassMat;
      mat.dispose();
    }
  });

  return rotors;
}
