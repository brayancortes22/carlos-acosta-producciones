import * as THREE from 'three';

export class LensAssembly {
  readonly group = new THREE.Group();
  private readonly bladePivots: THREE.Group[] = [];
  private readonly focusRing: THREE.Mesh;
  private readonly flareRing: THREE.Mesh;

  constructor() {
    const barrelMat = new THREE.MeshStandardMaterial({
      color: 0x0b1019,
      metalness: 0.85,
      roughness: 0.3,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x26354d,
      metalness: 0.92,
      roughness: 0.16,
    });
    const flareMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.78,
    });

    // Barrilete exterior
    const outerBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(2.18, 2.34, 1.25, 72, 1, true),
      barrelMat,
    );
    outerBarrel.rotation.x = Math.PI / 2;
    outerBarrel.position.z = -0.36;
    this.group.add(outerBarrel);

    // Máscara opaca frontal que oculta por completo las esquinas externas de las hojas
    const housingMask = new THREE.Mesh(
      new THREE.RingGeometry(1.94, 2.52, 80),
      new THREE.MeshBasicMaterial({ color: 0x05080f, side: THREE.DoubleSide }),
    );
    housingMask.position.z = 0.22;
    this.group.add(housingMask);

    // Bisel frontal metálico
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.13, 24, 96), trimMat);
    bezel.position.z = 0.26;
    this.group.add(bezel);

    // Anillo moleteado de enfoque
    this.focusRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.22, 0.075, 16, 80),
      new THREE.MeshStandardMaterial({
        color: 0x1a2942,
        metalness: 0.82,
        roughness: 0.36,
      }),
    );
    this.focusRing.position.z = 0.05;
    this.group.add(this.focusRing);

    // Aro óptico cyan estilo flare del logotipo C.A Producciones
    this.flareRing = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.022, 16, 96), flareMat);
    this.flareRing.position.z = 0.34;
    this.group.add(this.flareRing);

    // Vidrio óptico frontal sutil
    const innerGlass = new THREE.Mesh(
      new THREE.CircleGeometry(1.9, 64),
      new THREE.MeshPhysicalMaterial({
        color: 0x0b1c30,
        metalness: 0.05,
        roughness: 0.08,
        transmission: 0.78,
        transparent: true,
        opacity: 0.22,
        ior: 1.52,
      }),
    );
    innerGlass.position.z = 0.28;
    this.group.add(innerGlass);

    // 9 hojas mecánicas del diafragma iris (geometría acotada para no sobresalir del bisel)
    const bladeCount = 9;
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x0b1220,
      metalness: 0.88,
      roughness: 0.26,
      side: THREE.DoubleSide,
    });

    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.lineTo(1.38, 0.18);
    bladeShape.lineTo(1.22, 0.94);
    bladeShape.lineTo(-0.14, 0.56);
    bladeShape.closePath();

    const bladeGeo = new THREE.ShapeGeometry(bladeShape);

    for (let i = 0; i < bladeCount; i += 1) {
      const angle = (i / bladeCount) * Math.PI * 2;
      const mount = new THREE.Group();
      mount.position.set(Math.cos(angle) * 1.72, Math.sin(angle) * 1.72, 0.08 + i * 0.004);
      mount.rotation.z = angle + Math.PI * 0.62;

      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      mount.add(blade);
      this.bladePivots.push(mount);
      this.group.add(mount);
    }
  }

  update(options: {
    openness: number;
    pointerX: number;
    pointerY: number;
    heroExit: number;
    time: number;
    aspect: number;
  }): void {
    const clampedOpen = THREE.MathUtils.clamp(options.openness, 0.06, 1);

    for (let i = 0; i < this.bladePivots.length; i += 1) {
      const pivot = this.bladePivots[i];
      if (!pivot) continue;
      const baseAngle = (i / this.bladePivots.length) * Math.PI * 2;
      const openSweep = THREE.MathUtils.lerp(-0.14, 0.84, clampedOpen);
      pivot.rotation.z = baseAngle + Math.PI * 0.62 - openSweep;
    }

    this.group.rotation.y = THREE.MathUtils.damp(
      this.group.rotation.y,
      options.pointerX * 0.14,
      5,
      0.016,
    );
    this.group.rotation.x = THREE.MathUtils.damp(
      this.group.rotation.x,
      -options.pointerY * 0.1,
      5,
      0.016,
    );

    this.focusRing.rotation.z = options.time * 0.08 + options.heroExit * 1.2;
    const flareMat = this.flareRing.material as THREE.MeshBasicMaterial;
    flareMat.opacity = THREE.MathUtils.lerp(0.82, 0.15, options.heroExit);

    // Ajuste adaptativo en escritorio vs móvil para encuadrar limpio sin invadir el navbar
    const baseScale = options.aspect < 0.9 ? 0.68 : 0.88;
    const exitScale = THREE.MathUtils.lerp(baseScale, baseScale * 1.5, options.heroExit);
    this.group.scale.setScalar(exitScale);
    this.group.position.set(0, -0.1, THREE.MathUtils.lerp(-0.25, 3.8, options.heroExit));
    this.group.visible = options.heroExit < 0.95;
  }
}
