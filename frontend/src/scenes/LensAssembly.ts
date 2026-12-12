import * as THREE from 'three';

export class LensAssembly {
  readonly group = new THREE.Group();
  private readonly bladePivots: THREE.Group[] = [];
  private readonly focusRing: THREE.Mesh;
  private readonly flareRing: THREE.Mesh;
  private readonly shutterBackdrop: THREE.Mesh;

  constructor() {
    // Acabado Aluminio Grafito-Azulado de óptica cinema (cero negro plano)
    const barrelMat = new THREE.MeshPhongMaterial({
      color: 0x1e293b,
      specular: 0x64748b,
      shininess: 55,
    });
    const trimMat = new THREE.MeshPhongMaterial({
      color: 0x475569,
      specular: 0xe2e8f0,
      shininess: 85,
    });
    const flareMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
    });

    const outerBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(2.22, 2.4, 1.3, 40, 1, true),
      barrelMat,
    );
    outerBarrel.rotation.x = Math.PI / 2;
    outerBarrel.position.z = -0.36;
    this.group.add(outerBarrel);

    const housingMask = new THREE.Mesh(
      new THREE.RingGeometry(1.94, 2.42, 48),
      new THREE.MeshPhongMaterial({
        color: 0x132038,
        specular: 0x475569,
        shininess: 50,
        side: THREE.DoubleSide,
      }),
    );
    housingMask.position.z = 0.22;
    this.group.add(housingMask);

    // Velo de obturador inicial cuando el lente está cerrado
    this.shutterBackdrop = new THREE.Mesh(
      new THREE.CircleGeometry(1.95, 36),
      new THREE.MeshBasicMaterial({
        color: 0x0a1222,
        transparent: true,
        opacity: 1,
      }),
    );
    this.shutterBackdrop.position.z = 0.04;
    this.group.add(this.shutterBackdrop);

    // Bisel metálico frontal
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.13, 14, 48), trimMat);
    bezel.position.z = 0.27;
    this.group.add(bezel);

    // Anillo moleteado de enfoque
    this.focusRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.22, 0.075, 10, 44),
      new THREE.MeshPhongMaterial({
        color: 0x334155,
        specular: 0x94a3b8,
        shininess: 60,
      }),
    );
    this.focusRing.position.z = 0.06;
    this.group.add(this.focusRing);

    // Aro óptico cyan estilo flare
    this.flareRing = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.024, 10, 48), flareMat);
    this.flareRing.position.z = 0.34;
    this.group.add(this.flareRing);

    // 9 hojas mecánicas del diafragma en acero azulado
    const bladeCount = 9;
    const bladeMat = new THREE.MeshPhongMaterial({
      color: 0x16243d,
      specular: 0x7dd3fc,
      shininess: 62,
      side: THREE.DoubleSide,
    });

    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, -0.06);
    bladeShape.lineTo(1.38, 0.16);
    bladeShape.lineTo(1.2, 0.92);
    bladeShape.lineTo(-0.14, 0.54);
    bladeShape.closePath();

    const bladeGeo = new THREE.ShapeGeometry(bladeShape);

    for (let i = 0; i < bladeCount; i += 1) {
      const angle = (i / bladeCount) * Math.PI * 2;
      const mount = new THREE.Group();
      mount.position.set(Math.cos(angle) * 1.72, Math.sin(angle) * 1.72, 0.09 + i * 0.004);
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
    dt: number;
    aspect: number;
    visibleOnRoute: boolean;
  }): void {
    if (!options.visibleOnRoute || options.heroExit >= 0.96) {
      this.group.visible = false;
      return;
    }

    this.group.visible = true;
    const clampedOpen = THREE.MathUtils.clamp(options.openness, 0, 1);

    for (let i = 0; i < this.bladePivots.length; i += 1) {
      const pivot = this.bladePivots[i];
      if (!pivot) continue;
      const baseAngle = (i / this.bladePivots.length) * Math.PI * 2;
      const openSweep = THREE.MathUtils.lerp(-0.22, 0.84, clampedOpen);
      pivot.rotation.z = baseAngle + Math.PI * 0.62 - openSweep;
    }

    const backdropMat = this.shutterBackdrop.material as THREE.MeshBasicMaterial;
    backdropMat.opacity = Math.max(0, 1 - clampedOpen * 1.6);
    this.shutterBackdrop.scale.setScalar(Math.max(0.05, 1 - clampedOpen));

    this.group.rotation.y = THREE.MathUtils.damp(
      this.group.rotation.y,
      options.pointerX * 0.14,
      5,
      options.dt,
    );
    this.group.rotation.x = THREE.MathUtils.damp(
      this.group.rotation.x,
      -options.pointerY * 0.1,
      5,
      options.dt,
    );

    this.focusRing.rotation.z = options.time * 0.1 + options.heroExit * 1.2;
    const flareMat = this.flareRing.material as THREE.MeshBasicMaterial;
    flareMat.opacity = THREE.MathUtils.lerp(0.88, 0.14, options.heroExit);

    // En móvil escalar más compacto para no tapar el pie de texto
    const isMobile = options.aspect < 0.85;
    const baseScale = isMobile ? 0.6 : 0.94;
    const exitScale = THREE.MathUtils.lerp(baseScale, baseScale * 1.48, options.heroExit);
    this.group.scale.setScalar(exitScale);
    this.group.position.set(
      0,
      isMobile ? 0.08 : -0.05,
      THREE.MathUtils.lerp(-0.2, 3.8, options.heroExit),
    );
  }
}
