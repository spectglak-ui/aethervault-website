import { Fragment } from "react";
import { FORCES, LIMITES, SNAPSHOT, TIMELINE } from "../../data/comparatif";
import { Icon } from "./Icon";
import { pad2 } from "./utils";

export function Bilan() {
  return (
    <section className="sec" id="bilan">
      <div className="container">
        <div className="sec-head reveal">
          <div className="knum">05 — Forces &amp; limites</div>
          <h2>Le bilan sans filtre, promis.</h2>
          <p className="cm-lead">
            Huit raisons de craquer, six raisons d'hésiter — toutes sourcées du dépôt : README, CHANGELOG
            0.3.0 → {SNAPSHOT.version} et documentation technique. Un comparatif qui cache les défauts de son
            champion n'est pas un comparatif, c'est une pub.
          </p>
        </div>

        <div className="timeline reveal" aria-label="Chronologie des versions récentes">
          {TIMELINE.map(([version, date], i) => {
            const last = i === TIMELINE.length - 1;
            return (
              <Fragment key={version}>
                {i > 0 && <span className="tl-arrow">→</span>}
                <span className={`tl${last ? " last" : ""}`}>
                  <b>{version}</b> {date}
                  {last && ` · ${SNAPSHOT.releases} releases au total`}
                </span>
              </Fragment>
            );
          })}
        </div>

        <div className="bilan-grid">
          <div className="bcol win reveal">
            <h3>
              Ce qui fait gagner AetherVault <span className="cm-badge">{FORCES.length} FORCES</span>
            </h3>
            <div>
              {FORCES.map((f, i) => (
                <div className="bitem" key={f.t}>
                  <div className="bi-top">
                    <span className="n">{pad2(i + 1)}</span>
                    <Icon n={f.icon} />
                    <h4>{f.t}</h4>
                    {f.tag && <span className="tagu">{f.tag}</span>}
                  </div>
                  <p>{f.d}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bcol lose reveal d1">
            <h3>
              Ce qui peut le faire perdre <span className="cm-badge">{LIMITES.length} LIMITES</span>
            </h3>
            <div>
              {LIMITES.map((f, i) => (
                <div className="bitem" key={f.t}>
                  <div className="bi-top">
                    <span className="n">{pad2(i + 1)}</span>
                    <Icon n={f.icon} />
                    <h4>{f.t}</h4>
                  </div>
                  <p>{f.d}</p>
                  <div className="mit">
                    <Icon n="warn" />
                    <span>
                      <b>À savoir :</b> {f.mit}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
