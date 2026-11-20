import { useState } from "react";
import { DUELS, P_BY_ID, TOTAL_CRITERIA } from "../../data/comparatif";
import { Icon } from "./Icon";
import { RichText } from "./RichText";
import { fmt1, vars } from "./utils";

export function Duels({ onGo }: { onGo: (id: string) => void }) {
  const [index, setIndex] = useState(0);
  const d = DUELS[index];
  const rival = P_BY_ID[d.rival];
  const av = P_BY_ID.av;

  return (
    <section className="sec" id="duels">
      <div className="container">
        <div className="sec-head reveal">
          <div className="knum">06 — Les duels</div>
          <h2>Un contre un, verdict compris.</h2>
          <p className="cm-lead">
            Parce qu'un tableau ne dit pas tout : quatre face-à-face rédigés, avec ce que chaque camp gagne
            réellement — et le verdict qui fâche parfois notre propre champion.
          </p>
        </div>
        <div className="dtabs reveal" role="tablist" aria-label="Choisir un duel">
          {DUELS.map((duel, i) => (
            <button
              key={duel.rival}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={`dtab${i === index ? " on" : ""}`}
              style={vars({ "--pc": P_BY_ID[duel.rival].color })}
              onClick={() => setIndex(i)}
            >
              <i />
              vs {P_BY_ID[duel.rival].name}
            </button>
          ))}
        </div>
        <div className="dpanel" key={d.rival} role="tabpanel">
          <h3 className="dhead" style={vars({ "--pc": rival.color })}>
            AetherVault <em>vs {rival.name}</em> — {d.head}
          </h3>
          <div className="dcols">
            <div className="dlist" style={vars({ "--dc": av.color })}>
              <h4>
                <i />
                AetherVault l’emporte
              </h4>
              <ul>
                {d.av.map(([title, sub]) => (
                  <li key={title}>
                    <Icon n="check" />
                    <span>
                      <b>{title}</b> — {sub}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dlist" style={vars({ "--dc": rival.color })}>
              <h4>
                <i />
                {rival.name} l’emporte
              </h4>
              <ul>
                {d.rv.map(([title, sub]) => (
                  <li key={title}>
                    <Icon n="check" />
                    <span>
                      <b>{title}</b> — {sub}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="dverdict">
            <div className="vl">Verdict</div>
            <p>
              <RichText html={d.verdict} />
            </p>
            <div className="dscores">
              <span className="dscore" style={vars({ "--pc2": av.color })}>
                AetherVault {fmt1(av.score)}/10
              </span>
              <span className="vs">VS</span>
              <span className="dscore" style={vars({ "--pc2": rival.color })}>
                {rival.name} {fmt1(rival.score)}/10
              </span>
              <button type="button" className="lnk" onClick={() => onGo("comparatif")}>
                Revoir les {TOTAL_CRITERIA} critères ↑
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
