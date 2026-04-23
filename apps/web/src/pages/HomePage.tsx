export default function HomePage() {
  return (
    <main className="container">
      <h1>OpsCanvas Lite</h1>
      <p>AI-assisted issue triage platform</p>

      <section style={{ marginTop: '24px' }}>
        <h2>What works now</h2>
        <ul>
          <li>React frontend is running</li>
          <li>Fastify API is running</li>
          <li>Worker app is running</li>
          <li>Ticket list route exists</li>
          <li>Create ticket route exists</li>
        </ul>
      </section>

      <section style={{ marginTop: '24px' }}>
        <h2>Next steps</h2>
        <p>Next we will connect tickets to a real database.</p>
      </section>
    </main>
  );
}