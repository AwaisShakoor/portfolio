"use client";

import { useEffect, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { navItems, site } from "@/data/site";
import { useResume } from "@/components/ResumeViewer";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");
  const { openResume } = useResume();

  useEffect(() => {
    const ids = navItems.map((item) => item.href.slice(1));
    const onScroll = () => {
      const offset = 120;
      let current = "#top";
      for (const id of ids) {
        const node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top <= offset) current = `#${id}`;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const viewResume = () => {
    setOpen(false);
    openResume();
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" className="brand">
          <span className="brand-mark">{site.shortName}</span>
          <span>
            <strong>{site.name}</strong>
            <small>{site.role}</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href ? "is-active" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button className="btn btn-dark resume-desktop" type="button" onClick={openResume}>
          <FileText size={16} aria-hidden="true" />
          Resume
        </button>
        <button
          className="mobile-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="mobile-panel" aria-label="Mobile">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <button className="btn btn-dark" type="button" onClick={viewResume}>
            <FileText size={16} aria-hidden="true" />
            View resume
          </button>
        </nav>
      ) : null}
    </header>
  );
}
