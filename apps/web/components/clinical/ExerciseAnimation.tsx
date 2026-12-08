"use client";

import { useEffect, useId, useRef, useState } from "react";
import { FLOOR, dir, type Pt, type SegName, type Shape } from "@/lib/animation/figure";
import { motionFor, type Motion } from "@/lib/animation/motions";
import { buildScene, round2, type GlowShape, type PropShape, type Scene } from "@/lib/animation/scene";
import { cn } from "@/lib/utils";

/*
 * "Coach in the studio" rendering of the shared animation engine: the same
 * keyframes drive every exercise, drawn as an outlined athlete on a plain,
 * light stage (or seen from above on the floor for rotation exercises).
 * Colours are fixed rather than themed because the stage is its own scene.
 */

type Lang = "fa" | "en";

const text = {
  fa: {
    play: "پخش نمایش", pause: "توقف نمایش", slow: "آهسته ۰٫۵×", normal: "عادی ۱×", speed: "سرعت نمایش",
    guide: "خط راهنما", endPose: "وضعیت پایانی",
    phases: ["۱ · انجام حرکت", "۲ · نگه دارید", "۳ · آرام برگردید"],
    pause2: "۲ · مکث کوتاه",
    flow: "حرکت آرام و پیوسته",
    rep: "تکرار فعلی",
    of: (n: number) => `از ${n.toLocaleString("fa-IR")}`,
    num: (n: number) => n.toLocaleString("fa-IR"),
    otherSide: "طرف دیگر",
    hold: (s: number) => `نگه‌داشتن ${s.toLocaleString("fa-IR")} ثانیه`,
    view: { side: "نمای نیم‌رخ", front: "نمای روبه‌رو", top: "نمای از بالا" },
    simulated: "شبیه‌سازی گرافیکی",
    label: (name: string) => `نمایش متحرک تمرین ${name}`,
    note: "این نمایش برای یادآوری شکل کلی حرکت است؛ دامنه، دوز و روش دقیق را طبق دستور درمانگر انجام دهید.",
  },
  en: {
    play: "Play", pause: "Pause", slow: "Slow 0.5×", normal: "Normal 1×", speed: "Playback speed",
    guide: "Guide line", endPose: "End position",
    phases: ["1 · Move", "2 · Hold", "3 · Return slowly"],
    pause2: "2 · Brief pause",
    flow: "Slow, continuous movement",
    rep: "Current rep",
    of: (n: number) => `of ${n}`,
    num: (n: number) => String(n),
    otherSide: "other side",
    hold: (s: number) => `hold ${s} s`,
    view: { side: "Side view", front: "Front view", top: "Seen from above" },
    simulated: "graphic simulation",
    label: (name: string) => `Animated demonstration of ${name}`,
    note: "The animation shows the general movement only; follow your clinician's range, dose and technique.",
  },
};

/* ── Palette ───────────────────────────────────────────────────── */

/*
 * A calm "studio" look: a light, uncluttered backdrop so the body is the only
 * thing that reads at a glance, clothes that contrast with skin and floor,
 * an outline around every limb, and limbs on the far side drawn darker so
 * left and right never blur together.
 */
const C = {
  skin: "#D49A74", skinFar: "#A8714F", skinShade: "#B47D5A", hair: "#2B211C",
  shirt: "#0F8F7A", shirtFar: "#0A6B5B", shorts: "#2E4057", shortsFar: "#1F2C3D",
  shoe: "#FFFFFF", shoeFar: "#C9D2D6", sole: "#2E4057",
  outline: "#1B2A33",
  skyTop: "#F4F8F7", skyBottom: "#E3EEEB", wall: "#E9F1EF",
  floorTop: "#D3E0DC", floorBottom: "#C2D3CE", floorLine: "#B4C8C2",
  mat: "#7CC7B6", matEdge: "#4FA893",
  box: "#5B6B78", boxTop: "#7D8D99",
  band: "#E4572E", stick: "#B9895A", weight: "#2E4057",
  glow: "#FF7A45", guide: "#0F8F7A", track: "#F08A24", shadow: "#1B2A33",
  mouth: "#8A4B33", trail: "#0F8F7A",
};

