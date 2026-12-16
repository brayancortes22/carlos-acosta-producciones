import * as THREE from 'three';
import type { PointerCoords } from '../hooks/usePointerParallax';
import type { ScrollStateRef } from '../hooks/useScrollStage';
import { DroneGuideRig } from './DroneGuideRig';
import { LensAssembly } from './LensAssembly';
import { buildCinemaEnvironment } from './sceneEnvironment';

export class CinemaStageScene {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly lens = new LensAssembly();
  private readonly drone: DroneGuideRig;
  private readonly envMap: THREE.Texture;
  private readonly bokehPoints: THREE.Points;
  private readonly startTime = performance.now();

  private revealStartMs: number | null = null;
  private activeOnHome = true;
  private rafId = 0;
  private lastFrameMs = performance.now();
  private isVisible = true;
  private isDisposed = false;
  private readonly reducedMotionMql: MediaQueryList;
  private reducedMotion = false;
  private readonly scrollRef: React.MutableRefObject<ScrollStateRef>;
  private readonly pointerRef: React.MutableRefObject<PointerCoords>;
  private readonly onContextLost: () => void;
  private readonly onRevealFinished: () => void;
  private revealNotified = false;

  constructor(options: {
    canvas: HTMLCanvasElement;
    scrollRef: React.MutableRefObject<ScrollStateRef>;
    pointerRef: React.MutableRefObject<PointerCoords>;
    activeOnHome: boolean;
    bootComplete: boolean;
    onRevealFinished: () => void;
    onContextLost: () => void;
  }) {
    this.scrollRef = options.scrollRef;
    this.pointerRef = options.pointerRef;
    this.activeOnHome = options.activeOnHome;
    this.onRevealFinished = options.onRevealFinished;
    this.onContextLost = options.onContextLost;

    this.reducedMotionMql = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = this.reducedMotionMql.matches;
    this.reducedMotionMql.addEventListener('change', this.handleReducedMotionChange);
    this.revealStartMs = options.bootComplete ? performance.now() : performance.now();

    this.renderer = new THREE.WebGLRenderer({
      canvas: options.canvas,
      antialias: window.innerWidth >= 900,
      alpha: true,
      stencil: false,
      powerPreference: 'high-performance',
    });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;

    const env = buildCinemaEnvironment(this.renderer, this.scene);
    this.envMap = env.envMap;
    this.bokehPoints = env.bokehPoints;

    this.drone = new DroneGuideRig(() => this.wake());
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 45);
    this.camera.position.set(0, 0.05, 6.2);
    this.scene.add(this.lens.group, this.drone.group);

