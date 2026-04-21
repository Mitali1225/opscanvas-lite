import Fastify from 'fastify';

const app = Fastify({
  logger: true
});

// Health check route
app.get('/health', async () => {
  return { status: 'ok' };
});

// Start server
const start = async () => {
  try {
    await app.listen({
      port: 3000,
      host: '0.0.0.0'
    });

    console.log('API running at http://localhost:3000');

  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();