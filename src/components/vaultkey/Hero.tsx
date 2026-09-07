import { ShieldVisual } from "./ShieldVisual";

export function Hero({ onGenerate }: { onGenerate: () => void }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-hairline hero-glow"
      aria-labelledby="hero-heading"
    >
      <div className="grid-veil pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-20">
        <div className="vk-rise">
          <p className="inline-flex items-center rounded-full border border-hairline bg-surface px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.22em] text-primary">
            SECURE PASSWORD GENERATOR
          </p>
          <h1
            id="hero-heading"
            className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            GENERATE STRONGER PASSWORDS.
            <span className="mt-2 block text-muted-foreground">KEEP THEM PRIVATE.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Cryptographically secure passwords generated locally in your browser.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onGenerate}
              className="cta-surface inline-flex min-h-12 items-center justify-center rounded-xl px-7 text-sm font-semibold tracking-[0.14em] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              GENERATE PASSWORD
            </button>
            <p className="text-sm text-muted-foreground">
              No account. No uploads. No password tracking.
            </p>
          </div>
        </div>

        <div className="vk-rise scale-90 sm:scale-100">
          <ShieldVisual />
        </div>
      </div>
    </section>
  );
}