const fmt = (p: Pt) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
/** Direction vector rounded so server and browser render identical SVG. */
const dirR = (deg: number): Pt => {
  const d = dir(deg);
  return [round2(d[0] * 100) / 100, round2(d[1] * 100) / 100];
};
const along = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

const SEG_STYLE: Partial<Record<SegName, { width: number; color: string; cover?: { color: string; to: number; extra: number } }>> = {
  farThigh: { width: 14, color: C.skinFar, cover: { color: C.shortsFar, to: 0.55, extra: 2 } },
  farShin: { width: 11, color: C.skinFar },
  farFoot: { width: 7, color: C.shoeFar },
  farUpperArm: { width: 9, color: C.skinFar, cover: { color: C.shirtFar, to: 0.45, extra: 2 } },
  farForearm: { width: 8, color: C.skinFar },
  neck: { width: 8, color: C.skinShade },
  nearThigh: { width: 15, color: C.skin, cover: { color: C.shorts, to: 0.55, extra: 2 } },
  nearShin: { width: 12, color: C.skin },
  nearFoot: { width: 8, color: C.shoe },
  nearUpperArm: { width: 10, color: C.skin, cover: { color: C.shirt, to: 0.45, extra: 2 } },
  nearForearm: { width: 9, color: C.skin },
  farPalm: { width: 7, color: C.skinFar },
  farFingers: { width: 5, color: C.skinFar },
  nearPalm: { width: 8, color: C.skin },
  nearFingers: { width: 5.5, color: C.skin },
};
/** Near-side parts get a soft highlight stripe, which reads as a rounded limb. */
const LIT = new Set<SegName>(["nearThigh", "nearShin", "nearUpperArm", "nearForearm", "nearPalm"]);

/** Offset of a highlight stripe: toward the upper side of the segment. */
function litOffset(from: Pt, to: Pt, k: number): Pt {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  let nx = -dy / len;
  let ny = dx / len;
  if (ny > 0 || (ny === 0 && nx > 0)) { nx = -nx; ny = -ny; }
  return [round2(nx * k), round2(ny * k)];
}
/** Outline thickness added around every body part. */
const RIM = 2.4;

/* ── Scenery ───────────────────────────────────────────────────── */

function Backdrop({ scene, ids }: { scene: Scene; ids: Record<string, string> }) {
  const [x0, y0, w, h] = scene.box;
  const bottom = y0 + h + 4;
  if (scene.backdrop === "floor") {
    const step = w / 10;
    const lines = Array.from({ length: 11 }, (_, i) => x0 + i * step);
    return (
      <g aria-hidden="true">
        <rect x={x0 - 4} y={y0 - 4} width={w + 8} height={h + 8} fill={`url(#${ids.floor})`} />
        {lines.map((x) => <line key={x} x1={x} y1={y0 - 4} x2={x} y2={y0 + h + 4} stroke={C.floorLine} strokeWidth={0.6} opacity={0.6} />)}
      </g>
    );
  }
  const pos = (v: number) => Math.max(0, v);
  return (
    <g aria-hidden="true">
      <rect x={x0 - 4} y={y0 - 4} width={w + 8} height={pos(FLOOR - y0 + 4)} fill={`url(#${ids.wall})`} />
      <ellipse cx={round2(x0 + w / 2)} cy={round2(Math.min(FLOOR - 10, y0 + h * 0.55))} rx={round2(w * 0.42)} ry={round2(h * 0.5)} fill={`url(#${ids.spot})`} />
      <rect x={x0 - 4} y={FLOOR} width={w + 8} height={pos(bottom - FLOOR)} fill={`url(#${ids.floor})`} />
      <line x1={x0 - 4} y1={FLOOR} x2={x0 + w + 4} y2={FLOOR} stroke={C.floorLine} strokeWidth={1.2} />
      {scene.mat && (
        <>
          <rect x={scene.mat.x0} y={FLOOR - 2} width={scene.mat.x1 - scene.mat.x0} height={6} rx={3} fill={C.mat} />
          <rect x={scene.mat.x0 + 2} y={FLOOR + 3} width={scene.mat.x1 - scene.mat.x0 - 4} height={1.5} rx={0.75} fill={C.matEdge} />
        </>
      )}
    </g>
  );
}

