import { Link } from "react-router-dom";
import { REPO } from "../../config";
import { P_BY_ID, POS_CARDS, SNAPSHOT } from "../../data/comparatif";
import { Icon } from "./Icon";
import { vars } from "./utils";

export function Essentiel() {
  return (
    <section className="sec" id="essentiel">
      <div className="container">
        <div className="sec-head reveal">
          <div className="knum">01 — L'essentiel</div>
          <h2>Cinq philosophies, cinq paris.</h2>
          <p className="cm-lead">
            Avant les critères, les identités : AetherVault est une <b>application de bureau</b>, Plex /
            Jellyfin / Emby sont des <b>serveurs</b>, Kodi un <b>lecteur de salon</b>. On ne compare pas des
            clones — on compare des choix de vie numérique.
          </p>
        </div>
        <div className="pos-grid">
          {POS_CARDS.map((c, i) => {
            const p = P_BY_ID[c.id];
            const isAv = c.id === "av";
            return (
              <article
                key={c.id}
                className={`pos reveal${isAv ? " av" : ""} d${i % 3}`}
                style={vars({ "--pc": p.color })}
              >
                <div className="pos-top">
                  <span className="pos-mark">{c.mark}</span>
                  <h3>{p.name}</h3>
                  <span className="pos-type">{p.type}</span>
                </div>
                <p>{c.tagline}</p>
                {c.feats && (
                  <ul className="av-feats">
                    {c.feats.map(([title, sub]) => (
                      <li key={title}>
                        <Icon n="check" />
                        <span>
                          <b>{title}</b> — {sub}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="pos-meta">
                  <span>{c.price}</span>
                  <span>{c.lic}</span>
                </div>
                {isAv && (
                  <>
                    <div className="av-ver">
                      <span className="cm-dot" />v{SNAPSHOT.version} « {SNAPSHOT.codename} » · développement
                      actif ({SNAPSHOT.lastCommitOn})
                    </div>
                    <div className="av-links">
                      <Link className="cm-btn btn-p btn-sm" to="/telecharger">
                        <Icon n="down" style={{ width: 13, height: 13 }} />
                        Installateurs
                      </Link>
                      <a
                        className="cm-btn btn-g btn-sm"
                        href={`https://github.com/${REPO}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Icon n="gh" style={{ width: 13, height: 13 }} />
                        Code source
                      </a>
                    </div>
                  </>
                )}
                <div className="pos-ideal">
                  <Icon n="arrow" />
                  <span>
                    <b>Idéal pour</b> {c.ideal}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
