import { Gauge, ShieldCheck, Zap } from "lucide-react";

import { PRESETS, type Preset } from "@/lib/password";

const ICONS = {
  easy: Zap,
  strong: Gauge,
  maximum: ShieldCheck,
} as const;

interface Props {
  activeId: Preset["id"] | null;
  onSelect: (preset: Preset) => void;
}

export function Presets({ activeId, onSelect }: Props) {
  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold tracking-[0.2em] text-muted-foreground">PRESETS</h3>
      <div className="grid gap-3 sm:grid-cols-3">
        {PRESETS.map((preset) => {
          const Icon = ICONS[preset.id];
          const active = activeId === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelect(preset)}
              aria-pressed={active}
              className={`rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-0.5 ${
                active
                  ? "border-primary/60 bg-primary/10 shadow-[var(--shadow-glow)]"
                  : "border-hairline bg-background/40 hover:bg-accent/40"
              }`}
            >
              <span className="flex items-center gap-2">
                <Icon
                  className={`h-4 w-4 ${active ? "text-primary" : "text-muted-foreground"}`}
                  aria-hidden="true"
                />
                <span className="font-display text-sm font-bold tracking-[0.16em] text-foreground">
                  {preset.name}
                </span>
                {active ? <span className="sr-only">(selected)</span> : null}
              </span>
              <span className="mt-2 block text-xs text-muted-foreground">{preset.blurb}</span>
              <span className="mt-1 block font-mono text-xs text-muted-foreground">
                {preset.options.length} chars
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
