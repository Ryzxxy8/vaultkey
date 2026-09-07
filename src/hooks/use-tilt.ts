import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Subtle pointer-based 3D tilt (max ~4deg).
 * Disabled on touch devices and when the user prefers reduced motion.
 */
export function useTilt(maxDeg = 4) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(finePointer.matches && !reduced.matches);
    update();
    finePointer.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      finePointer.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (!enabled || !node || event.pointerType !== "mouse") return;
      const rect = node.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      node.style.transition = "transform 120ms linear";
      node.style.transform = `perspective(1200px) rotateY(${(px * maxDeg).toFixed(2)}deg) rotateX(${(-py * maxDeg).toFixed(2)}deg)`;
    },
    [enabled, maxDeg],
  );

  const onPointerLeave = useCallback(() => {
    const node = ref.current;
    if (!node) return;
    node.style.transition = "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)";
    node.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)";
  }, []);

  return { ref, onPointerMove, onPointerLeave, enabled };
}
