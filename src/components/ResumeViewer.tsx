"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Download, X } from "lucide-react";
import { site } from "@/data/site";

const ResumeContext = createContext<{ openResume: () => void } | null>(null);

export function useResume() {
  const value = useContext(ResumeContext);
  if (!value) {
    throw new Error("useResume must be used within ResumeProvider");
  }
  return value;
}

function ResumeDocument({ active }: { active: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");

  useEffect(() => {
    if (!active) return;
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    setStatus("loading");
    host.replaceChildren();

    (async () => {
      try {
        await new Promise<void>((resolve) => {
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
        });
        if (cancelled) return;

        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        const pdfBytes = await fetch(site.resumePath).then((response) => {
          if (!response.ok) throw new Error("Resume file unavailable");
          return response.arrayBuffer();
        });
        if (cancelled) return;
        const pdf = await pdfjs.getDocument({ data: pdfBytes }).promise;
        if (cancelled) return;

        const width = Math.min(860, Math.max(280, (host.clientWidth || window.innerWidth) - 32));

        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
          const page = await pdf.getPage(pageNumber);
          if (cancelled) return;
          const base = page.getViewport({ scale: 1 });
          const scale = (width / base.width) * (window.devicePixelRatio || 1);
          const viewport = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          canvas.style.width = `${width}px`;
          canvas.style.height = `${(width / base.width) * base.height}px`;
          canvas.setAttribute("role", "img");
          canvas.setAttribute("aria-label", `Muhammad Awais resume, page ${pageNumber}`);
          const context = canvas.getContext("2d");
          if (!context) throw new Error("Canvas unavailable");
          await page.render({ canvas, viewport }).promise;
          if (cancelled) return;
          host.appendChild(canvas);
        }
        if (!cancelled) setStatus("ready");
      } catch (error) {
        console.error(error);
        if (!cancelled) setStatus("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [active]);

  return (
    <div className="resume-sheet">
      {status === "loading" ? <p className="resume-status">Loading resume…</p> : null}
      {status === "error" ? (
        <p className="resume-status">
          The resume could not be drawn here.{" "}
          <a href={site.resumePath} download="Muhammad_Awais_Resume.pdf">
            Download the PDF
          </a>
          .
        </p>
      ) : null}
      <div ref={hostRef} className="resume-pages" />
    </div>
  );
}

export function ResumeProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);

  const openResume = useCallback(() => {
    setOpen(true);
    dialogRef.current?.showModal();
  }, []);

  const closeResume = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.setAttribute("closedby", "any");

    const onClose = () => setOpen(false);
    dialog.addEventListener("close", onClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", onClose);
    }

    const onClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    };

    dialog.addEventListener("click", onClick);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <ResumeContext.Provider value={{ openResume }}>
      {children}
      <dialog ref={dialogRef} className="resume-dialog" aria-labelledby={titleId}>
        <div className="resume-dialog-bar">
          <h1 id={titleId}>Resume</h1>
          <div className="resume-dialog-actions">
            <a
              className="btn btn-dark"
              href={site.resumePath}
              download="Muhammad_Awais_Resume.pdf"
            >
              <Download size={16} />
              Download
            </a>
            <button
              className="resume-dialog-close"
              type="button"
              onClick={closeResume}
              autoFocus
            >
              <X size={18} />
              <span className="sr-only">Close resume</span>
            </button>
          </div>
        </div>
        <ResumeDocument active={open} />
      </dialog>
    </ResumeContext.Provider>
  );
}

export function ResumeOpenButton({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { openResume } = useResume();
  return (
    <button className={className} type="button" onClick={openResume}>
      {children}
    </button>
  );
}
