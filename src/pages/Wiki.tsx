import {
  BookOpen, Cast, Clapperboard, History, Library, LockKeyhole, Magnet, Music,
  Palette, Server, Share2, ShieldCheck, Smartphone, Tv, type LucideIcon,
} from "lucide-react";
import { APP_VERSION, ANDROID_VERSION } from "../config";
import { useReveal } from "../hooks/useReveal";

interface WikiSection {
  id: string;
  icon: LucideIcon;
  title: string;
  intro: string;
  points: string[];
}

const SECTIONS: WikiSection[] = [
  {
    id: "univers",
    icon: Library,
    title: "Univers, Watchlist & Roulette",
    intro: "Toute votre médiathèque est organisée en univers : Films, Séries, Animés, Documentaires, Lecture, TV, Watchlist et Roulette. Chaque dossier ajouté est scanné, reconnu et enrichi automatiquement.",
    points: [
      "Import local ou partage réseau NAS SMB/CIFS + surveillance temps réel et Booster interactif des découvertes en fin de scan ;",
      "Enrichissement TMDB complet avec sélecteur libre d'affiche TMDB et sélecteur de bande-annonce YouTube par titre ;",
      "Watchlist synchronisée : onglets À voir / En cours / Vu alignés sur la progression réelle des médias + notes de 0,5 à 5 étoiles ;",
      "Page Roulette multi-catégories (Films, Séries, Animés, Documentaires) avec sélection manuelle, tri et filtres avancés (aussi accessible dans Collections et Watchlist).",
    ],
  },
  {
    id: "lecteur",
    icon: Clapperboard,
    title: "Lecteur hybride & Égaliseur 10 bandes",
    intro: "Moteur hybride GPU HTML5/HLS + libmpv avec accélération matérielle : consommation minimale sur les flux compatibles, bascule transparente libmpv pour le H.265 10-bit ou les sous-titres complexes.",
    points: [
      "Égaliseur 10 bandes (62 Hz → 13 kHz) avec Clarté, Ambiance, Son surround, Boost dynamique, Amplification des basses et profils sauvegardés ;",
      "Raccourci direct dans les lecteurs vidéo et musique + spatialisation 4 niveaux et ambiance cinéma avec comparaison A/B ;",
      "4 préréglages de post-traitement (Standard, Netteté, Couleurs vives, Anime4K-lite), PiP, capture d'écran et barre réductible ;",
      "Détection intelligente de fin d'épisode, préchargement du média suivant et enchaînement automatique.",
    ],
  },
  {
    id: "diffuser",
    icon: Cast,
    title: "Diffuser, Tunnel HTTPS & Télécommande",
    intro: "Diffusez l'interface et vos médias vers les Smart TV (Samsung Tizen, LG webOS, Android TV, Fire TV), smartphones et navigateurs, sur le réseau local ou à distance.",
    points: [
      "Choix du format d'appareil (Télé ou Téléphone) séparé des 3 modes d'affichage : Clone, Modéré (Ciel de carrés) et Économie de données (Voie lactée, panneaux 100 %) ;",
      "Tunnel HTTPS intégré (cloudflared) en un clic (https://….trycloudflare.com) : zéro avertissement de sécurité, pas d'ouverture de port et plafond de qualité configurable à distance ;",
      "Transcodage HLS fMP4 automatique via ffmpeg (NVENC / QSV / AMF / VideoToolbox / x264) avec tonemapping HDR → SDR et auto-réparation en cas d'erreur MSE ;",
      "Télécommande mobile appairée par QR code WebSocket : contrôle du PC ou bascule directe vers chaque TV connectée, avec diagnostic et correctif pare-feu Windows.",
    ],
  },
  {
    id: "android",
    icon: Smartphone,
    title: `Application Android Diffusion (v${ANDROID_VERSION})`,
    intro: "AetherVault Diffusion for Android est l'application compagnon officielle (Android 7.0+) permettant d'ouvrir la fonction Diffuser sans navigateur mobile.",
    points: [
      "Découverte automatique LAN mDNS/NSD : détecte votre serveur AetherVault sur le Wi-Fi et résout les adresses .local ;",
      "Connexion par scan QR code (appareil photo) ou saisie manuelle (IP locale, .local ou Tunnel HTTPS à distance) ;",
      "Interface optimisée mode Téléphone ou Télé, mémorisation de la dernière adresse, plein écran vidéo et mode immersif ;",
      "Écran maintenu allumé pendant la diffusion et acceptation sécurisée des certificats locaux sur le LAN.",
    ],
  },
  {
    id: "aetherfy",
    icon: Music,
    title: "AetherFy Vidéo & Musique",
    intro: "Deux espaces dédiés inspirés des meilleures plateformes de streaming pour parcourir, regarder et écouter YouTube sans navigateur ni publicité.",
    points: [
      "AetherFy Vidéo : Accueil, Tendances, Abonnements, À regarder plus tard, Historique, Vidéos aimées, Playlists et pages chaînes (Vidéos, Shorts, Playlists) ;",
      "Résolution accélérée des flux avec sélection de qualité jusqu'en 1080p, tampon préchargé et mode PiP ;",
      "AetherFy Musique : recherche Titres / Artistes / Albums / Playlists, fiches complètes, lecture en arrière-plan et mini-lecteur continu ;",
      "Raccourci égaliseur 10 bandes intégré directement dans le lecteur musical.",
    ],
  },
  {
    id: "torrent",
    icon: Magnet,
    title: "Torrent fournisseurs (Decypharr & Torznab)",
    intro: "Connectez plusieurs API Torrent directement dans AetherVault pour rechercher vos médias et les enregistrer sur le disque de votre choix.",
    points: [
      "Support multi-API simultané : Decypharr préconfiguré par défaut, Torznab (Prowlarr / Jackett — y compris pour Nyaa.si) et REST JSON personnalisé / APIBay ;",
      "Téléchargement direct sur disque via résolution débrideur + WebDAV de Decypharr, URL HTTP directe ou lien Magnet/torrent collé ;",
      "Suivi des transferts temps réel (vitesse, progression, dossier de destination personnalisable) ;",
      "Bouton Doc / Wiki intégré directement dans la page avec guide pas à pas et dépannage pour les débutants.",
    ],
  },
  {
    id: "tv",
    icon: Tv,
    title: "TV en direct",
    intro: "Regardez vos chaînes IPTV/HLS directement dans AetherVault Media et sur vos écrans via Diffuser.",
    points: [
      "Import asynchrone de listes M3U (URL distante ou fichier local) ;",
      "Zapping instantané entre chaînes avec proxy HLS propre et arrêt net du flux ;",
      "Gestion des favoris.",
    ],
  },
  {
    id: "coffre",
    icon: LockKeyhole,
    title: "Coffre privé chiffré",
    intro: "Un espace protégé par mot de passe ou code PIN indépendant pour vos albums, photos et vidéos privées. Le contenu chiffré en Argon2id + AES-256-GCM n'existe jamais en clair sur disque.",
    points: [
      "Scan asynchrone non bloquant avec saut intelligent des fichiers inchangés et barre de progression fluide ;",
      "Extraction parallèle rapide des vignettes vidéo/images, cache mémoire LRU côté interface et suppression des données EXIF GPS ;",
      "Renommage d'albums et de dossiers vidéo, tags privés et recherche filtrée ;",
      "Strictement bloqué et invisible hors session déverrouillée (ainsi que depuis le mode Diffuser).",
    ],
  },
  {
    id: "lecture",
    icon: BookOpen,
    title: "Lecture : manga, webtoon, BD, roman",
    intro: "Un lecteur numérique plein écran dédié aux livres, mangas, comics et documents, avec reprise automatique de la progression.",
    points: [
      "Prise en charge native des formats CBZ / ZIP, EPUB, PDF (pdfjs-dist) et dossiers d'images (JPG, PNG, WebP, AVIF…) ;",
      "Modes simple page, double page, effet tourne-page (page-flip) et défilement vertical / webtoon ;",
      "Extraction par fenêtre glissante et cache disque auto-régulé (LRU plafonné à 1,5 Go).",
    ],
  },
  {
    id: "partage",
    icon: Share2,
    title: "Partage par code entre amis",
    intro: "Échangez un film ou épisode entre deux instances AetherVault Media via un code temporaire — sans cloud, sans compte, de logiciel à logiciel.",
    points: [
      "Code éphémère de type AVM-… à usage unique ;",
      "Transfert chiffré AES-256-GCM avec mode LAN uniquement disponible ;",
      "Liste d'amis locaux et suivi optionnel de l'activité de visionnage.",
    ],
  },
  {
    id: "timecapsule",
    icon: History,
    title: "Time Capsule & Statistiques",
    intro: "Votre historique et vos habitudes de visionnage présentés de façon visuelle par profil.",
    points: [
      "Heures regardées par univers, par mois et par année ;",
      "Genres préférés, titres en cours/terminés et sessions récentes.",
    ],
  },
  {
    id: "personnalisation",
    icon: Palette,
    title: "Écran 3D, Thèmes & Profils",
    intro: "Chaque membre de la maison dispose de son profil isolé et de son esthétique personnalisée.",
    points: [
      "Écran de démarrage 3D interactif (Three.js) et multi-profils protégés par PIN ou mot de passe ;",
      "Thème Transparent avec 7 ambiances prêtes à l'emploi, opacité des panneaux, fonds vidéo/animés et 19 sons d'interface ;",
      "Export / import JSON compatible avec la galerie de thèmes du site.",
    ],
  },
  {
    id: "nas",
    icon: Server,
    title: "Stockage local & NAS",
    intro: "Vos bibliothèques peuvent vivre sur n'importe quel dossier local, disque externe ou partage réseau NAS SMB/CIFS.",
    points: [
      "Stockage sécurisé des identifiants NAS sous Windows (Gestionnaire d'identification) ;",
      "Lecture directe sur le réseau local sans recopie ;",
      "Fournisseurs web configurables avec Loadix (loadix.cc) préconfiguré.",
    ],
  },
  {
    id: "confidentialite",
    icon: ShieldCheck,
    title: "Local-first & Open source",
    intro: "AetherVault Media est conçu selon un principe simple : ce que vous regardez ne regarde que vous.",
    points: [
      "Aucun abonnement, aucun compte en ligne obligatoire, aucun tracker ni télémétrie ;",
      "Base SQLite locale (mode WAL) et coffre chiffré localement ;",
      "Code open source sous licence AGPL-3.0 pour Windows, macOS, Linux et compagnon Android.",
    ],
  },
];

