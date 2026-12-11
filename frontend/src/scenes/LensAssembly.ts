import * as THREE from 'three';

export class LensAssembly {
  readonly group = new THREE.Group();
  private readonly bladePivots: THREE.Group[] = [];
  private readonly focusRing: THREE.Mesh;
  private readonly flareRing: THREE.Mesh;
  private readonly shutterBackdrop: THREE.Mesh;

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
      opacity: 0.85,
    });

    // Barrilete exterior
    const outerBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(2.22, 2.4, 1.3, 72, 1, true),
      barrelMat,
    );
    outerBarrel.rotation.x = Math.PI / 2;
    outerBarrel.position.z = -0.36;
    this.group.add(outerBarrel);

    // Máscara del cuerpo del objetivo (permite ver la ciudad aérea en todo el Hero)
    const housingMask = new THREE.Mesh(
      new THREE.RingGeometry(1.94, 2.42, 80),
      new THREE.MeshBasicMaterial({ color: 0x050810, side: THREE.DoubleSide }),
    );
    housingMask.position.z = 0.22;
    this.group.add(housingMask);

    // Velo óptico central que garantiza oscuridad total cuando el obturador está en 0%
    this.shutterBackdrop = new THREE.Mesh(
      new THREE.CircleGeometry(1.95, 64),
      new THREE.MeshBasicMaterial({
        color: 0x04060a,
        transparent: true,
        opacity: 1,
      }),
    );
    this.shutterBackdrop.position.z = 0.04;
    this.group.add(this.shutterBackdrop);

    // Bisel frontal metálico
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.13, 24, 96), trimMat);
    bezel.position.z = 0.27;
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
    this.focusRing.position.z = 0.06;
    this.group.add(this.focusRing);

    // Aro óptico cyan estilo flare
    this.flareRing = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.024, 16, 96), flareMat);
    this.flareRing.position.z = 0.34;
    this.group.add(this.flareRing);

    // 9 hojas mecánicas superpuestas que cierran herméticamente el centro en openness=0
    const bladeCount = 9;
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x0b1220,
      metalness: 0.88,
      roughness: 0.24,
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
    aspect: number;
    visibleOnRoute: boolean;
  }): void {
    if (!options.visibleOnRoute || options.heroExit >= 0.96) {
      this.group.visible = false;
      return;
    }

    this.group.visible = true;
    const clampedOpen = THREE.MathUtils.clamp(options.openness, 0, 1);

    // De cerrado hacia apertura total manteniendo vértices estrictamente dentro del barril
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
      0.016,
    );
    this.group.rotation.x = THREE.MathUtils.damp(
      this.group.rotation.x,
      -options.pointerY * 0.1,
      5,
      0.016,
    );

    this.focusRing.rotation.z = options.time * 0.1 + options.heroExit * 1.2;
    const flareMat = this.flareRing.material as THREE.MeshBasicMaterial;
    flareMat.opacity = THREE.MathUtils.lerp(0.88, 0.12, options.heroExit);

    const baseScale = options.aspect < 0.9 ? 0.72 : 0.94;
    const exitScale = THREE.MathUtils.lerp(baseScale, baseScale * 1.55, options.heroExit);
    this.group.scale.setScalar(exitScale);
    this.group.position.set(0, -0.05, THREE.MathUtils.lerp(-0.15, 3.8, options.heroExit));
  }
}
