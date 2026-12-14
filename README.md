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
  - Escena 3D de contexto único con apertura transitoria del lente 3D (~1.2 s), auto-pausa WebGL fuera del Hero/Tour, DPR adaptativo (`<=1.25`) y `DroneStationStage` con cabina radar `sticky` en móvil.
  - **`/quienes-somos` (Experiencia "Laptop Dive", Lanyard con Física y Flujo Ilustrado 2D):** Escena inmersiva en Midnight Sapphire con wordmark detrás del recorte de Carlos Acosta, credencial física arrastrable con resorte amortiguado (`useLanyardSpring`), transición al portátil que muestra sus **3 fases reales de producción** y sección narrativa *"Conoce cómo trabajamos"* (`Workflow2DStorySection`) con animaciones SVG 2D en scroll (tomas foto/dron *pra-pra*, gradación de color y recorte en línea de tiempo, y entrega en Laptop/iPad).
  - **`/catalogo` (Álbum 3D Interactivo por Paquetes de Cliente):** Experiencia exclusiva de álbum fotográfico y audiovisual tipo libro físico (`PhotoAlbum3D`) con modo ampliado *"Ver álbum completo"*, soporte de desplazamiento con **trackpad en portátil**, esquina inferior derecha arrastrable, gesto táctil hoja-a-hoja en celular (`useAlbumCornerDrag`), selector numérico de niveles/capítulos y soporte para paquetes agrupados (`projectGroup`, `clientName`, `packageBundle`, `marketingSummary`) con tarifas en COP dinámicas.
  - **Footer Ilustrado en 2D & Pantalla 404 con Drones:** Footer de 5 columnas sobre un paisaje nocturno ilustrado en dibujo animado 2D (`FooterBackdrop2DScene` con montañas, lago ondeante, nubes, aves planeando y dron animando su haz de luz en circuito infinito) y ruta `*` animada (`NotFoundPage`) con escuadrón de drones escaneando URLs inexistentes.
  - **Panel `/admin` protegido mediante *Hard Route Gating*.**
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

## Despliegue en Hostinger VPS KVM 2 (Docker)
1. En el servidor VPS KVM 2 (Ubuntu + Docker + Caddy/Nginx Proxy con HTTPS), clonar el repositorio y configurar `.env` con un `JWT_SECRET` seguro (mínimo 32 caracteres aleatorios) y una contraseña administrativa robusta (`ADMIN_INITIAL_PASSWORD`).
2. Levantar el contenedor con persistencia de base de datos SQLite y multimedia optimizada:
   ```bash
   docker compose up -d --build
   ```
3. Los volúmenes `studio_data` y `studio_uploads` preservan la base de datos y las piezas `.webp`/`.mp4` entre actualizaciones.
4. La interfaz `StorageProvider` (`backend/src/services/storageProvider.ts`) permite migrar el almacenamiento en el futuro a **Cloudflare R2** sin cambiar las rutas de subida ni el CMS.
