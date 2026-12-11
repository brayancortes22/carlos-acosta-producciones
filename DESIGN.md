# DESIGN.md — Carlos Acosta Producciones (`C.A PRODUCCIONES`)

## Identidad Visual (*Cinema Noir & Cyan Flare*)
- **Fondo base (`--bg-canvas`):** `#04060A`
- **Superficies curatoriales (`--bg-surface`):** `#0A101B` / `rgba(14, 21, 35, 0.82)` con bordes finos `rgba(255, 255, 255, 0.08)`
- **Acento óptico principal (`--accent-flare`):** `#38BDF8` (inspirado en el destello azul superior del logotipo oficial)
- **Acento secundario (`--accent-amber`):** `#F59E0B` (evocando luminarias urbanas de cinematografía nocturna)
- **Tipografía:**
  - Titulares (`--font-display`): **Syne**
  - Citas editoriales (`--font-serif`): **Cormorant Garamond**
  - Lectura y formularios (`--font-sans`): **Inter**
  - Datos técnicos, telemetría y precios (`--font-mono`): **JetBrains Mono** (`tabular-nums`)

## Escenografía 3D y Composición Multicapa
1. **Contexto único WebGL (`CinemaStageCanvas`):** Un solo `<canvas>` fijo (`dpr <= 1.75`, `ResizeObserver`, pausa automática con `IntersectionObserver` y `document.hidden`, manejo `webglcontextlost`, fallback estático 2D y `ThreeErrorBoundary`).
2. **Hero Lente Iris 3D (`LensAssembly`):** Objetivo cinematográfico con 9 hojas mecánicas animadas que abren el diafragma sobre la toma nocturna aérea (`aerial-night-plate.webp`).
3. **Dron Guía por Scroll (`DroneGuideRig`):** Dron cinema/cinewhoop articulado con rotores giratorios y gimbal 3-ejes que acompaña las 5 disciplinas del estudio al desplazarse.
4. **Retrato Multicapa Nano Banana (`FounderZDepthSection`):** Composición parallax de profundidad separando `aerial-night-plate.webp` (Capa 0) y `carlos-drone-cutout.webp` (Capa 1), respetando `prefers-reduced-motion`.
