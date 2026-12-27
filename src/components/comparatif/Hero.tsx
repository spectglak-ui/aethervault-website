import { REPO } from "../../config";
import { SNAPSHOT, TOTAL_CRITERIA } from "../../data/comparatif";
import { CountUp } from "./CountUp";
import { HeroStage } from "./HeroStage";
import { Icon } from "./Icon";

export function Hero({ onGo }: { onGo: (id: string) => void }) {
  return (
    <section className="cm-hero" id="accueil">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow reveal">
            <span className="cm-dot" />
            Comparatif sourcé du dépôt · {SNAPSHOT.publishedOn} · v{SNAPSHOT.version} «&nbsp;{SNAPSHOT.codename}&nbsp;»
          </span>
          <h1>
            <span className="t-av">AetherVault Media</span> face à <span className="t-plex">Plex</span>,{" "}
            <span className="t-jelly">Jellyfin</span>, <span className="t-emby">Emby</span> &amp;{" "}
            <span className="t-kodi">Kodi</span>.
          </h1>
          <p className="cm-lead">
            Le challenger <b>local-first, chiffré et open source</b> passé au crible : {TOTAL_CRITERIA}{" "}
            critères, un coffre AES-256-GCM que personne d'autre n'a… et des limites qu'on ne cachera pas.
            Chaque fait renvoie au code source ou aux docs publiques.
          </p>
          <div className="hero-ctas">
            <button type="button" className="cm-btn btn-p" onClick={() => onGo("comparatif")}>
              Voir le grand comparatif <Icon n="down" style={{ width: 15, height: 15 }} />
            </button>
            <a
              className="cm-btn btn-g"
              href={`https://github.com/${REPO}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Explorer le dépôt <Icon n="ext" style={{ width: 14, height: 14 }} />
            </a>
          </div>
          <div className="hstats">
            <div className="hstat">
              <b>
                <CountUp to={100} />
                {"\u00a0"}%
              </b>
              <span>local · 0 compte</span>
            </div>
            <div className="hstat">
              <b>
                <CountUp to={TOTAL_CRITERIA} />
              </b>
              <span>critères comparés</span>
            </div>
            <div className="hstat">
              <b>
                <CountUp to={SNAPSHOT.releases} />
              </b>
              <span>releases publiées</span>
            </div>
            <div className="hstat">
              <b>
                <CountUp to={SNAPSHOT.commits} />
              </b>
              <span>commits analysés</span>
            </div>
          </div>
          <p className="honest">
            <Icon n="info" />
            <span>
              Publié par l'équipe AetherVault : <b>partialité assumée, rigueur obligatoire</b>. Les défauts
              sont listés{" "}
              <button type="button" className="lnk" onClick={() => onGo("bilan")}>
                sans filtre
              </button>
              , les tarifs concurrents sont indicatifs (2026).
            </span>
          </p>
        </div>
        <HeroStage />
      </div>
    </section>
  );
}