export default function Wiki() {
  useReveal();
  const goTo = (id: string) =>
    document.getElementById(`wiki-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section className="section container">
      <span className="badge reveal"><span className="dot" /> Documentation · v{APP_VERSION}</span>
      <h1 className="reveal" style={{ marginTop: 14 }}>
        Le wiki <span className="gradient-text">AetherVault Media</span>
      </h1>
      <p className="sub reveal">
        Toutes les fonctionnalités du logiciel v{APP_VERSION} et de l&apos;application Android expliquées simplement.
      </p>

      <div className="wiki">
        <nav className="wiki__toc reveal" aria-label="Sommaire du wiki">
          {SECTIONS.map(({ id, icon: Icon, title }) => (
            <button key={id} onClick={() => goTo(id)}>
              <Icon size={13} style={{ marginRight: 7, verticalAlign: "-2px" }} />
              {title}
            </button>
          ))}
        </nav>

        <div>
          {SECTIONS.map(({ id, icon: Icon, title, intro, points }, i) => (
            <section
              key={id}
              id={`wiki-${id}`}
              className="card reveal"
              style={{ transitionDelay: `${Math.min(i, 6) * 45}ms`, marginBottom: 18 }}
            >
              <span className="ico"><Icon size={24} style={{ color: "var(--accent-2)" }} /></span>
              <h3 style={{ fontSize: 20 }}>{title}</h3>
              <p style={{ marginTop: 8 }}>{intro}</p>
              <ul className="wiki__points">
                {points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
