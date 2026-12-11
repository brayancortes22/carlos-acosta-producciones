import * as THREE from 'three';

export class DroneGuideRig {
  readonly group = new THREE.Group();
  private readonly rotors: THREE.Group[] = [];
  private readonly gimbalCam: THREE.Group;

  constructor() {
    // Acabado Pearl Titanium / Blanco Cinewhoop con alto contraste sobre Cinema Noir
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.42,
      roughness: 0.26,
    });
    const armMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.78,
      roughness: 0.28,
    });
    const ductMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.35,
      roughness: 0.32,
    });
    const cyanLedMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const amberLedMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.55,
      roughness: 0.18,
    });
    const blurDiscMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
    });

    // Fuselaje central aerodinámico
    const hull = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.25, 1.24), bodyMat);
    this.group.add(hull);

    const topCanopy = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.38, 0.15, 20),
      armMat,
    );
    topCanopy.position.set(0, 0.16, -0.05);
    this.group.add(topCanopy);

    // Barra LED frontal cyan + luces traseras ámbar
    const frontLed = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.055, 0.05), cyanLedMat);
    frontLed.position.set(0, 0.02, 0.63);
    this.group.add(frontLed);

    const rearLed = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.045, 0.05), amberLedMat);
    rearLed.position.set(0, 0.04, -0.63);
    this.group.add(rearLed);

    // Gimbal 3-ejes y cámara cinema inferior
    this.gimbalCam = new THREE.Group();
    this.gimbalCam.position.set(0, -0.23, 0.38);

    const camHousing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.32), armMat);
    const camLens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.105, 0.18, 24),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9, roughness: 0.12 }),
    );
    camLens.rotation.x = Math.PI / 2;
    camLens.position.z = 0.17;

    const camRing = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.015, 12, 32), cyanLedMat);
    camRing.position.z = 0.26;

    this.gimbalCam.add(camHousing, camLens, camRing);
    this.group.add(this.gimbalCam);

    // 4 brazos + motores + hélices + aros protectores luminosos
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
        new THREE.CylinderGeometry(0.12, 0.13, 0.16, 18),
        bodyMat,
      );
      motorPod.position.set(ax, ay + 0.04, az);
      this.group.add(motorPod);

      const ductGuard = new THREE.Mesh(
        new THREE.TorusGeometry(0.47, 0.024, 14, 48),
        ductMat,
      );
      ductGuard.rotation.x = Math.PI / 2;
      ductGuard.position.set(ax, ay + 0.1, az);
      this.group.add(ductGuard);

      const rotorGroup = new THREE.Group();
      rotorGroup.position.set(ax, ay + 0.13, az);

      const propBlade = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.016, 0.085), bladeMat);
      const propCross = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.016, 0.78), bladeMat);
      const blurDisc = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.44, 32), blurDiscMat);
      blurDisc.rotation.x = -Math.PI / 2;
      rotorGroup.add(propBlade, propCross, blurDisc);

      this.rotors.push(rotorGroup);
      this.group.add(rotorGroup);
    }

    this.group.position.set(2.1, 1.1, 1.4);
    this.group.visible = false;
  }

  update(options: {
    droneFocus: number;
    heroExit: number;
    pointerX: number;
    pointerY: number;
    time: number;
    aspect: number;
  }): void {
    const active = options.heroExit > 0.7 && options.droneFocus > 0.05;
    this.group.visible = active;
    if (!active) return;

    const scale = options.aspect < 0.9 ? 0.6 : 0.8;
    this.group.scale.setScalar(scale * options.droneFocus);

    // Se posa en el cuadrante superior derecho libre de la sección de Servicios 3D
    const baseX = options.aspect < 0.9 ? 0.38 : 1.58;
    const baseY = options.aspect < 0.9 ? 1.32 : 0.98;
    const targetX = baseX + Math.sin(options.time * 1.1) * 0.24 + options.pointerX * 0.35;
    const targetY = baseY + Math.cos(options.time * 1.6) * 0.12 + options.pointerY * 0.22;
    const targetZ = THREE.MathUtils.lerp(0.2, 1.55, options.droneFocus);

    this.group.position.x = THREE.MathUtils.damp(this.group.position.x, targetX, 5, 0.016);
    this.group.position.y = THREE.MathUtils.damp(this.group.position.y, targetY, 5, 0.016);
    this.group.position.z = THREE.MathUtils.damp(this.group.position.z, targetZ, 5, 0.016);

    // Orientación heroica en 3/4 mirando ligeramente al usuario y a las tarjetas
    this.group.rotation.y = THREE.MathUtils.damp(
      this.group.rotation.y,
      -0.62 + options.pointerX * 0.28,
      5,
      0.016,
    );
    this.group.rotation.x = THREE.MathUtils.damp(
      this.group.rotation.x,
      0.24 - options.pointerY * 0.14,
      5,
      0.016,
    );
    this.group.rotation.z = THREE.MathUtils.damp(
      this.group.rotation.z,
      -0.12 - options.pointerX * 0.1,
      5,
      0.016,
    );

    this.gimbalCam.rotation.y = options.pointerX * 0.3;
    this.gimbalCam.rotation.x = -options.pointerY * 0.2;

    for (let i = 0; i < this.rotors.length; i += 1) {
      const rotor = this.rotors[i];
      if (!rotor) continue;
      const dir = i % 2 === 0 ? 1 : -1;
      rotor.rotation.y = options.time * 28 * dir;
    }
  }
}
