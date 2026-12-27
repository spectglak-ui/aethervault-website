import { Cast, Database, EyeOff, HardDrive, LockKeyhole, Server, Share2, ShieldCheck, UserX, Wifi } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

const POINTS = [
  { icon: HardDrive, t: "100 % local", d: "Bibliothèque, lectures, statistiques : tout vit sur votre machine. Aucun cloud, aucun serveur central AetherVault." },
  { icon: UserX, t: "Profils locaux, zéro compte en ligne", d: "Vos profils (avatar, permissions, code PIN/mot de passe) existent uniquement dans votre base SQLite locale." },
  { icon: EyeOff, t: "Zéro tracker", d: "Aucune analytique, aucun pixel de suivi, aucune télémétrie. Le site, le logiciel et l'app Android sont silencieux par conception." },
  { icon: LockKeyhole, t: "Coffre chiffré", d: "L'espace Privé est chiffré par Argon2id + AES-256-GCM : il reste invisible hors session et strictement bloqué dans le mode Diffuser." },
  { icon: Cast, t: "Diffuser & Android maîtrisés", d: "Appairage par code à 6 chiffres (anti-bruteforce), IP directe masquée par défaut (mDNS / Tunnel HTTPS) et certificats locaux vérifiés." },
  { icon: Server, t: "NAS & réseau local", d: "Vos bibliothèques peuvent pointer vers un NAS SMB/CIFS ou un partage réseau : identifiants stockés localement et lus sans recopie cloud." },
  { icon: Share2, t: "Partage par code chiffré", d: "Un échange entre amis passe par un code éphémère à usage unique chiffré AES-256-GCM, avec option LAN uniquement." },
  { icon: Database, t: "Vos données, votre disque", d: "Base SQLite WAL, vignettes et cache de lecture (plafonné à 1,5 Go) vivent sur votre machine. Supprimez le dossier : tout disparaît." },
  { icon: Wifi, t: "Réseau uniquement sur choix", d: "Les seules connexions sortantes sont celles que vous activez : TMDB, AetherFy, IPTV, Tunnel HTTPS, Torrent APIs ou partage P2P." },
];

export default function Privacy() {
  useReveal();
  return (
    <section className="section container">
      <h1 className="reveal">Confidentialité : <span className="gradient-text">le silence est une fonctionnalité</span></h1>
      <p className="sub reveal">
        AetherVault Media est conçu selon un principe simple : ce que vous regardez ne regarde que vous.
      </p>
      <div className="priv-grid">
        {POINTS.map((p, i) => (
          <div className="card reveal" key={p.t} style={{ transitionDelay: `${i * 55}ms` }}>
            <span className="ico"><p.icon size={24} style={{ color: "var(--accent-2)" }} /></span>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </div>
        ))}
      </div>
      <div className="cta reveal" style={{ marginTop: 48 }}>
        <ShieldCheck size={28} style={{ color: "var(--accent-2)", marginBottom: 10 }} />
        <h2>Ce qui sort de votre machine — et seulement ça</h2>
        <ul style={{ textAlign: "left", maxWidth: 660, margin: "18px auto 0", color: "var(--muted)", fontSize: 14, lineHeight: 2 }}>
          <li><b style={{ color: "var(--text)" }}>TMDB</b> — uniquement si vous renseignez une clé API et activez l&apos;enrichissement ou le choix d&apos;affiches ;</li>
          <li><b style={{ color: "var(--text)" }}>AetherFy / yt-dlp</b> — uniquement quand vous parcourez ou lisez une vidéo/musique en ligne ;</li>
          <li><b style={{ color: "var(--text)" }}>Serveurs IPTV</b> — uniquement quand vous importez une liste M3U ou regardez une chaîne TV ;</li>
          <li><b style={{ color: "var(--text)" }}>Diffuser &amp; Tunnel HTTPS</b> — uniquement si vous démarrez le serveur local ou activez le tunnel <code>cloudflared</code> (coffre Privé bloqué) ;</li>
          <li><b style={{ color: "var(--text)" }}>API Torrent (Decypharr / Torznab / JSON)</b> — uniquement vers les URL configurées par vos soins ;</li>
          <li><b style={{ color: "var(--text)" }}>Vos amis AetherVault &amp; NAS</b> — échanges chiffrés à la demande ou lecture directe en réseau local.</li>
        </ul>
        <p style={{ marginTop: 18, color: "var(--muted)", fontSize: 13 }}>
          Rien d&apos;autre. Jamais. Aucune de ces connexions n&apos;est établie par défaut.
        </p>
      </div>
    </section>
  );
}