/** Soft contact shadow under whatever touches (or nearly touches) the floor. */
function Shadow({ scene }: { scene: Scene }) {
  if (scene.backdrop === "floor") return null;
  const pts: Pt[] = [];
  for (const s of scene.figure) {
    if (s.kind === "head") pts.push(s.at);
    else pts.push(s.from, s.to);
  }
  const low = pts.filter((p) => p[1] > FLOOR - 40);
  if (low.length === 0) return null;
  const xs = low.map((p) => p[0]);
  const lowest = Math.max(...low.map((p) => p[1]));
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  // Standing on a step or box: the contact is on the prop, not the floor.
  const onProp = scene.props.some((s) => s.kind === "rect" && s.tone === "prop" && Math.abs(s.y - lowest) < 6 && x1 >= s.x && x0 <= s.x + s.w);
  if (onProp) return null;
  const lift = Math.max(0, FLOOR - lowest);
  const opacity = Math.max(0.08, 0.22 - lift * 0.004);
  return (
    <ellipse aria-hidden="true" cx={round2((x0 + x1) / 2)} cy={FLOOR + 1} rx={round2(Math.max(14, (x1 - x0) / 2 + 10))} ry={4.5}
      fill={C.shadow} opacity={round2(opacity)} />
  );
}

function Props({ shapes }: { shapes: PropShape[] }) {
  return (
    <>
      {shapes.map((s, i) => {
        if (s.kind === "rect") {
          if (s.tone === "wall") {
            return <rect key={i} x={s.x} y={s.y - 400} width={s.w} height={s.h + 400} fill="#CFDCD8" stroke="#A9BDB7" strokeWidth={1} />;
          }
          return (
            <g key={i}>
              <rect x={s.x} y={s.y} width={s.w} height={s.h} rx={3} fill={C.box} stroke={C.outline} strokeWidth={1} />
              <rect x={s.x + 1} y={s.y + 1} width={s.w - 2} height={Math.min(4, s.h - 1)} rx={2} fill={C.boxTop} />
            </g>
          );
        }
        if (s.kind === "circle") {
          if (s.tone === "weight") return <circle key={i} cx={s.at[0]} cy={s.at[1]} r={s.r} fill={C.weight} stroke={C.outline} strokeWidth={1.2} />;
          return (
            <g key={i}>
              <circle cx={s.at[0]} cy={s.at[1]} r={s.r} fill={C.mat} stroke={C.matEdge} strokeWidth={1.2} />
              <circle cx={s.at[0]} cy={s.at[1]} r={s.r * 0.45} fill="none" stroke="#FFFFFF" strokeWidth={1.2} opacity={0.7} />
            </g>
          );
        }
        const stroke = s.tone === "band" ? C.band : s.tone === "stick" ? C.stick : C.box;
        return (
          <line key={i} x1={s.from[0]} y1={s.from[1]} x2={s.to[0]} y2={s.to[1]}
            stroke={stroke} strokeWidth={s.tone === "band" ? 3.5 : s.width} strokeLinecap="round" />
        );
      })}
    </>
  );
}

/* ── The athlete ───────────────────────────────────────────────── */

