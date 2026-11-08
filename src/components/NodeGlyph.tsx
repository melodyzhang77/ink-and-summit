import type { Topology } from "@/lib/types";

/**
 * A botanical glyph rendered inside the map SVG. Returns a <g> centred on the
 * local origin (0,0), spanning roughly ±27 units vertically.
 *
 * These are drawn "arty" rather than iconic — real bark, branches and leaf
 * clusters instead of flat triangles, and stems + leaves + petals for flowers.
 */

function Bloom({
  x,
  y,
  s = 1,
  tone = "gold",
}: {
  x: number;
  y: number;
  s?: number;
  tone?: "gold" | "cream";
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-5.2"
          rx="2.5"
          ry="5"
          className={tone === "gold" ? (i % 2 ? "fill-cream" : "fill-gold") : "fill-cream"}
          opacity={i % 2 ? 0.75 : 0.95}
          transform={`rotate(${angle})`}
        />
      ))}
      <circle r="2.6" className="fill-bark" />
      <circle r="1.2" className="fill-gold" />
    </g>
  );
}

export function NodeGlyph({ topology }: { topology: Topology }) {
  if (topology === "flower") {
    return (
      <g>
        <ellipse cx="0" cy="25" rx="15" ry="3.5" className="fill-ink" opacity="0.12" />

        {/* stems */}
        <path
          d="M -10 25 C -10 15 -9 9 -6 3"
          className="stroke-moss"
          strokeWidth="1.7"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 0 25 C 0 15 2 9 6 2"
          className="stroke-moss"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 10 25 C 10 16 9 10 7 5"
          className="stroke-moss"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />

        {/* leaves */}
        <path d="M -8 15 Q -14 12 -16 5 Q -10 8 -8 13 Z" className="fill-fern" />
        <path d="M 7 12 Q 13 9 15 3 Q 10 6 7 11 Z" className="fill-fern" />
        <path d="M -2 18 Q 2 15 4 10 Q 1 14 -2 17 Z" className="fill-fern" opacity="0.85" />

        {/* blooms */}
        <Bloom x={-6} y={1} s={0.95} />
        <Bloom x={6} y={0} s={1.1} />
        <Bloom x={8} y={3} s={0.8} tone="cream" />
      </g>
    );
  }

  if (topology === "tree") {
    return (
      <g>
        <ellipse cx="0" cy="24" rx="16" ry="4" className="fill-ink" opacity="0.14" />

        {/* trunk — tapered with root flare and a slight curve */}
        <path
          d="M -4 24 C -4 15 -2 11 -1 6 C -1 1 -1 -3 -1 -7 L 3 -7 C 3 -3 3 1 3 6 C 4 11 5 15 5 24 Z"
          className="fill-bark"
        />

        {/* branches */}
        <path
          d="M 1 7 C 5 5 10 3 15 -1"
          className="stroke-bark"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M -1 10 C -4 8 -8 7 -11 5"
          className="stroke-bark"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />

        {/* bark grain */}
        <path d="M -1 23 L -1 9" className="stroke-bark-deep" strokeWidth="0.8" opacity="0.5" fill="none" />
        <path d="M 2 23 L 2 10" className="stroke-bark-deep" strokeWidth="0.8" opacity="0.45" fill="none" />

        {/* foliage — layered clumps, dark to light */}
        <circle cx="-10" cy="-11" r="7.5" className="fill-fern" />
        <circle cx="11" cy="-11" r="7" className="fill-fern" />
        <circle cx="-1" cy="-18" r="9" className="fill-moss" />
        <circle cx="-7" cy="-15" r="6.5" className="fill-moss" />
        <circle cx="8" cy="-15" r="6" className="fill-moss" />
        <circle cx="-2" cy="-14" r="6" className="fill-sage" opacity="0.9" />
        <circle cx="4" cy="-9" r="4.5" className="fill-sage" opacity="0.8" />
        <circle cx="-11" cy="-7" r="4" className="fill-sage" opacity="0.7" />
        <circle cx="-4" cy="-19" r="2.2" className="fill-gold" opacity="0.55" />
        <circle cx="7" cy="-17" r="1.8" className="fill-gold" opacity="0.45" />
      </g>
    );
  }

  if (topology === "shrub") {
    return (
      <g>
        <circle cx="-11" cy="3" r="11" className="fill-sage" />
        <circle cx="11" cy="3" r="11" className="fill-sage" />
        <circle cx="0" cy="-6" r="12" className="fill-moss" />
        <circle cx="0" cy="5" r="9" className="fill-fern" />
      </g>
    );
  }

  // river — a floating "note" with a wave
  return (
    <g>
      <rect
        x="-16"
        y="-13"
        width="32"
        height="26"
        rx="4"
        className="fill-card stroke-line"
        strokeWidth="1.5"
      />
      <path
        d="M-10 -2 q5 -5 10 0 t10 0"
        className="stroke-water"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M-10 4 q5 -5 10 0 t10 0"
        className="stroke-water"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        opacity="0.6"
      />
    </g>
  );
}
