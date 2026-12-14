"use client";
import { useRef, type PointerEvent, type ReactNode } from "react";

/** Satu "ruang" galeri. Ruang gelap punya lampu sorot yang mengikuti kursor. */
export default function Room({
  as = "section",
  id,
  className = "",
  children,
}: {
  as?: string;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const move = (e: PointerEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
  };
  const T = as as any;
  return (
    <T ref={ref} id={id} className={`room ${className}`} onPointerMove={move}>
      {children}
    </T>
  );
}
