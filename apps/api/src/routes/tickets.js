import { tickets } from '../data/tickets.js';

export async function ticketRoutes(app) {
  app.get('/tickets', async () => {
    return {
      tickets
    };
  });

  app.get('/tickets/:id', async (request, reply) => {
    const { id } = request.params;
    const ticket = tickets.find((item) => item.id === id);

    if (!ticket) {
      return reply.status(404).send({
        message: 'Ticket not found'
      });
    }

    return ticket;
  });

  app.post('/tickets', async (request, reply) => {
    const body = request.body;

    if (!body.title || !body.description) {
      return reply.status(400).send({
        message: 'Title and description are required'
      });
    }

    const newTicket = {
      id: String(tickets.length + 1),
      title: body.title,
      description: body.description,
      status: 'OPEN'
    };

    tickets.push(newTicket);

    return reply.status(201).send(newTicket);
  });
}