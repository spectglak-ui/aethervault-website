import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen, Cast, Clapperboard, Code2, Dices, EyeOff, Film, History,
  Library, LockKeyhole, Magnet, Monitor, Music, Palette, QrCode, Server,
  Share2, ShieldCheck, Sliders, Smartphone, Tv, Users, Wifi,
  type LucideIcon,
} from "lucide-react";
import DownloadButtons from "../components/DownloadButtons";
import { AndroidIcon } from "../components/OsIcons";
import { Logo } from "../components/Logo";
import { ANDROID_REPO, ANDROID_VERSION, APP_VERSION } from "../config";
import { fetchLatestAndroidRelease, pickAndroidApk, type LatestRelease } from "../lib/releases";
import { useReveal } from "../hooks/useReveal";
import PromoVideo from "../components/PromoVideo";

const FEATURES: { icon: LucideIcon; t: string; d: string }[] = [
  {
    icon: Clapperboard,
    t: "Lecteur hybride GPU + libmpv",
    d: "Lecture matérielle fluide avec bascule transparente libmpv (H.265 10-bit, ASS/PGS), égaliseur 10 bandes intégré et spatialisation.",
  },
  {
    icon: Library,
    t: "Médiathèque & Roulette",
    d: "Films, séries, animés, documentaires, collections intelligentes, Watchlist synchronisée, sélecteur d'affiches TMDB et Roulette multi-catégories.",
  },
  {
    icon: Cast,
    t: "Mode Diffuser & Tunnel HTTPS",
    d: "Diffusez votre médiathèque sur Smart TV, téléphone ou à distance via Tunnel HTTPS intégré et transcodage ffmpeg HLS automatique.",
  },
  {
    icon: Smartphone,
    t: "Android & Télécommande QR",
    d: "Pilotez le PC ou vos téléviseurs depuis votre smartphone, et lancez AetherVault Diffusion Android par QR code ou découverte LAN mDNS.",
  },
  {
    icon: Music,
    t: "AetherFy Vidéo & Musique",
    d: "Streaming YouTube intégré sans navigateur (jusqu'en 1080p), espace musical dédié, artistes, albums, playlists et mini-lecteur continu.",
  },
  {
    icon: Tv,
    t: "TV en direct & Lecture",
    d: "Chaînes IPTV/HLS (import M3U) et lecteur numérique plein écran pour mangas, BD et romans (CBZ, EPUB, PDF) avec cache LRU optimisé.",
  },
  {
    icon: Magnet,
    t: "Torrent fournisseurs",
    d: "Connectez Decypharr par défaut, Torznab (Prowlarr/Jackett) ou REST JSON : recherche unifiée et téléchargement direct sur disque.",
  },
  {
    icon: LockKeyhole,
    t: "Coffre privé AES-256-GCM",
    d: "Albums, images et vidéos chiffrés par Argon2id + AES-256-GCM, tags privés, suppression EXIF GPS et scan asynchrone optimisé.",
  },
  {
    icon: Palette,
    t: "Logo 3D, thèmes & profils",
    d: "Écran d'accueil 3D interactif, thème Transparent personnalisable, fonds animés, sons modernes et profils locaux protégés.",
  },
];

