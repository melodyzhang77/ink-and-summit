"use client";

import {
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";
import type { Method, Language } from "@/lib/types";
import type { Dict } from "@/lib/i18n";
import { NodeGlyph } from "./NodeGlyph";

const W = 1600;
const H = 1000;

const STARS: [number, number][] = [
  [120, 90],
  [260, 60],
  [420, 130],
  [560, 70],
  [700, 120],
  [840, 60],
  [980, 110],
  [1120, 80],
  [1300, 100],
  [1460, 60],
  [90, 220],
  [360, 200],
  [620, 210],
  [900, 200],
  [1180, 220],
  [1500, 180],
  [220, 300],
  [760, 260],
  [1040, 260],
  [1340, 280],
];

/* ------------------------------------------------------------------ */
/* Deterministic scatter — a seeded PRNG so the "natural" clutter is    */
/* stable across renders (no flicker on re-render / lang / day-night).  */
/* ------------------------------------------------------------------ */

function mulberry32(seed: number): () => number {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20260910);

// Grass tufts in the near meadow (below the river).
const GRASS = Array.from({ length: 90 }, () => ({
  x: rand() * W,
  y: 762 + rand() * 220,
  s: 0.6 + rand() * 0.9,
  r: (rand() - 0.5) * 44,
  o: 0.28 + rand() * 0.3,
}));

// Tiny glitter — dew by day, fireflies by night. A few twinkle.
const GLITTER = Array.from({ length: 58 }, (_, i) => ({
  x: rand() * W,
  y: 718 + rand() * 265,
  r: 1 + rand() * 2.6,
  twinkle: i % 4 === 0,
  tone: (["gold", "cream", "sage"] as const)[Math.floor(rand() * 3)],
  o: 0.4 + rand() * 0.5,
}));

// Rocks on the mid-hills (above the river) and foreground meadow (below).
const HILL_ROCKS = Array.from({ length: 12 }, () => ({
  x: 80 + rand() * 1440,
  y: 540 + rand() * 45,
  rx: 7 + rand() * 15,
  ry: 4 + rand() * 7,
  r: (rand() - 0.5) * 40,
  o: 0.6 + rand() * 0.3,
}));
const MEADOW_ROCKS = Array.from({ length: 15 }, () => ({
  x: 60 + rand() * 1500,
  y: 790 + rand() * 150,
  rx: 8 + rand() * 20,
  ry: 5 + rand() * 9,
  r: (rand() - 0.5) * 40,
  o: 0.6 + rand() * 0.3,
}));

// Small wildflowers dotting the foreground meadow.
const MEADOW_FLOWERS = Array.from({ length: 48 }, () => ({
  x: rand() * W,
  y: 770 + rand() * 200,
  s: 0.8 + rand() * 1.6,
  rot: rand() * 360,
  tone: (["gold", "cream"] as const)[Math.floor(rand() * 2)],
  o: 0.6 + rand() * 0.4,
}));

// Soft contour lines that suggest rolling terrain (arty, not literal).
const RIDGES = [
  "M-200 585 Q 200 520 560 545 Q 900 520 1200 560 Q 1500 540 1800 570",
  "M-200 645 Q 300 600 720 620 Q 1100 600 1500 630 Q 1650 625 1800 640",
];

// Distant forest line silhouettes along the mid-hills.
const TREELINE = Array.from({ length: 42 }, () => ({
  x: rand() * W,
  y: 572 + rand() * 118,
  s: 0.7 + rand() * 1.1,
  o: 0.3 + rand() * 0.35,
}));

// River glints — sampled along the actual river centreline.
function cubicP(
  a: [number, number],
  c1: [number, number],
  c2: [number, number],
  b: [number, number],
  t: number
): [number, number] {
  const u = 1 - t;
  return [
    u * u * u * a[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * b[0],
    u * u * u * a[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * b[1],
  ];
}
const RIVER_SEGS: [
  [number, number],
  [number, number],
  [number, number],
  [number, number]
][] = [
  [[-800, 690], [-650, 680], [-500, 660], [-400, 700]],
  [[-400, 700], [-200, 680], [-100, 650], [100, 690]],
  [[100, 690], [300, 730], [460, 760], [720, 740]],
  [[720, 740], [980, 720], [1080, 600], [1320, 640]],
  [[1320, 640], [1460, 660], [1600, 660], [1800, 670]],
  [[1800, 670], [2000, 680], [2200, 670], [2400, 660]],
  [[2400, 660], [2500, 650], [2550, 655], [2600, 660]],
];
const RIVER_GLINTS = Array.from({ length: 50 }, (_, i) => {
  const seg = RIVER_SEGS[i % 7];
  const t = ((i / 43) * 7) % 1;
  const [x, y] = cubicP(seg[0], seg[1], seg[2], seg[3], t);
  return { x, y, r: 1.2 + (i % 3), o: 0.25 + ((i * 0.37) % 1) * 0.4, twinkle: i % 3 === 0 };
});

// Soft clouds for the day sky.
const CLOUDS = Array.from({ length: 5 }, () => ({
  x: 60 + rand() * 1480,
  y: 70 + rand() * 130,
  rx: 70 + rand() * 110,
  ry: 12 + rand() * 15,
  o: 0.22 + rand() * 0.28,
}));

// A few distant birds drifting through the day sky.
const BIRDS = Array.from({ length: 5 }, () => ({
  x: 100 + rand() * 1400,
  y: 90 + rand() * 120,
  s: 0.7 + rand() * 0.8,
  o: 0.35 + rand() * 0.3,
}));

// Snow caps on the far peaks (day only — snow recedes into night).
const SNOWCAPS: [number, number, number][] = [
  [-600, 440, 24],
  [-200, 500, 22],
  [40, 400, 26],
  [400, 360, 30],
  [760, 390, 28],
  [1120, 400, 28],
  [1480, 410, 24],
  [2000, 440, 26],
  [2400, 460, 22],
];

interface MapSceneProps {
  methods: Method[];
  lang: Language;
  t: Dict;
  isNight: boolean;
  savedIds: string[];
  onSelect: (method: Method) => void;
}

const WORLD = { minX: -800, maxX: 2600, minY: -150, maxY: 1150 };
const MIN_ZOOM = 0.9;
const MAX_ZOOM = 4;

function clampNum(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

// Keep the map explorable without ever losing it: zoom is bounded, and the
// world point under the viewBox centre (800, 500) stays inside the landscape.
function clampView(v: { x: number; y: number; k: number }) {
  const k = clampNum(v.k, MIN_ZOOM, MAX_ZOOM);
  return {
    x: clampNum(v.x, 800 - WORLD.maxX * k, 800 - WORLD.minX * k),
    y: clampNum(v.y, 500 - WORLD.maxY * k, 500 - WORLD.minY * k),
    k,
  };
}

// A woven network: every method links to its nearest neighbour in the SAME
// group (a "family" thread) and its nearest neighbour in the OTHER group
// (a "bridge"), so trees and flowers mix into one constellation rather than
// two separate groves.
interface TrailEdge {
  a: Method;
  b: Method;
  kind: "same" | "cross";
}

function buildTrails(methods: Method[]): TrailEdge[] {
  const edges: TrailEdge[] = [];
  const seen = new Set<string>();

  const push = (a: Method, b: Method | null) => {
    if (!b) return;
    const key = [a.id, b.id].sort().join("|");
    if (seen.has(key)) return;
    seen.add(key);
    edges.push({ a, b, kind: a.topology === b.topology ? "same" : "cross" });
  };

  for (const a of methods) {
    let same: Method | null = null;
    let sameD = Infinity;
    let cross: Method | null = null;
    let crossD = Infinity;
    for (const b of methods) {
      if (a.id === b.id) continue;
      const d = (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
      if (a.topology === b.topology) {
        if (d < sameD) {
          sameD = d;
          same = b;
        }
      } else if (d < crossD) {
        crossD = d;
        cross = b;
      }
    }
    push(a, same);
    push(a, cross);
  }

  return edges;
}

export function MapScene({
  methods,
  lang,
  t,
  isNight,
  savedIds,
  onSelect,
}: MapSceneProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [view, setView] = useState({ x: 0, y: 0, k: 1 });
  const gesture = useRef({
    pointers: new Map<number, { x: number; y: number }>(),
    moved: false,
    pressedId: null as string | null,
    startPointer: { x: 0, y: 0 },
    startView: { x: 0, y: 0 },
    startScale: 1,
    pinchDist: 0,
  });

  // Screen → viewBox coordinates (accounts for the preserveAspectRatio slice).
  function screenToSvg(clientX: number, clientY: number) {
    const svg = svgRef.current;
    const pt = svg?.createSVGPoint();
    const ctm = svg?.getScreenCTM();
    if (!svg || !pt || !ctm) return { x: 0, y: 0 };
    pt.x = clientX;
    pt.y = clientY;
    const p = pt.matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  }

  function zoomAt(clientX: number, clientY: number, factor: number) {
    const p = screenToSvg(clientX, clientY);
    setView((prev) => {
      const k = clampNum(prev.k * factor, MIN_ZOOM, MAX_ZOOM);
      const ratio = k / prev.k;
      return clampView({
        x: p.x - (p.x - prev.x) * ratio,
        y: p.y - (p.y - prev.y) * ratio,
        k,
      });
    });
  }

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const g = gesture.current;
    g.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (g.pointers.size === 1) {
      g.moved = false;
      const el = e.target instanceof Element ? e.target : null;
      g.pressedId =
        el?.closest("[data-method-id]")?.getAttribute("data-method-id") ?? null;
      g.startPointer = { x: e.clientX, y: e.clientY };
      g.startView = { x: view.x, y: view.y };
      g.startScale = svgRef.current?.getScreenCTM()?.a || 1;
    } else if (g.pointers.size === 2) {
      g.pressedId = null;
      const [a, b] = [...g.pointers.values()];
      g.pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
      g.moved = true; // a pinch is never a click
    }
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g.pointers.has(e.pointerId)) return;
    g.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (g.pointers.size === 1) {
      const dx = (e.clientX - g.startPointer.x) / g.startScale;
      const dy = (e.clientY - g.startPointer.y) / g.startScale;
      if (Math.abs(dx) + Math.abs(dy) > 4) g.moved = true;
      if (g.moved) {
        setView((prev) =>
          clampView({ x: g.startView.x + dx, y: g.startView.y + dy, k: prev.k })
        );
      }
    } else if (g.pointers.size === 2) {
      const [a, b] = [...g.pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      if (g.pinchDist > 0) zoomAt(mid.x, mid.y, dist / g.pinchDist);
      g.pinchDist = dist;
    }
  }

  function onPointerUp(e: ReactPointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    g.pointers.delete(e.pointerId);
    if (g.pointers.size === 1) {
      // Leaving a pinch — re-anchor the remaining finger for a clean drag.
      const [p] = [...g.pointers.values()];
      g.startPointer = p;
      g.startView = { x: view.x, y: view.y };
      g.startScale = svgRef.current?.getScreenCTM()?.a || 1;
      g.moved = false;
    } else if (g.pointers.size === 0) {
      // A clean tap (no drag) on a node opens it.
      if (!g.moved && g.pressedId) {
        const m = methods.find((x) => x.id === g.pressedId);
        if (m) onSelect(m);
      }
      g.pressedId = null;
    }
  }

  function onWheel(e: ReactWheelEvent<HTMLDivElement>) {
    zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.0016));
  }

  function handleSelect(m: Method) {
    if (gesture.current.moved) {
      gesture.current.moved = false;
      return;
    }
    onSelect(m);
  }

  const title = (m: Method) => (lang === "cn" ? m.titleCn : m.titleEn);
  const trails = useMemo(() => buildTrails(methods), [methods]);

  // Aerial perspective: nodes higher up the map are "farther", so they are
  // drawn a touch smaller and hazier; lower nodes sit in the near meadow.
  const ys = methods.map((m) => m.y);
  const yMin = Math.min(...ys);
  const yMax = Math.max(...ys);

  return (
    <div
      className="absolute inset-0 select-none"
      style={{ touchAction: "none" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={onWheel}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--sky-top)" }} />
            <stop offset="1" style={{ stopColor: "var(--sky-bottom)" }} />
          </linearGradient>
          <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--sky-bottom)", stopOpacity: 0 }} />
            <stop offset="1" style={{ stopColor: "var(--sky-bottom)", stopOpacity: 0.7 }} />
          </linearGradient>
          <linearGradient id="mtnShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--fg)", stopOpacity: 0 }} />
            <stop offset="1" style={{ stopColor: "var(--fg)", stopOpacity: 0.12 }} />
          </linearGradient>
          <radialGradient id="sunHalo" cx="0.5" cy="0.3" r="0.5">
            <stop offset="0" style={{ stopColor: "var(--celestial)", stopOpacity: 0.08 }} />
            <stop offset="1" style={{ stopColor: "var(--celestial)", stopOpacity: 0 }} />
          </radialGradient>
          <pattern id="grain" width="11" height="11" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.6" style={{ fill: "var(--fg)", opacity: 0.05 }} />
            <circle cx="6" cy="3" r="0.4" style={{ fill: "var(--fg)", opacity: 0.04 }} />
            <circle cx="9" cy="8" r="0.7" style={{ fill: "var(--fg)", opacity: 0.03 }} />
            <circle cx="3" cy="7" r="0.5" style={{ fill: "var(--fg)", opacity: 0.04 }} />
            <circle cx="5" cy="10" r="0.35" style={{ fill: "var(--fg)", opacity: 0.03 }} />
            <circle cx="10" cy="4" r="0.45" style={{ fill: "var(--fg)", opacity: 0.035 }} />
          </pattern>
          <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.7">
            <stop offset="0" style={{ stopColor: "var(--fg)", stopOpacity: 0 }} />
            <stop offset="0.7" style={{ stopColor: "var(--fg)", stopOpacity: 0 }} />
            <stop offset="1" style={{ stopColor: "var(--fg)", stopOpacity: 0.08 }} />
          </radialGradient>
        </defs>

        {/* sky */}
        <rect x="0" y="0" width={W} height={H} fill="url(#sky)" />
        {/* subtle sun/moon glow behind the celestial body */}
        <rect x="0" y="0" width={W} height={H} fill="url(#sunHalo)" />

        {/* celestial — sun + clouds (day) or moon + stars (night) */}
        {isNight ? (
          <g>
            <circle
              cx="1240"
              cy="170"
              r="110"
              style={{ fill: "var(--celestial)", opacity: 0.12 }}
            />
            <circle cx="1240" cy="170" r="58" className="fill-celestial" />
            <circle cx="1218" cy="154" r="52" className="fill-sky-top" />
            {STARS.map(([sx, sy], i) => (
              <circle
                key={i}
                cx={sx}
                cy={sy}
                r={i % 3 === 0 ? 3 : 2}
                className="animate-twinkle fill-celestial"
                style={{ animationDelay: `${(i * 0.37) % 3}s` }}
              />
            ))}
          </g>
        ) : (
          <g>
            <circle
              cx="1240"
              cy="170"
              r="120"
              style={{ fill: "var(--celestial)", opacity: 0.16 }}
            />
            <circle cx="1240" cy="170" r="60" className="fill-celestial" />
            <ellipse
              cx="280"
              cy="180"
              rx="130"
              ry="30"
              className="fill-cream"
              opacity="0.55"
            />
            <ellipse
              cx="640"
              cy="140"
              rx="170"
              ry="34"
              className="fill-cream"
              opacity="0.4"
            />
            {CLOUDS.map((c, i) => (
              <g key={i} opacity={c.o}>
                <ellipse cx={c.x} cy={c.y} rx={c.rx} ry={c.ry} className="fill-cream" />
                <ellipse cx={c.x - c.rx * 0.35} cy={c.y - c.ry * 0.4} rx={c.rx * 0.55} ry={c.ry * 0.95} className="fill-cream" />
                <ellipse cx={c.x + c.rx * 0.4} cy={c.y - c.ry * 0.2} rx={c.rx * 0.5} ry={c.ry * 0.8} className="fill-cream" />
              </g>
            ))}
            {BIRDS.map((b, i) => (
              <path
                key={i}
                d="M-8 0 Q-4 -5 0 0 Q4 -5 8 0"
                transform={`translate(${b.x} ${b.y}) scale(${b.s})`}
                fill="none"
                className="stroke-fg-muted"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity={b.o}
              />
            ))}
          </g>
        )}

        {/* panning world */}
        <g transform={`translate(${view.x} ${view.y}) scale(${view.k})`}>
          {/* far mountain range — extended well beyond viewBox on both sides */}
          <path
            d="M-800 540 L-600 420 L-400 510 L-200 530 L40 400 L220 520 L400 360 L580 520 L760 390 L940 520 L1120 400 L1300 500 L1480 410 L1800 500 L2000 430 L2200 520 L2400 440 L2600 500 L2600 1000 L-800 1000 Z"
            className="fill-ground-far"
          />
          {/* mountain shading */}
          <path
            d="M-800 540 L-600 420 L-400 510 L-200 530 L40 400 L220 520 L400 360 L580 520 L760 390 L940 520 L1120 400 L1300 500 L1480 410 L1800 500 L2000 430 L2200 520 L2400 440 L2600 500 L2600 1000 L-800 1000 Z"
            fill="url(#mtnShade)"
          />
          {/* subtle ridge highlights */}
          <path
            d="M-800 520 Q -600 400 -400 490 Q -200 510 40 380 Q 220 500 400 340 Q 580 500 760 370 Q 940 500 1120 380 Q 1300 480 1480 390 Q 1800 480 2000 410 Q 2200 500 2400 420 Q 2600 480 2600 480"
            className="stroke-fg-muted"
            strokeWidth="0.8"
            fill="none"
            opacity="0.08"
          />
          {!isNight &&
            SNOWCAPS.map(([sx, sy, sw], i) => (
              <path
                key={i}
                d={`M ${sx - sw} ${sy + 18} Q ${sx} ${sy - 2} ${sx + sw} ${sy + 18} Z`}
                className="fill-cream"
                opacity="0.75"
              />
            ))}

          {/* far ridge contour — extended */}
          <path
            d="M-800 505 Q -600 430 -400 500 Q -200 480 200 450 Q 560 440 760 460 Q 940 480 1100 460 Q 1300 470 1500 450 Q 1700 470 2000 490 Q 2300 460 2600 480"
            className="stroke-fg-muted"
            strokeWidth="1.3"
            fill="none"
            opacity="0.14"
          />

          {/* mist — atmospheric depth at the horizon, wider than viewBox */}
          <rect x="-800" y="470" width="4200" height="110" fill="url(#mist)" />

          {/* mid hills — extended to both sides */}
          <path
            d="M-800 680 L-550 570 L-300 670 L120 560 L340 680 L560 560 L780 700 L1000 570 L1220 700 L1440 580 L1800 660 L2050 590 L2300 670 L2600 600 L2600 1000 L-800 1000 Z"
            className="fill-ground-mid"
          />
          {/* hill shading */}
          <path
            d="M-800 680 L-550 570 L-300 670 L120 560 L340 680 L560 560 L780 700 L1000 570 L1220 700 L1440 580 L1800 660 L2050 590 L2300 670 L2600 600 L2600 1000 L-800 1000 Z"
            fill="url(#mtnShade)"
          />
          {RIDGES.map((d, i) => (
            <path
              key={i}
              d={d}
              className="stroke-fg-muted"
              strokeWidth="1.5"
              fill="none"
              opacity={0.16}
            />
          ))}

          {/* distant forest line — varied trees with trunk + canopy */}
          {TREELINE.map((tr, i) => {
            const variant = i % 3;
            return (
              <g key={i} transform={`translate(${tr.x} ${tr.y}) scale(${tr.s})`} opacity={tr.o}>
                <rect x="-0.7" y="-1.5" width="1.4" height="5" className="fill-bark" opacity="0.85" />
                {variant === 0 ? (
                  <>
                    <circle cx="0" cy="-4.5" r="3.6" className="fill-ground-far" />
                    <circle cx="-2.4" cy="-6" r="2.4" className="fill-ground-mid" />
                    <circle cx="2.2" cy="-5.5" r="2.2" className="fill-ground-mid" opacity="0.85" />
                  </>
                ) : variant === 1 ? (
                  <>
                    <path d="M0 -2 L-3.5 -8 L0 -7 L3.5 -8 Z" className="fill-moss" opacity="0.5" />
                    <path d="M0 -7 L-2.5 -12 L0 -10 L2.5 -12 Z" className="fill-fern" opacity="0.45" />
                  </>
                ) : (
                  <>
                    <circle cx="-1" cy="-5" r="3" className="fill-sage" opacity="0.5" />
                    <circle cx="2" cy="-5.5" r="2.8" className="fill-moss" opacity="0.45" />
                    <circle cx="0.5" cy="-7.5" r="2" className="fill-fern" opacity="0.4" />
                  </>
                )}
              </g>
            );
          })}

          {/* hill rocks */}
          {HILL_ROCKS.map((r, i) => (
            <g key={i} transform={`translate(${r.x} ${r.y}) rotate(${r.r})`} opacity={r.o}>
              <ellipse rx={r.rx} ry={r.ry} className="fill-moss" />
              <ellipse
                cx={-r.rx * 0.25}
                cy={-r.ry * 0.35}
                rx={r.rx * 0.55}
                ry={r.ry * 0.45}
                className="fill-sage"
                opacity="0.6"
              />
            </g>
          ))}

          {/* riverbank — flows to world edges */}
          <path
            d="M-800 690 C -650 680 -500 660 -400 700 C -200 680 -100 650 100 690 C 300 730 460 760 720 740 C 980 720 1080 600 1320 640 C 1460 660 1600 660 1800 670 C 2000 680 2200 670 2400 660 C 2500 650 2550 655 2600 660"
            fill="none"
            className="stroke-ground-mid"
            strokeWidth="96"
            strokeLinecap="butt"
            opacity="0.55"
          />
          {/* river — flows continuously off both world edges */}
          <path
            d="M-800 690 C -650 680 -500 660 -400 700 C -200 680 -100 650 100 690 C 300 730 460 760 720 740 C 980 720 1080 600 1320 640 C 1460 660 1600 660 1800 670 C 2000 680 2200 670 2400 660 C 2500 650 2550 655 2600 660"
            fill="none"
            className="stroke-water"
            strokeWidth="82"
            strokeLinecap="butt"
            opacity="0.92"
          />
          {/* river surface shimmer */}
          <path
            d="M-800 690 C -650 680 -500 660 -400 700 C -200 680 -100 650 100 690 C 300 730 460 760 720 740 C 980 720 1080 600 1320 640 C 1460 660 1600 660 1800 670 C 2000 680 2200 670 2400 660 C 2500 650 2550 655 2600 660"
            fill="none"
            className="stroke-card"
            strokeWidth="2.5"
            strokeDasharray="2 18"
            strokeLinecap="butt"
            opacity="0.35"
          />

          {/* river glints */}
          {RIVER_GLINTS.map((g, i) => (
            <circle
              key={i}
              cx={g.x}
              cy={g.y}
              r={g.r}
              className={g.twinkle ? "animate-twinkle fill-celestial" : "fill-celestial"}
              style={g.twinkle ? { animationDelay: `${(i * 0.53) % 3}s` } : undefined}
              opacity={g.o}
            />
          ))}

          {/* near meadow — extended */}
          <path
            d="M-800 760 Q -500 720 -200 750 T 300 760 T 800 740 T 1300 760 T 1800 740 T 2300 760 T 2600 730 L 2600 1200 L-800 1200 Z"
            className="fill-ground-near"
          />

          {/* grass + glitter on the meadow */}
          {GRASS.map((gr, i) => (
            <path
              key={i}
              d="M0 0 L-3.5 -9 M0 0 L0 -12 M0 0 L3.5 -9"
              transform={`translate(${gr.x} ${gr.y}) rotate(${gr.r}) scale(${gr.s})`}
              fill="none"
              className="stroke-fg-muted"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity={gr.o}
            />
          ))}
          {GLITTER.map((g, i) => {
            const toneClass =
              g.tone === "gold"
                ? "fill-gold"
                : g.tone === "cream"
                  ? "fill-cream"
                  : "fill-sage";
            return (
              <circle
                key={i}
                cx={g.x}
                cy={g.y}
                r={g.r}
                className={g.twinkle ? `${toneClass} animate-twinkle` : toneClass}
                style={g.twinkle ? { animationDelay: `${(i * 0.4) % 3}s` } : undefined}
                opacity={g.o}
              />
            );
          })}

          {/* meadow wildflowers */}
          {MEADOW_FLOWERS.map((f, i) => (
            <g key={i} transform={`translate(${f.x} ${f.y}) scale(${f.s}) rotate(${f.rot})`} opacity={f.o}>
              <path d="M0 0 C 0 -3 -1 -5 0 -8" className="stroke-moss" strokeWidth="1" fill="none" strokeLinecap="round" />
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse key={a} cx="0" cy="-9.2" rx="1.3" ry="2.4" className={f.tone === "gold" ? "fill-gold" : "fill-cream"} transform={`rotate(${a})`} />
              ))}
              <circle r="1.4" className="fill-bark" />
            </g>
          ))}

          {/* meadow rocks */}
          {MEADOW_ROCKS.map((r, i) => (
            <g key={i} transform={`translate(${r.x} ${r.y}) rotate(${r.r})`} opacity={r.o}>
              <ellipse rx={r.rx} ry={r.ry} className="fill-moss" />
              <ellipse
                cx={-r.rx * 0.25}
                cy={-r.ry * 0.35}
                rx={r.rx * 0.55}
                ry={r.ry * 0.45}
                className="fill-sage"
                opacity="0.6"
              />
            </g>
          ))}

          {/* region labels */}
          <text
            x="440"
            y="920"
            textAnchor="middle"
            fontSize="22"
            fontWeight="600"
            letterSpacing="2"
            className="fill-fg-muted stroke-card"
            strokeWidth="3"
            style={{ paintOrder: "stroke" }}
            opacity="0.3"
          >
            {t.categoryCollection}
          </text>
          <text
            x="1160"
            y="920"
            textAnchor="middle"
            fontSize="22"
            fontWeight="600"
            letterSpacing="2"
            className="fill-fg-muted stroke-card"
            strokeWidth="3"
            style={{ paintOrder: "stroke" }}
            opacity="0.3"
          >
            {t.categoryAnalysis}
          </text>

          {/* constellation trails */}
          <g pointerEvents="none" aria-hidden="true">
            {trails.map(({ a, b, kind }, i) => {
              const ax = (a.x / 100) * W;
              const ay = (a.y / 100) * H;
              const bx = (b.x / 100) * W;
              const by = (b.y / 100) * H;
              const mx = (ax + bx) / 2;
              const my = (ay + by) / 2;
              const dx = bx - ax;
              const dy = by - ay;
              const len = Math.hypot(dx, dy) || 1;
              // "same" threads bow gently; "cross" bridges arc higher, like
              // stepping over the river between the two banks.
              const bow = len * (kind === "cross" ? 0.22 : 0.1);
              const cx = mx - (dy / len) * bow;
              const cy = my + (dx / len) * bow;
              return (
                <path
                  key={i}
                  d={`M ${ax} ${ay} Q ${cx} ${cy} ${bx} ${by}`}
                  className="stroke-fg-muted animate-trail"
                  strokeWidth={kind === "cross" ? 1.2 : 1.6}
                  strokeDasharray={kind === "cross" ? "3 7" : "2 8"}
                  strokeLinecap="round"
                  fill="none"
                  opacity={kind === "cross" ? 0.24 : 0.46}
                />
              );
            })}
          </g>

          {/* method nodes */}
          {methods.map((m) => {
            const px = (m.x / 100) * W;
            const py = (m.y / 100) * H;
            const depth = (m.y - yMin) / (yMax - yMin); // 0 far … 1 near
            const scale = 0.85 + depth * 0.27;
            const haze = 0.8 + depth * 0.2;
            const labelY = 50 + depth * 6;
            const isSaved = savedIds.includes(m.id);
            return (
              <g
                key={m.id}
                data-method-id={m.id}
                transform={`translate(${px} ${py})`}
                className="map-node"
                role="button"
                tabIndex={0}
                aria-label={title(m)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(m);
                  }
                }}
              >
                <g transform={`scale(${scale.toFixed(3)})`} opacity={haze}>
                  <circle r="34" style={{ fill: "var(--halo)" }} />
                  <g className="map-node-glyph">
                    <g className={m.topology === "river" ? "animate-float" : "animate-sway"}>
                      <NodeGlyph topology={m.topology} />
                    </g>
                  </g>
                  {isSaved && <circle cx="20" cy="-22" r="11" className="fill-gold" />}
                </g>
                <text
                  x="0"
                  y={labelY}
                  textAnchor="middle"
                  fontSize="21"
                  fontWeight="600"
                  className="fill-fg stroke-card"
                  strokeWidth="5"
                  style={{ paintOrder: "stroke" }}
                >
                  {title(m)}
                </text>
              </g>
            );
          })}
        </g>

        {/* vintage paper grain — printed/engraved feel */}
        <rect x="0" y="0" width={W} height={H} fill="url(#grain)" pointerEvents="none" />
        {/* soft vignette — darkens edges subtly */}
        <rect x="0" y="0" width={W} height={H} fill="url(#vignette)" pointerEvents="none" />
      </svg>
    </div>
  );
}
