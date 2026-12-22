export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-surface-border bg-background/85 backdrop-blur-md">
      <div className="bg-accent px-4 py-2 text-center text-xs font-medium text-accent-foreground sm:text-sm">
        Now booking Q1 2027 product sprints
      </div>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2 rounded-md text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-base"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-6 w-6 shrink-0 text-accent-text"
            fill="none"
          >
            <path
              d="M12 2.5 21 19H3L12 2.5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M12 9.5V19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span>Northwind Studio</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-4 text-sm font-medium text-muted sm:gap-7">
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
    </header>
  );
}
