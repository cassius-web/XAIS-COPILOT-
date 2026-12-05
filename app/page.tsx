const capabilities = [
  ["Repository integration", "Pending", "GitHub account and repository access"],
  ["Code analysis", "Pending", "Repository-aware file and symbol inspection"],
  ["Coding agent", "Pending", "Plans, edits, tests, and verified results"],
  ["Git operations", "Pending", "Branches, commits, and pull requests"],
];

export default function Home() {
  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
      <header style={{ marginBottom: 32 }}>
        <p style={{ color: "#73b7ff", letterSpacing: "0.12em", fontSize: 12, fontWeight: 700 }}>
          CASSIUS TECHNOLOGY
        </p>
        <h1 style={{ fontSize: "clamp(34px, 7vw, 72px)", margin: "8px 0" }}>CASSIUS COPILOT</h1>
        <p style={{ color: "#9babc2", maxWidth: 680, lineHeight: 1.7 }}>
          Autonomous repository development with explicit verification and GitHub integration.
        </p>
      </header>

      <section style={{ display: "grid", gap: 12 }} aria-label="Implementation status">
        {capabilities.map(([name, status, description]) => (
          <article key={name} style={{ border: "1px solid #263349", background: "#101827", borderRadius: 12, padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
              <strong>{name}</strong>
              <span style={{ color: "#9babc2", fontSize: 13 }}>{status}</span>
            </div>
            <p style={{ color: "#9babc2", marginBottom: 0 }}>{description}</p>
          </article>
        ))}
      </section>

      <p style={{ color: "#9babc2", marginTop: 24, fontSize: 13 }}>
        Foundation only: application shell and health endpoint; no AI or GitHub capability is claimed as implemented.
      </p>
    </main>
  );
}
