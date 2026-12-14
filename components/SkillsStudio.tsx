"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { subscribe } from "@/lib/scroll";

type Skill = [name: string, color: string, level: number, note: string];

const X0 = 40;
const X1 = 760;
const rowY = (i: number) => 92 + i * 64;
const endX = (lv: number) => X0 + ((X1 - X0) * lv) / 100;
const barPath = (i: number, lv: number) => {
  const y = rowY(i);
  const e = endX(lv);
  const m = (X0 + e) / 2;
  return `M ${X0} ${y} C ${m - 80} ${y - 5}, ${m + 80} ${y + 5}, ${e} ${y}`;
};
const tier = (lv: number) => (lv >= 85 ? "Expert" : lv >= 70 ? "Proficient" : lv >= 55 ? "Developing" : "Learning");

export default function SkillsStudio({ skills }: { skills: Skill[] }) {
  const root = useRef<HTMLElement>(null);
  const strokes = useRef<(SVGPathElement | null)[]>([]);
  const tips = useRef<(SVGTextElement | null)[]>([]);
  const brush = useRef<SVGCircleElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const n = skills.length;

  useEffect(() => {
    const el = root.current!;
    let last = -1;
    const update = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max(-r.top / (r.height - window.innerHeight), 0), 1);
      const t = p * n;
      const idx = Math.min(Math.floor(t), n - 1);
      if (idx !== last) {
        last = idx;
        setActive(idx);
      }
      setStarted(p > 0.005);
      bar.current?.style.setProperty("--sp", p.toFixed(4));
      strokes.current.forEach((s, i) => {
        if (!s) return;
        const lv = skills[i][2];
        const local = Math.min(Math.max(t - i, 0), 1);
        s.style.strokeDashoffset = String(1 - local);
        s.style.opacity = local > 0 ? "1" : "0";
        const pt = s.getPointAtLength(s.getTotalLength() * local);
        const tip = tips.current[i];
        if (tip) {
          tip.setAttribute("x", String(pt.x + 22));
          tip.textContent = String(Math.round(lv * local));
          tip.style.opacity = local > 0 ? "1" : "0";
        }
        if (i === idx && brush.current) {
          brush.current.setAttribute("cx", String(pt.x));
          brush.current.setAttribute("cy", String(pt.y));
          brush.current.setAttribute("fill", skills[i][1]);
          brush.current.style.opacity = p >= 1 ? "0" : local > 0 ? "1" : "0";
          if (num.current) num.current.textContent = String(Math.round(lv * local));
        }
      });
    };
    const off = subscribe(update);
    update();
    return off;
  }, [n, skills]);

  const jump = useCallback(
    (i: number) => {
      const el = root.current!;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const span = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + ((i + 0.98) / n) * span, behavior: "smooth" });
    },
    [n]
  );

  const [name, color, level, note] = skills[active];
  const avg = Math.round(skills.reduce((a, s) => a + s[2], 0) / n);

  return (
    <section id="skills" ref={root} className="studio">
      <div className="studio-sticky" ref={bar as any}>
        <div className="room-no studio-no">VII</div>

        <div className="studio-text">
          <p className="eyebrow">Room VII · The Painter’s Studio</p>
          <h2 className="studio-h">Skill <em>Palette</em></h2>
          <p className="curator">
            Scroll slowly — each skill is painted as a brushstroke. <b>Stroke length = score</b>, from 0 to 100.
          </p>

          <div className="studio-now" key={active} style={{ "--c": color } as React.CSSProperties}>
            <span className="studio-idx">
              {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {tier(level)}
            </span>
            <h3>{name}</h3>
            <div className="studio-lv"><span ref={num}>0</span><small>/ 100</small></div>
            <p>{note}</p>
          </div>

          <ul className="studio-pills">
            {skills.map(([nm, c, lv], i) => (
              <li key={nm}>
                <button
                  onClick={() => jump(i)}
                  className={i === active ? "on" : i < active ? "done" : ""}
                  style={{ "--c": c } as React.CSSProperties}
                  aria-label={`${nm} ${lv}`}
                >
                  <i />
                  <span>{nm}</span>
                  <b>{lv}</b>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="studio-canvas">
          <div className="frame">
            <div className="matt">
              <svg viewBox="0 0 800 640" className="paper" role="img" aria-label="Skill score chart">
                <defs>
                  <filter id="rough" x="-5%" y="-30%" width="110%" height="160%">
                    <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4" result="n" />
                    <feDisplacementMap in="SourceGraphic" in2="n" scale="7" />
                  </filter>
                </defs>

                {/* skala 0-100 */}
                {[0, 25, 50, 75, 100].map((v) => (
                  <g key={v}>
                    <line x1={endX(v)} x2={endX(v)} y1={56} y2={580} className="sk-grid" />
                    <text x={endX(v)} y={608} textAnchor="middle" className="sk-axis">{v}</text>
                  </g>
                ))}

                {skills.map(([nm, c, lv], i) => (
                  <g key={nm}>
                    <line x1={X0} x2={X1} y1={rowY(i)} y2={rowY(i)} className="sk-track" />
                    <text x={X0} y={rowY(i) - 26} className={`sk-name ${i === active && started ? "on" : ""}`}>{nm}</text>
                  </g>
                ))}

                <g filter="url(#rough)" strokeLinecap="round" fill="none">
                  {skills.map(([nm, c], i) => (
                    <path
                      key={nm}
                      ref={(el) => {
                        strokes.current[i] = el;
                      }}
                      d={barPath(i, skills[i][2])}
                      pathLength={1}
                      stroke={c}
                      strokeWidth={30}
                      strokeDasharray={1}
                      strokeDashoffset={1}
                      style={{ opacity: 0 }}
                    />
                  ))}
                </g>

                {skills.map(([nm, c], i) => (
                  <text
                    key={nm}
                    ref={(el) => {
                      tips.current[i] = el;
                    }}
                    x={X0}
                    y={rowY(i) + 13}
                    className="sk-tip"
                    fill={c}
                    style={{ opacity: 0 }}
                  >
                    0
                  </text>
                ))}
                <circle ref={brush} r="9" className="brush" cx="40" cy="92" />
              </svg>
            </div>
          </div>
          <div className="studio-avg">Average <b>{avg}</b></div>
          <div className={`studio-hint ${started ? "gone" : ""}`}>↓ Scroll to start painting</div>
        </div>

        <div className="studio-progress"><i /></div>
      </div>
    </section>
  );
}
