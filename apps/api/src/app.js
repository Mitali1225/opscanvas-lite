import Fastify from 'fastify';
import { ticketRoutes } from './routes/tickets.js';

export function buildApp() {
  const app = Fastify({
    logger: true
  });

  app.get('/health', async () => {
    return { status: 'ok' };
  });

  app.register(ticketRoutes);

  return app;
}