function Head({ shape, view }: { shape: Extract<Shape, { kind: "head" }>; view: "side" | "front" | "top" }) {
  const { at, r, faceAngle, yaw } = shape;
  if (view === "top") {
    const f = dirR(faceAngle - 90);
    return (
      <g>
        <circle cx={at[0] + f[0] * (r - 1)} cy={at[1] + f[1] * (r - 1)} r={3.6} fill={C.skin} stroke={C.outline} strokeWidth={1} />
        <circle cx={at[0]} cy={at[1]} r={r + 0.8} fill={C.outline} />
        <circle cx={at[0]} cy={at[1]} r={r - 0.4} fill={C.hair} />
      </g>
    );
  }
  const f = dirR(faceAngle);
  const up = dirR(faceAngle + 90);
  if (view === "side") {
    const back: Pt = [at[0] - f[0] * 2.5 + up[0] * 2, at[1] - f[1] * 2.5 + up[1] * 2];
    const tip: Pt = [at[0] + f[0] * (r + 3) + up[0] * 1, at[1] + f[1] * (r + 3) + up[1] * 1];
    const n1: Pt = [at[0] + f[0] * (r - 2) + up[0] * 4, at[1] + f[1] * (r - 2) + up[1] * 4];
    const n2: Pt = [at[0] + f[0] * (r - 2) - up[0] * 2, at[1] + f[1] * (r - 2) - up[1] * 2];
    const ear: Pt = [at[0] - f[0] * 1.5, at[1] - f[1] * 1.5];
    const face: Pt = [at[0] + f[0] * 1.5, at[1] + f[1] * 1.5];
    return (
      <g>
        <circle cx={face[0]} cy={face[1]} r={r + RIM / 2} fill={C.outline} />
        <circle cx={back[0]} cy={back[1]} r={r + 0.5 + RIM / 2} fill={C.outline} />
        <polygon points={`${fmt(n1)} ${fmt(tip)} ${fmt(n2)}`} fill={C.skin} stroke={C.outline} strokeWidth={RIM} strokeLinejoin="round" />
        <circle cx={back[0]} cy={back[1]} r={r + 0.5} fill={C.hair} />
        <circle cx={face[0]} cy={face[1]} r={r - 0.5} fill={C.skin} />
        <polygon points={`${fmt(n1)} ${fmt(tip)} ${fmt(n2)}`} fill={C.skin} />
        <ellipse cx={ear[0]} cy={ear[1]} rx={2.4} ry={3} fill={C.skinShade} />
        <circle cx={at[0] + f[0] * 6 + up[0] * 3.5} cy={at[1] + f[1] * 6 + up[1] * 3.5} r={1.4} fill={C.outline} />
        <line x1={at[0] + f[0] * 4.5 + up[0] * 6} y1={at[1] + f[1] * 4.5 + up[1] * 6} x2={at[0] + f[0] * 8 + up[0] * 6.2} y2={at[1] + f[1] * 8 + up[1] * 6.2}
          stroke={C.hair} strokeWidth={1.2} strokeLinecap="round" />
        <path d={`M${fmt([at[0] + f[0] * 6.5 - up[0] * 3.5, at[1] + f[1] * 6.5 - up[1] * 3.5])} q${round2(f[0] * 2 - up[0] * 1)},${round2(f[1] * 2 - up[1] * 1)} ${round2(f[0] * 3.5)},${round2(f[1] * 3.5)}`}
          fill="none" stroke={C.mouth} strokeWidth={1.1} strokeLinecap="round" />
      </g>
    );
  }
  const pt = (x: number, y: number): Pt => [at[0] + f[0] * x + up[0] * y, at[1] + f[1] * x + up[1] * y];
  const cap = pt(0, 3);
  const e1 = pt(yaw * 6 - 4.5, 1);
  const e2 = pt(yaw * 6 + 4.5, 1);
  const n1 = pt(yaw * 8, -1);
  const n2 = pt(yaw * 9, -4);
  return (
    <g>
      <circle cx={cap[0]} cy={cap[1]} r={r + 0.5 + RIM / 2} fill={C.outline} />
      <circle cx={at[0]} cy={at[1]} r={r - 0.5 + RIM / 2} fill={C.outline} />
      <circle cx={cap[0]} cy={cap[1]} r={r + 0.5} fill={C.hair} />
      <circle cx={at[0]} cy={at[1]} r={r - 0.5} fill={C.skin} />
      <circle cx={e1[0]} cy={e1[1]} r={1.5} fill={C.outline} />
      <circle cx={e2[0]} cy={e2[1]} r={1.5} fill={C.outline} />
      <line x1={n1[0]} y1={n1[1]} x2={n2[0]} y2={n2[1]} stroke={C.skinShade} strokeWidth={1.4} strokeLinecap="round" />
      <path d={`M${fmt(pt(yaw * 8 - 3, -6))} Q${fmt(pt(yaw * 8, -8))} ${fmt(pt(yaw * 8 + 3, -6))}`}
        fill="none" stroke={C.mouth} strokeWidth={1.1} strokeLinecap="round" />
    </g>
  );
}

