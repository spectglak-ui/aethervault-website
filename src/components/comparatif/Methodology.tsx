import { REPO } from "../../config";
import { SNAPSHOT } from "../../data/comparatif";
import { Icon } from "./Icon";

const gh = (path = "") => `https://github.com/${REPO}${path}`;

/** Sources vérifiables + mentions légales du comparatif (remplace le pied de page de la page d'origine). */
export function Methodology() {
  const sources = [
    { href: gh("#readme"), label: "README du dépôt" },
    { href: gh("/blob/main/CHANGELOG.md"), label: `CHANGELOG 0.3.0 → ${SNAPSHOT.version}` },
    {
      href: gh("/blob/main/docs/AetherVault-Media-Documentation-Technique.md"),
      label: "Documentation technique",
    },
    { href: gh("/releases"), label: `${SNAPSHOT.releases} releases` },
    { href: gh("/issues"), label: "Issues & retours" },
  ];
  return (
    <section className="cmp-method" aria-label="Méthodologie et sources">
      <div className="container cmp-method__grid">
        <div>
          <h5>Sources vérifiables</h5>
          {sources.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
              <Icon n="ext" />
              {s.label}
            </a>
          ))}
        </div>
        <div>
          <p>
            <b>Méthodologie.</b> Comparatif éditorial publié le 18 novembre 2026 par l'équipe AetherVault
            Media — partialité assumée, faits vérifiables : chaque affirmation sur AetherVault renvoie au
            dépôt public (README, CHANGELOG, documentation technique, {SNAPSHOT.commits} commits,{" "}
            {SNAPSHOT.releases} releases), chaque affirmation sur les concurrents à leurs documentations et
            pratiques publiques. Tarifs Plex et Emby indicatifs constatés en 2026, susceptibles d'évoluer.
            Plex, Jellyfin, Emby et Kodi sont des marques de leurs propriétaires respectifs ; ce site n'est
            affilié à aucun d'entre eux.
          </p>
          <p className="cmp-method__tech">
            Fabriqué avec ♥ en Rust &amp; TypeScript · Licence MIT · libmpv LGPL embarquée dans les
            installateurs
          </p>
        </div>
      </div>
    </section>
  );
}
