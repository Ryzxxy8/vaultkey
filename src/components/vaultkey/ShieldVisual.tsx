import { KeyRound } from "lucide-react";

/** CSS-only 3D vault shield. Floating motion is disabled by reduced-motion CSS. */
export function ShieldVisual() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto flex h-56 w-56 items-center justify-center sm:h-72 sm:w-72 lg:h-[22rem] lg:w-[22rem]"
      style={{ perspective: "1000px" }}
    >
      <div className="absolute inset-6 rounded-full bg-primary/20 blur-3xl" />
      <div className="vk-float relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
        <div className="absolute inset-8 rounded-[2rem] border border-hairline bg-surface-elevated shadow-[var(--shadow-ambient)] backdrop-blur-xl" />
        <div
          className="absolute inset-12 rounded-[1.75rem] border border-hairline bg-background/40"
          style={{ transform: "translateZ(28px)" }}
        />
        <div
          className="absolute inset-16 grid place-items-center rounded-[1.5rem] border border-primary/30 bg-primary/10"
          style={{ transform: "translateZ(56px)" }}
        >
          <KeyRound className="h-12 w-12 text-primary sm:h-16 sm:w-16" strokeWidth={1.25} />
        </div>
        <div
          className="absolute inset-x-16 top-1/2 h-px bg-primary/40"
          style={{ transform: "translateZ(70px)" }}
        />
      </div>
    </div>
  );
}
