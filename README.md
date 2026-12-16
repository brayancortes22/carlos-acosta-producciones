# Carlos Acosta Producciones — Estudio Web 3D, CMS y Agenda

Plataforma audiovisual integral para **Carlos Acosta Producciones (`C.A PRODUCCIONES`)** orientada a mostrar producciones reales con drones 4K, fotografía profesional, comerciales publicitarios, cobertura de eventos y marketing digital, con CMS integrado, compresión automática a formatos web livianos y agenda anti-choques.

## Arquitectura y Estándar Visual
- **Identidad Visual *Hora Azul* & Tipografía Autopublicada:** Paleta base azul nocturno (`#0B121B` / `#131C28`) combinada con acentos cálidos en ámbar tungsteno (`#E09F4B`), azul acero (`#6FAED4`) y verde oliva (`#8EA382`), sobre dos familias tipográficas autopublicadas (`Plus Jakarta Sans Variable` e `Inter Variable` con cifras tabulares `tabular-nums`, sin peticiones externas a Google Fonts).
- **Frontend (`React 19 + TypeScript + Vite + Tailwind CSS v4 + Three.js`):**
  - **Hero Inmediato y Escena 3D Diferida (`HeroLensSection`, `DroneGuideRig`, `CinemaStageCanvas`):** El titular, showreel real, póster optimizado (`aerial-night-mobile.webp`) y acciones principales pintan al instante; Three.js y el modelo `cinema-drone.glb` se cargan de forma diferida solo en `/`, respetando `prefers-reduced-motion`, ahorro de datos (`saveData`) y hardware móvil modesto.
  - **Cinco Especialidades Interactivas (`DroneServicesGuide`, `DroneStationStage`):** Navegación accesible por pestañas con indicador de progreso (`1 de 5`..`5 de 5`), fotogramas y clips reales del portafolio para cada área y acceso directo a tarifas.
  - **Footer Nocturno Ilustrado en 2D (`Footer`, `FooterBackdrop2DScene`, `FooterCompactStrip`):** Paisaje vectorial animado en 2D bajo paleta *Hora Azul* y tungsteno cálido (cordilleras en 3 planos, lago con reflejos deslizantes, luna, nubes, aves, siluetas de pinos, caserío iluminado y dron 2D con haz de luz sobrevolando el valle), con animaciones pausadas fuera de pantalla vía `IntersectionObserver`, reflector reactivo por cursor/scroll, ubicación inferior dedicada en móvil/tablet (`<=1100px`), objetivos táctiles `>=44px` y pie compacto en subrutas.
  - **`/catalogo` (Álbum Virtual & Tarjetas por Proyecto):** Alterna entre el álbum tipo libro físico (`PhotoAlbum3D`, *"Ver álbum completo"*, soporte de trackpad, arrastre en esquina, swipe horizontal y teclado) y vista en tarjetas (`PortfolioGallery`), agrupando fotografía, video y campaña por cliente sin tecnicismos en la vista pública.
  - **`/quienes-somos` (Portátil Activo, Gafete Físico & Flujo Real):** Escena de estudio con portátil iluminado, credencial física arrastrable (`useLanyardSpring`), visor de producciones, bloque de credenciales editables (`años de experiencia`, `registro UAEAC`, `clientes`) y proceso de trabajo en 3 fases con fotografía real de rodaje, edición y entrega.
  - **`/agendar` (Costos, Calculadora & Agenda Ágil):** Grilla equilibrada de tarifas COP, calculadora de combos (`-10%` desde 2 servicios) y formulario ágil de **4 campos obligatorios** (`Nombre`, `WhatsApp`, `Servicio`, `Fecha`) con detalles opcionales plegables, verificación anti-choques y consentimiento explícito Ley 1581 de 2012. Incluye botón flotante permanente de WhatsApp en rutas públicas y pantalla `/404` con drones escaneando.
  - **SEO Técnico y Prerenderizado (`robots.txt`, `sitemap.xml`, `scripts/prerender.mjs`):** Metaetiquetas y `canonical` por ruta hacia el dominio oficial (`carlos-acosta-api-production.up.railway.app`), JSON-LD `ProfessionalService` y HTML estático por ruta en `dist/<ruta>/index.html`, marcando `noindex, nofollow` automáticamente en previews `*.github.io` y en `/admin`.
- **Consola CMS Creadora (`/admin`):**
  - Acceso privado oculto de los menús públicos mediante *Hard Route Gating*, bloqueo temporal tras **5 intentos fallidos** (`423 Locked`), cambio de contraseña y auditoría de acciones.
  - **Portafolio & Carga:** Subida acotada a `120 MB` por defecto (`MAX_UPLOAD_MB` configurable) para proteger el volumen persistente de `500 MB`, barra diferenciada entre subida y compresión en servidor con botón de reintento, vista previa de borradores antes de publicar, confirmación antes de eliminar y **Papelera de 14 días** con restauración.
  - **Agenda, Optimizador & Respaldos:** Vista de **Lista y Calendario mensual** con reprogramación de fecha/franja y enlace directo a WhatsApp; optimizador masivo a WebP en navegador con descarga ZIP garantizada y respaldo descargable `.zip` (`studio.db` consistente vía `VACUUM INTO` + `uploads/`) junto con medidor en vivo de cuota de disco.
- **Backend (`Node 24 + Express + SQLite nativo + Sharp + FFmpeg`):**
  - Servicios modulares (`serviceCatalogService`, `portfolioCatalogService`, `backupService`, `appointmentService`, `authService`), conversión automática de imágenes a `.webp` y videos a `.mp4` H.264 con póster `.webp`, y agenda transaccional `BEGIN IMMEDIATE`.

## Ejecución Local
1. Copiar variables de entorno (`.env` ya preconfigurado para desarrollo; cambiar secretos en producción):
   ```bash
   cp .env.example .env
   ```
2. Instalar dependencias, validar tipos, probar backend y compilar:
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

## Despliegue en Railway (Docker Full-Stack), GitHub Pages y Hostinger VPS
1. **Backend + Frontend Unificado en Railway (`Dockerfile` + Volumen `/app/storage`):**
   - Compila React/Vite + prerenderizado estático y sirve `/`, `/catalogo`, `/quienes-somos`, `/agendar`, `/robots.txt`, `/sitemap.xml`, `/api/*` y `/uploads/*` desde Express (`backend/src/app.ts`).
   - Volumen persistente en `/app/storage` (`DATA_DIR=/app/storage/data`, `UPLOADS_DIR=/app/storage/uploads`, `STORAGE_QUOTA_MB=500`, `MAX_UPLOAD_MB=120`).
2. **Preview Visual en GitHub Pages (`.github/workflows/deploy-pages.yml`):**
   - Compila con `VITE_BASE_PATH=/carlos-acosta-producciones/` y aplica `noindex, nofollow` para evitar contenido duplicado frente al dominio principal de Railway.
3. **Producción en VPS con Docker (`docker-compose.yml`):**
   ```bash
   docker compose up -d --build
   ```
