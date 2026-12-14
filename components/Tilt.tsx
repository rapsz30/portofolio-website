"use client";
import { useRef, type PointerEvent } from "react";
import Plx, { type PlxProps } from "./Plx";

/** Kemiringan 3D mengikuti kursor + kilau cahaya. Juga membawa semua props parallax scroll. */
export default function Tilt({
  children,
  className = "",
  max = 9,
  ...plx
}: PlxProps & { max?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: PointerEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", ((x - 0.5) * max * 2).toFixed(2) + "deg");
    el.style.setProperty("--rx", (-(y - 0.5) * max * 2).toFixed(2) + "deg");
    el.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
    el.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
    el.dataset.on = "1";
  };
  const leave = () => {
    const el = ref.current!;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
    el.dataset.on = "0";
  };

  return (
    <Plx className={`tilt-host ${className}`} {...plx}>
      <div ref={ref} className="tilt" onPointerMove={move} onPointerLeave={leave}>
        {children}
        <span className="glare" />
      </div>
    </Plx>
  );
}
