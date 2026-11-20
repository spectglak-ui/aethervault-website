import { PRODUCTS } from "../../data/comparatif";
import { useInViewOnce } from "./hooks";
import { Icon } from "./Icon";
import { Radar } from "./Radar";
import { fmt1, vars } from "./utils";

export function Scores({ onGo }: { onGo: (id: string) => void }) {
  const [ref, played] = useInViewOnce<HTMLElement>();
  const ranking = [...PRODUCTS].sort((a, b) => b.score - a.score);

  return (
    <section className="sec" id="scores" ref={ref}>
      <div className="container">
        <div className="sec-head reveal">
          <div className="knum">03 — Les scores</div>
          <h2>Le radar ne ment pas : AetherVault est un spécialiste.</h2>
          <p className="cm-lead">
            Notes éditoriales /10 dérivées de la matrice, pondérées pour un{" "}
            <b>usage personnel, local et privé, vidéo + lecture</b>. Changez de pondération mentale si votre
            vie est à 100 % sur la TV du salon — le classement s'inverse, et c'est dit.
          </p>
        </div>
        <div className="sc-grid">
          <div className="radar-card reveal">
            <Radar played={played} />
            <p className="rnote">
              Traits pleins / pointillés différenciés + couleurs + labels directs : lisible même sans
              distinguer les teintes.
            </p>
          </div>
          <div className="bars-card reveal d1">
            <h3>Note globale éditoriale</h3>
            <div>
              {ranking.map((p) => (
                <div key={p.id} className="sbar" style={{ ...vars({ "--pc": p.color }), marginBottom: 14 }}>
                  <div className="lb">
                    <span>
                      {p.name}
                      {p.id === "av" && (
                        <span className="mono" style={{ fontSize: 9, color: "var(--cya)" }}>
                          {" "}
                          ★ CHALLENGER
                        </span>
                      )}
                    </span>
                    <b>{fmt1(p.score)} / 10</b>
                  </div>
                  <div className="track">
                    <div className="fill" style={{ width: played ? `${p.score * 10}%` : 0 }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="caveat">
              <Icon n="info" />
              <span>
                <b>Ce que la note ne dit pas :</b> AetherVault gagne sur la confidentialité, la lecture écrite
                et le prix, mais s'effondre sur l'axe « Appareils » (pas d'apps mobiles / TV). Plex fait
                exactement l'inverse. Un score n'est pas un verdict — votre usage, si.{" "}
                <button type="button" className="lnk lnk-inf" onClick={() => onGo("quiz")}>
                  Passez le quiz →
                </button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
