import { Keyboard } from "lucide-react";

const SHORTCUTS = [
  { key: "G", action: "Generate a new secret" },
  { key: "R", action: "Regenerate with current settings" },
  { key: "S", action: "Show / hide the value" },
  { key: "C", action: "Copy to clipboard" },
];

export function ShortcutsPanel() {
  return (
    <section
      aria-labelledby="shortcuts-heading"
      className="rounded-2xl border border-hairline bg-background/40 p-4 sm:p-5"
    >
      <h3
        id="shortcuts-heading"
        className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground"
      >
        <Keyboard className="h-4 w-4" aria-hidden="true" />
        KEYBOARD SHORTCUTS
      </h3>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {SHORTCUTS.map((shortcut) => (
          <li
            key={shortcut.key}
            className="flex items-center gap-3 rounded-xl border border-hairline bg-surface px-3 py-2"
          >
            <kbd className="inline-flex h-7 min-w-7 items-center justify-center rounded-md border border-hairline bg-background px-2 font-mono text-xs text-foreground">
              {shortcut.key}
            </kbd>
            <span className="min-w-0 text-sm text-foreground">{shortcut.action}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Shortcuts are ignored while you are typing in a field or using a slider, so normal input is
        never affected. Desktop keyboards only.
      </p>
    </section>
  );
}
