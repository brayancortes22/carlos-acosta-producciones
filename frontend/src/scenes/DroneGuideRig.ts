import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { assetUrl } from '../utils/assetUrl';
import {
  createCarbonBumpTexture,
  createRotorBlurTexture,
  upgradeDroneGlbMaterials,
} from './droneMaterials';

interface Waypoint {
  x: number;
  y: number;
  z: number;
  rotY: number;
}

const FLIGHT_WAYPOINTS: Waypoint[] = [
  { x: 1.28, y: 0.22, z: 1.5, rotY: -0.58 },
  { x: -1.28, y: 0.16, z: 1.55, rotY: 0.58 },
  { x: 1.28, y: 0.12, z: 1.5, rotY: -0.58 },
  { x: -1.28, y: 0.08, z: 1.55, rotY: 0.58 },
  { x: 1.28, y: 0.04, z: 1.6, rotY: -0.54 },
];

export class DroneGuideRig {
  readonly group = new THREE.Group();
  private rotors: THREE.Group[] = [];
  private gimbalCam: THREE.Object3D | null = null;
  private readonly carbonTex = createCarbonBumpTexture();
  private readonly blurTex = createRotorBlurTexture();

  constructor(onReady?: () => void) {
    this.group.position.set(1.85, 1.32, 1.1);
    this.group.visible = false;

    const loader = new GLTFLoader();
    loader.load(
      assetUrl('/assets/models/cinema-drone.glb'),
      (gltf) => {
        const model = gltf.scene;
        model.scale.setScalar(1.08);
        this.rotors = upgradeDroneGlbMaterials(model, this.carbonTex, this.blurTex);
        this.gimbalCam = model.getObjectByName('Gimbal_Assembly') ?? null;
        this.group.add(model);
        onReady?.();
      },
      undefined,
      () => {
        // Degradación silenciosa sin geometría de relleno si el GLB fallara por red
      },
    );
  }

  update(options: {
    droneFocus: number;
    droneStep: number;
    heroOpenProgress: number;
    heroExit: number;
    pointerX: number;
    pointerY: number;
    time: number;
    dt: number;
    aspect: number;
    visibleOnRoute: boolean;
  }): void {
    const isMobile = options.aspect < 0.85;
    const heroReady = options.heroOpenProgress > 0.78;
    const isHeroFlight = options.droneFocus <= 0.08;

    const heroActive =
      isHeroFlight && (!isMobile || options.heroExit < 0.25) && options.heroExit < 0.72;
    const tourActive = options.droneFocus > 0.05;
    const active =
      this.group.children.length > 0 &&
      options.visibleOnRoute &&
      heroReady &&
      (heroActive || tourActive);

    this.group.visible = active;
    if (!active) return;

    const scale = isMobile ? (isHeroFlight ? 0.36 : 0.33) : isHeroFlight ? 0.54 : 0.76;
    this.group.scale.setScalar(scale);

    let targetX: number;
    let targetY: number;
    let targetZ: number;
    let targetRotY: number;

    if (isHeroFlight) {
      targetX = isMobile
        ? Math.sin(options.time * 0.9) * 0.14
        : 2.38 + Math.sin(options.time * 0.9) * 0.14;
      targetY = (isMobile ? 1.54 : 1.28) + Math.cos(options.time * 1.4) * 0.05;
      targetZ = isMobile ? 0.78 : 1.05;
      targetRotY = isMobile
        ? Math.sin(options.time * 0.6) * 0.24
        : -0.68 + Math.sin(options.time * 0.7) * 0.12;
    } else if (isMobile) {
      const swing = options.droneStep % 2 === 0 ? 0.14 : -0.14;
      targetX = swing + Math.sin(options.time * 1.1) * 0.11;
      targetY = 1.5 + Math.cos(options.time * 1.6) * 0.035;
      targetZ = 0.85;
      targetRotY = swing * -1.4 + Math.sin(options.time * 0.8) * 0.15;
    } else {
      const idx = THREE.MathUtils.clamp(options.droneStep, 0, FLIGHT_WAYPOINTS.length - 1);
      const wp = FLIGHT_WAYPOINTS[idx]!;
      targetX = wp.x + Math.sin(options.time * 1.15) * 0.18;
      targetY = wp.y + Math.cos(options.time * 1.7) * 0.1;
      targetZ = wp.z;
      targetRotY = wp.rotY;
    }

    if (!isMobile) {
      targetX += options.pointerX * 0.22;
      targetY += options.pointerY * 0.14;
    }

    const prevX = this.group.position.x;
    this.group.position.x = THREE.MathUtils.damp(this.group.position.x, targetX, 4.4, options.dt);
    this.group.position.y = THREE.MathUtils.damp(this.group.position.y, targetY, 4.4, options.dt);
    this.group.position.z = THREE.MathUtils.damp(this.group.position.z, targetZ, 4.4, options.dt);

    const velocityX = targetX - prevX;
    const bankZ = THREE.MathUtils.clamp(-velocityX * 0.18, -0.32, 0.32);

    this.group.rotation.y = THREE.MathUtils.damp(
      this.group.rotation.y,
      targetRotY + (isMobile ? 0 : options.pointerX * 0.2),
      4.5,
      options.dt,
    );
    this.group.rotation.x = THREE.MathUtils.damp(
      this.group.rotation.x,
      (isMobile && !isHeroFlight ? 0.32 : 0.22) - (isMobile ? 0 : options.pointerY * 0.12),
      4.5,
      options.dt,
    );
    this.group.rotation.z = THREE.MathUtils.damp(this.group.rotation.z, bankZ, 5, options.dt);

    if (this.gimbalCam) {
      this.gimbalCam.rotation.y = isMobile ? 0 : options.pointerX * 0.24;
      this.gimbalCam.rotation.x = isMobile ? -0.2 : -options.pointerY * 0.16;
    }

    for (let i = 0; i < this.rotors.length; i += 1) {
      const rotor = this.rotors[i];
      if (!rotor) continue;
      const dir = i % 2 === 0 ? 1 : -1;
      rotor.rotation.y = options.time * 32 * dir;
    }
  }

  dispose(): void {
    this.carbonTex.dispose();
    this.blurTex.dispose();
  }
}
