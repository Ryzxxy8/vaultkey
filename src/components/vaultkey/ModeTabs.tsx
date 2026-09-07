import { KeyRound, Type } from "lucide-react";

export type GeneratorMode = "password" | "passphrase";

const MODES: Array<{ key: GeneratorMode; label: string; Icon: typeof KeyRound }> = [
  { key: "password", label: "PASSWORD", Icon: KeyRound },
  { key: "passphrase", label: "PASSPHRASE", Icon: Type },
];

interface Props {
  mode: GeneratorMode;
  onChange: (mode: GeneratorMode) => void;
}

export function ModeTabs({ mode, onChange }: Props) {
  return (
    <div
      role="tablist"
      aria-label="Generation mode"
      className="grid grid-cols-2 gap-1.5 rounded-2xl border border-hairline bg-background/40 p-1.5"
    >
      {MODES.map((item) => {
        const active = mode === item.key;
        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.key)}
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 font-display text-sm font-bold tracking-[0.16em] transition-all duration-300 ${
              active
                ? "border border-primary/60 bg-primary/10 text-foreground shadow-[var(--shadow-glow)]"
                : "text-muted-foreground hover:bg-accent/40"
            }`}
          >
            <item.Icon className="h-4 w-4" aria-hidden="true" />
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
