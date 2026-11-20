import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../../lib/motion";
import { Icon } from "./Icon";

/** Bouton « retour en haut » qui apparaît après 700 px de défilement. */
export function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setShow(window.scrollY > 700);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      className={`totop${show ? " show" : ""}`}
      aria-label="Revenir en haut de page"
      onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })}
    >
      <Icon n="up" />
    </button>
  );
}
