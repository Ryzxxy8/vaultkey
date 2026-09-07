import type { StrengthResult } from "@/lib/password";

export function StrengthMeter({ strength }: { strength: StrengthResult }) {
  const segments = ["Weak", "Fair", "Strong", "Very Strong"];
  const activeIndex = segments.indexOf(strength.label);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-sm font-semibold tracking-[0.14em] text-foreground">
          <span className="text-muted-foreground">STRENGTH: </span>
          <span className={strength.tokenClass}>{strength.label.toUpperCase()}</span>
        </p>
        <p className="text-sm text-muted-foreground">
          Estimated entropy: <span className="font-mono">{strength.entropyBits}</span> bits
        </p>
      </div>

      <div
        className="mt-3 flex gap-1.5"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={strength.score}
        aria-valuetext={`${strength.label}, approximately ${strength.entropyBits} bits of entropy`}
        aria-label="Password strength"
      >
        {segments.map((segment, index) => (
          <span
            key={segment}
            className={`h-2 flex-1 rounded-full transition-all duration-500 ${
              index <= activeIndex ? strength.barClass : "bg-muted"
            }`}
          />
        ))}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Entropy estimates the size of the password search space. Real-world security also depends on
        password reuse, account protection, and the service being used.
      </p>
    </div>
  );
}
