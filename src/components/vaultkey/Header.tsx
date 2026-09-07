import { Moon, ShieldCheck, Sun } from "lucide-react";

import { useTheme } from "@/hooks/use-theme";

export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-background/70 backdrop-blur-xl">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-2.5 rounded-md">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-hairline bg-primary/12">
            <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
          </span>
          <span className="truncate font-display text-lg font-bold tracking-[0.18em] text-foreground">
            VAULTKEY
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <p className="hidden items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.18em] text-muted-foreground sm:flex">
            <span
              className="vk-pulse-dot h-1.5 w-1.5 rounded-full bg-strong"
              aria-hidden="true"
            />
            LOCAL • SECURE
          </p>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="grid h-11 w-11 place-items-center rounded-xl border border-hairline bg-surface text-foreground transition-colors hover:bg-accent"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Moon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <p className="sr-only">
        Security status: password generation happens locally in your browser.
      </p>
    </header>
  );
}
