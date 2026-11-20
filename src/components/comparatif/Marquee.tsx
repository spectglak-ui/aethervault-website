import { Fragment } from "react";
import { TOTAL_CRITERIA } from "../../data/comparatif";

/** Bandeau défilant décoratif (contenu dupliqué pour la boucle infinie à -50 %). */
export function Marquee() {
  return (
    <div className="marq" aria-hidden="true">
      <div className="marq-in">
        {[0, 1].map((k) => (
          <Fragment key={k}>
            <span>
              <b className="t-av" style={{ color: "var(--av)" }}>
                AetherVault
              </b>{" "}
              ✦
            </span>
            <span>
              <b className="t-plex">Plex</b> ✦
            </span>
            <span>
              <b className="t-jelly">Jellyfin</b> ✦
            </span>
            <span>
              <b className="t-emby">Emby</b> ✦
            </span>
            <span>
              <b className="t-kodi">Kodi</b> ✦
            </span>
            <span>{TOTAL_CRITERIA} critères ✦ 6 familles ✦</span>
            <span style={{ color: "var(--amb)" }}>coffre AES-256-GCM ✦</span>
            <span>zéro langue de bois ✦</span>
            <span style={{ color: "var(--cya)" }}>faits sourcés du dépôt ✦</span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
