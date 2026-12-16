import * as THREE from 'three';

export class LensAssembly {
  readonly group = new THREE.Group();
  private readonly bladePivots: THREE.Group[] = [];
  private readonly focusRing: THREE.Mesh;
  private readonly flareRing: THREE.Mesh;
  private readonly shutterBackdrop: THREE.Mesh;
  private readonly fadeMaterials: Array<{ mat: THREE.MeshPhongMaterial | THREE.MeshBasicMaterial; baseOpacity: number }> = [];

  constructor() {
    // Acabado Aluminio Grafito-Azulado de óptica cinema con soporte de desvanecimiento suave
    const barrelMat = new THREE.MeshPhongMaterial({
      color: 0x1e293b,
      specular: 0x64748b,
      shininess: 55,
      transparent: true,
      opacity: 1,
    });
    const trimMat = new THREE.MeshPhongMaterial({
      color: 0x475569,
      specular: 0xe2e8f0,
      shininess: 85,
      transparent: true,
      opacity: 1,
    });
    const flareMat = new THREE.MeshBasicMaterial({
      color: 0xe09f4b,
      transparent: true,
      opacity: 0.9,
    });
    const housingMat = new THREE.MeshPhongMaterial({
      color: 0x0b121b,
      specular: 0x6faed4,
      shininess: 50,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 1,
    });
    const focusMat = new THREE.MeshPhongMaterial({
      color: 0x2b3645,
      specular: 0x94a3b8,
      shininess: 60,
      transparent: true,
      opacity: 1,
    });
    const bladeMat = new THREE.MeshPhongMaterial({
      color: 0x162130,
      specular: 0xe09f4b,
      shininess: 62,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 1,
    });

    this.fadeMaterials.push(
      { mat: barrelMat, baseOpacity: 1 },
      { mat: trimMat, baseOpacity: 1 },
      { mat: flareMat, baseOpacity: 0.9 },
      { mat: housingMat, baseOpacity: 1 },
      { mat: focusMat, baseOpacity: 1 },
      { mat: bladeMat, baseOpacity: 1 },
    );

    const outerBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(2.22, 2.4, 1.3, 28, 1, true),
      barrelMat,
    );
    outerBarrel.rotation.x = Math.PI / 2;
    outerBarrel.position.z = -0.36;
    this.group.add(outerBarrel);

    const housingMask = new THREE.Mesh(new THREE.RingGeometry(1.94, 2.42, 32), housingMat);
    housingMask.position.z = 0.22;
    this.group.add(housingMask);

    // Velo sutil de obturador sin tapar del todo el contenido durante el reveal
    this.shutterBackdrop = new THREE.Mesh(
      new THREE.CircleGeometry(1.95, 28),
      new THREE.MeshBasicMaterial({
        color: 0x0b121b,
        transparent: true,
        opacity: 0.35,
      }),
    );
    this.shutterBackdrop.position.z = 0.04;
    this.group.add(this.shutterBackdrop);

    // Bisel metálico frontal
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.13, 10, 32), trimMat);
    bezel.position.z = 0.27;
    this.group.add(bezel);

    // Anillo moleteado de enfoque
    this.focusRing = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.075, 8, 30), focusMat);
    this.focusRing.position.z = 0.06;
    this.group.add(this.focusRing);

    // Aro óptico cyan estilo flare
    this.flareRing = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.024, 8, 32), flareMat);
    this.flareRing.position.z = 0.34;
    this.group.add(this.flareRing);

    // 9 hojas mecánicas del diafragma en acero azulado
    const bladeCount = 9;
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
    fadeAlpha: number;
    zoomOutProgress: number;
    pointerX: number;
    pointerY: number;
    time: number;
    dt: number;
    aspect: number;
    visibleOnRoute: boolean;
  }): void {
    const fade = THREE.MathUtils.clamp(options.fadeAlpha, 0, 1);
    if (!options.visibleOnRoute || fade <= 0.01) {
      this.group.visible = false;
      return;
    }

    this.group.visible = true;
    const clampedOpen = THREE.MathUtils.clamp(options.openness, 0, 1);

    for (let i = 0; i < this.bladePivots.length; i += 1) {
      const pivot = this.bladePivots[i];
      if (!pivot) continue;
      const baseAngle = (i / this.bladePivots.length) * Math.PI * 2;
      const openSweep = THREE.MathUtils.lerp(-0.22, 0.92, clampedOpen);
      pivot.rotation.z = baseAngle + Math.PI * 0.62 - openSweep;
    }

    for (const entry of this.fadeMaterials) {
      entry.mat.opacity = entry.baseOpacity * fade;
    }

    const backdropMat = this.shutterBackdrop.material as THREE.MeshBasicMaterial;
    backdropMat.opacity = Math.max(0, (1 - clampedOpen * 1.7) * fade);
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

    this.focusRing.rotation.z = options.time * 0.15 + options.zoomOutProgress * 0.8;

    const isMobile = options.aspect < 0.85;
    const baseScale = isMobile ? 0.64 : 0.96;
    const exitScale = THREE.MathUtils.lerp(baseScale, baseScale * 1.9, options.zoomOutProgress);
    this.group.scale.setScalar(exitScale);
    this.group.position.set(
      0,
      isMobile ? 0.05 : -0.05,
      THREE.MathUtils.lerp(-0.2, 4.1, options.zoomOutProgress),
    );
  }
}
