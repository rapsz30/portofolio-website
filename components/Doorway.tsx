"use client";
import { useEffect, useRef } from "react";
import { subscribe } from "@/lib/scroll";

export type Tone = "light" | "dark" | "red";
const N = 6;

/** Ambang pintu antar-ruang: lengkungan-lengkungan melesat melewati pengunjung,
 *  lalu lengkungan terdalam memenuhi layar dan menjadi warna ruang berikutnya. */
export default function Doorway({
  from,
  to,
  no,
  title,
}: {
  from: Tone;
  to: Tone;
  no: string;
  title: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const arches = Array.from(el.querySelectorAll<HTMLElement>(".arch"));
    const off = subscribe(() => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > window.innerHeight + 100) return;
      const p = Math.min(Math.max(-r.top / (r.height - window.innerHeight), 0), 1);
      el.style.setProperty("--dp", p.toFixed(4));
      arches.forEach((a) => {
        const i = Number(a.dataset.i);
        const s = 0.14 * Math.exp((i / N + p * 1.15) * 4.4);
        a.style.transform = `translate(-50%,-50%) scale(${s.toFixed(3)})`;
        if (i > 0) a.style.opacity = String(Math.max(0, Math.min(1, 1.6 - s / 9)));
      });
    });
    return off;
  }, []);

  return (
    <section ref={ref} className={`doorway dw-from-${from} dw-to-${to}`} aria-hidden>
      <div className="dw-sticky">
        <div className="dw-rays" />
        {Array.from({ length: N }, (_, k) => N - 1 - k).map((i) => (
          <div key={i} data-i={i} className={`arch ${i === 0 ? "arch--core" : ""}`} />
        ))}
        <div className="dw-label">
          <span>Room {no}</span>
          <b>{title}</b>
          <i>↓ step through the doorway</i>
        </div>
      </div>
    </section>
  );
}
