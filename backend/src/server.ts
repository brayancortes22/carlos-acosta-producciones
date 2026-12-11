import { createStudioApp } from './app.js';

const { app, config, close } = createStudioApp();

const server = app.listen(config.port, () => {
  console.log(
    `[Carlos Acosta Producciones API] escuchando en http://localhost:${config.port} (${config.nodeEnv})`,
  );
});

const shutdown = () => {
  server.close(() => {
    close();
    process.exit(0);
  });
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
