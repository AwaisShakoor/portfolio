import { orbitSkills, site } from "@/data/site";

function OrbitRing({
  items,
  ring,
}: {
  items: readonly string[];
  ring: "inner" | "outer";
}) {
  return (
    <div className={`orbit-ring orbit-ring-${ring}`}>
      {items.map((item, index) => (
        <span
          key={item}
          className="orbit-slot"
          style={{
            ["--i" as string]: index,
            ["--n" as string]: items.length,
            ["--offset" as string]: ring === "inner" ? 0.5 : 0,
          }}
        >
          <span className={`orbit-chip orbit-chip-${ring}`}>{item}</span>
        </span>
      ))}
    </div>
  );
}

export function StackOrbit() {
  return (
    <div className="stack-orbit">
      <div className="orbit-stage" aria-hidden="true">
        <span className="orbit-track orbit-track-outer" />
        <span className="orbit-track orbit-track-inner" />
        <OrbitRing items={orbitSkills.outer} ring="outer" />
        <OrbitRing items={orbitSkills.inner} ring="inner" />
        <div className="orbit-core">
          <strong>{site.experienceYears}</strong>
          <span>experience</span>
        </div>
      </div>
      <p className="sr-only">
        {site.experienceYears} of experience. Skills orbit:{" "}
        {[...orbitSkills.inner, ...orbitSkills.outer].join(", ")}.
      </p>
    </div>
  );
}
