export default function CallToAction() {
  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="scroll-mt-20 bg-cta-bg py-16 text-cta-foreground sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2
              id="cta-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl"
            >
              Ready to build something clear and lasting?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-cta-muted">
              Tell us about your timeline and goals. We reply within one
              business day with straightforward next steps.
            </p>
          </div>

          <a
            href="mailto:hello@northwind.studio"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-teal-900 shadow-sm transition-colors hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
          >
            hello@northwind.studio
          </a>
        </div>
      </div>
    </section>
  );
}