    options.canvas.addEventListener('webglcontextlost', this.handleContextLost);
    this.resize(
      options.canvas.clientWidth || window.innerWidth,
      options.canvas.clientHeight || window.innerHeight,
    );
    this.wake();
  }

  private readonly handleReducedMotionChange = (event: MediaQueryListEvent) => {
    this.reducedMotion = event.matches;
    this.wake();
  };

  triggerReveal(): void {
    if (this.revealStartMs === null) {
      this.revealStartMs = performance.now();
    }
    this.wake();
  }

  setRouteMode(activeOnHome: boolean): void {
    this.activeOnHome = activeOnHome;
    this.renderer.domElement.style.visibility = activeOnHome ? 'visible' : 'hidden';
    if (!activeOnHome) {
      this.sleep();
      return;
    }
    this.wake();
  }

  wake(): void {
    if (this.isDisposed || !this.isVisible || document.hidden || !this.activeOnHome) return;
    const scroll = this.scrollRef.current;
    const lensActive = scroll.heroExit < 0.96 || this.revealStartMs === null;
    const droneActive = scroll.droneFocus > 0.03;
    if ((lensActive || droneActive) && !this.rafId) {
      this.lastFrameMs = performance.now();
      this.startLoop();
    }
  }

  private sleep(): void {
    this.stopLoop();
    this.renderer.clear();
  }

  private readonly handleContextLost = (event: Event) => {
    event.preventDefault();
    this.stopLoop();
    this.onContextLost();
  };

  setVisible(visible: boolean): void {
    this.isVisible = visible;
    if (visible && !this.isDisposed) this.wake();
    else if (!visible) this.stopLoop();
  }

  resize(width: number, height: number): void {
    if (width <= 0 || height <= 0 || this.isDisposed) return;
    const dprCap = width < 768 ? 1.0 : 1.1;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    this.wake();
  }

  private startLoop(): void {
    if (this.rafId || this.isDisposed) return;
    const renderFrame = () => {
      if (this.isDisposed || !this.isVisible || document.hidden || !this.activeOnHome) {
        this.rafId = 0;
        if (!this.activeOnHome) this.renderer.clear();
        return;
      }

      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameMs) * 0.001));
      this.lastFrameMs = now;
      const elapsed = (now - this.startTime) * 0.001;
      const reduced = this.reducedMotion;
      const scroll = this.scrollRef.current;
      const pointer = this.pointerRef.current;

      let heroOpen = 0;
      let revealElapsed = 0;
      if (reduced) {
        heroOpen = 1;
        revealElapsed = 3;
      } else if (this.revealStartMs !== null) {
        revealElapsed = (now - this.revealStartMs) * 0.001;
        const linear = Math.min(1, Math.max(0, revealElapsed / 0.85));
        heroOpen = 1 - Math.pow(1 - linear, 3);
      }

      if (!this.revealNotified && heroOpen >= 0.72) {
        this.revealNotified = true;
        this.onRevealFinished();
      }

      const anyActive3D =
        this.revealStartMs === null ||
        heroOpen < 0.99 ||
        scroll.heroExit < 0.96 ||
        scroll.droneFocus > 0.03;

      if (!anyActive3D) {
        this.sleep();
        return;
      }

      const zoomOutProgress =
        this.revealStartMs === null
          ? 0
          : Math.min(1, Math.max(0, (revealElapsed - 0.45) / 0.58));
      const scrollCutFade = Math.max(0, 1 - scroll.heroExit * 2.2);
      const lensFade =
        this.revealStartMs === null
          ? 1
          : Math.min(1, Math.max(0, 1 - (revealElapsed - 0.6) / 0.42)) * scrollCutFade;

      this.lens.update({
        openness: heroOpen + scroll.heroExit * 0.08,
        fadeAlpha: reduced ? 0 : lensFade,
        zoomOutProgress,
        pointerX: reduced ? 0 : pointer.x,
        pointerY: reduced ? 0 : pointer.y,
        time: elapsed,
        dt,
        aspect: this.camera.aspect,
        visibleOnRoute: this.activeOnHome,
      });

      this.drone.update({
        droneFocus: scroll.droneFocus,
        droneStep: scroll.droneStep,
        heroOpenProgress: heroOpen,
        heroExit: scroll.heroExit,
        pointerX: reduced ? 0 : pointer.x,
        pointerY: reduced ? 0 : pointer.y,
        time: elapsed,
        dt,
        aspect: this.camera.aspect,
        visibleOnRoute: this.activeOnHome,
      });

      if (!reduced) {
        this.bokehPoints.rotation.y = elapsed * 0.015 + pointer.x * 0.06;
      }

      this.renderer.render(this.scene, this.camera);
      this.rafId = window.requestAnimationFrame(renderFrame);
    };
    this.rafId = window.requestAnimationFrame(renderFrame);
  }

  private stopLoop(): void {
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  dispose(): void {
    this.isDisposed = true;
    this.stopLoop();
    this.reducedMotionMql.removeEventListener('change', this.handleReducedMotionChange);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.handleContextLost);
    this.drone.dispose();
    this.envMap.dispose();

    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const mat of mats) mat?.dispose();
      }
    });
    this.renderer.dispose();
  }
}
