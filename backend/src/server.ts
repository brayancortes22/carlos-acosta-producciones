import { createStudioApp } from './app.js';

const { app, config, close } = createStudioApp();

const server = app.listen(config.port, () => {
  console.log(
    `[Carlos Acosta Producciones API] escuchando en http://localhost:${config.port} (${config.nodeEnv})`,
  );
});

// Evita cortes HTTP prematuros al subir y transcodificar videos pesados con FFmpeg
server.requestTimeout = 10 * 60 * 1000;
server.headersTimeout = 65 * 1000;
server.keepAliveTimeout = 60 * 1000;

const shutdown = () => {
  server.close(() => {
    close();
    process.exit(0);
  });
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
