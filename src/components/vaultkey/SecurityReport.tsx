import { AlertTriangle, Check, Info, ShieldCheck, X } from "lucide-react";
import { useMemo } from "react";

import { analyzeSecret, type WarningLevel } from "@/lib/analysis";

const LEVEL_STYLES: Record<WarningLevel, { text: string; border: string; Icon: typeof Info }> = {
  info: { text: "text-muted-foreground", border: "border-hairline", Icon: Info },
  warn: { text: "text-fair", border: "border-fair/40", Icon: AlertTriangle },
  danger: { text: "text-weak", border: "border-weak/40", Icon: AlertTriangle },
};

export function SecurityReport({ secret }: { secret: string }) {
  // Analysis is derived in-memory on every change; nothing is persisted.
  const report = useMemo(() => analyzeSecret(secret), [secret]);

  return (
    <section
      aria-labelledby="security-report-heading"
      className="rounded-2xl border border-hairline bg-background/40 p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h3
          id="security-report-heading"
          className="text-xs font-semibold tracking-[0.2em] text-muted-foreground"
        >
          SECURITY REPORT
        </h3>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-strong" aria-hidden="true" />
          Local analysis
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-hairline bg-surface px-3 py-2.5">
          <dt className="text-xs text-muted-foreground">Entropy</dt>
          <dd className="font-mono text-base text-foreground">{report.strength.entropyBits} bits</dd>
        </div>
        <div className="rounded-xl border border-hairline bg-surface px-3 py-2.5">
          <dt className="text-xs text-muted-foreground">Rating</dt>
          <dd className={`font-display text-base font-bold ${report.strength.tokenClass}`}>
            {report.strength.label}
          </dd>
        </div>
        <div className="rounded-xl border border-hairline bg-surface px-3 py-2.5">
          <dt className="text-xs text-muted-foreground">Length</dt>
          <dd className="font-mono text-base text-foreground">{report.length}</dd>
        </div>
        <div className="rounded-xl border border-hairline bg-surface px-3 py-2.5">
          <dt className="text-xs text-muted-foreground">Unique chars</dt>
          <dd className="font-mono text-base text-foreground">{report.uniqueChars}</dd>
        </div>
      </dl>

      <h4 className="mt-5 text-xs font-semibold tracking-[0.2em] text-muted-foreground">
        CHARACTER COVERAGE
      </h4>
      <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {report.coverage.map((item) => (
          <li
            key={item.key}
            className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${
              item.present ? "border-strong/40 bg-strong/10" : "border-hairline bg-surface"
            }`}
          >
            {item.present ? (
              <Check className="h-4 w-4 shrink-0 text-strong" aria-hidden="true" />
            ) : (
              <X className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            )}
            <span className="min-w-0">
              <span className="block truncate text-sm text-foreground">{item.label}</span>
              <span className="block font-mono text-xs text-muted-foreground">
                {item.present ? `${item.count}×` : "none"} · {item.hint}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <h4 className="mt-5 text-xs font-semibold tracking-[0.2em] text-muted-foreground">
        PATTERN CHECKS
      </h4>
      <ul className="mt-3 space-y-2" aria-live="polite">
        {report.warnings.length === 0 ? (
          <li className="flex items-start gap-2 rounded-xl border border-strong/40 bg-strong/10 px-3 py-2.5 text-sm text-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-strong" aria-hidden="true" />
            <span className="min-w-0">
              No obvious repeats, sequences or keyboard patterns detected.
            </span>
          </li>
        ) : (
          report.warnings.map((warning) => {
            const style = LEVEL_STYLES[warning.level];
            return (
              <li
                key={warning.id}
                className={`flex items-start gap-2 rounded-xl border bg-surface px-3 py-2.5 text-sm ${style.border}`}
              >
                <style.Icon className={`mt-0.5 h-4 w-4 shrink-0 ${style.text}`} aria-hidden="true" />
                <span className="min-w-0 text-foreground">{warning.message}</span>
              </li>
            );
          })
        )}
      </ul>

      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        This report is computed in your browser from the value currently on screen. Nothing is logged,
        stored or sent anywhere.
      </p>
    </section>
  );
}
