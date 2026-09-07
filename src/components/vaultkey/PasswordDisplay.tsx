import { Check, Copy, Eye, EyeOff, RefreshCw } from "lucide-react";

import type { StrengthResult } from "@/lib/password";
import { StrengthMeter } from "./StrengthMeter";

interface Props {
  password: string;
  visible: boolean;
  copied: boolean;
  strength: StrengthResult;
  onToggleVisible: () => void;
  onCopy: () => void;
  onRegenerate: () => void;
}

export function PasswordDisplay({
  password,
  visible,
  copied,
  strength,
  onToggleVisible,
  onCopy,
  onRegenerate,
}: Props) {
  const masked = "•".repeat(Math.min(password.length, 64));

  return (
    <div className="rounded-2xl border border-hairline bg-background/50 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xs font-semibold tracking-[0.2em] text-muted-foreground">
          GENERATED PASSWORD
        </h3>
        <p className="text-xs text-muted-foreground">
          Length: <span className="font-mono text-foreground">{password.length}</span>
        </p>
      </div>

      <p
        className="mt-3 min-h-16 break-all font-mono text-lg leading-relaxed text-foreground selection:bg-primary/30 sm:text-2xl"
        aria-live="polite"
        aria-label={visible ? "Generated password" : "Generated password, hidden"}
      >
        {password ? (visible ? password : masked) : "—"}
      </p>

      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <button
          type="button"
          onClick={onToggleVisible}
          aria-pressed={visible}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-hairline bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
          {visible ? "Hide" : "Show"}
        </button>

        <button
          type="button"
          onClick={onCopy}
          disabled={!password}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-hairline bg-surface px-4 text-sm font-medium text-foreground transition-all hover:bg-accent disabled:opacity-50"
        >
          {copied ? (
            <Check className="h-4 w-4 scale-110 text-strong transition-transform" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          {copied ? "COPIED" : "Copy"}
        </button>

        <button
          type="button"
          onClick={onRegenerate}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-hairline bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Regenerate
        </button>
      </div>

      <div className="mt-5">
        <StrengthMeter strength={strength} />
      </div>
    </div>
  );
}
