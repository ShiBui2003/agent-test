export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-20 bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-accent-text uppercase">
            What we do
          </p>
          <h2
            id="features-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Focused craft from first sketch to launch
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Every engagement stays lean, transparent, and rooted in measurable
            outcomes.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          <article className="flex flex-col rounded-2xl border border-surface-border bg-background p-7 shadow-xs transition-colors hover:border-accent-soft-border">
            <div
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-soft-border bg-accent-soft text-accent-text"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </div>
            <h3 className="mt-5 text-lg font-semibold text-foreground">
              Thoughtful Interface Design
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Clear hierarchy, generous spacing, and reusable component systems
              that feel effortless on phones, tablets, and desktops alike.
            </p>
          </article>

          <article className="flex flex-col rounded-2xl border border-surface-border bg-background p-7 shadow-xs transition-colors hover:border-accent-soft-border">
            <div
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-soft-border bg-accent-soft text-accent-text"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
              </svg>
            </div>
            <h3 className="mt-5 text-lg font-semibold text-foreground">
              Fast, Resilient Engineering
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Clean semantic HTML, lightweight bundles, and modern web standards
              so your site loads quickly and stays simple to maintain.
            </p>
          </article>

          <article className="flex flex-col rounded-2xl border border-surface-border bg-background p-7 shadow-xs transition-colors hover:border-accent-soft-border">
            <div
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-soft-border bg-accent-soft text-accent-text"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <h3 className="mt-5 text-lg font-semibold text-foreground">
              Accessible by Default
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Strong color contrast, keyboard-friendly navigation, and readable
              typography built into every screen from the start.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
