export default function HomePage() {
  return (
    <main className="container">
      <h1>OpsCanvas Lite</h1>
      <p>AI-assisted issue triage platform</p>

      <section style={{ marginTop: '24px' }}>
        <h2>Current status</h2>
        <ul>
          <li>Frontend is running</li>
          <li>API is running</li>
          <li>Worker is running</li>
        </ul>
      </section>
    </main>
  );
}