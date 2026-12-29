import { useEffect, useState } from "react";
import { ExternalLink, HardDrive, ShieldCheck, Smartphone, Tv } from "lucide-react";
import DownloadButtons from "../components/DownloadButtons";
import { AndroidIcon } from "../components/OsIcons";
import { ANDROID_REPO, ANDROID_VERSION, APP_VERSION, REPO } from "../config";
import { fetchLatestAndroidRelease, fetchLatestRelease, pickAndroidApk, type LatestRelease } from "../lib/releases";
import { useReveal } from "../hooks/useReveal";

export default function Download() {
  useReveal();
  const [desktopRelease, setDesktopRelease] = useState<LatestRelease | null>(null);
  const [androidRelease, setAndroidRelease] = useState<LatestRelease | null>(null);

  useEffect(() => {
    fetchLatestRelease().then(setDesktopRelease);
    fetchLatestAndroidRelease().then(setAndroidRelease);
  }, []);

  const androidApk = androidRelease ? pickAndroidApk(androidRelease.assets) : null;
  const androidTag = androidRelease?.tag || `v${ANDROID_VERSION}`;
  const androidHref = androidApk?.url || `https://github.com/${ANDROID_REPO}/releases/latest`;
  const desktopTag = desktopRelease?.tag || `v${APP_VERSION}`;

  return (
    <section className="section container">
      <span className="badge reveal">
        <span className="dot" /> Desktop {desktopTag} · Android {androidTag}
      </span>
      <h1 className="reveal" style={{ marginTop: 14 }}>
        Télécharger <span className="gradient-text">AetherVault</span>
      </h1>
      <p className="sub reveal">
        Installateurs officiels pour ordinateur (Windows, macOS, Linux) et application
        compagnon <b>AetherVault Diffusion</b> pour Android / Android TV.
      </p>

      <DownloadButtons />

      <div className="grid" style={{ marginTop: 42 }}>
        <div className="card reveal">
          <span className="ico"><HardDrive size={24} style={{ color: "var(--accent-2)" }} /></span>
          <h3>Desktop — Windows, macOS &amp; Linux</h3>
          <p>
            Installez simplement le paquet correspondant à votre système ({desktopTag}) :
            installateur <code>.exe</code> (NSIS + mise à jour intégrée), universel <code>.dmg</code>,
            ou <code>.AppImage</code> / <code>.deb</code>.
          </p>
          <p style={{ marginTop: 10 }}>
            <b>libmpv</b> assure le décodage matériel complet. <b>ffmpeg</b> s&apos;installe
            en un clic sous Windows dans <i>Paramètres → Diffuser</i> pour transcoder à la volée vers les TV.
          </p>
        </div>

        <div className="card reveal" style={{ transitionDelay: "70ms" }}>
          <span className="ico"><AndroidIcon size={24} /></span>
          <h3>AetherVault Diffusion — Android ({androidTag})</h3>
          <p>
            L&apos;application mobile officielle pour parcourir et lire votre médiathèque
            PC sur smartphone, tablette ou Android TV sans passer par le navigateur.
          </p>
          <p style={{ marginTop: 10 }}>
            Compatible <b>Android 7.0+ (API 24)</b> : connexion par <b>QR code</b>, découverte
            automatique LAN <b>mDNS</b>, mémorisation de l&apos;adresse et accès à distance via
            <b> Tunnel HTTPS</b>.
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
            <a className="btn btn--primary" style={{ padding: "9px 14px", fontSize: 13 }} href={androidHref} target="_blank" rel="noreferrer">
              <Smartphone size={14} /> Télécharger l&apos;APK
            </a>
            <a className="btn btn--ghost" style={{ padding: "9px 14px", fontSize: 13 }} href={`https://github.com/${ANDROID_REPO}`} target="_blank" rel="noreferrer">
              <ExternalLink size={14} /> GitHub Android
            </a>
          </div>
        </div>

        <div className="card reveal" style={{ transitionDelay: "140ms" }}>
          <span className="ico"><Tv size={24} style={{ color: "var(--accent-2)" }} /></span>
          <h3>Smart TV &amp; Navigateurs sans installation</h3>
          <p>
            Samsung Tizen, LG webOS, Fire TV ou navigateur mobile : activez <b>Diffuser</b> sur
            votre PC, saisissez le code PIN à 6 chiffres ou flashez le QR code, puis choisissez
            la mise en page <b>Télé</b> ou <b>Téléphone</b>.
          </p>
          <p style={{ marginTop: 10 }}>
            Besoin d&apos;accéder hors de chez vous ? Générez un <b>Tunnel HTTPS</b> en un clic
            (<code>cloudflared</code> auto-installable) directement dans <i>Paramètres → Diffuser</i>.
          </p>
        </div>
      </div>

      <div className="cta reveal" style={{ marginTop: 44 }}>
        <ShieldCheck size={28} style={{ color: "var(--accent-2)", marginBottom: 10 }} />
        <h2>Vérifier toutes les versions &amp; notes de publication</h2>
        <p className="sub" style={{ margin: "10px auto 22px" }}>
          Tous les binaires sont compilés publiquement via GitHub Actions et disponibles sous licence AGPL-3.0.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <a className="btn btn--primary" href={`https://github.com/${REPO}/releases`} target="_blank" rel="noreferrer">
            Releases Desktop ↗
          </a>
          <a className="btn btn--ghost" href={`https://github.com/${ANDROID_REPO}/releases`} target="_blank" rel="noreferrer">
            Releases Android ↗
          </a>
        </div>
      </div>
    </section>
  );
}
