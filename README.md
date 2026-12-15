# Carlos Acosta Producciones — Estudio Web 3D, CMS y Agenda

Plataforma audiovisual integral para **Carlos Acosta Producciones (`C.A PRODUCCIONES`)** diseñada para mostrar producciones de drones FPV/cinema, fotografía profesional, publicidad, eventos y marketing digital, con CMS integrado, compresión automática a formatos web livianos y agenda anti-choques.

## Arquitectura y Reglas de Producción
- **Flujo Design-First & Prototipo Interactivo Completo en FigCraft ([`carlos-acosta-redesign-mockup.figcraft`](./carlos-acosta-redesign-mockup.figcraft) + [`docs/mockups/`](./docs/mockups/)):** Sistema organizado bajo estándares de la industria en **8 páginas**, **1,557 nodos**, **11 variables de color (*Midnight Sapphire*)**, **Auto Layout integral** y **13 Component Sets / Componentes interactivos** (`Smart Animate`, `afterDelay`, `openOverlay`, `slideIn`), auditado con `design.audit` (`high: 0, low: 0`, `score: 98.0` con escala tipográfica estricta de 7 tamaños `12/14/16/20/24/32/48 px`):
  - `00 · Cover & Mapa del Prototipo` ([cover-map.png](./docs/mockups/cover-map.png)): Directorio interactivo del proyecto con navegación directa a todas las vistas, especificaciones y flujos.
  - `01 · Design System & Variantes` ([design-system.png](./docs/mockups/design-system.png)): Tokens, tipografía `Montserrat` + `Inter`, 11 componentes base (`Button`, `NavItem`, `StationTab`, `FilterChip`, `Badge`, `MethodPillar`, `PricingCard`, `PortfolioCard`, `GearItem`, `CuratorialAccess`, `TimeSlot`) + 2 rigs vectoriales animados (`Motion/CameraAperture` `Closed|Open` y `Motion/Drone3DRig` `HeroHover|BankRight|BankLeft`).
  - `02 · Presentación Desktop 1440px (Conectado)` ([desktop-connected-1440.png](./docs/mockups/desktop-connected-1440.png) · [prototype-desktop.html](./docs/mockups/prototype-desktop.html)): Flujo completo de **17 pantallas conectadas** desde Preloader 18% ➔ Apertura de Lente + Entrada del Dron (`afterDelay` + `Smart Animate`) ➔ Home Completo con las **5 estaciones interactivas del Dron (`CAM 01..05`)** ➔ `/catalogo` (`Cuadrícula` <-> `Esfera 3D` + Overlay Lightbox 8/4) ➔ `/quienes-somos` (`FASE 01..03`) ➔ `/agendar` (**5 tarifas COP / Cotizar** + formulario + Confirmación `#CAP-2026-841` & WhatsApp) ➔ `/privacidad` & `/terminos` ➔ `/admin` (*Hard Route Gating* + CMS WebP/MP4).
  - `03 · Presentación Móvil 390px (Conectado)` ([mobile-connected-390.png](./docs/mockups/mobile-connected-390.png) · [prototype-mobile.html](./docs/mockups/prototype-mobile.html)): Flujo móvil completo de **11 pantallas conectadas** con Preloader, Apertura Lente f/1.4 + Dron 3D, Home, Radar Sticky 5 Estaciones, Menú Drawer deslizable (overlay), Catálogo + Lightbox móvil, Quiénes Somos, Tarifas COP + Agenda + Confirmación WhatsApp y Portal CMS & Legal Ley 1581.
  - `04`–`07` · *Specs Modales & Estados* ([states-flows.png](./docs/mockups/states-flows.png)), *Specs Home Secciones 1440px* ([home-desktop-1440.png](./docs/mockups/home-desktop-1440.png)), *Specs Subpáginas & CMS* ([subpages-desktop-1440.png](./docs/mockups/subpages-desktop-1440.png)) y *Specs Móvil 390px* ([mobile-390-complete.png](./docs/mockups/mobile-390-complete.png)).