/** One body part, outline first, so overlapping limbs stay distinct. */
function Limb({ s }: { s: Extract<Shape, { kind: "line" }> }) {
  const style = SEG_STYLE[s.seg];
  if (!style) return null;
  const isFoot = s.seg === "nearFoot" || s.seg === "farFoot";
  const isForearm = s.seg === "nearForearm" || s.seg === "farForearm";
  const end = style.cover ? along(s.from, s.to, style.cover.to) : null;
  return (
    <g>
      <line x1={s.from[0]} y1={s.from[1]} x2={s.to[0]} y2={s.to[1]}
        stroke={C.outline} strokeWidth={style.width + RIM} strokeLinecap="round" />
      {isForearm && <circle cx={s.to[0]} cy={s.to[1]} r={style.width / 2 + 0.8 + RIM / 2} fill={C.outline} />}
      <line x1={s.from[0]} y1={s.from[1]} x2={s.to[0]} y2={s.to[1]}
        stroke={style.color} strokeWidth={style.width} strokeLinecap="round" />
      {LIT.has(s.seg) && (() => {
        const o = litOffset(s.from, s.to, style.width * 0.22);
        return <line x1={s.from[0] + o[0]} y1={s.from[1] + o[1]} x2={s.to[0] + o[0]} y2={s.to[1] + o[1]}
          stroke="#FFFFFF" strokeWidth={round2(style.width * 0.28)} strokeLinecap="round" opacity={0.28} />;
      })()}
      {isFoot && (
        <line x1={s.from[0]} y1={s.from[1]} x2={s.to[0]} y2={s.to[1]}
          stroke={C.sole} strokeWidth={1.4} strokeLinecap="round" opacity={0.55} transform="translate(0 2.6)" />
      )}
      {end && style.cover && (
        <>
          <line x1={s.from[0]} y1={s.from[1]} x2={end[0]} y2={end[1]}
            stroke={C.outline} strokeWidth={style.width + style.cover.extra + RIM} strokeLinecap="round" />
          <line x1={s.from[0]} y1={s.from[1]} x2={end[0]} y2={end[1]}
            stroke={style.cover.color} strokeWidth={style.width + style.cover.extra} strokeLinecap="round" />
        </>
      )}
      {isForearm && <circle cx={s.to[0]} cy={s.to[1]} r={style.width / 2 + 0.8} fill={style.color} />}
    </g>
  );
}

function Athlete({ shapes, headView }: { shapes: Shape[]; headView: "side" | "front" | "top" }) {
  return (
    <g strokeLinejoin="round">
      {shapes.map((s, i) => {
        if (s.kind === "head") return <Head key={i} shape={s} view={headView} />;
        if (s.kind === "spine") {
          const d = `M${fmt(s.from)} Q${fmt(s.control)} ${fmt(s.to)}`;
          return (
            <g key={i}>
              <path d={d} fill="none" stroke={C.outline} strokeWidth={s.width + 4 + RIM} strokeLinecap="round" />
              <path d={d} fill="none" stroke={C.shirt} strokeWidth={s.width + 4} strokeLinecap="round" />
              <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={round2((s.width + 4) * 0.22)} strokeLinecap="round" opacity={0.16}
                transform={(() => { const o = litOffset(s.from, s.to, (s.width + 4) * 0.22); return `translate(${o[0]} ${o[1]})`; })()} />
            </g>
          );
        }
        if (s.from[0] === s.to[0] && s.from[1] === s.to[1]) return null;
        if (s.part) {
          const color = s.part === "shoulders" ? C.shirt : C.shorts;
          return (
            <g key={i}>
              <line x1={s.from[0]} y1={s.from[1]} x2={s.to[0]} y2={s.to[1]} stroke={C.outline} strokeWidth={s.width + 4 + RIM} strokeLinecap="round" />
              <line x1={s.from[0]} y1={s.from[1]} x2={s.to[0]} y2={s.to[1]} stroke={color} strokeWidth={s.width + 4} strokeLinecap="round" />
            </g>
          );
        }
        return <Limb key={i} s={s} />;
      })}
    </g>
  );
}

