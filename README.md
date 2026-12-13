# Carlos Acosta Producciones — Estudio Web 3D, CMS y Agenda

Plataforma audiovisual integral para **Carlos Acosta Producciones (`C.A PRODUCCIONES`)** diseñada para mostrar producciones de drones FPV/cinema, fotografía profesional, publicidad, eventos y marketing digital, con CMS integrado, compresión automática a formatos web livianos y agenda anti-choques.

## Arquitectura y Reglas de Producción
- **Mockup & Prototipo Interactivo en FigCraft (`carlos-acosta-redesign-mockup.figcraft` + `docs/mockups/`):** Sistema completo de **5 páginas**, **756 nodos**, **11 variables de color (*Midnight Sapphire*)**, **Auto Layout integral** y **11 Component Sets / Componentes con variantes animadas (`Smart Animate`, `afterDelay`, `slideIn`)** verificados con `design.audit` (`high: 0, medium: 0`):
  - `01 · Design System & Variantes` ([design-system.png](./docs/mockups/design-system.png)): Tokens, tipografía `Montserrat` + `Inter` (5 escalas), `Button` (Primary/Hover/Secondary/Outline), `NavItem`, `StationTab`, `FilterChip`, `Badge`, `MethodPillar`, `PricingCard` (COP / Cotizar), `PortfolioCard` (WebP / MP4), `GearItem`, `CuratorialAccess` y `TimeSlot` (Default / Active / Occupied).
  - `02 · Carga, Menús y Modales (Flujos)` ([states-flows.png](./docs/mockups/states-flows.png)): `Preloader 18% -> 100%` (`afterDelay` Smart Animate), `Navbar Hero Transparente vs Scroll Sólido`, `Mobile Menu Drawer 390px` y `PortfolioLightbox Split 8/4`.
  - `03 · Home Desktop 1440px (Secciones)` ([home-desktop-1440.png](./docs/mockups/home-desktop-1440.png)): 7 secciones independientes (`Navbar`, `Hero + Visor 3D`, `Marquee`, `Tour Guiado 3D` con **las 5 estaciones `CAM 01..05`**, `Arsenal Técnico 4-col`, `Accesos Curatoriales` y `Footer 5 columnas + Aviso UAEAC`).
  - `04 · Subpáginas y CMS (Desktop)` ([subpages-desktop-1440.png](./docs/mockups/subpages-desktop-1440.png)): `/catalogo` (`Cuadrícula` <-> `Esfera 3D Fibonacci` interactiva), `/quienes-somos` (`FASE 01..03`), `/agendar` (**5 servicios COP / Cotizar** + agenda completa con franjas horarias y Ley 1581 sin premarcar), `/privacidad` & `/terminos`, y `/admin` (*Hard Route Gating* + workspace CMS WebP/MP4).
  - `05 · Móvil 390px Completo (Secciones)` ([mobile-390-complete.png](./docs/mockups/mobile-390-complete.png)): 9 pantallas móviles completas desde Preloader y Menú Drawer hasta Radar Sticky 5 estaciones, Catálogo, Agenda y Footer.
- **Frontend (`React 19 + TypeScript + Vite + Tailwind CSS v4 + Three.js`):** Escena 3D de contexto único con apertura transitoria del lente 3D (~1.2 s con desvanecimiento completo tras abrir), auto-pausa WebGL fuera del Hero/Tour, DPR adaptativo (`<=1.25`), caché geométrica anti-reflow en `useScrollStage`, lazy-loading por ruta, `DroneStationStage` con utilería WebP transparente y cabina radar `sticky` en móvil, catálogo en esfera 3D Fibonacci, retrato Nano Banana multi-capa sin re-renders y panel `/admin` protegido mediante *Hard Route Gating*.
- **Backend (`Node 24 + Express + SQLite nativo + Sharp + FFmpeg`):**
  - Transcodificación automática al subir desde `/admin`: imágenes pesadas -> `.webp` (`<=1600px`), videos pesados -> `.mp4` H.264 `faststart` (`<=1080p`) + póster `.webp`, eliminando los temporales originales pesados de forma inmediata.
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
