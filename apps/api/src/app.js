import Fastify from 'fastify';

export function buildApp() {
  const app = Fastify({
    logger: true
  });

  app.get('/health', async () => {
    return { status: 'ok' };
  });

  app.get('/tickets', async () => {
    return {
      tickets: [],
      message: 'Ticket route placeholder'
    };
  });

  return app;
}