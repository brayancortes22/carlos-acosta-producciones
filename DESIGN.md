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
2. **Preloader + Apertura Transitoria de Lente 3D (`StudioPreloaderOverlay` + `LensAssembly`):** Cortina con el logotipo oficial hasta completar la carga inicial, seguida de una apertura rápida de 9 hojas del diafragma (~1.2 s) que avanza y se desvanece por completo para dejar el Hero limpio y legible.
3. **Dron Guía en Vuelo (`DroneGuideRig` + `DroneStationStage`):** En escritorio (`1440px`), el dron vuela por delante de escenarios visuales temáticos alternados para evitar huecos vacíos; en móvil (`390px`), acompaña todo el scroll desde una cabina superior radar `sticky`.
4. **Esfera 3D Fibonacci y Lightbox Técnico (`/catalogo` — `PhotoSphere3D` + `PortfolioLightbox`):** Vista alternable entre Cuadrícula y Esfera 3D interactiva 360° con origen compartido `0×0`, titular central contrarrotado, atenuación por profundidad (`rgba(4,6,10,d)`) y panel modal dividido con ficha técnica WebP/MP4.
5. **Retrato Multicapa Nano Banana (`/quienes-somos` — `FounderZDepthSection`):** Composición parallax de profundidad separando `aerial-night-plate.webp` (Capa 0) y `carlos-drone-cutout.webp` (Capa 1), respetando `prefers-reduced-motion`.
