const TIPS = [
  "Use a unique password for every account.",
  "Prefer long passwords over complicated short ones.",
  "Use a password manager to store them.",
  "Enable multi-factor authentication where available.",
  "Never share your passwords.",
  "Replace compromised passwords immediately.",
];

export function SecurityTips() {
  return (
    <section id="tips" aria-labelledby="tips-heading" className="border-t border-hairline">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <h2
          id="tips-heading"
          className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          SMARTER PASSWORD HABITS
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {TIPS.map((tip, index) => (
            <li
              key={tip}
              className="flex items-start gap-3 rounded-2xl border border-hairline bg-surface p-4"
            >
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-primary/15 font-mono text-xs text-primary">
                {index + 1}
              </span>
              <span className="min-w-0 text-sm leading-relaxed text-foreground">{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
