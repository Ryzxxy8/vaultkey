import { Cpu, Database, Laptop, UserX, UploadCloud } from "lucide-react";

const CARDS = [
  {
    icon: Laptop,
    title: "LOCAL GENERATION",
    body: "Passwords are generated directly in your browser.",
  },
  {
    icon: UploadCloud,
    title: "ZERO UPLOADS",
    body: "Generated passwords are never sent to a server.",
  },
  {
    icon: UserX,
    title: "NO ACCOUNT",
    body: "Start generating immediately without registration.",
  },
  {
    icon: Database,
    title: "NO PASSWORD HISTORY",
    body: "Generated passwords are not persistently stored by VaultKey.",
  },
  {
    icon: Cpu,
    title: "WEB CRYPTO",
    body: "Uses the browser's cryptographically secure random number generator.",
  },
];

export function PrivacySection() {
  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className="border-t border-hairline bg-background/60"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <h2
          id="privacy-heading"
          className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          BUILT FOR PRIVACY.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Your password stays on your device. VaultKey runs entirely in the browser and uses the Web
          Crypto API for randomness — there is no account, no backend password service, and no
          password history.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card) => (
            <article
              key={card.title}
              className="surface-card rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <card.icon className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="mt-4 font-display text-sm font-bold tracking-[0.16em] text-foreground">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
            </article>
          ))}
        </div>

        <div
          className="mt-10 flex flex-col items-stretch gap-3 rounded-2xl border border-hairline bg-surface p-5 sm:flex-row sm:items-center"
          aria-label="Password flow: your device to VaultKey to generated locally"
        >
          {["YOUR DEVICE", "VAULTKEY", "GENERATED LOCALLY"].map((step, index) => (
            <div key={step} className="flex flex-1 items-center gap-3">
              <span className="flex-1 rounded-xl border border-hairline bg-background/50 px-4 py-3 text-center text-xs font-semibold tracking-[0.16em] text-foreground">
                {step}
              </span>
              {index < 2 ? (
                <span className="hidden text-primary sm:block" aria-hidden="true">
                  →
                </span>
              ) : null}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Nothing in this flow leaves your browser. This diagram describes local generation, not
          network encryption.
        </p>
      </div>
    </section>
  );
}
