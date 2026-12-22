"use client";

import { Code2, Database, Layers, Server, Wrench } from "lucide-react";
import {
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { skillGroups } from "@/data/site";

const icons = {
  frontend: Code2,
  backend: Server,
  database: Database,
  tools: Wrench,
} as const;

export function SkillBoard() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const [marker, setMarker] = useState({ x: 0, y: 0, w: 0, h: 0 });

  useLayoutEffect(() => {
    const updateMarker = () => {
      const tab = tabRefs.current[active];
      if (!tab) return;
      setMarker({
        x: tab.offsetLeft,
        y: tab.offsetTop,
        w: tab.offsetWidth,
        h: tab.offsetHeight,
      });
    };

    updateMarker();
    const list = listRef.current;
    const tab = tabRefs.current[active];
    if (list && tab) {
      const left = tab.offsetLeft;
      const right = left + tab.offsetWidth;
      if (left < list.scrollLeft) list.scrollLeft = left - 8;
      else if (right > list.scrollLeft + list.clientWidth) {
        list.scrollLeft = right - list.clientWidth + 8;
      }
    }
    window.addEventListener("resize", updateMarker);
    return () => window.removeEventListener("resize", updateMarker);
  }, [active]);

  const select = (index: number, focus = false) => {
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();
  };

  const previewOnHover = (index: number) => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setActive(index);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = skillGroups.length - 1;
    let next = active;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = active === last ? 0 : active + 1;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = active === 0 ? last : active - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    } else {
      return;
    }

    event.preventDefault();
    select(next, true);
  };

  return (
    <div className="skill-board">
      <div
        ref={listRef}
        className="skill-tabs"
        role="tablist"
        aria-label="Skill domains"
        onKeyDown={onKeyDown}
      >
        <span
          className="skill-tab-marker"
          aria-hidden="true"
          style={{
            width: marker.w,
            height: marker.h,
            transform: `translate(${marker.x}px, ${marker.y}px)`,
          }}
        />
        {skillGroups.map((group, index) => {
          const selected = index === active;
          const Icon = icons[group.id];
          return (
            <button
              key={group.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`skill-tab-${group.id}`}
              className="skill-tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              onMouseEnter={() => previewOnHover(index)}
              onFocus={() => setActive(index)}
            >
              <span className="skill-tab-index">{group.index}</span>
              <Icon className="skill-tab-icon" size={18} aria-hidden="true" />
              <span className="skill-tab-label">{group.title}</span>
            </button>
          );
        })}
      </div>

      <div className="skill-panels">
        {skillGroups.map((group, index) => {
          const selected = index === active;
          return (
            <div
              key={group.id}
              role="tabpanel"
              id={`skill-panel-${group.id}`}
              className="skill-panel"
              aria-labelledby={`skill-tab-${group.id}`}
              hidden={!selected}
              tabIndex={selected ? 0 : undefined}
            >
              <div className="skill-panel-body" key={selected ? group.id : `${group.id}-idle`}>
                <h3>{group.heading}</h3>
                <p className="skill-blurb">{group.blurb}</p>
                <div className="chip-row skill-chip-row">
                  {group.items.map((item, itemIndex) => (
                    <span
                      key={item}
                      className="chip"
                      style={{ ["--i" as string]: itemIndex }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="skill-used">
                  <span className="skill-used-icon" aria-hidden="true">
                    <Layers size={15} />
                  </span>
                  <span>Used on</span>
                  <strong>{group.usedOn}</strong>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
