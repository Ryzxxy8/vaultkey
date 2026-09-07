import { AlertTriangle, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useTilt } from "@/hooks/use-tilt";
import {
  DEFAULT_OPTIONS,
  PRESETS,
  PasswordGenerationError,
  estimateEntropy,
  evaluateStrength,
  generatePassword,
  optionsMatch,
  poolSize,
  validateOptions,
  type GeneratorOptions,
  type Preset,
} from "@/lib/password";
import { GeneratorSettings } from "./GeneratorSettings";
import { PasswordDisplay } from "./PasswordDisplay";
import { Presets } from "./Presets";

export interface GeneratorHandle {
  generate: () => void;
}

export function PasswordGenerator({ registerGenerate }: { registerGenerate?: (fn: () => void) => void }) {
  const [options, setOptions] = useState<GeneratorOptions>(DEFAULT_OPTIONS);
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(true);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tilt = useTilt(3.5);

  const validation = useMemo(() => validateOptions(options), [options]);
  const strength = useMemo(
    () => evaluateStrength(estimateEntropy(password.length || options.length, poolSize(options))),
    [password.length, options],
  );
  const activePreset = useMemo(
    () => PRESETS.find((preset) => optionsMatch(preset.options, options))?.id ?? null,
    [options],
  );

  const runGenerate = useCallback((opts: GeneratorOptions) => {
    try {
      const next = generatePassword(opts);
      setPassword(next);
      setError(null);
      setNotice("New password generated.");
    } catch (cause) {
      setPassword("");
      setError(
        cause instanceof PasswordGenerationError
          ? cause.message
          : "Something went wrong while generating a password. Please try again.",
      );
    }
  }, []);

  // Initial password, generated on the client only.
  useEffect(() => {
    runGenerate(DEFAULT_OPTIONS);
  }, [runGenerate]);

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  const generate = useCallback(() => runGenerate(options), [options, runGenerate]);

  useEffect(() => {
    registerGenerate?.(generate);
  }, [generate, registerGenerate]);

  const patchOptions = useCallback((patch: Partial<GeneratorOptions>) => {
    setOptions((current) => ({ ...current, ...patch }));
    setNotice(null);
  }, []);

  const selectPreset = useCallback(
    (preset: Preset) => {
      setOptions(preset.options);
      runGenerate(preset.options);
    },
    [runGenerate],
  );

  const reset = useCallback(() => {
    setOptions(DEFAULT_OPTIONS);
    setVisible(true);
    setCopied(false);
    runGenerate(DEFAULT_OPTIONS);
  }, [runGenerate]);

  const copy = useCallback(async () => {
    if (!password) return;
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("clipboard-unavailable");
      }
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setError(null);
      setNotice("Password copied to clipboard.");
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setError(
        "Clipboard access was blocked by your browser. Use Show, then select the password and copy it manually.",
      );
    }
  }, [password]);

  const message = error ?? validation.message;

  return (
    <section
      id="generator"
      aria-labelledby="generator-heading"
      className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 lg:py-20"
    >
      <h2 id="generator-heading" className="sr-only">
        Password generator
      </h2>

      <div
        ref={tilt.ref}
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
        className="tilt-card surface-card vk-rise rounded-3xl p-4 sm:p-6 lg:p-8"
      >
        <PasswordDisplay
          password={password}
          visible={visible}
          copied={copied}
          strength={strength}
          onToggleVisible={() => setVisible((v) => !v)}
          onCopy={copy}
          onRegenerate={generate}
        />

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <GeneratorSettings options={options} onChange={patchOptions} />
          <div className="space-y-6">
            <Presets activeId={activePreset} onSelect={selectPreset} />

            {message ? (
              <p
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive-foreground"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
                <span className="min-w-0">{message}</span>
              </p>
            ) : null}

            <p className="sr-only" role="status" aria-live="polite">
              {notice}
            </p>

            <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
              <button
                type="button"
                onClick={generate}
                disabled={!validation.valid}
                className="cta-surface inline-flex min-h-13 items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold tracking-[0.16em] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
              >
                GENERATE PASSWORD
              </button>
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-hairline bg-surface px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
