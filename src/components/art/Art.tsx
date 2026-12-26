import type { CSSProperties, ReactNode } from "react";
import type { Art as ArtKind } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Engineering line drawings used as visual motifs (single-line diagrams, panel elevations,
 * cable sections). Decorative: they never stand in for photos of ATA work.
 * `draw`: the strokes draw themselves (on reveal, or on load outside a reveal; motion.css).
 * `flow`: current runs along the busbar and feeders once drawn (single-line diagram only).
 */
export function Art({ kind, className, draw, flow, style }: { kind: ArtKind; className?: string; draw?: boolean; flow?: boolean; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 320 220"
      className={cn("h-auto w-full text-brand-700 dark:text-brand-300", draw && "art-draw", className)}
      style={style}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {DRAWINGS[kind]}
      {flow && FLOWS[kind]}
    </svg>
  );
}

/** Paths traced from source to loads, so the dashes travel the way the current does. */
const FLOWS: Partial<Record<ArtKind, ReactNode>> = {
  sld: (
    <g className="flow">
      <path d="M160 64v22M160 98v14" />
      <path d="M160 112H40M160 112h120" />
      {[70, 130, 190, 250].map((x) => (
        <path key={x} d={`M${x} 112v18M${x} 140v30`} />
      ))}
    </g>
  ),
};

const volt = "var(--color-volt-400)";

const breakerRows = (x: number, y: number, cols: number, rows: number, w = 22, h = 14, gap = 6) =>
  Array.from({ length: rows }).flatMap((_, r) =>
    Array.from({ length: cols }).map((__, c) => (
      <rect key={`${x}-${r}-${c}`} x={x + c * (w + gap)} y={y + r * (h + gap)} width={w} height={h} rx="2" />
    )),
  );

