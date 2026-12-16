import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function buildCinemaEnvironment(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
): { envMap: THREE.Texture; bokehPoints: THREE.Points } {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envMap;
  scene.environmentIntensity = 1.15;
  pmrem.dispose();

  // Iluminación Hora Azul + Acento Ámbar Tungsteno
  const hemiLight = new THREE.HemisphereLight(0x8bb8d9, 0x161412, 1.45);
  const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.85);
  keyLight.position.set(4, 5, 6);
  const rimLight = new THREE.DirectionalLight(0xe09f4b, 1.05);
  rimLight.position.set(-4, 2, -2);
  scene.add(hemiLight, keyLight, rimLight);

  const count = 28;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 7 - 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xe09f4b,
    size: 2.0,
    sizeAttenuation: false,
    transparent: true,
    opacity: 0.24,
  });
  const bokehPoints = new THREE.Points(geo, mat);
  scene.add(bokehPoints);

  return { envMap, bokehPoints };
}
