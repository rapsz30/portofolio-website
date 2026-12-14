"use client";
import { useEffect, useState } from "react";
import { subscribe } from "@/lib/scroll";

const items = [
  ["entrance", "00", "Entrance"],
  ["about", "I", "About"],
  ["experience", "II", "Experience"],
  ["education", "III", "Education"],
  ["certs", "IV", "Certifications"],
  ["projects", "V", "Projects"],
  ["volunteering", "VI", "Volunteering"],
  ["skills", "VII", "Skills"],
  ["honors", "VIII", "Honors"],
  ["connect", "IX", "Exit"],
];

export default function Floorplan() {
  const [on, setOn] = useState("entrance");

  useEffect(() => {
    const update = () => {
      const vh = window.innerHeight;
      let cur = items[0][0];
      for (const [id] of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= vh * 0.5) cur = id;
      }
      const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 8;
      setOn(atEnd ? items[items.length - 1][0] : cur);
    };
    const off = subscribe(update);
    update();
    return off;
  }, []);

  return (
    <nav className="floorplan" aria-label="Exhibition floor plan">
      {items.map(([id, no, label]) => (
        <a key={id} href={`#${id}`} className={on === id ? "on" : ""}>
          <i>{no}</i>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
