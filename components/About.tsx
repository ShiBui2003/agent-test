export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-surface-border bg-background py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-accent-text uppercase">
              About Northwind Studio
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Small team, steady standards
            </h2>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-muted lg:col-span-7 lg:text-lg">
            <p>
              Northwind Studio is an independent design and engineering partner
              based in Portland. We help early-stage companies and focused
              product teams turn complex ideas into clear, durable web
              experiences.
            </p>
            <p>
              Instead of bloated retainers or sprawling handoffs, we work in
              short, collaborative cycles—shipping real pages early, keeping
              copy honest, and leaving behind codebases your team is glad to
              own.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
