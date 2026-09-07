import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  MAX_WORDS,
  MIN_WORDS,
  SEPARATORS,
  type Capitalization,
  type PassphraseOptions,
} from "@/lib/passphrase";
import { WORDLIST_SIZE } from "@/lib/wordlist";

interface Props {
  options: PassphraseOptions;
  onChange: (patch: Partial<PassphraseOptions>) => void;
}

const CASES: Array<{ key: Capitalization; label: string }> = [
  { key: "lower", label: "lower" },
  { key: "title", label: "Title" },
  { key: "upper", label: "UPPER" },
];

export function PassphraseSettings({ options, onChange }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <span className="min-w-0 text-xs font-semibold tracking-[0.2em] text-muted-foreground">
            WORDS
          </span>
          <span className="font-mono text-base text-foreground">{options.words}</span>
        </div>
        <Slider
          className="mt-4"
          aria-label="Word count"
          min={MIN_WORDS}
          max={MAX_WORDS}
          step={1}
          value={[options.words]}
          onValueChange={([value]) => onChange({ words: value ?? options.words })}
        />
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span>{MIN_WORDS}</span>
          <span>{MAX_WORDS}</span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Words are drawn with Web Crypto from a bundled list of{" "}
          <span className="font-mono text-foreground">{WORDLIST_SIZE}</span> words.
        </p>
      </div>

      <fieldset>
        <legend className="mb-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground">
          SEPARATOR
        </legend>
        <div className="flex flex-wrap gap-2">
          {SEPARATORS.map((separator) => {
            const active = options.separator === separator.key;
            return (
              <button
                key={separator.key}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ separator: separator.key })}
                className={`min-h-11 min-w-11 rounded-xl border px-3 font-mono text-sm transition-colors ${
                  active
                    ? "border-primary/60 bg-primary/10 text-foreground"
                    : "border-hairline bg-background/40 text-muted-foreground hover:bg-accent/40"
                }`}
              >
                {separator.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground">
          CAPITALIZATION
        </legend>
        <div className="flex flex-wrap gap-2">
          {CASES.map((item) => {
            const active = options.capitalization === item.key;
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ capitalization: item.key })}
                className={`min-h-11 rounded-xl border px-4 text-sm transition-colors ${
                  active
                    ? "border-primary/60 bg-primary/10 text-foreground"
                    : "border-hairline bg-background/40 text-muted-foreground hover:bg-accent/40"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="mb-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground">
          EXTRAS
        </legend>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-hairline bg-background/40 px-4 py-3">
          <label htmlFor="passphrase-number" className="min-w-0 cursor-pointer">
            <span className="block truncate text-sm font-medium text-foreground">Add a number</span>
            <span className="block font-mono text-xs text-muted-foreground">0–9</span>
          </label>
          <Switch
            id="passphrase-number"
            checked={options.includeNumber}
            onCheckedChange={(checked) => onChange({ includeNumber: checked })}
          />
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-hairline bg-background/40 px-4 py-3">
          <label htmlFor="passphrase-symbol" className="min-w-0 cursor-pointer">
            <span className="block truncate text-sm font-medium text-foreground">Add a symbol</span>
            <span className="block font-mono text-xs text-muted-foreground">!@#$%</span>
          </label>
          <Switch
            id="passphrase-symbol"
            checked={options.includeSymbol}
            onCheckedChange={(checked) => onChange({ includeSymbol: checked })}
          />
        </div>
      </fieldset>
    </div>
  );
}