function Guide({ scene }: { scene: Scene }) {
  const track = scene.track;
  let arrow: string | null = null;
  if (track.length > 2) {
    // Arrowhead at the end of the path, pointing along the movement.
    const tip = track[track.length - 1];
    const from = track[Math.max(0, track.length - 4)];
    const dx = tip[0] - from[0];
    const dy = tip[1] - from[1];
    const len = Math.hypot(dx, dy);
    if (len > 1) {
      const ux = dx / len;
      const uy = dy / len;
      const a: Pt = [tip[0] - ux * 7 - uy * 4.5, tip[1] - uy * 7 + ux * 4.5];
      const b: Pt = [tip[0] - ux * 7 + uy * 4.5, tip[1] - uy * 7 - ux * 4.5];
      arrow = `${fmt(a)} ${fmt(tip)} ${fmt(b)}`;
    }
  }
  return (
    <g aria-hidden="true">
      <g opacity={0.55}>
        {scene.ghost.map((s, i) => {
          if (s.kind === "head") return <circle key={i} cx={s.at[0]} cy={s.at[1]} r={s.r} fill="none" stroke={C.guide} strokeWidth={1.6} strokeDasharray="3 3" />;
          if (s.kind === "spine") return <path key={i} d={`M${fmt(s.from)} Q${fmt(s.control)} ${fmt(s.to)}`} fill="none" stroke={C.guide} strokeWidth={1.6} strokeDasharray="3 3" />;
          if (s.from[0] === s.to[0] && s.from[1] === s.to[1]) return null;
          return <line key={i} x1={s.from[0]} y1={s.from[1]} x2={s.to[0]} y2={s.to[1]} stroke={C.guide} strokeWidth={1.6} strokeDasharray="3 3" strokeLinecap="round" />;
        })}
      </g>
      {track.length > 1 && (
        <polyline points={track.map(fmt).join(" ")} fill="none" stroke={C.track}
          strokeWidth={2.4} strokeDasharray="0.1 5.5" strokeLinecap="round" />
      )}
      {arrow && <polyline points={arrow} fill="none" stroke={C.track} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  );
}

function Glow({ glow, level, filter }: { glow: GlowShape[]; level: number; filter: string }) {
  return (
    <g filter={`url(#${filter})`} aria-hidden="true" style={{ mixBlendMode: "multiply" }}>
      {glow.map((g, i) => (
        <line key={i} x1={g.from[0]} y1={g.from[1]} x2={g.to[0]} y2={g.to[1]}
          stroke={C.glow} strokeWidth={g.width + 3} strokeLinecap="round" opacity={(0.2 + 0.65 * level).toFixed(2)} />
      ))}
    </g>
  );
}

/** Faint after-image of the limbs that are moving, a moment behind the figure. */
function Trail({ scene }: { scene: Scene }) {
  return (
    <g aria-hidden="true" opacity={0.2}>
      {scene.figure.map((s, i) => {
        if (s.kind !== "line" || s.tone !== "moving" || s.part) return null;
        if (s.from[0] === s.to[0] && s.from[1] === s.to[1]) return null;
        const width = SEG_STYLE[s.seg]?.width ?? s.width;
        return <line key={i} x1={s.from[0]} y1={s.from[1]} x2={s.to[0]} y2={s.to[1]} stroke={C.trail} strokeWidth={width} strokeLinecap="round" />;
      })}
    </g>
  );
}

/** One still frame of the coach in the studio; also used for library thumbnails. */
export function ExerciseFigureSvg({
  motion, p, alternate = false, trail, glow = 0.5, guide = true, label, className,
}: {
  motion: Motion;
  p: number;
  alternate?: boolean;
  /** Progress a moment earlier; draws a faint after-image of the moving limbs. */
  trail?: number;
  glow?: number;
  guide?: boolean;
  label?: string;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ids = { wall: `w${uid}`, floor: `f${uid}`, blur: `b${uid}`, spot: `s${uid}` };
  const scene = buildScene(motion, p, alternate);
  const echo = trail !== undefined && Math.abs(trail - p) > 0.02 ? buildScene(motion, trail, alternate) : null;
  return (
    <svg
      viewBox={scene.viewBox}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={ids.wall} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.skyTop} /><stop offset="1" stopColor={C.skyBottom} /></linearGradient>
        <linearGradient id={ids.floor} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.floorTop} /><stop offset="1" stopColor={C.floorBottom} /></linearGradient>
        <radialGradient id={ids.spot}><stop offset="0" stopColor="#FFFFFF" stopOpacity={0.75} /><stop offset="1" stopColor="#FFFFFF" stopOpacity={0} /></radialGradient>
        <filter id={ids.blur} filterUnits="userSpaceOnUse" x="-1000" y="-1000" width="3000" height="3000"><feGaussianBlur stdDeviation="2.5" /></filter>
      </defs>
      <Backdrop scene={scene} ids={ids} />
      <Shadow scene={scene} />
      <Props shapes={scene.props} />
      {guide && <Guide scene={scene} />}
      {echo && <Trail scene={echo} />}
      <Athlete shapes={scene.figure} headView={scene.headView} />
      <Glow glow={scene.glow} level={glow} filter={ids.blur} />
      <Props shapes={scene.dynamic} />
    </svg>
  );
}

