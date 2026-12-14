"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { subscribe } from "@/lib/scroll";

const works = [
  ["pv1", "SuperApp Student Gateway", "101"],
  ["pv2", "Widata", "102"],
  ["pv3", "SIPENAS", "103"],
  ["pv4", "CoblosIn", "104"],
  ["pv5", "SehatJantungku", "105"],
  ["pv6", "The Fox's Journey", "106"],
  ["pv7", "Population Data Recording", "107"],
  ["pv8", "NutrivIT", "108"],
  ["pv9", "Cardiovascular Risk App", "109"],
  ["pv10", "SAKTI", "110"],
  ["pv11", "WeTrack", "111"],
  ["pv12", "Serenify", "112"],
];

export default function Corridor() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const off = subscribe(() => {
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max(-r.top / (r.height - window.innerHeight), 0), 1);
      el.style.setProperty("--prog", p.toFixed(4));
    });
    const move = (e: PointerEvent) => {
      el.style.setProperty("--nx", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      el.style.setProperty("--ny", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    };
    el.addEventListener("pointermove", move);
    return () => {
      off();
      el.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section id="corridor" ref={ref} className="corridor">
      <div className="cor-sticky">
        <div className="cor-cam">
          <div className="cor-scene">
            <div className="cor-wall" style={{ "--wx": "-380px" } as CSSProperties} />
            <div className="cor-wall" style={{ "--wx": "380px" } as CSSProperties} />
            <div className="cor-floor" />
            <div className="cor-ceil" />
            {works.map(([cls, title, no], i) => {
              const left = i % 2 === 0;
              return (
                <figure
                  key={no}
                  className="cf"
                  style={
                    {
                      "--x": left ? "-374px" : "374px",
                      "--a": left ? "90deg" : "-90deg",
                      "--z": `${-480 - i * 355}px`,
                    } as CSSProperties
                  }
                >
                  <a href="#projects" className="cf-link" tabIndex={-1}><div className={`art cover ${cls}`}><span className="cover-no">{no}</span></div></a>
                  <figcaption><b>{title}</b><span>No. {no}</span></figcaption>
                </figure>
              );
            })}
            <a href="#about" className="cor-door">
              <span>Room I</span>
              <em>enter →</em>
            </a>
          </div>
        </div>
        <div className="cor-vignette" />
        <div className="cor-ui top">
          <span>The Connecting Corridor</span>
          <span>Scroll to walk · move the cursor to look around</span>
        </div>
        <div className="cor-ui bottom">
          <span>Steps</span>
          <div className="cor-bar"><i /></div>
          <span>Room I</span>
        </div>
        <h2 className="cor-title">Walk<br /><em>inside.</em></h2>
      </div>
    </section>
  );
}
