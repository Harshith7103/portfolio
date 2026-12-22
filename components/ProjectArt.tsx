import type { Project } from "@/data/portfolio";

// Abstract previews of each project. Decorative only, not real results.
export default function ProjectArt({ kind }: { kind: Project["art"] }) {
  return (
    <svg className={`art art-${kind}`} viewBox="0 0 360 168" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {kind === "sentiment" && (
        <>
          {[34, 72, 110].map((y, i) => (
            <g key={y}>
              <rect className="art-panel" x="36" y={y} width="288" height="28" rx="7" />
              <rect className="art-line" x="50" y={y + 11} width={[128, 158, 104][i]} height="6" rx="3" />
              <rect className={`class-${i}`} x="262" y={y + 8} width="48" height="12" rx="6" />
            </g>
          ))}
        </>
      )}
      {kind === "forecast" && (
        <>
          {[44, 80, 116].map((y) => <path key={y} className="art-grid" d={`M36 ${y}h288`} />)}
          <path className="art-area" d="M36 122l32-16 30 10 34-38 30 14 34-34 30 18 22-10V140H36Z" />
          <path className="art-stroke" d="M36 122l32-16 30 10 34-38 30 14 34-34 30 18 22-10" />
          <path className="art-stroke art-dashed" d="M248 66l26-20 24 8 26-24" />
          <circle className="art-dot" cx="248" cy="66" r="6" />
        </>
      )}
      {kind === "dashboard" && (
        <>
          <rect className="art-panel" x="36" y="24" width="62" height="120" rx="8" />
          {[40, 58, 76].map((y) => <rect key={y} className="art-line" x="48" y={y} width="38" height="6" rx="3" />)}
          <rect className="art-panel" x="108" y="24" width="104" height="54" rx="8" />
          <path className="art-stroke" d="m120 62 20-14 18 8 20-20 22 10" />
          <rect className="art-panel" x="222" y="24" width="102" height="54" rx="8" />
          <circle className="art-ring" cx="273" cy="51" r="16" />
          <rect className="art-panel" x="108" y="88" width="216" height="56" rx="8" />
          {[20, 32, 24, 38, 28, 40, 30].map((h, i) => (
            <rect key={i} className="art-bar" x={126 + i * 27} y={136 - h} width="14" height={h} rx="3" />
          ))}
        </>
      )}
    </svg>
  );
}