const DRAWINGS: Record<ArtKind, React.ReactNode> = {
  panel: (
    <g>
      <rect x="30" y="20" width="260" height="180" rx="6" />
      <path d="M95 20v180M160 20v180M225 20v180" />
      <rect x="42" y="34" width="42" height="28" rx="3" />
      <circle cx="63" cy="48" r="7" stroke={volt} />
      {breakerRows(104, 34, 2, 6, 22, 16, 8)}
      {breakerRows(169, 34, 2, 6, 22, 16, 8)}
      <rect x="236" y="34" width="44" height="60" rx="3" />
      <path d="M244 50h28M244 62h28M244 74h18" />
      <path d="M42 80h42v100H42z" />
      <path d="M52 100h22M52 116h22M52 132h22" />
      <path d="M236 110h44v70h-44z" />
      <path d="M30 200h260" strokeWidth="4" />
    </g>
  ),
  db: (
    <g>
      <rect x="70" y="20" width="180" height="180" rx="8" />
      <rect x="86" y="36" width="148" height="20" rx="3" />
      <path d="M96 46h30" stroke={volt} strokeWidth="4" />
      {breakerRows(86, 70, 8, 4, 14, 22, 5)}
      <path d="M86 180h148" />
    </g>
  ),
  sld: (
    <g>
      <circle cx="160" cy="30" r="14" />
      <circle cx="160" cy="50" r="14" />
      <path d="M160 64v22" />
      <path d="M152 86l16 12M160 98v14" />
      <path d="M40 112h240" strokeWidth="5" />
      {[70, 130, 190, 250].map((x) => (
        <g key={x}>
          <path d={`M${x} 112v18`} />
          <path d={`M${x - 7} 130l14 10`} />
          <path d={`M${x} 140v30`} />
          <rect x={x - 16} y="170" width="32" height="24" rx="3" />
        </g>
      ))}
      <path d="M160 64l-6 10h12z" stroke={volt} />
    </g>
  ),
  mcc: (
    <g>
      <rect x="40" y="20" width="240" height="180" rx="6" />
      <path d="M120 20v180M200 20v180" />
      {[0, 1, 2].map((c) =>
        [0, 1, 2, 3, 4].map((r) => (
          <g key={`${c}-${r}`}>
            <rect x={50 + c * 80} y={30 + r * 34} width="60" height="26" rx="3" />
            <circle cx={62 + c * 80} cy={43 + r * 34} r="4" stroke={r === 1 && c === 1 ? volt : "currentColor"} />
            <path d={`M72 ${43 + r * 34}h28`} transform={`translate(${c * 80} 0)`} />
          </g>
        )),
      )}
    </g>
  ),
  ats: (
    <g>
      <rect x="20" y="30" width="70" height="44" rx="4" />
      <path d="M38 52h34" />
      <circle cx="55" cy="150" r="26" />
      <path d="M45 150c4-8 8 8 12 0s8 8 12 0" />
      <path d="M90 52h60M81 150h69" />
      <path d="M150 52v30M150 150v-30" />
      <path d="M150 84l26 18" stroke={volt} strokeWidth="3" />
      <circle cx="150" cy="84" r="3" />
      <circle cx="150" cy="118" r="3" />
      <path d="M180 101h50" />
      <rect x="230" y="80" width="70" height="44" rx="4" />
      <path d="M248 96h34M248 108h22" />
    </g>
  ),
  sync: (
    <g>
      {[60, 160, 260].map((x) => (
        <g key={x}>
          <circle cx={x} cy="40" r="22" />
          <path d={`M${x - 10} 40c3-7 7 7 10 0s7 7 10 0`} />
          <path d={`M${x} 62v28`} />
          <path d={`M${x - 7} 90l14 10`} />
          <path d={`M${x} 100v20`} />
        </g>
      ))}
      <path d="M30 120h260" strokeWidth="5" />
      <path d="M160 120v40" />
      <rect x="120" y="160" width="80" height="40" rx="4" />
      <path d="M135 180h50" stroke={volt} strokeWidth="3" />
    </g>
  ),
  capacitor: (
    <g>
      <path d="M30 40h260" strokeWidth="4" />
      {[60, 110, 160, 210, 260].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 40v40`} />
          <rect x={x - 10} y="80" width="20" height="18" rx="2" />
          <path d={`M${x} 98v20M${x - 16} 118h32M${x - 16} 128h32M${x} 128v40`} stroke={i === 2 ? volt : "currentColor"} />
          <path d={`M${x - 10} 168h20`} />
        </g>
      ))}
    </g>
  ),
  cable: (
    <g>
      <circle cx="160" cy="110" r="88" />
      <circle cx="160" cy="110" r="78" />
      {[
        [128, 78],
        [192, 78],
        [128, 142],
        [192, 142],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="28" />
          <circle cx={x} cy={y} r="17" stroke={volt} />
        </g>
      ))}
    </g>
  ),
  armour: (
    <g>
      <circle cx="160" cy="110" r="92" />
      {Array.from({ length: 36 }).map((_, i) => {
        const a = (i / 36) * Math.PI * 2;
        return <circle key={i} cx={160 + Math.cos(a) * 80} cy={110 + Math.sin(a) * 80} r="6" />;
      })}
      <circle cx="160" cy="110" r="70" />
      {[
        [140, 90],
        [180, 90],
        [140, 130],
        [180, 130],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="18" stroke={volt} />
      ))}
    </g>
  ),
  flex: (
    <g>
      <path d="M30 170c40-120 80 40 120-60s80-60 140-20" strokeWidth="10" stroke="currentColor" opacity="0.25" />
      <path d="M30 170c40-120 80 40 120-60s80-60 140-20" />
      <circle cx="290" cy="90" r="10" stroke={volt} />
      <rect x="10" y="166" width="30" height="20" rx="3" />
    </g>
  ),
  control: (
    <g>
      {[50, 90, 130, 170].map((y, i) => (
        <g key={y}>
          <path d={`M30 ${y}c20-12 40 12 60 0s40 12 60 0 40 12 60 0 40 12 60 0 40 12 60 0`} />
          <path d={`M30 ${y}c20 12 40-12 60 0s40-12 60 0 40-12 60 0 40-12 60 0 40-12 60 0`} stroke={i === 1 ? volt : "currentColor"} />
        </g>
      ))}
    </g>
  ),
  fire: (
    <g>
      <circle cx="160" cy="110" r="88" />
      <circle cx="160" cy="110" r="76" strokeDasharray="4 5" stroke={volt} />
      <circle cx="160" cy="110" r="64" />
      {[
        [138, 88],
        [182, 88],
        [138, 132],
        [182, 132],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="20" />
          <circle cx={x} cy={y} r="14" strokeDasharray="3 3" />
        </g>
      ))}
    </g>
  ),
  wire: (
    <g>
      {[60, 110, 160].map((y, i) => (
        <g key={y}>
          <path d={`M30 ${y}h220`} strokeWidth="14" opacity="0.2" />
          <path d={`M30 ${y}h220`} />
          <path d={`M250 ${y}h40`} stroke={i === 0 ? volt : "currentColor"} strokeWidth="3" />
        </g>
      ))}
    </g>
  ),
  genset: (
    <g>
      <rect x="20" y="50" width="280" height="130" rx="8" />
      <path d="M20 180h280M40 180v20M280 180v20M30 200h260" />
      {[70, 82, 94, 106, 118, 130, 142].map((y) => (
        <path key={y} d={`M40 ${y}h70`} />
      ))}
      <rect x="130" y="70" width="90" height="70" rx="6" />
      <circle cx="175" cy="105" r="22" />
      <circle cx="175" cy="105" r="8" stroke={volt} />
      <rect x="235" y="70" width="45" height="55" rx="4" />
      <circle cx="250" cy="88" r="5" stroke={volt} />
      <circle cx="266" cy="88" r="5" />
      <path d="M245 108h26M245 116h18" />
      <path d="M250 50v-22h30v22" />
    </g>
  ),
  breaker: (
    <g>
      {[40, 110, 180, 250].map((x, i) => (
        <g key={x}>
          <rect x={x} y="40" width="50" height="140" rx="4" />
          <rect x={x + 15} y="85" width="20" height="40" rx="2" stroke={i === 1 ? volt : "currentColor"} />
          <path d={`M${x + 25} 85v-20M${x + 10} 160h30M${x + 10} 55h30`} />
        </g>
      ))}
      <path d="M30 40h280M30 180h280" strokeDasharray="4 6" />
    </g>
  ),
  building: (
    <g>
      <rect x="60" y="30" width="110" height="170" rx="4" />
      <rect x="190" y="80" width="80" height="120" rx="4" />
      {[50, 75, 100, 125, 150].map((y) => (
        <g key={y}>
          <rect x="78" y={y} width="20" height="14" rx="2" />
          <rect x="108" y={y} width="20" height="14" rx="2" />
          <rect x="138" y={y} width="20" height="14" rx="2" />
        </g>
      ))}
      {[100, 128, 156].map((y) => (
        <path key={y} d={`M205 ${y}h50`} />
      ))}
      <path d="M40 200h250" />
      <path d="M115 30V12" stroke={volt} />
      <circle cx="115" cy="10" r="3" stroke={volt} />
    </g>
  ),
  map: (
    <g>
      <path d="M40 60l70-25 80 25 90-25v140l-90 25-80-25-70 25z" />
      <path d="M110 35v140M190 60v140" strokeDasharray="4 6" />
      {[
        [90, 120],
        [160, 95],
        [230, 130],
      ].map(([x, y], i) => (
        <g key={x}>
          <path d={`M${x} ${y}c0-14 22-14 22 0 0 12-11 24-11 24s-11-12-11-24z`} stroke={i === 1 ? volt : "currentColor"} />
          <circle cx={x + 11} cy={y} r="4" />
        </g>
      ))}
    </g>
  ),
};