- **Frontend (`React 19 + TypeScript + Vite + Tailwind CSS v4 + Three.js`):**
  - **Hero 3D Cinematográfico (`HeroLensSection`, `DroneGuideRig`, `CinemaStageScene`):** Dron cinema modelado en Blender (`cinema-drone.glb`) con materiales PBR de fibra de carbono, titanio y óptica zafiro bajo iluminación `RoomEnvironment`, acompañado de fondo en video aéreo nocturno (`footer-aerial-loop.mp4`), utilería unificada (cámara, claqueta y lente) y parallax multicapa reactivo al puntero/scroll (`useHeroParallaxVars`) sin ruido de etiquetas decorativas.
  - **`/quienes-somos` (Experiencia "Laptop Dive", Lanyard con Física y Flujo Ilustrado 2D):** Escena inmersiva en Midnight Sapphire con wordmark detrás del recorte de Carlos Acosta, credencial física arrastrable con resorte amortiguado (`useLanyardSpring`), transición al portátil que muestra sus **3 fases reales de producción** y sección narrativa *"Conoce cómo trabajamos"* (`Workflow2DStorySection`) con animaciones SVG 2D en scroll (tomas foto/dron *pra-pra*, gradación de color y recorte en línea de tiempo, y entrega en Laptop/iPad).
  - **Footer Cinematográfico Anamórfico (`Footer`, `FooterAnamorphicStage`) & Pantalla 404 con Drones:** Pie de página arquitectónico con spotlight interactivo ligado al cursor, destello horizontal de lente anamórfico, video en viñeta sutil y wordmark monumental inferior, junto con la ruta `*` animada (`NotFoundPage`).
  - **`/catalogo` (Álbum Virtual & Tarjetas por Paquetes de Cliente):** Experiencia dual que alterna al instante entre el álbum interactivo tipo libro físico (`PhotoAlbum3D`, *"Ver álbum completo"*, soporte de trackpad en portátil, esquina arrastrable, swipe táctil en celular y selector numérico de niveles) y la vista en tarjetas (`PortfolioGallery`) para explorar todas las piezas de un solo vistazo, con paquetes agrupados (`projectGroup`, `clientName`, `packageBundle`, `marketingSummary`) y tarifas COP dinámicas.
  - **`/agendar` (Calculadora 3D Interactiva de Presupuesto + Reserva):** Configurador dinámico en COP conectado a los servicios reales del CMS (`BudgetCalculatorInteractive`) con selección múltiple y descuento automático del **10% Combo** que prellena el formulario de agendamiento con protección anti-choques y Honeypot.
  - **Carga de Vistas con Logo de Marca (`StudioLogoLoader`):** Pantallas diferidas (`Suspense`) y verificación de sesión administrativa muestran un anillo de enfoque animado con el logo de Carlos Acosta Producciones (`/assets/logo-carlos-acosta.webp`).
  - **Rendimiento WebGL 3D & Video (`CinemaStageCanvas`, `CinemaStageScene`):** Ocultación del framebuffer WebGL fuera de `/`, pausa automática del parallax de puntero fuera del inicio, DPR acotado (`<=1.1`), geometrías optimizadas y decodificación diferida en tarjetas/álbum.
  - **Consola CMS Creadora (`/admin`):** Protegida mediante *Hard Route Gating*, con tablero de métricas de compresión, CRUD completo en vivo (**mostrar, subir, editar metadatos/paquetes, crear/editar/eliminar servicios y precios COP, y eliminar piezas**), zona drag-and-drop con vista previa (`MediaDropzonePreview`) y nueva pestaña **Optimizador Masivo WebP** (`BulkWebpOptimizer`) para convertir lotes completos de fotos en el navegador, descargar `.zip` o guardar directo en carpetas locales de Google Drive / OneDrive.
