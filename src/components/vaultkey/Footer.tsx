import { ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-background/70">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div className="min-w-0">
          <p className="flex items-center gap-2 font-display text-base font-bold tracking-[0.2em] text-foreground">
            <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
            VAULTKEY
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Generate stronger passwords. Keep them private.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">Created by Paingkyaw Thu</p>
        </div>
        <nav aria-label="Footer" className="min-w-0">
          <ul className="grid gap-2 text-sm text-muted-foreground">
            <li>
              <a href="#privacy" className="rounded transition-colors hover:text-foreground">
                Privacy
              </a>
            </li>
            <li>
              <a href="#privacy" className="rounded transition-colors hover:text-foreground">
                Security
              </a>
            </li>
            <li>
              <a href="#tips" className="rounded transition-colors hover:text-foreground">
                Password Tips
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
