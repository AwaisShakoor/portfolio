"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

const frontend = ["React.js", "Next.js", "TypeScript"] as const;
const backend = ["Node.js", "Express.js", "Prisma", "PostgreSQL"] as const;

function SwapWord({
  words,
  index,
  sizer,
}: {
  words: readonly string[];
  index: number;
  sizer: string;
}) {
  return (
    <span className="hero-swap">
      <span className="hero-swap-sizer">{sizer}</span>
      <span key={words[index]} className="hero-swap-word">
        {words[index]}
      </span>
    </span>
  );
}

export function HeroSummary() {
  const [front, setFront] = useState(0);
  const [back, setBack] = useState(0);
  const [paused, setPaused] = useState(false);
  const [motionOk, setMotionOk] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotionOk(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!motionOk || paused) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setFront((value) => (value + 1) % frontend.length);
      setBack((value) => (value + 1) % backend.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [motionOk, paused]);

  return (
    <div className="hero-summary">
      <p className="sr-only">{site.summary}</p>
      {motionOk ? (
        <p className="hero-summary-live" aria-hidden="true">
          <span>I build responsive web applications with</span>
          <SwapWord words={frontend} index={front} sizer="TypeScript" />
          <span>and REST APIs with</span>
          <SwapWord words={backend} index={back} sizer="PostgreSQL" />
        </p>
      ) : (
        <p className="hero-summary-static" aria-hidden="true">
          I build responsive web applications with{" "}
          <strong>React.js, Next.js, and TypeScript</strong>, and REST APIs with{" "}
          <strong>Node.js, Express.js, Prisma, and PostgreSQL</strong>.
        </p>
      )}
      <p className="hero-summary-stack" aria-hidden="true">
        <span>
          {frontend.map((item) => (
            <span
              key={item}
              className={motionOk && frontend[front] === item ? "is-active" : undefined}
            >
              {item}
            </span>
          ))}
        </span>
        <span>
          {backend.map((item) => (
            <span
              key={item}
              className={motionOk && backend[back] === item ? "is-active" : undefined}
            >
              {item}
            </span>
          ))}
        </span>
      </p>
      {motionOk ? (
        <button
          className="hero-summary-pause"
          type="button"
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? "Play" : "Pause"}
        </button>
      ) : null}
    </div>
  );
}
