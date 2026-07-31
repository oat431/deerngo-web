const plannedRoutes = [
  "GET /api/v1/scoreboard",
  "GET /api/v1/points/{handle}",
];

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-12 md:px-8">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 text-center">
          <p className="mb-2 text-5xl" aria-hidden="true">
            🦌
          </p>
          <h1 className="text-4xl font-bold text-primary">DEERNGO BOT</h1>
          <p className="mt-2 text-xl text-base-content/70">
            Viewer Contribution Leaderboard
          </p>
        </header>

        <section className="card rounded-xl border border-base-300 bg-base-100 shadow-xl">
          <div className="card-body gap-6 p-6 md:p-8">
            <div>
              <span className="badge badge-success mb-3">Project setup complete</span>
              <h2 className="card-title text-2xl">Frontend scaffold is ready</h2>
              <p className="mt-2 text-base-content/70">
                This Next.js repository is prepared for the Sprint 3 scoreboard
                implementation. Business UI and API integration will be added
                from the PO-created sprint issues.
              </p>
            </div>

            <div className="rounded-lg bg-base-200 p-4">
              <h3 className="font-semibold">Planned API integration</h3>
              <ul className="mt-2 list-inside list-disc text-sm text-base-content/70">
                {plannedRoutes.map((route) => (
                  <li key={route}>
                    <code>{route}</code>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-actions justify-end">
              <a
                className="btn btn-primary"
                href="https://easydonate.app/deerngo0"
                target="_blank"
                rel="noreferrer"
              >
                Support @Deer_NGO →
              </a>
            </div>
          </div>
        </section>

        <footer className="mt-12 border-t border-base-300 py-6 text-center text-sm text-base-content/60">
          🦌 Deerngo Bot — Phase 1 frontend scaffold
        </footer>
      </div>
    </main>
  );
}


