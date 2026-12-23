export default function Footer() {
  return (
    <footer className="border-t border-surface-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-foreground">
            Northwind Studio
          </p>
          <p className="mt-1 text-sm text-muted">
            Calm digital products designed and built in Portland.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-6 text-sm text-muted">
            <li>
              <a
                href="#features"
                className="rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-surface-border">
        <div className="mx-auto max-w-6xl px-4 py-5 text-sm text-muted sm:px-6 lg:px-8">
          <p>© 2026 Northwind Studio. All rights reserved.</p>
          <p className="mt-1 text-xs text-muted">
            Built and updated via Teams and GitHub Copilot.
          </p>
        </div>
      </div>
    </footer>
  );
}
