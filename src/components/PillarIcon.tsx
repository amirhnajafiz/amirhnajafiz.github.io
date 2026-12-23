import type { PillarId } from "../types/content";

/* Animated illustrations for the three research pillars. Motion is pure CSS
   (see `.pillar-art` in global.css), so it is switched off automatically by
   the prefers-reduced-motion rule. Every stroke uses currentColor. */

/** Operating Systems: a CPU whose pins light up in sequence around a pulsing core. */
function OsArt() {
  const pins = [
    "M24 6v8", "M32 6v8", "M40 6v8",
    "M58 24h-8", "M58 32h-8", "M58 40h-8",
    "M40 58v-8", "M32 58v-8", "M24 58v-8",
    "M6 40h8", "M6 32h8", "M6 24h8",
  ];
  return (
    <svg viewBox="0 0 64 64" className="pillar-art art-os" aria-hidden="true">
      <rect x="14" y="14" width="36" height="36" rx="6" className="frame" />
      {pins.map((d, i) => (
        <path key={d} d={d} className="pin" style={{ animationDelay: `${i * 0.18}s` }} />
      ))}
      <rect x="24" y="24" width="16" height="16" rx="3" className="core" />
      <path d="M28 32h8M32 28v8" className="core-mark" />
    </svg>
  );
}

/** Storage for AI: a disk stack streaming data blocks up into a neural node. */
function StorageArt() {
  return (
    <svg viewBox="0 0 64 64" className="pillar-art art-storage" aria-hidden="true">
      {/* neural node */}
      <circle cx="32" cy="12" r="6" className="node" />
      <path d="M26 12H16M38 12h10M28 8l-6-5M36 8l6-5" className="synapse" />
      {/* data packets travelling upward */}
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x="30"
          y="30"
          width="4"
          height="4"
          rx="1"
          className="packet"
          style={{ animationDelay: `${i * 0.6}s` }}
        />
      ))}
      {/* disk stack */}
      <g className="disks">
        <ellipse cx="32" cy="38" rx="16" ry="5" className="disk-top" />
        <path d="M16 38v16c0 2.8 7.2 5 16 5s16-2.2 16-5V38" className="frame" />
        <path d="M16 46c0 2.8 7.2 5 16 5s16-2.2 16-5" className="frame" />
        <circle cx="42" cy="49" r="1.2" className="led" />
        <circle cx="42" cy="57" r="1.2" className="led led-2" />
      </g>
    </svg>
  );
}

/** AI Agent Security: a shield sweeping a scan line over an agent. */
function SecurityArt() {
  const shield = "M32 58s20-9 20-26V14L32 6 12 14v18c0 17 20 26 20 26Z";
  return (
    <svg viewBox="0 0 64 64" className="pillar-art art-security" aria-hidden="true">
      <defs>
        <clipPath id="shield-clip">
          <path d={shield} />
        </clipPath>
      </defs>
      <path d={shield} className="frame shield" />
      {/* agent */}
      <path d="M32 18v4" className="frame" />
      <circle cx="32" cy="17" r="1.6" className="antenna" />
      <rect x="22" y="22" width="20" height="16" rx="4" className="frame" />
      <circle cx="28" cy="30" r="1.8" className="eye" />
      <circle cx="36" cy="30" r="1.8" className="eye" />
      <path d="M26 44h12" className="frame" />
      {/* scan line */}
      <g clipPath="url(#shield-clip)">
        <rect x="8" y="6" width="48" height="3" className="scan" />
      </g>
    </svg>
  );
}

export function PillarArt({ id }: { id: PillarId }) {
  if (id === "os") return <OsArt />;
  if (id === "storage") return <StorageArt />;
  return <SecurityArt />;
}
