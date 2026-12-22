"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type GalleryImage = {
  src: string;
  alt: string;
  label: string;
};

export function ProjectGallery({
  images,
  name,
}: {
  images: readonly GalleryImage[];
  name: string;
}) {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [held, setHeld] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const activeRef = useRef(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const current = images[active] ?? images[0];
  const paused = held || dialogOpen;

  const goTo = (index: number) => {
    const currentIndex = activeRef.current;
    const next = (index + images.length) % images.length;
    if (next === currentIndex) return;
    const forward = (next - currentIndex + images.length) % images.length;
    const backward = (currentIndex - next + images.length) % images.length;
    setDirection(forward <= backward ? 1 : -1);
    setLeaving(currentIndex);
    activeRef.current = next;
    setActive(next);
  };

  useEffect(() => {
    if (images.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      goTo(activeRef.current + 1);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [active, images.length, paused]);

  useEffect(() => {
    if (leaving === null) return;
    const timer = window.setTimeout(() => setLeaving(null), 300);
    return () => window.clearTimeout(timer);
  }, [leaving, active]);

  const openDialog = () => {
    dialogRef.current?.showModal();
    setDialogOpen(true);
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  return (
    <figure
      className="project-gallery"
      aria-roledescription="carousel"
      aria-label={`${name} screens`}
      data-dir={direction === 1 ? "next" : "prev"}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setHeld(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goTo(active - 1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          goTo(active + 1);
        }
      }}
    >
      <button
        ref={stageRef}
        type="button"
        className="project-gallery-stage"
        onClick={openDialog}
        aria-label={`View full image: ${current.label}`}
      >
        {images.map((image, index) => (
          <span
            key={image.src}
            className={`project-gallery-slide${index === active ? " is-active" : ""}${index === leaving ? " is-leaving" : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${images.length}`}
            aria-hidden={index !== active}
          >
            <Image
              src={image.src}
              alt={index === active ? image.alt : ""}
              width={1200}
              height={760}
              sizes="(max-width: 1023px) calc(100vw - 2.4rem), 58vw"
            />
          </span>
        ))}
      </button>
      <div className="project-gallery-bar">
        <figcaption>{current.label}</figcaption>
        <div className="project-gallery-controls">
          <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous image">
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <div className="project-gallery-markers" aria-label="Choose an image">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                aria-label={image.label}
                aria-current={index === active ? "true" : undefined}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
          <button type="button" onClick={() => goTo(active + 1)} aria-label="Next image">
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {current.label}, image {active + 1} of {images.length}
      </p>
      <dialog
        ref={dialogRef}
        className="project-chart-dialog"
        aria-labelledby={titleId}
        onClose={() => {
          setDialogOpen(false);
          stageRef.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
      >
        <div className="project-chart-dialog-bar">
          <h2 id={titleId}>{current.label}</h2>
          <div className="project-gallery-controls">
            <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous image">
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <div className="project-gallery-markers">
              {images.map((image, index) => (
                <button
                  key={`${image.src}-dialog`}
                  type="button"
                  aria-label={image.label}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>
            <button type="button" onClick={() => goTo(active + 1)} aria-label="Next image">
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
          <button className="project-chart-dialog-close" type="button" onClick={closeDialog}>
            <X size={18} aria-hidden="true" />
            <span className="sr-only">Close full image</span>
          </button>
        </div>
        <Image
          src={current.src}
          alt={current.alt}
          width={1200}
          height={760}
          sizes="min(1200px, calc(100vw - 2rem))"
        />
      </dialog>
    </figure>
  );
}
