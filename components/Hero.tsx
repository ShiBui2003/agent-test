export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-surface-border bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 -z-0 mx-auto h-80 max-w-4xl rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center rounded-full border border-accent-soft-border bg-accent-soft px-3.5 py-1 text-xs font-semibold tracking-wide text-accent-text uppercase">
            Product Engineering Studio
          </p>

          <h1
            id="hero-heading"
            className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Calm software built for teams that ship with confidence
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Northwind Studio designs and engineers fast, accessible websites and
            product interfaces that stay clear as your business grows.
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-base"
            >
              Talk to us
            </a>
          </div>
          <p className="mt-3 text-sm text-muted">
            Reply within 24 hours · No retainer lock-in.
          </p>
        </div>
      </div>
    </section>
  );
}
