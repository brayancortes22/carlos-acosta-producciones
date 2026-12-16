import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { createStudioApp, type StudioAppHandle } from '../src/app.js';

const execFileAsync = promisify(execFile);

function futureIsoDate(daysAhead: number): string {
  const d = new Date(Date.now() + daysAhead * 86_400_000);
  return d.toISOString().slice(0, 10);
}

describe('Carlos Acosta Producciones API & Media Pipeline', () => {
  let tempRoot: string;
  let studio: StudioAppHandle;
  let server: http.Server;
  let baseUrl: string;
  let adminCookie = '';

  before(async () => {
    tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'ca-studio-test-'));
    studio = createStudioApp({
      nodeEnv: 'test',
      port: 0,
      dataDir: path.join(tempRoot, 'data'),
      uploadsDir: path.join(tempRoot, 'uploads'),
      adminInitialPassword: 'TestPassword2026!',
      jwtSecret: 'test-jwt-secret-must-be-long-enough-32',
      cookieSecure: false,
    });

    await new Promise<void>((resolve) => {
      server = studio.app.listen(0, '127.0.0.1', () => resolve());
    });
    const addr = server.address();
    assert.ok(addr && typeof addr === 'object');
    baseUrl = `http://127.0.0.1:${addr.port}`;
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    studio.close();
    await fs.rm(tempRoot, { recursive: true, force: true });
  });

  it('bloquea rutas CMS sin autenticación y rechaza escáneres WAF', async () => {
    const cmsRes = await fetch(`${baseUrl}/api/cms/services`);
    assert.equal(cmsRes.status, 401);

    const scannerRes = await fetch(`${baseUrl}/api/site`, {
      headers: { 'User-Agent': 'sqlmap/1.7' },
    });
    assert.equal(scannerRes.status, 403);
  });

  it('rechaza bots en el campo honeypot y exige consentimiento Ley 1581', async () => {
    const targetDate = futureIsoDate(5);
    const botRes = await fetch(`${baseUrl}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clientName: 'Bot Prueba',
        clientEmail: 'bot@example.com',
        clientPhone: '+573001112233',
        serviceSlug: 'filmacion-drones',
        eventDate: targetDate,
        timeSlot: 'manana',
        locationCity: 'Bogotá',
        consentAccepted: true,
        website_url: 'https://spam-link.example',
      }),
    });
    assert.equal(botRes.status, 400);

    const noConsentRes = await fetch(`${baseUrl}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clientName: 'Cliente Real',
        clientEmail: 'cliente@example.com',
        clientPhone: '+573001112233',
        serviceSlug: 'filmacion-drones',
        eventDate: targetDate,
        timeSlot: 'manana',
        locationCity: 'Medellín',
        consentAccepted: false,
      }),
    });
    assert.equal(noConsentRes.status, 400);
  });

  it('previene doble reserva en el mismo día y franja horaria', async () => {
    const targetDate = futureIsoDate(7);
    const payload = {
      clientName: 'Laura Gómez',
      clientEmail: 'laura@empresa.co',
      clientPhone: '+573154445566',
      companyName: 'Constructora Norte',
      serviceSlug: 'filmacion-drones',
      eventDate: targetDate,
      timeSlot: 'tarde',
      locationCity: 'Bogotá',
      consentAccepted: true,
    };

    const first = await fetch(`${baseUrl}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    assert.equal(first.status, 201);

    const availability = await fetch(`${baseUrl}/api/appointments/availability?date=${targetDate}`);
    const availJson = (await availability.json()) as { occupiedSlots: string[] };
    assert.ok(availJson.occupiedSlots.includes('tarde'));

    const duplicate = await fetch(`${baseUrl}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    assert.equal(duplicate.status, 409);

    const jornadaOverlap = await fetch(`${baseUrl}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, timeSlot: 'jornada' }),
    });
    assert.equal(jornadaOverlap.status, 409);
  });

  it('autentica admin, oculta o muestra costos dinámicos y transcodifica PNG a WebP y video a MP4', async () => {
    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'acostamedinacarloseduardo@gmail.com',
        password: 'TestPassword2026!',
      }),
    });
    assert.equal(loginRes.status, 200);
    const loginJson = (await loginRes.json()) as { user: { email: string }; token?: string };
    assert.ok(loginJson.token && loginJson.token.length > 20);
    const setCookie = loginRes.headers.get('set-cookie');
    assert.ok(setCookie && setCookie.includes('ca_studio_token='));
    adminCookie = setCookie.split(';')[0] ?? '';

    const bearerMeRes = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${loginJson.token}` },
    });
    const bearerMeJson = (await bearerMeRes.json()) as {
      authenticated: boolean;
      user: { email: string } | null;
    };
    assert.equal(bearerMeJson.authenticated, true);
    assert.equal(bearerMeJson.user?.email, 'acostamedinacarloseduardo@gmail.com');

    const adminServicesRes = await fetch(`${baseUrl}/api/cms/services`, {
      headers: { Cookie: adminCookie },
    });
    const adminServicesJson = (await adminServicesRes.json()) as {
      services: Array<{ id: number; slug: string; priceCop: number | null; showPrice: boolean }>;
    };
    const droneSvc = adminServicesJson.services.find((s) => s.slug === 'filmacion-drones');
    assert.ok(droneSvc);

    // Ocultar precio públicamente desde CMS
    const hideRes = await fetch(`${baseUrl}/api/cms/services/${droneSvc.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      body: JSON.stringify({ showPrice: false, priceCop: 520000 }),
    });
    assert.equal(hideRes.status, 200);

    const publicSiteRes = await fetch(`${baseUrl}/api/site`);
    const publicSiteJson = (await publicSiteRes.json()) as {
      services: Array<{ slug: string; priceCop: number | null; showPrice: boolean }>;
    };
    const publicDrone = publicSiteJson.services.find((s) => s.slug === 'filmacion-drones');
    assert.equal(publicDrone?.showPrice, false);
    assert.equal(publicDrone?.priceCop, null);

    // Subir PNG real -> convertir a WebP y servirlo
    const pngBuffer = await sharp({
      create: { width: 240, height: 135, channels: 3, background: { r: 12, g: 38, b: 64 } },
    })
      .png()
      .toBuffer();

    const imgForm = new FormData();
    imgForm.append('title', 'Toma Nocturna Drone Test');
    imgForm.append('caption', 'Prueba automatizada Sharp a WebP');
    imgForm.append('category', 'drone');
    imgForm.append('projectGroup', 'hotel-altura-test');
    imgForm.append('clientName', 'Hotel Altura S.A.');
    imgForm.append('packageBundle', 'Paquete Foto + Video + Dron');
    imgForm.append('marketingSummary', 'Cobertura nocturna + pauta en redes sociales.');
    imgForm.append('featured', 'true');
    imgForm.append('media', new Blob([pngBuffer], { type: 'image/png' }), 'test-shot.png');

    const imgUpload = await fetch(`${baseUrl}/api/cms/portfolio`, {
      method: 'POST',
      headers: { Cookie: adminCookie },
      body: imgForm,
    });
    assert.equal(imgUpload.status, 201);
    const imgJson = (await imgUpload.json()) as {
      item: {
        id: number;
        mediaType: string;
        fileUrl: string;
        projectGroup: string | null;
        clientName: string | null;
        packageBundle: string | null;
      };
    };
    assert.equal(imgJson.item.mediaType, 'image');
    assert.equal(imgJson.item.projectGroup, 'hotel-altura-test');
    assert.equal(imgJson.item.clientName, 'Hotel Altura S.A.');
    assert.equal(imgJson.item.packageBundle, 'Paquete Foto + Video + Dron');
    assert.match(imgJson.item.fileUrl, /^\/uploads\/images\/.*\.webp$/);

    const servedWebp = await fetch(`${baseUrl}${imgJson.item.fileUrl}`);
    assert.equal(servedWebp.status, 200);

    // Generar MP4 sintético corto con FFmpeg -> transcodificar a H.264 + poster WebP
    const syntheticMp4Path = path.join(tempRoot, 'sample-clip.mp4');
    await execFileAsync(studio.config.ffmpegPath, [
      '-y',
      '-f',
      'lavfi',
      '-i',
      'color=c=0x0b1a2d:s=320x180:d=0.6',
      '-f',
      'lavfi',
      '-i',
      'anullsrc=channel_layout=stereo:sample_rate=44100',
      '-shortest',
      '-c:v',
      'libx264',
      '-c:a',
      'aac',
      syntheticMp4Path,
    ]);
    const videoBytes = await fs.readFile(syntheticMp4Path);
    const videoForm = new FormData();
    videoForm.append('title', 'Reel FPV Compactado');
    videoForm.append('caption', 'Video H.264 web optimizado');
    videoForm.append('category', 'video');
    videoForm.append('media', new Blob([videoBytes], { type: 'video/mp4' }), 'clip.mp4');

    const vidUpload = await fetch(`${baseUrl}/api/cms/portfolio`, {
      method: 'POST',
      headers: { Cookie: adminCookie },
      body: videoForm,
    });
    assert.equal(vidUpload.status, 201);
    const vidJson = (await vidUpload.json()) as {
      item: { id: number; mediaType: string; fileUrl: string; posterUrl: string | null };
    };
    assert.equal(vidJson.item.mediaType, 'video');
    assert.match(vidJson.item.fileUrl, /^\/uploads\/videos\/.*\.mp4$/);
    assert.ok(vidJson.item.posterUrl && vidJson.item.posterUrl.endsWith('.webp'));

    // Limpieza temporal garantizada en uploads/tmp
    const tmpLeftovers = await fs.readdir(path.join(tempRoot, 'uploads', 'tmp'));
    assert.equal(tmpLeftovers.length, 0);

    // Editar metadatos de portafolio vía PATCH
    const patchPortRes = await fetch(`${baseUrl}/api/cms/portfolio/${imgJson.item.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      body: JSON.stringify({
        title: 'Toma Nocturna Editada',
        packageBundle: 'Combo Elite 2026',
      }),
    });
    assert.equal(patchPortRes.status, 200);
    const patchPortJson = (await patchPortRes.json()) as {
      item: { title: string; packageBundle: string | null };
    };
    assert.equal(patchPortJson.item.title, 'Toma Nocturna Editada');
    assert.equal(patchPortJson.item.packageBundle, 'Combo Elite 2026');

    // Crear y eliminar servicio nuevo en CMS
    const createSvcRes = await fetch(`${baseUrl}/api/cms/services`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      body: JSON.stringify({
        name: 'Recorrido 360 Virtual',
        category: 'fotografia',
        summary: 'Tour virtual interactivo para hoteles y fincas.',
        priceCop: 620000,
        showPrice: true,
        priceLabel: 'Desde',
        deliverables: ['Recorrido en alta definición', 'Enlace para web'],
      }),
    });
    assert.equal(createSvcRes.status, 201);
    const createSvcJson = (await createSvcRes.json()) as { service: { id: number } };
    const delSvcRes = await fetch(`${baseUrl}/api/cms/services/${createSvcJson.service.id}`, {
      method: 'DELETE',
      headers: { Cookie: adminCookie },
    });
    assert.equal(delSvcRes.status, 200);

    // Borrar item de portafolio lo mueve a papelera (404 público)
    const delRes = await fetch(`${baseUrl}/api/cms/portfolio/${imgJson.item.id}`, {
      method: 'DELETE',
      headers: { Cookie: adminCookie },
    });
    assert.equal(delRes.status, 200);
    const missingServed = await fetch(`${baseUrl}${imgJson.item.fileUrl}`);
    assert.equal(missingServed.status, 404);

    // Papelera contiene el item eliminado y permite restaurarlo
    const trashRes = await fetch(`${baseUrl}/api/cms/portfolio/trash`, {
      headers: { Cookie: adminCookie },
    });
    assert.equal(trashRes.status, 200);
    const trashJson = (await trashRes.json()) as { items: Array<{ id: number }> };
    assert.ok(trashJson.items.some((x) => x.id === imgJson.item.id));

    const restoreRes = await fetch(`${baseUrl}/api/cms/portfolio/${imgJson.item.id}/restore`, {
      method: 'POST',
      headers: { Cookie: adminCookie },
    });
    assert.equal(restoreRes.status, 200);
    const restoredServed = await fetch(`${baseUrl}${imgJson.item.fileUrl}`);
    assert.equal(restoredServed.status, 200);

    // Purge definitivo tras volver a enviar a papelera
    await fetch(`${baseUrl}/api/cms/portfolio/${imgJson.item.id}`, {
      method: 'DELETE',
      headers: { Cookie: adminCookie },
    });
    const purgeRes = await fetch(`${baseUrl}/api/cms/portfolio/${imgJson.item.id}/purge`, {
      method: 'DELETE',
      headers: { Cookie: adminCookie },
    });
    assert.equal(purgeRes.status, 200);

    // Reserva ágil de 4 campos (sin correo ni ciudad obligatorios)
    const agileBookingRes = await fetch(`${baseUrl}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': 'IntegrationTest/1.0' },
      body: JSON.stringify({
        clientName: 'Laura Méndez',
        clientPhone: '+57 315 555 8899',
        serviceSlug: 'fotografia-profesional',
        eventDate: futureIsoDate(14),
        timeSlot: 'manana',
        consentAccepted: true,
      }),
    });
    assert.equal(agileBookingRes.status, 201);
    const agileJson = (await agileBookingRes.json()) as {
      appointment: { locationCity: string; clientEmail: string };
    };
    assert.equal(agileJson.appointment.locationCity, 'Por confirmar');
    assert.equal(agileJson.appointment.clientEmail, '');

    // Cuota de volumen y respaldo ZIP descargable
    const storageRes = await fetch(`${baseUrl}/api/cms/storage`, {
      headers: { Cookie: adminCookie },
    });
    assert.equal(storageRes.status, 200);
    const storageJson = (await storageRes.json()) as { quotaMb: number; maxUploadMb: number };
    assert.equal(storageJson.quotaMb, studio.config.volumeQuotaMb);
    assert.equal(storageJson.maxUploadMb, Math.round(studio.config.maxUploadBytes / (1024 * 1024)));

    const backupRes = await fetch(`${baseUrl}/api/cms/backup`, {
      headers: { Cookie: adminCookie },
    });
    assert.equal(backupRes.status, 200);
    assert.match(backupRes.headers.get('content-type') ?? '', /application\/zip/);
    const zipBytes = new Uint8Array(await backupRes.arrayBuffer());
    assert.equal(zipBytes[0], 0x50);
    assert.equal(zipBytes[1], 0x4b);

    // Cambio de contraseña administrador + bloqueo temporal tras 5 fallos
    const changePwRes = await fetch(`${baseUrl}/api/auth/change-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      body: JSON.stringify({
        currentPassword: 'TestPassword2026!',
        newPassword: 'UpdatedPassword!456',
      }),
    });
    assert.equal(changePwRes.status, 200);

    for (let attempt = 1; attempt <= 4; attempt += 1) {
      const failRes = await fetch(`${baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'User-Agent': 'IntegrationTest/1.0' },
        body: JSON.stringify({ email: studio.config.adminEmail, password: 'WrongPassword1!' }),
      });
      assert.equal(failRes.status, 401);
    }
    const lockRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': 'IntegrationTest/1.0' },
      body: JSON.stringify({ email: studio.config.adminEmail, password: 'WrongPassword1!' }),
    });
    assert.equal(lockRes.status, 423);
  });
});
