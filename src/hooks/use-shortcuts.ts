import { useEffect, useRef } from "react";

type Handlers = Record<string, () => void>;

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  // Radix slider / switch style widgets that consume arrow + character keys.
  const role = target.getAttribute("role");
  return role === "slider" || role === "textbox" || role === "combobox";
}

/**
 * Global single-key shortcuts. Keys are matched case-insensitively and skipped
 * while the user types in a form control or holds a modifier.
 */
export function useShortcuts(handlers: Handlers, enabled = true) {
  const ref = useRef(handlers);
  ref.current = handlers;

  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      if (isEditableTarget(event.target)) return;

      const action = ref.current[event.key.toLowerCase()];
      if (!action) return;
      event.preventDefault();
      action();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enabled]);
}
