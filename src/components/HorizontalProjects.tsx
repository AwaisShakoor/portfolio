"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ProjectGallery } from "@/components/ProjectGallery";
import { projects } from "@/data/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function trackDistance(track: HTMLElement) {
  return Math.max(0, track.scrollWidth - window.innerWidth);
}

function frameStops(track: HTMLElement) {
  const max = trackDistance(track);
  const stops = [0];
  track.querySelectorAll<HTMLElement>(".project-card").forEach((card) => {
    const inset = Math.max(20, (window.innerWidth - card.offsetWidth) / 2);
    stops.push(Math.min(max, Math.max(0, card.offsetLeft - inset)));
  });
  return stops;
}

export function HorizontalProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const media = gsap.matchMedia();
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(track, {
          x: () => -trackDistance(track),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${trackDistance(track)}`,
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: (progress) => {
                const max = trackDistance(track);
                if (max === 0) return 0;
                const current = progress * max;
                const nearest = frameStops(track).reduce((best, stop) =>
                  Math.abs(stop - current) < Math.abs(best - current) ? stop : best,
                );
                return nearest / max;
              },
              duration: { min: 0.18, max: 0.4 },
              delay: 0.04,
              ease: "power2.out",
            },
            onUpdate: (self) => {
              const current = self.progress * trackDistance(track);
              const stops = frameStops(track);
              let nearest = 0;
              stops.forEach((stop, index) => {
                if (Math.abs(stop - current) < Math.abs(stops[nearest] - current)) {
                  nearest = index;
                }
              });
              setActive(Math.max(0, nearest - 1));
            },
          },
        });
        requestAnimationFrame(() => ScrollTrigger.refresh());
        void document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  const jumpTo = (index: number) => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!desktop || reduce) {
      document.getElementById(projects[index].id)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const trigger = ScrollTrigger.getAll().find((item) => item.trigger === section);
    if (!trigger) return;
    const max = trackDistance(track);
    const stop = frameStops(track)[index + 1] ?? 0;
    const progress = max === 0 ? 0 : stop / max;
    const top = trigger.start + (trigger.end - trigger.start) * progress;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <>
      <div id="projects" className="projects-anchor" />
      <section ref={sectionRef} className="projects-pin">
        <div ref={trackRef} className="projects-track">
          <div className="projects-intro">
            <p className="section-index">
              <span>Projects</span>
            </p>
            <h2>
              Work in <em>production.</em>
            </h2>
          </div>
          {projects.map((project) => (
            <article
              key={project.id}
              id={project.id}
              className={`project-card${"images" in project ? " has-media" : ""}`}
            >
              <div className={`project-visual${"images" in project ? " has-media" : ""}`}>
                <div className="project-visual-top">
                  <span className="project-index">{project.index}</span>
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      className="btn btn-dark project-visit"
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}
                      <ArrowUpRight size={16} />
                    </a>
                  ))}
                </div>
                {"images" in project ? (
                  <ProjectGallery images={project.images} name={project.name} />
                ) : null}
                <ol className="project-flow">
                  {project.flow.map((step, stepIndex) => {
                    const number = String(stepIndex + 1).padStart(2, "0");
                    return (
                      <li key={step}>
                        <span className="project-flow-index">{number}</span>
                        <span className="project-flow-label">{step}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
              <div className="project-copy">
                <div className="project-copy-head">
                  <h3>{project.name}</h3>
                  <p className="project-kind">{project.kind}</p>
                </div>
                <p className="project-summary">{project.summary}</p>
                <ul className="project-points">
                  {project.points.map((point) => (
                    <li key={point.title}>
                      <strong>{point.title}</strong>
                      <span>{point.text}</span>
                    </li>
                  ))}
                </ul>
                <div className="project-foot">
                  <div className="chip-row project-chip-row">
                    {project.stack.map((item, itemIndex) => (
                      <span
                        key={item}
                        className="chip"
                        style={{ ["--i" as string]: itemIndex }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
          <div className="projects-spacer" aria-hidden="true" />
        </div>
        <div
          className={`project-index-bar${inView ? " is-visible" : ""}`}
          aria-label="Jump to a project"
        >
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className={active === index ? "is-active" : undefined}
              onClick={() => jumpTo(index)}
            >
              <span>{project.index}</span>
              {project.name}
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
