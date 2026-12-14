"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import Plx from "./Plx";
import { subscribe } from "@/lib/scroll";

const layers: { cls: string; z: number; speed: number; rot: number }[] = [
  { cls: "a1", z: -260, speed: -0.34, rot: -6 },
  { cls: "a2", z: 120, speed: 0.22, rot: 8 },
  { cls: "a3", z: 320, speed: -0.55, rot: 14 },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const h = ref.current!;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const move = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      const r = h.getBoundingClientRect();
      h.style.setProperty("--mx", e.clientX - r.left + "px");
      h.style.setProperty("--my", e.clientY - r.top + "px");
    };
    h.addEventListener("pointermove", move);
    const loop = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      h.style.setProperty("--nx", x.toFixed(3));
      h.style.setProperty("--ny", y.toFixed(3));
      raf = requestAnimationFrame(loop);
    };
    loop();
    const off = subscribe(() =>
      h.style.setProperty("--p", Math.min(window.scrollY / h.offsetHeight, 1).toFixed(3))
    );
    return () => {
      h.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      off();
    };
  }, []);

  return (
    <header id="entrance" ref={ref} className="room room--entry dark">
      <div className="entry-meta">
        <span>Solo Exhibition № 01</span>
        <span>Online Gallery · Open Daily</span>
        <span>2022 — 2026</span>
      </div>

      <div className="stage">
        {layers.map((l) => (
          <Plx
            key={l.cls}
            speed={l.speed}
            rot={l.rot}
            className={`entry-art art ${l.cls}`}
            style={{ transform: `translateZ(${l.z}px)` } as CSSProperties}
          />
        ))}
        <h1 className="entry-title">
          <Plx as="span" speed={0.18} className="l1">Rafi</Plx>
          <Plx as="span" speed={-0.12} className="l2"><em>retrospective</em></Plx>
        </h1>
      </div>

      <Plx as="p" speed={0.12} className="entry-sub">
        An exhibition about code, systems,<br />and things quietly built<br />at two in the morning.
      </Plx>
      <div className="scroll-cue">scroll to enter <b /></div>
    </header>
  );
}
