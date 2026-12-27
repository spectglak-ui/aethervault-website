import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/motion";
import { Logo } from "../Logo";
import { Icon } from "./Icon";

/** Maquette stylisée de l'application (SVG décoratifs) avec léger effet de tilt au pointeur. */
export function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const winRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const win = winRef.current;
    if (!stage || !win || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      raf = 0,
      running = false;
    const loop = () => {
      cx += (tx - cx) * 0.1;
      cy += (ty - cy) * 0.1;
      win.style.transform = `rotateY(${cx.toFixed(2)}deg) rotateX(${cy.toFixed(2)}deg)`;
      if (Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02) raf = requestAnimationFrame(loop);
      else running = false;
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 7;
      ty = (0.5 - (e.clientY - r.top) / r.height) * 5.5;
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      kick();
    };
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      win.style.transform = "";
    };
  }, []);

  return (
    <div className="stage" ref={stageRef}>
      <div className="stage-glow" aria-hidden="true"></div>
      <div className="fchip f1">
        <Icon n="lock" />
        <span>
          <b>Coffre privé</b>
          <small>AES-256-GCM · ARGON2ID</small>
        </span>
      </div>
      <div
        className="appwin"
        ref={winRef}
        role="img"
        aria-label="Aperçu stylisé de l'interface d'AetherVault Media : accueil avec titre à la une, rangées de posters et barre latérale"
      >
        <div className="aw-top">
          <Logo size={18} glow={false} />
          <b>AetherVault</b>
          <span className="aw-search">
            <Icon n="search" />
            Titre, acteur, saga, codec…
          </span>
          <span className="aw-avs">
            <i style={{ background: "#8b5cf6" }}></i>
            <i style={{ background: "#22d3ee" }}></i>
            <i style={{ background: "#f5b83d" }}></i>
          </span>
        </div>
        <div className="aw-body">
          <div className="aw-side">
            <span className="on">
              <Icon n="home" />
            </span>
            <span>
              <Icon n="film" />
            </span>
            <span>
              <Icon n="tv" />
            </span>
            <span>
              <Icon n="book" />
            </span>
            <span>
              <Icon n="music" />
            </span>
            <span>
              <Icon n="share" />
            </span>
            <span className="vault">
              <Icon n="lock" />
            </span>
          </div>
          <div className="aw-main">
            <div className="aw-hero">
              <svg
                className="art"
                viewBox="0 0 800 450"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="cm-neb1" cx="30%" cy="30%" r="80%">
                    <stop offset="0" stopColor="#3b2a7a" />
                    <stop offset=".5" stopColor="#1a1245" />
                    <stop offset="1" stopColor="#0a0820" />
                  </radialGradient>
                  <radialGradient id="cm-neb2" cx="78%" cy="20%" r="55%">
                    <stop offset="0" stopColor="#22d3ee" stopOpacity=".5" />
                    <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="cm-neb3" cx="85%" cy="85%" r="50%">
                    <stop offset="0" stopColor="#f43f7a" stopOpacity=".35" />
                    <stop offset="1" stopColor="#f43f7a" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="cm-mono1" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#241a52" />
                    <stop offset=".5" stopColor="#3d2c85" />
                    <stop offset="1" stopColor="#171038" />
                  </linearGradient>
                  <filter id="cm-glow1" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="6" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <rect width="800" height="450" fill="url(#cm-neb1)" />
                <rect width="800" height="450" fill="url(#cm-neb2)" />
                <rect width="800" height="450" fill="url(#cm-neb3)" />
                <g fill="#fff">
                  <circle cx="90" cy="60" r="1.4" opacity=".8" />
                  <circle cx="200" cy="120" r="1" opacity=".5" />
                  <circle cx="320" cy="50" r="1.6" opacity=".9" />
                  <circle cx="430" cy="90" r="1" opacity=".6" />
                  <circle cx="560" cy="40" r="1.3" opacity=".7" />
                  <circle cx="660" cy="110" r="1" opacity=".5" />
                  <circle cx="740" cy="60" r="1.5" opacity=".8" />
                  <circle cx="130" cy="220" r="1" opacity=".5" />
                  <circle cx="700" cy="240" r="1.2" opacity=".6" />
                  <circle cx="620" cy="330" r="1" opacity=".5" />
                  <circle cx="80" cy="340" r="1.3" opacity=".6" />
                  <circle cx="360" cy="380" r="1" opacity=".4" />
                  <circle cx="500" cy="150" r="1.2" opacity=".7" />
                  <circle cx="260" cy="300" r="1" opacity=".5" />
                </g>
                <g>
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    values="0 0; 0 -10; 0 0"
                    dur="9s"
                    repeatCount="indefinite"
                  />
                  <ellipse
                    cx="565"
                    cy="235"
                    rx="150"
                    ry="34"
                    fill="none"
                    stroke="#f5b83d"
                    strokeWidth="2.5"
                    opacity=".8"
                    filter="url(#cm-glow1)"
                    transform="rotate(-14 565 235)"
                  />
                  <polygon
                    points="520,90 610,105 610,360 520,345"
                    fill="url(#cm-mono1)"
                    stroke="#6d5bd0"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="610,105 640,92 640,340 610,360"
                    fill="#120c30"
                    stroke="#4c3a9e"
                    strokeWidth="1"
                  />
                  <polygon
                    points="520,90 550,78 640,92 610,105"
                    fill="#2c2060"
                    stroke="#6d5bd0"
                    strokeWidth="1"
                  />
                  <g stroke="#22d3ee" strokeWidth="2.5" filter="url(#cm-glow1)" opacity=".95">
                    <path d="M540 130 h50 M540 155 h34 M540 180 h50 M540 205 h22" />
                    <circle cx="565" cy="262" r="24" fill="none" />
                    <path d="M565 250 v24 M553 262 h24" strokeWidth="2" />
                  </g>
                  <circle cx="565" cy="262" r="5" fill="#f5b83d" filter="url(#cm-glow1)" />
                </g>
                <g fill="#22d3ee" opacity=".8">
                  <circle cx="470" cy="180" r="2">
                    <animate attributeName="opacity" values=".2;.9;.2" dur="4s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="690" cy="160" r="1.6">
                    <animate attributeName="opacity" values=".9;.2;.9" dur="5s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="650" cy="300" r="2.2">
                    <animate attributeName="opacity" values=".3;1;.3" dur="6s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="450" cy="300" r="1.5">
                    <animate attributeName="opacity" values=".8;.2;.8" dur="4.5s" repeatCount="indefinite" />
                  </circle>
                </g>
              </svg>
              <div className="scrim"></div>
              <div className="aw-hero-in">
                <span className="aw-chip">À la une · Saga Orbite</span>
                <div className="aw-title">ORBITE</div>
                <div className="aw-meta">2026 · Sci-Fi · 4K HDR · VOSTFR · ★ 4,5</div>
                <div className="aw-btns">
                  <i className="play">▶ Reprendre à 42:10</i>
                  <i className="add">＋ Watchlist</i>
                </div>
              </div>
            </div>
            <div className="aw-rowlbl">
              Reprendre la lecture <em>STATUT AUTO : EN COURS</em>
            </div>
            <div className="aw-posters">
              <div className="poster">
                <svg viewBox="0 0 100 145" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="cm-pg1" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#4c1d95" />
                      <stop offset="1" stopColor="#1e1b4b" />
                    </linearGradient>
                  </defs>
                  <rect width="100" height="145" fill="url(#cm-pg1)" />
                  <circle cx="50" cy="52" r="22" fill="none" stroke="#a78bfa" strokeWidth="2" opacity=".8" />
                  <ellipse
                    cx="50"
                    cy="52"
                    rx="34"
                    ry="9"
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="1.5"
                    opacity=".7"
                    transform="rotate(-18 50 52)"
                  />
                  <circle cx="50" cy="52" r="6" fill="#c4b5fd" />
                </svg>
                <b>NÉBULEUSE</b>
                <span className="pg">
                  <i style={{ width: "35%" }}></i>
                </span>
              </div>
              <div className="poster">
                <svg viewBox="0 0 100 145" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="cm-pg2" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#0e7490" />
                      <stop offset="1" stopColor="#164e63" />
                    </linearGradient>
                  </defs>
                  <rect width="100" height="145" fill="url(#cm-pg2)" />
                  <path d="M55 22 36 62h14l-6 34 26-44H55Z" fill="#67e8f9" opacity=".9" />
                </svg>
                <b>VOLTAGE</b>
                <span className="pg">
                  <i style={{ width: "72%" }}></i>
                </span>
              </div>
              <div className="poster">
                <svg viewBox="0 0 100 145" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="cm-pg3" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#9d174d" />
                      <stop offset="1" stopColor="#7c2d12" />
                    </linearGradient>
                  </defs>
                  <rect width="100" height="145" fill="url(#cm-pg3)" />
                  <path
                    d="M28 30 40 78M50 26 56 80M72 30 66 78"
                    stroke="#fda4af"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity=".9"
                  />
                </svg>
                <b>LA MEUTE</b>
                <span className="pg">
                  <i style={{ width: "12%" }}></i>
                </span>
              </div>
              <div className="poster">
                <svg viewBox="0 0 100 145" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="cm-pg4" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#065f46" />
                      <stop offset="1" stopColor="#134e4a" />
                    </linearGradient>
                  </defs>
                  <rect width="100" height="145" fill="url(#cm-pg4)" />
                  <path
                    d="M50 26C30 50 34 76 50 88c16-12 20-38 0-62Z"
                    fill="none"
                    stroke="#6ee7b7"
                    strokeWidth="2.5"
                  />
                  <path d="M50 34v46" stroke="#6ee7b7" strokeWidth="1.5" />
                </svg>
                <b>SHINRIN</b>
                <span className="pg">
                  <i style={{ width: "58%" }}></i>
                </span>
              </div>
              <div className="poster">
                <svg viewBox="0 0 100 145" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="cm-pg5" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#b45309" />
                      <stop offset="1" stopColor="#7f1d1d" />
                    </linearGradient>
                  </defs>
                  <rect width="100" height="145" fill="url(#cm-pg5)" />
                  <path
                    d="M50 28c-10 14-16 22-16 34a16 16 0 0 0 32 0c0-12-6-20-16-34Z"
                    fill="#fcd34d"
                    opacity=".9"
                  />
                  <path d="M50 52c-4 6-7 9-7 14a7 7 0 0 0 14 0c0-5-3-8-7-14Z" fill="#7f1d1d" />
                </svg>
                <b>BRAISE</b>
                <span className="pg">
                  <i style={{ width: "91%" }}></i>
                </span>
              </div>
            </div>
            <div className="aw-univ">
              <span>Films · 128</span>
              <span>Séries · 34</span>
              <span>Animés · 61</span>
              <span>Manga · 212 tomes</span>
              <span className="vlt">🔒 Coffre</span>
            </div>
          </div>
        </div>
      </div>
      <div className="fchip f2">
        <Icon n="shield" />
        <span>
          <b>0 compte · 0 cloud</b>
          <small>100 % VOUS · MIT</small>
        </span>
      </div>
    </div>
  );
}
