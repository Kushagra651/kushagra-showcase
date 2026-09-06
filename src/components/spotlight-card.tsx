import { useRef, type ReactNode } from "react";

/**
 * Card surface with a cursor-following highlight. Pointer-only: the effect is
 * driven by CSS custom properties, so touch devices simply get the static card.
 */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || e.pointerType === "touch") return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={`card-surface spotlight ${className}`}
    >
      {children}
    </div>
  );
}
