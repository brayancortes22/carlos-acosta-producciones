import * as THREE from 'three';

interface Waypoint {
  x: number;
  y: number;
  z: number;
  rotY: number;
}

// Estación 0 (card izq) -> dron vuela centrado en la ventana derecha (+1.28); Estación 1 -> (-1.28)
const FLIGHT_WAYPOINTS: Waypoint[] = [
  { x: 1.28, y: 0.22, z: 1.5, rotY: -0.58 },
  { x: -1.28, y: 0.16, z: 1.55, rotY: 0.58 },
  { x: 1.28, y: 0.12, z: 1.5, rotY: -0.58 },
  { x: -1.28, y: 0.08, z: 1.55, rotY: 0.58 },
  { x: 1.28, y: 0.04, z: 1.6, rotY: -0.54 },
];

export class DroneGuideRig {
  readonly group = new THREE.Group();
  private readonly rotors: THREE.Group[] = [];
  private readonly gimbalCam: THREE.Group;

  constructor() {
    const bodyMat = new THREE.MeshPhongMaterial({
      color: 0xe2e8f0,
      specular: 0x94a3b8,
      shininess: 48,
    });
    const armMat = new THREE.MeshPhongMaterial({
      color: 0x64748b,
      specular: 0xcbd5e1,
      shininess: 65,
    });
    const ductMat = new THREE.MeshPhongMaterial({
      color: 0xf8fafc,
      specular: 0x7dd3fc,
      shininess: 42,
    });
    const cyanLedMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const amberLedMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    const bladeMat = new THREE.MeshPhongMaterial({
      color: 0xf1f5f9,
      specular: 0xffffff,
      shininess: 70,
    });
    const blurDiscMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
    });

    const hull = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.25, 1.24), bodyMat);
    this.group.add(hull);

    const topCanopy = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.38, 0.15, 14),
      armMat,
    );
    topCanopy.position.set(0, 0.16, -0.05);
    this.group.add(topCanopy);

    const frontLed = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.055, 0.05), cyanLedMat);
    frontLed.position.set(0, 0.02, 0.63);
    this.group.add(frontLed);

    const rearLed = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.045, 0.05), amberLedMat);
    rearLed.position.set(0, 0.04, -0.63);
    this.group.add(rearLed);

    this.gimbalCam = new THREE.Group();
    this.gimbalCam.position.set(0, -0.23, 0.38);

    const camHousing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.32), armMat);
    const camLens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.105, 0.18, 16),
      new THREE.MeshPhongMaterial({ color: 0x0f172a, specular: 0x7dd3fc, shininess: 95 }),
    );
    camLens.rotation.x = Math.PI / 2;
    camLens.position.z = 0.17;

    const camRing = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.015, 8, 20), cyanLedMat);
    camRing.position.z = 0.26;

    this.gimbalCam.add(camHousing, camLens, camRing);
    this.group.add(this.gimbalCam);

    const armCoords: Array<[number, number, number]> = [
      [-0.88, 0.06, 0.74],
      [0.88, 0.06, 0.74],
      [-0.88, 0.06, -0.74],
      [0.88, 0.06, -0.74],
    ];

    for (const [ax, ay, az] of armCoords) {
      const armLength = Math.hypot(ax, az);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.065, armLength), armMat);
      arm.position.set(ax * 0.5, ay * 0.5, az * 0.5);
      arm.lookAt(ax, ay, az);
      this.group.add(arm);

      const motorPod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.13, 0.16, 12),
        bodyMat,
      );
      motorPod.position.set(ax, ay + 0.04, az);
      this.group.add(motorPod);

      const ductGuard = new THREE.Mesh(
        new THREE.TorusGeometry(0.47, 0.024, 8, 28),
        ductMat,
      );
      ductGuard.rotation.x = Math.PI / 2;
      ductGuard.position.set(ax, ay + 0.1, az);
      this.group.add(ductGuard);

      const rotorGroup = new THREE.Group();
      rotorGroup.position.set(ax, ay + 0.13, az);

      const propBlade = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.016, 0.085), bladeMat);
      const propCross = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.016, 0.78), bladeMat);
      const blurDisc = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.44, 20), blurDiscMat);
      blurDisc.rotation.x = -Math.PI / 2;
      rotorGroup.add(propBlade, propCross, blurDisc);

      this.rotors.push(rotorGroup);
      this.group.add(rotorGroup);
    }

    this.group.position.set(1.8, 1.35, 1.1);
    this.group.visible = false;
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

    const heroActive = isHeroFlight && (!isMobile || options.heroExit < 0.25) && options.heroExit < 0.72;
    const tourActive = options.droneFocus > 0.05;
    const active = options.visibleOnRoute && heroReady && (heroActive || tourActive);

    this.group.visible = active;
    if (!active) return;

    const scale = isMobile ? (isHeroFlight ? 0.34 : 0.31) : isHeroFlight ? 0.56 : 0.72;
    this.group.scale.setScalar(scale);

    let targetX: number;
    let targetY: number;
    let targetZ: number;
    let targetRotY: number;

    if (isHeroFlight) {
      targetX = isMobile ? Math.sin(options.time * 0.9) * 0.14 : 1.88 + Math.sin(options.time * 0.9) * 0.16;
      targetY = (isMobile ? 1.54 : 1.14) + Math.cos(options.time * 1.4) * 0.06;
      targetZ = isMobile ? 0.78 : 1.05;
      targetRotY = isMobile ? Math.sin(options.time * 0.6) * 0.24 : -0.62 + Math.sin(options.time * 0.7) * 0.14;
    } else if (isMobile) {
      // Vuelo centrado en la bahía libre del radar sticky superior sin cubrir el rótulo inferior
      const swing = options.droneStep % 2 === 0 ? 0.14 : -0.14;
      targetX = swing + Math.sin(options.time * 1.1) * 0.11;
      targetY = 1.50 + Math.cos(options.time * 1.6) * 0.035;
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

    this.gimbalCam.rotation.y = isMobile ? 0 : options.pointerX * 0.26;
    this.gimbalCam.rotation.x = isMobile ? -0.22 : -options.pointerY * 0.18;

    for (let i = 0; i < this.rotors.length; i += 1) {
      const rotor = this.rotors[i];
      if (!rotor) continue;
      const dir = i % 2 === 0 ? 1 : -1;
      rotor.rotation.y = options.time * 30 * dir;
    }
  }
}