/* ── Player ────────────────────────────────────────────────────── */

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export interface Frame {
  p: number;
  alternate: boolean;
  /** 0 ready, 1 move, 2 hold, 3 return; -1 continuous. */
  phase: number;
  rep: number;
  /** Progress through the current repetition, 0 … 1. */
  progress: number;
}

export function frameAt(motion: Motion, clock: number, holdSeconds: number | undefined): Frame {
  const moveMs = 1600 * (motion.tempo ?? 1);
  if (motion.mode === "cycle") {
    const period = moveMs * 2;
    const phase = (clock % period) / period;
    return { p: (1 - Math.cos(phase * 2 * Math.PI)) / 2, alternate: false, phase: -1, rep: Math.floor(clock / period) + 1, progress: phase };
  }
  const holdMs = holdSeconds && holdSeconds > 0 ? Math.min(holdSeconds, 3) * 1000 : 500;
  const phases = [700, moveMs, holdMs, moveMs];
  const cycle = phases.reduce((a, b) => a + b, 0);
  const rep = Math.floor(clock / cycle);
  const alternate = Boolean(motion.alt) && rep % 2 === 1;
  let local = clock % cycle;
  const progress = local / cycle;
  const base = { alternate, rep: rep + 1, progress };
  if (local < phases[0]) return { ...base, p: 0, phase: 0 };
  local -= phases[0];
  if (local < phases[1]) return { ...base, p: ease(local / phases[1]), phase: 1 };
  local -= phases[1];
  if (local < phases[2]) return { ...base, p: 1, phase: 2 };
  local -= phases[2];
  return { ...base, p: 1 - ease(local / phases[3]), phase: 3 };
}

/**
 * Looping coach animation for one exercise. Starts paused for reduced-motion
 * users, pauses while scrolled out of view, and offers half speed, a guide
 * line (end position and movement path) and an end-position view. Renders
 * nothing for an exercise without a motion.
 */