const MARQUEE: { icon: LucideIcon; label: string }[] = [
  { icon: ShieldCheck, label: "100 % local" },
  { icon: Code2, label: "Open source AGPL-3.0" },
  { icon: EyeOff, label: "Sans tracker" },
  { icon: Monitor, label: "Windows · Linux · macOS" },
  { icon: Smartphone, label: "Android Diffusion APK" },
  { icon: Cast, label: "Diffuser TV & Téléphone" },
  { icon: Wifi, label: "Tunnel HTTPS intégré" },
  { icon: QrCode, label: "Télécommande QR" },
  { icon: Sliders, label: "Égaliseur 10 bandes" },
  { icon: Dices, label: "Roulette & Watchlist" },
  { icon: Magnet, label: "Decypharr & Torznab" },
  { icon: BookOpen, label: "Manga · EPUB · PDF" },
  { icon: LockKeyhole, label: "Coffre AES-256-GCM" },
  { icon: Tv, label: "TV en direct IPTV" },
  { icon: History, label: "Time Capsule" },
  { icon: Users, label: "Amis & partage P2P" },
  { icon: Film, label: "Fonds animés & 3D" },
  { icon: Server, label: "Stockage NAS SMB" },
];

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const dur = 1400;
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export default function Home() {
  useReveal();
  const [androidRelease, setAndroidRelease] = useState<LatestRelease | null>(null);

  useEffect(() => {
    fetchLatestAndroidRelease().then(setAndroidRelease);
    const onMove = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest(".card") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    addEventListener("mousemove", onMove);
    return () => removeEventListener("mousemove", onMove);
  }, []);

  const androidApk = androidRelease ? pickAndroidApk(androidRelease.assets) : null;
  const androidHref =
    androidApk?.url || `https://github.com/${ANDROID_REPO}/releases/latest`;
  const androidTag = androidRelease?.tag || `v${ANDROID_VERSION}`;

  return (
    <>
      <section className="hero container">
        <div>
          <span className="badge"><span className="dot" /> v{APP_VERSION} · Desktop + Android {androidTag}</span>
          <h1>
            Votre médiathèque.
            <br />
            <span className="gradient-text">Votre univers.</span>
          </h1>
          <p className="lead">
            AetherVault Media rassemble films, séries, animés, documentaires, musique
            YouTube, TV en direct, lecture numérique, diffusion TV/mobile et coffre privé
            chiffré dans une seule application — 100 % locale, sans abonnement ni tracker.
          </p>
          <DownloadButtons />
          <div className="hero__meta">
            <Link to="/telecharger" style={{ color: "var(--accent-2)" }}>
              Installateurs Desktop, APK Android &amp; prérequis →
            </Link>
          </div>
        </div>
        <div className="orbit" aria-hidden="true">
          <div className="orbit__core"><Logo size={54} /></div>
          <div className="orbit__ring orbit__ring--1"><span className="orbit__planet"><Clapperboard size={15} /></span></div>
          <div className="orbit__ring orbit__ring--2"><span className="orbit__planet"><Cast size={15} /></span></div>
          <div className="orbit__ring orbit__ring--3"><span className="orbit__planet"><Smartphone size={15} /></span></div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...MARQUEE, ...MARQUEE].map(({ icon: Icon, label }, i) => (
            <span key={i}><Icon size={12} /> {label}</span>
          ))}
        </div>
      </div>

      <section className="section container" id="video">
        <h2 className="reveal">Le logiciel, <span className="gradient-text">en mouvement</span></h2>
        <p className="sub reveal">Aperçu rapide : univers, lecteur sans compromis, coffre privé, partage par code.</p>
        <div className="reveal"><PromoVideo /></div>
      </section>

      <section className="section container">
        <h2 className="reveal">Tout votre contenu, <span className="gradient-text">une seule orbite</span></h2>
        <p className="sub reveal">Conçu pour rester chez vous : vos fichiers, vos écrans, vos règles.</p>
        <div className="grid">
          {FEATURES.map(({ icon: Icon, t, d }, i) => (
            <div className="card reveal" key={t} style={{ transitionDelay: `${i * 55}ms` }}>
              <span className="ico"><Icon size={24} style={{ color: "var(--accent-2)" }} /></span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section container" id="android">
        <div className="companion-panel reveal">
          <div>
            <span className="badge" style={{ color: "#3ddc84", borderColor: "rgba(61, 220, 132, .35)" }}>
              <AndroidIcon size={13} /> Application compagnon · {androidTag}
            </span>
            <h2 style={{ marginTop: 14 }}>
              AetherVault Diffusion <span className="gradient-text">sur Android</span>
            </h2>
            <p className="sub" style={{ marginBottom: 22 }}>
              Accédez directement à votre serveur <b>Diffuser</b> depuis un smartphone, une tablette
              ou Android TV sans passer par le navigateur classique — en Wi-Fi local ou à distance
              via le Tunnel HTTPS intégré au logiciel PC.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn--primary" href={androidHref} target="_blank" rel="noreferrer">
                <AndroidIcon size={17} /> Télécharger l&apos;APK ({androidTag})
              </a>
              <a
                className="btn btn--ghost"
                href={`https://github.com/${ANDROID_REPO}`}
                target="_blank"
                rel="noreferrer"
              >
                <Share2 size={15} /> Dépôt Android ↗
              </a>
            </div>
          </div>

          <div className="companion-steps">
            <div className="companion-step">
              <span className="companion-step__num">1</span>
              <div><b>Découverte automatique mDNS</b> — repère instantanément votre PC sur le réseau Wi-Fi local (et résout les adresses <code>.local</code>).</div>
            </div>
            <div className="companion-step">
              <span className="companion-step__num">2</span>
              <div><b>Scan QR code ou Tunnel HTTPS</b> — connectez-vous en 2 secondes en LAN ou hors domicile avec chiffrement HTTPS.</div>
            </div>
            <div className="companion-step">
              <span className="companion-step__num">3</span>
              <div><b>Interface Téléphone dédiée</b> — choisissez la disposition <i>Télé</i> ou <i>Téléphone</i>, mode immersif sans barres système et plein écran vidéo.</div>
            </div>
            <div className="companion-step">
              <span className="companion-step__num">4</span>
              <div><b>Android 7.0+ (API 24)</b> — mémorisation automatique de l&apos;adresse et écran maintenu allumé pendant la lecture.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="stats reveal">
          <div className="stat"><b style={{ color: "var(--accent)" }}><Counter to={4} /></b><span>plateformes (PC + Android)</span></div>
          <div className="stat"><b style={{ color: "var(--accent-2)" }}><Counter to={100} suffix=" %" /></b><span>local &amp; open source</span></div>
          <div className="stat"><b style={{ color: "var(--accent)" }}><Counter to={0} /></b><span>abonnement, tracker ou cloud</span></div>
          <div className="stat"><b style={{ color: "var(--accent-2)" }}><Counter to={10} suffix="+" /></b><span>univers &amp; modules intégrés</span></div>
        </div>
      </section>

      <section className="section container">
        <div className="cta reveal">
          <h2>Un bug ? Une idée ? <span className="gradient-text">Parlez-nous.</span></h2>
          <p className="sub" style={{ margin: "12px auto 28px" }}>
            Le projet avance avec ses utilisateurs : chaque retour compte.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link className="btn btn--primary" to="/feedback">Signaler / proposer</Link>
            <button
              className="btn btn--ghost"
              onClick={() => document.getElementById("video")?.scrollIntoView({ behavior: "smooth" })}
            >
              Voir la vidéo ▶
            </button>
            <Link className="btn btn--ghost" to="/wiki">Explorer le wiki</Link>
          </div>
        </div>
      </section>
    </>
  );
}
