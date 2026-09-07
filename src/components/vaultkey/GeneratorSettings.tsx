import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { MAX_LENGTH, MIN_LENGTH, type GeneratorOptions } from "@/lib/password";

interface Props {
  options: GeneratorOptions;
  onChange: (patch: Partial<GeneratorOptions>) => void;
}

const TOGGLES: Array<{ key: keyof GeneratorOptions; label: string; hint: string }> = [
  { key: "uppercase", label: "Uppercase", hint: "A–Z" },
  { key: "lowercase", label: "Lowercase", hint: "a–z" },
  { key: "numbers", label: "Numbers", hint: "0–9" },
  { key: "symbols", label: "Symbols", hint: "!@#$%" },
  { key: "excludeAmbiguous", label: "Exclude ambiguous", hint: "O 0 I l 1" },
];

export function GeneratorSettings({ options, onChange }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <label
            htmlFor="length-number"
            className="min-w-0 text-xs font-semibold tracking-[0.2em] text-muted-foreground"
          >
            LENGTH
          </label>
          <input
            id="length-number"
            type="number"
            inputMode="numeric"
            min={MIN_LENGTH}
            max={MAX_LENGTH}
            value={options.length}
            onChange={(event) => {
              const next = Number(event.target.value);
              if (!Number.isFinite(next)) return;
              onChange({ length: Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, Math.round(next))) });
            }}
            className="h-11 w-20 shrink-0 rounded-xl border border-input bg-background px-3 text-center font-mono text-base text-foreground"
          />
        </div>
        <Slider
          className="mt-4"
          aria-label="Password length"
          min={MIN_LENGTH}
          max={MAX_LENGTH}
          step={1}
          value={[options.length]}
          onValueChange={([value]) => onChange({ length: value ?? options.length })}
        />
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span>{MIN_LENGTH}</span>
          <span>{MAX_LENGTH}</span>
        </div>
      </div>

      <fieldset className="space-y-2">
        <legend className="mb-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground">
          CHARACTERS
        </legend>
        {TOGGLES.map((toggle) => (
          <div
            key={toggle.key}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-hairline bg-background/40 px-4 py-3"
          >
            <label htmlFor={`toggle-${toggle.key}`} className="min-w-0 cursor-pointer">
              <span className="block truncate text-sm font-medium text-foreground">
                {toggle.label}
              </span>
              <span className="block font-mono text-xs text-muted-foreground">{toggle.hint}</span>
            </label>
            <Switch
              id={`toggle-${toggle.key}`}
              checked={Boolean(options[toggle.key])}
              onCheckedChange={(checked) => onChange({ [toggle.key]: checked })}
            />
          </div>
        ))}
      </fieldset>
    </div>
  );
}