export function ExerciseAnimation({
  exerciseId, name, lang, holdSeconds, reps, className,
}: {
  exerciseId: string;
  name: string;
  lang: Lang;
  holdSeconds?: number;
  /** Target repetitions, shown as "rep n of N" when known. */
  reps?: number;
  className?: string;
}) {
  const motion = motionFor(exerciseId);
  const t = text[lang];
  const [playing, setPlaying] = useState(
    () => typeof window === "undefined" || !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
  const [slow, setSlow] = useState(false);
  const [guide, setGuide] = useState(true);
  const [visible, setVisible] = useState(true);
  const [clock, setClock] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = box.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    let last: number | null = null;
    let raf = requestAnimationFrame(function tick(now) {
      if (last !== null) {
        const delta = Math.min(100, now - last) * (slow ? 0.5 : 1);
        setClock((c) => c + delta);
      }
      last = now;
      raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [playing, visible, slow]);

  if (!motion) return null;
  const frame = frameAt(motion, clock, holdSeconds);
  const moving = frame.phase === 1 || frame.phase === 3 || frame.phase === -1;
  const before = moving && clock > 200 ? frameAt(motion, clock - 200, holdSeconds) : null;
  // The worked muscle "breathes" while the position is held.
  const glowLevel = frame.phase === 2 ? round2(0.8 + 0.2 * Math.sin(clock / 160)) : frame.p;
  const hold = holdSeconds && holdSeconds > 0 ? holdSeconds : 0;
  const view = motion.head === "top" && motion.backdrop === "floor" ? "top" : motion.view ?? "side";
  const repShown = reps ? ((frame.rep - 1) % reps) + 1 : frame.rep;

  function showEnd() {
    setPlaying(false);
    const moveMs = 1600 * (motion!.tempo ?? 1);
    // Land inside the hold phase (or the cycle's far point).
    setClock(motion!.mode === "cycle" ? moveMs : 700 + moveMs + 10);
  }

  const chips = motion.mode === "cycle" ? [t.flow] : [t.phases[0], hold ? t.phases[1] : t.pause2, t.phases[2]];
  const activeChip = motion.mode === "cycle" ? 0 : frame.phase - 1;

  return (
    <div ref={box} className={cn("space-y-3", className)}>
      <div className="relative overflow-hidden rounded-2xl border border-[#CFDCD8] bg-[#E3EEEB]">
        <ExerciseFigureSvg
          motion={motion}
          p={frame.p}
          alternate={frame.alternate}
          trail={before && before.alternate === frame.alternate ? before.p : undefined}
          glow={glowLevel}
          guide={guide}
          label={t.label(name)}
          className="block aspect-[5/3] h-auto w-full"
        />
        <div className="absolute inset-x-2.5 top-2.5 flex gap-1 rounded-full bg-white/85 p-1 shadow-sm ring-1 ring-[#1B2A33]/10" aria-hidden="true">
          {chips.map((chip, i) => (
            <span
              key={chip}
              className={cn(
                "flex-1 truncate rounded-full px-2 py-1 text-center text-xs font-semibold transition-colors sm:text-xs",
                i === activeChip ? "bg-[#0F8F7A] text-white" : "text-[#1B2A33]/70"
              )}
            >
              {chip}
            </span>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-[#1B2A33]/10" aria-hidden="true">
          <div className="h-1 bg-[#F08A24] ltr:origin-left rtl:origin-right" style={{ transform: `scaleX(${frame.progress.toFixed(3)})` }} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          aria-label={playing ? t.pause : t.play}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#1B2A33] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
        >
          {playing ? (
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" /></svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="rtl:-scale-x-100"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          )}
        </button>
        <div className="me-auto min-w-24 leading-tight">
          <span className="block text-xs text-[var(--color-ink-soft)]">
            {t.rep}{frame.alternate ? ` · ${t.otherSide}` : ""}
          </span>
          <span className="text-base font-bold text-[var(--color-ink)]">
            {t.num(repShown)}{reps ? ` ${t.of(reps)}` : ""}
          </span>
          {hold > 0 && motion.mode !== "cycle" && (
            <span className="ms-2 text-xs text-[var(--color-ink-soft)]">{t.hold(hold)}</span>
          )}
        </div>
        <div role="group" aria-label={t.speed} className="flex rounded-xl bg-[var(--color-surface-muted)] p-1">
          {([[true, t.slow], [false, t.normal]] as const).map(([value, label]) => (
            <button
              key={label}
              type="button"
              aria-pressed={slow === value}
              onClick={() => setSlow(value)}
              className={cn(
                "min-h-9 rounded-lg px-3 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]",
                slow === value ? "bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm" : "text-[var(--color-ink-soft)]"
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-pressed={guide}
          onClick={() => setGuide((v) => !v)}
          className={cn(
            "min-h-11 rounded-xl border px-3 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]",
            guide ? "border-[#F08A24] bg-[#FFF4E3] text-[#1B2A33]" : "border-[var(--color-border)] text-[var(--color-ink-soft)]"
          )}
        >
          {t.guide}
        </button>
        <button
          type="button"
          onClick={showEnd}
          className="min-h-11 rounded-xl border border-[var(--color-border)] px-3 text-xs font-semibold text-[var(--color-ink-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
        >
          {t.endPose}
        </button>
      </div>
      <p className="text-xs leading-relaxed text-[var(--color-ink-faint)]">
        {t.view[view]} · {t.simulated}. {t.note}
      </p>
    </div>
  );
}
