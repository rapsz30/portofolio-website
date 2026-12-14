"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { subscribe } from "@/lib/scroll";

export type PlxProps = {
  as?: string;
  id?: string;
  /** pergeseran vertikal per piksel jarak dari tengah layar (negatif = naik lebih cepat) */
  speed?: number;
  /** rotasi (derajat) saat elemen bergerak dari tengah ke tepi layar */
  rot?: number;
  /** perubahan skala saat elemen bergerak dari tengah ke tepi layar */
  scale?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export default function Plx({
  as = "div",
  speed = 0,
  rot = 0,
  scale = 0,
  className = "",
  style,
  children,
  ...rest
}: PlxProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    let cur = 0;
    const update = () => {
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const center = r.top + r.height / 2 - cur;
      if (center < -vh * 1.5 || center > vh * 2.5) return;
      const d = center - vh / 2;
      cur = d * speed;
      el.style.setProperty("--py", cur.toFixed(1) + "px");
      if (rot) el.style.setProperty("--rz", ((d / vh) * rot).toFixed(2) + "deg");
      if (scale) el.style.setProperty("--sc", (1 + (d / vh) * scale).toFixed(3));
    };
    const off = subscribe(update);
    update();
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => {
      off();
      io.disconnect();
    };
  }, [speed, rot, scale]);

  const T = as as any;
  return (
    <T ref={ref} data-plx className={className} style={style} {...rest}>
      {children}
    </T>
  );
}
