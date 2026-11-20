import { useRef, useState } from "react";
import {
  AXES,
  P_BY_ID,
  PRODUCTS,
  RADAR,
  type Axis,
  type Product,
  type ProductId,
} from "../../data/comparatif";
import { vars } from "./utils";

const RC = { cx: 260, cy: 228, r: 164 };
const RINGS = [2, 4, 6, 8, 10];
const AXIS_SUB = ["privé", "moteur", "écrit", "écrans", "setup", "licence"];

type Pt = [number, number];
const polar = (i: number, v: number): Pt => {
  const ang = ((-90 + i * 60) * Math.PI) / 180;
  return [RC.cx + (Math.cos(ang) * RC.r * v) / 10, RC.cy + (Math.sin(ang) * RC.r * v) / 10];
};
const toStr = (pts: Pt[]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
const perimeter = (pts: Pt[]) =>
  pts.reduce((s, p, i) => {
    const q = pts[(i + 1) % pts.length];
    return s + Math.hypot(q[0] - p[0], q[1] - p[1]);
  }, 0);

interface Tip {
  x: number;
  y: number;
  p: Product;
  a: Axis;
  v: number;
}

/** Radar SVG : un polygone par logiciel, tracé animé à la première apparition (`played`). */
export function Radar({ played }: { played: boolean }) {
  const [visible, setVisible] = useState<ProductId[]>(["av", "plex", "jelly"]);
  const [tip, setTip] = useState<Tip | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const toggle = (id: ProductId) =>
    setVisible((cur) =>
      cur.includes(id) ? (cur.length === 1 ? cur : cur.filter((c) => c !== id)) : [...cur, id],
    );

  const showTip = (el: SVGCircleElement, p: Product, ai: number, v: number) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const cr = el.getBoundingClientRect();
    const wr = wrap.getBoundingClientRect();
    setTip({ x: cr.left + cr.width / 2 - wr.left, y: cr.top - wr.top, p, a: AXES[ai], v });
  };

  return (
    <>
      <div className="radar-wrap" ref={wrapRef}>
        <svg
          id="radarSvg"
          viewBox="0 0 520 470"
          role="img"
          aria-label="Graphique radar comparant les six axes de score des cinq logiciels"
        >
          {RINGS.map((ring) => (
            <polygon
              key={ring}
              points={toStr(AXES.map((_, i) => polar(i, ring)))}
              fill="none"
              stroke={`rgba(167,139,250,${ring === 10 ? ".3" : ".13"})`}
              strokeWidth="1"
            />
          ))}
          {AXES.map((a, i) => {
            const [x, y] = polar(i, 10);
            const [lx, ly] = polar(i, 11.9);
            const anchor = i === 1 || i === 2 ? "start" : i === 4 || i === 5 ? "end" : "middle";
            const dy = i === 0 ? -4 : i === 3 ? 12 : 0;
            return (
              <g key={a.k}>
                <line
                  x1={RC.cx}
                  y1={RC.cy}
                  x2={x.toFixed(1)}
                  y2={y.toFixed(1)}
                  stroke="rgba(167,139,250,.16)"
                  strokeWidth="1"
                />
                <text
                  x={lx.toFixed(1)}
                  y={(ly + dy).toFixed(1)}
                  textAnchor={anchor}
                  fill="#a99fc9"
                  fontSize="12.5"
                  fontWeight="600"
                  fontFamily="var(--font)"
                >
                  {a.k}
                </text>
                <text
                  x={lx.toFixed(1)}
                  y={(ly + dy + 14).toFixed(1)}
                  textAnchor={anchor}
                  fill="#6f6592"
                  fontSize="9"
                  fontFamily="var(--mono)"
                >
                  {AXIS_SUB[i]}
                </text>
              </g>
            );
          })}
          {RINGS.map((v) => {
            const [x, y] = polar(0, v);
            return (
              <text key={v} x={x + 7} y={y + 3} fill="#544a75" fontSize="8.5" fontFamily="var(--mono)">
                {v}
              </text>
            );
          })}
          {PRODUCTS.map((p) => {
            const vals = RADAR[p.id];
            const pts = vals.map((v, i) => polar(i, v));
            const len = perimeter(pts);
            const isAv = p.id === "av";
            const fillOpacity = played ? (isAv ? 0.16 : 0.05) : 0;
            return (
              <g
                key={p.id}
                className="rpoly"
                style={{ display: visible.includes(p.id) ? undefined : "none" }}
              >
                <polygon
                  points={toStr(pts)}
                  fill={p.color}
                  fillOpacity={fillOpacity}
                  stroke={p.color}
                  strokeWidth={isAv ? 3 : 2}
                  strokeLinejoin="round"
                  strokeDasharray={p.dash || `${len.toFixed(1)} ${len.toFixed(1)}`}
                  strokeDashoffset={p.dash || played ? 0 : len}
                  style={{
                    transition: p.dash
                      ? "fill-opacity .9s ease .5s"
                      : "stroke-dashoffset 1.3s cubic-bezier(.2,.7,.2,1), fill-opacity .9s ease .5s",
                  }}
                />
                {pts.map(([x, y], i) => (
                  <circle
                    key={AXES[i].k}
                    cx={x.toFixed(1)}
                    cy={y.toFixed(1)}
                    r={isAv ? 4.5 : 3.5}
                    fill={p.color}
                    stroke="#0d0a1f"
                    strokeWidth="1.5"
                    style={{
                      cursor: "pointer",
                      opacity: played ? 1 : 0,
                      transition: `opacity .4s ease ${0.5 + i * 0.08}s`,
                    }}
                    onPointerEnter={(e) => showTip(e.currentTarget, p, i, vals[i])}
                    onPointerLeave={() => setTip(null)}
                  />
                ))}
              </g>
            );
          })}
        </svg>
        <div className={`rtip${tip ? " show" : ""}`} style={tip ? { left: tip.x, top: tip.y } : undefined}>
          {tip && (
            <>
              <span style={{ color: tip.p.color }}>●</span> {tip.p.name} — {tip.a.k} : <b>{tip.v}/10</b>
            </>
          )}
        </div>
      </div>
      <div className="rchips" role="group" aria-label="Afficher ou masquer un logiciel sur le radar">
        {PRODUCTS.map((p) => {
          const on = visible.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              className={`rchip${on ? " on" : ""}`}
              style={vars({ "--pc": P_BY_ID[p.id].color })}
              aria-pressed={on}
              onClick={() => toggle(p.id)}
            >
              <svg viewBox="0 0 22 6" aria-hidden="true">
                <line
                  x1="1"
                  y1="3"
                  x2="21"
                  y2="3"
                  stroke={p.color}
                  strokeWidth="2.5"
                  strokeDasharray={p.dash || undefined}
                />
              </svg>
              {p.name}
            </button>
          );
        })}
      </div>
    </>
  );
}
