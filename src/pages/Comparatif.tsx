import { useCallback, useEffect, useRef } from "react";
import { Bilan } from "../components/comparatif/Bilan";
import { Duels } from "../components/comparatif/Duels";
import { Essentiel } from "../components/comparatif/Essentiel";
import { Faq } from "../components/comparatif/Faq";
import { Hero } from "../components/comparatif/Hero";
import { Marquee } from "../components/comparatif/Marquee";
import { Matrix } from "../components/comparatif/Matrix";
import { Methodology } from "../components/comparatif/Methodology";
import { Quiz } from "../components/comparatif/Quiz";
import { Scores } from "../components/comparatif/Scores";
import { ToTop } from "../components/comparatif/ToTop";
import { Vault } from "../components/comparatif/Vault";
import { usePageMeta, useScrollSpy } from "../components/comparatif/hooks";
import { SECTIONS, TOTAL_CRITERIA } from "../data/comparatif";
import { useReveal } from "../hooks/useReveal";
import { prefersReducedMotion } from "../lib/motion";
import "./Comparatif.css";

const SECTION_IDS = SECTIONS.map((s) => s.id);
const TITLE = "AetherVault Media vs Plex, Jellyfin, Emby & Kodi — Le comparatif honnête";
const DESCRIPTION =
  `Comparatif complet d'AetherVault Media face à Plex, Jellyfin, Emby et Kodi : ${TOTAL_CRITERIA} critères, forces, limites, duels et quiz. Faits sourcés du dépôt GitHub, sans langue de bois.`;

export default function Comparatif() {
  useReveal();
  usePageMeta(TITLE, DESCRIPTION);
  const active = useScrollSpy(SECTION_IDS);
  const rootRef = useRef<HTMLDivElement>(null);

  // L'en-tête du site est collant et passe sur deux lignes sous 900 px : on mesure sa hauteur
  // pour que la sous-navigation et les ancres s'y calent (--cmp-nav-h, lue par Comparatif.css).
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header.nav");
    const root = rootRef.current;
    if (!header || !root) return;
    const apply = () => root.style.setProperty("--cmp-nav-h", `${header.offsetHeight}px`);
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

  // HashRouter : un lien « #section » casserait le routage, on défile donc par script.
  const go = useCallback((id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }, []);

  return (
    <div className="cmp" ref={rootRef}>
      <nav className="cmp-subnav" aria-label="Sections du comparatif">
        <div className="container cmp-subnav__in">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={active === s.id ? "act" : undefined}
              aria-current={active === s.id ? "true" : undefined}
              onClick={() => go(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </nav>
      <Hero onGo={go} />
      <Marquee />
      <Essentiel />
      <Matrix onGo={go} />
      <Scores onGo={go} />
      <Vault />
      <Bilan />
      <Duels onGo={go} />
      <Quiz />
      <Faq />
      <Methodology />
      <ToTop />
    </div>
  );
}