- **Backend (`Node 24 + Express + SQLite nativo + Sharp + FFmpeg`):**
  - Tabla `portfolio_items` extendida de forma retrocompatible con agrupación de paquetes por cliente (`project_group`, `client_name`, `package_bundle`, `marketing_summary`) y transcodificación automática (imágenes -> `.webp <=1600px`, videos -> `.mp4` H.264 `faststart <=1080p` + póster `.webp`).
  - Agenda transaccional (`BEGIN IMMEDIATE` + índice único en `(event_date, time_slot)` activo) que impide reservas simultáneas o cruzadas con jornada completa.
  - Seguridad y cumplimiento legal: cookie `HttpOnly` firmada JWT (`jose`), contraseñas `scrypt`, Honeypot anti-bots (`400`), bloqueo de escáneres (`403`), rate limiting contextual, validación `zod` y consentimiento obligatorio Ley 1581 de 2012 (Habeas Data Colombia) con rutas `/privacidad` y `/terminos`.

## Ejecución Local
1. Copiar variables de entorno (`.env` ya preconfigurado para desarrollo; cambiar secretos en producción):
   ```bash
   cp .env.example .env
   ```
2. Instalar dependencias y compilar:
   ```bash
   npm install
   npm run lint
   npm run test:backend
   npm run build
   ```
3. Iniciar en desarrollo (Backend `:4000` + Vite `:5173`):
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```

## Despliegue en GitHub Pages, Railway (Docker Full-Stack) y Hostinger VPS KVM 2
1. **Preview Visual Pública en GitHub Pages (`.github/workflows/deploy-pages.yml`):** Cada actualización en `qa` o `production`/`main` compila el frontend (`VITE_BASE_PATH=/<repo>/`) y publica en GitHub Pages con enrutamiento SPA (`404.html` ➔ `index.html`) y rutas relativas resueltas vía `assetUrl()`. Si `vars.VITE_API_BASE_URL` apunta a un backend activo (por ejemplo en Railway), las consultas públicas, reservas y sesión CMS (`/api/auth/login` + `Bearer` cross-origin) consumen la API real en vivo; sin `VITE_API_BASE_URL`, `api/client.ts` carga el catálogo y servicios demostrativos (`staticDemoData.ts`).
2. **Backend + Full-Stack en Railway (`Dockerfile` + Volumen Persistente `/app/storage`):**
   - Usa [`Dockerfile`](./Dockerfile) (`node:24-bookworm-slim` + `ffmpeg`) y [`.dockerignore`](./.dockerignore) sirviendo tanto el frontend compilado en `/` como `/api/*` y `/uploads/*`.
   - Volumen persistente único montado en `/app/storage` con variables `DATA_DIR=/app/storage/data` y `UPLOADS_DIR=/app/storage/uploads` para conservar SQLite (`studio.db`) y multimedia WebP/MP4 entre redespliegues.
   - Variables requeridas en producción: `NODE_ENV=production`, `PORT=4000`, `FFMPEG_PATH=ffmpeg`, `MAX_UPLOAD_MB=350`, `JWT_SECRET` (aleatorio >= 32 bytes), `ADMIN_EMAIL`, `ADMIN_INITIAL_PASSWORD` y `CORS_ORIGIN` (`https://brayancortes22.github.io,<url-railway>`). La configuración de [env.ts](./backend/src/config/env.ts) añade además `RAILWAY_PUBLIC_DOMAIN` y habilita cookies `SameSite=None; Secure` cuando existen orígenes HTTPS externos.
3. **Producción Completa en Hostinger VPS KVM 2 (Ubuntu + Docker + Caddy/Nginx Proxy con HTTPS):** Clonar el repositorio y configurar `.env` con un `JWT_SECRET` seguro (mínimo 32 caracteres aleatorios) y una contraseña administrativa robusta (`ADMIN_INITIAL_PASSWORD`).
4. Levantar el contenedor con persistencia de base de datos SQLite y multimedia optimizada:
   ```bash
   docker compose up -d --build
   ```
5. Los volúmenes `ca_data` y `ca_uploads` ([docker-compose.yml](./docker-compose.yml)) preservan la base de datos y las piezas `.webp`/`.mp4` entre actualizaciones.
6. La interfaz `StorageProvider` (`backend/src/services/storageProvider.ts`) permite migrar el almacenamiento en el futuro a **Cloudflare R2** o S3 Buckets sin cambiar las rutas de subida ni el CMS.
