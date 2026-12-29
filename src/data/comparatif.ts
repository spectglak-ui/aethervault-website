/**
 * Données de la page « Comparatif » (AetherVault Media vs Plex, Jellyfin, Emby, Kodi).
 * Instantané éditorial daté du 27 déc. 2026 (v0.9.1) — à mettre à jour ici,
 * la page n'a besoin d'aucune autre modification.
 *
 * Les champs `verdict` (Duels) et `a` (FAQ) peuvent contenir des <b>…</b> : ils sont
 * rendus par <RichText /> (aucun HTML brut injecté).
 */

export type ProductId = "av" | "plex" | "jelly" | "emby" | "kodi";

export interface Product {
  id: ProductId;
  name: string;
  color: string;
  dash: string;
  score: number;
  type: string;
  tag?: string;
}

export type Cell = { v: "yes" | "no" | "part"; n: string } | { v: "txt"; t: string };
/** [critère, sous-titre, AetherVault, Plex, Jellyfin, Emby, Kodi] — même ordre que PRODUCTS. */
export type Row = [string, string, Cell, Cell, Cell, Cell, Cell];
export interface Group {
  id: string;
  name: string;
  icon: string;
  hue: string;
  rows: Row[];
}

export interface PosCard {
  id: ProductId;
  mark: string;
  tagline: string;
  price: string;
  lic: string;
  ideal: string;
  feats?: [string, string][];
}
export interface Axis {
  k: string;
  d: string;
}
export interface Force {
  icon: string;
  t: string;
  tag?: string;
  d: string;
}
export interface Limite {
  icon: string;
  t: string;
  d: string;
  mit: string;
}
export interface Duel {
  rival: ProductId;
  head: string;
  av: [string, string][];
  rv: [string, string][];
  verdict: string;
}
export interface QuizOption {
  t: string;
  w: Partial<Record<ProductId, number>>;
  why: Partial<Record<ProductId, string>>;
}
export interface QuizQuestion {
  q: string;
  opts: QuizOption[];
}
export interface FaqItem {
  q: string;
  a: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "av",
    name: "AetherVault",
    color: "#a78bfa",
    dash: "",
    score: 8.9,
    type: "Bureau + Android",
    tag: "Le challenger",
  },
  { id: "plex", name: "Plex", color: "#e5a00d", dash: "7 4", score: 5.3, type: "Serveur + cloud" },
  { id: "jelly", name: "Jellyfin", color: "#38bdf8", dash: "2 4", score: 7.3, type: "Serveur libre" },
  { id: "emby", name: "Emby", color: "#52b54b", dash: "10 4 2 4", score: 5.8, type: "Serveur freemium" },
  { id: "kodi", name: "Kodi", color: "#2dd4bf", dash: "1 5", score: 7.3, type: "Lecteur historique" },
];
export const P_BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p])) as Record<ProductId, Product>;
export const POS_CARDS: PosCard[] = [
  {
    id: "av",
    mark: "Æ",
    tagline:
      "Le coffre-fort multimédia. Une app Tauri (Rust + React) qui réunit films, séries, animés, manga, BD, romans, musique, TV, Torrent (Decypharr) et diffusion TV/Android — chiffrée, sans le moindre compte.",
    price: "Gratuit, intégral",
    lic: "AGPL-3.0",
    ideal: "les collectionneurs privacy-first sur Windows, Mac, Linux — avec compagnon Android & TV.",
    feats: [
      ["Coffre privé AES-256-GCM + Argon2id", "unique sur le marché"],
      ["Manga, webtoon, BD, romans natifs", "CBZ, EPUB, PDF + page-flip"],
      ["Lecteur GPU + libmpv + égaliseur 10 bandes", "spatialisation 4 niveaux & A/B"],
      ["Diffuser TV/Mobile + Tunnel HTTPS + Android APK", "transcodage ffmpeg HLS automatique"],
    ],
  },
  {
    id: "plex",
    mark: "▶",
    tagline:
      "L\u2019écosystème roi : apps partout, polish maximal, cloud managé. Mais compte obligatoire et fonctions clés derrière le Pass.",
    price: "Gratuit limité · Pass dès 1,99 $/mois*",
    lic: "Propriétaire",
    ideal: "les foyers multi-écrans qui veulent que tout marche, partout, tout de suite.",
  },
  {
    id: "jelly",
    mark: "◆",
    tagline:
      "Le libre intégral : tout ce que fait Plex, sans compte ni péage — à condition d\u2019administrer son propre serveur.",
    price: "100 % gratuit",
    lic: "GPL-2.0",
    ideal: "les self-hosters, homelabs et bidouilleurs qui aiment Docker et les ports ouverts maîtrisés.",
  },
  {
    id: "emby",
    mark: "●",
    tagline:
      "Le compromis premium : plus souple que Plex, clients soignés, TV live rodée — mais cœur fermé et étage Premiere.",
    price: "Gratuit · Premiere ≈ 4,99 $/mois*",
    lic: "Propriétaire (cœur fermé)",
    ideal: "ceux qui veulent du serveur familial soigné sans l\u2019usine à gaz Plex.",
  },
  {
    id: "kodi",
    mark: "◈",
    tagline:
      "Le vétéran du salon (2002) : lit absolument tout, skins et addons infinis. Mais ni serveur, ni coffre, ni métadonnées sans effort.",
    price: "100 % gratuit",
    lic: "GPL-2.0",
    ideal: "les HTPC et salons 100 % offline, pilotés à la télécommande.",
  },
];
const Y = (n = ""): Cell => ({ v: "yes", n });
const N = (n = ""): Cell => ({ v: "no", n });
const P = (n = ""): Cell => ({ v: "part", n });
const T = (t: string): Cell => ({ v: "txt", t });
export const GROUPS: Group[] = [
  {
    id: "g1",
    name: "Philosophie & confidentialité",
    icon: "i-shield",
    hue: "#a78bfa",
    rows: [
      [
        "Fonctionne sans compte ni cloud",
        "Zéro inscription, zéro service central",
        Y("100 % local"),
        N("Compte + auth Plex"),
        Y("LAN autonome"),
        P("Emby Connect optionnel"),
        Y(),
      ],
      [
        "Zéro télémétrie par défaut",
        "",
        Y(),
        N("Services cloud actifs"),
        Y(),
        P("Connect + promos"),
        Y("Scrapers en ligne optionnels"),
      ],
      [
        "Code entièrement open source",
        "Auditable, forkable",
        Y("AGPL-3.0"),
        N("Propriétaire"),
        Y("GPL-2.0"),
        N("Cœur fermé depuis 2018"),
        Y("GPL-2.0"),
      ],
      ["Licence", "", T("AGPL-3.0"), T("Propriétaire"), T("GPL-2.0"), T("Propriétaire"), T("GPL-2.0")],
      [
        "Utilisation 100 % hors ligne",
        "",
        Y(),
        P("Auth locale de secours"),
        Y("Sur votre LAN"),
        Y("LAN"),
        Y(),
      ],
    ],
  },
  {
    id: "g2",
    name: "Bibliothèque & lecture",
    icon: "i-book",
    hue: "#22d3ee",
    rows: [
      ["Films, séries, anime, docs", "", Y("Saisons & épisodes auto"), Y(), Y(), Y(), Y()],
      [
        "Manga, webtoon, BD & comics natifs",
        "Séries, tomes, chapitres, volumes",
        Y("Indexation automatique"),
        N(),
        P("Livres basiques"),
        N(),
        N("Addons tiers"),
      ],
      ["Romans & ebooks", "", Y("EPUB, PDF, OpenLibrary"), N(), P("EPUB sommaire"), N(), N()],
      ["Progression de lecture page / chapitre", "Mémorisée par profil", Y(), N(), P(), N(), N()],
      ["Musique & lecteur audio", "", Y("Spatialisation 4 niveaux"), Y("Plexamp"), Y(), Y(), Y()],
      ["Photos & galeries", "", Y("Chiffrées AES-256-GCM"), Y(), Y(), Y(), Y()],
      [
        "Métadonnées automatiques",
        "Affiches, synopsis, genres",
        Y("TMDB + OpenLibrary"),
        Y("Plex Metadata"),
        Y("TMDB / TVDB"),
        Y(),
        Y("Scrapers"),
      ],
      [
        "Collections intelligentes auto",
        "",
        Y("Sagas, décennies, qualité…"),
        P(),
        P("Via plugins"),
        P(),
        P("Playlists smart"),
      ],
      [
        "Statuts auto « Vu / En cours »",
        "",
        Y("Détection de générique"),
        P("Basique"),
        P("Basique"),
        P("Basique"),
        P("Basique"),
      ],
      ["Notes perso & watchlist par profil", "", Y("Synchronisée + ½ à 5 ★ + Roulette"), Y(), P("Favoris"), P(), Y()],
      [
        "Surveillance des dossiers en temps réel",
        "",
        Y("Watcher notify"),
        Y("Option"),
        P("Tâches + option"),
        Y(),
        N("Scan manuel"),
      ],
    ],
  },
  {
    id: "g3",
    name: "Lecture vidéo & audio",
    icon: "i-play",
    hue: "#f43f7a",
    rows: [
      [
        "Moteur de lecture",
        "",
        T("GPU + libmpv + ffmpeg"),
        T("Maison, multi-clients"),
        T("Web + clients tiers"),
        T("Maison"),
        T("FFmpeg maison"),
      ],
      [
        "Accélération matérielle gratuite",
        "",
        Y("GPU natif + libmpv + NVENC/QSV"),
        N("Réservée au Pass"),
        Y(),
        N("Réservée à Premiere"),
        Y(),
      ],
      ["Presets de post-traitement", "", Y("4 presets · Anime4K-lite"), N(), N(), N(), P("Shaders avancés")],
      [
        "Égaliseur & spatialisation audio",
        "",
        Y("Égaliseur 10 bandes + A/B"),
        N(),
        N(),
        N(),
        P("DSP via addons"),
      ],
      ["Transcodage pour lecture à distance", "", Y("HLS ffmpeg + HDR→SDR"), Y(), Y(), Y(), N()],
      ["PiP & fenêtre flottante", "", Y(), P("Selon client"), P("Selon client"), P(), N()],
      [
        "Infos techniques en direct",
        "Codec, résolution, langues",
        Y(),
        P("Dashboard"),
        Y("Stats de lecture"),
        Y(),
        Y(),
      ],
    ],
  },
  {
    id: "g4",
    name: "Accès & appareils",
    icon: "i-devices",
    hue: "#f5b83d",
    rows: [
      ["App de bureau native", "", Y("Tauri, frameless"), Y(), P("Jellyfin Media Player"), Y("Theater"), Y()],
      ["Apps mobiles officielles", "", P("Android Diffusion APK (pas d'iOS)"), Y("iOS / Android"), Y(), Y(), P("Android + remotes")],
      [
        "Apps TV & consoles",
        "",
        P("Diffuser TV + Android TV"),
        Y("Partout"),
        Y("Android TV, etc."),
        Y(),
        P("Android TV"),
      ],
      [
        "Streaming hors domicile",
        "",
        Y("Tunnel HTTPS cloudflared intégré"),
        Y("Relay — payant"),
        Y("À sécuriser soi-même"),
        Y(),
        N(),
      ],
      [
        "Profils multi-utilisateurs",
        "",
        Y("Auth + intro animée"),
        Y("Plex Home"),
        Y(),
        Y(),
        P("Profils basiques"),
      ],
      [
        "Partage chiffré de bout en bout",
        "",
        Y("Code + AES-256-GCM"),
        N("TLS, pas E2E"),
        N("TLS à configurer"),
        N(),
        N(),
      ],
      [
        "TV en direct (IPTV)",
        "Chaînes, EPG, enregistrement",
        P("Chaînes HLS, sans DVR"),
        Y("DVR — Pass"),
        Y("M3U + EPG + DVR"),
        Y("Premiere"),
        Y("PVR"),
      ],
    ],
  },
  {
    id: "g5",
    name: "Sécurité & chiffrement",
    icon: "i-lock",
    hue: "#34d399",
    rows: [
      [
        "Coffre privé chiffré AES-256-GCM",
        "Vidéos, photos, lectures",
        Y("Jamais en clair sur disque"),
        N(),
        N(),
        N(),
        N(),
      ],
      ["Dérivation de clé Argon2id", "KDF résistant aux GPU", Y(), N(), N(), N(), N()],
      ["Secrets chiffrés au repos", "", Y(), P(), P(), P(), N()],
      ["EXIF filtré — GPS volontairement exclu", "", Y(), N(), N(), N(), N()],
      [
        "Backend 100 % Rust",
        "rustls, zéro dépendance C subie",
        Y(),
        N(),
        N("C# / .NET"),
        N("C# / .NET"),
        N("C++"),
      ],
    ],
  },
  {
    id: "g6",
    name: "Prix & écosystème",
    icon: "i-coin",
    hue: "#38bdf8",
    rows: [
      [
        "Prix de base",
        "",
        T("Gratuit, intégral"),
        T("Gratuit limité + Pass"),
        T("Gratuit, intégral"),
        T("Gratuit + Premiere"),
        T("Gratuit, intégral"),
      ],
      ["Aucune fonction clé payante", "", Y(), N("HW, remote, Plexamp…"), Y(), N("HW, TV, sync…"), Y()],
      ["Sans pub ni contenu sponsorisé", "", Y(), N("Chaînes FAST, VOD"), Y(), P("Promos Premiere"), Y()],
      ["Plugins & extensions", "", N("Roadmap long terme"), P("Écosystème fermé"), Y(), Y(), Y("Énorme")],
      [
        "Communauté & recul",
        "",
        P("2026 · 2 contributeurs"),
        Y("2008 · massive"),
        Y("2018 · très active"),
        Y("2015 · établie"),
        Y("2002 · massive"),
      ],
      [
        "Installateurs desktop clé en main",
        "",
        Y("NSIS · DMG · DEB · AppImage"),
        Y(),
        P("Serveur à installer"),
        Y(),
        Y(),
      ],
    ],
  },
];
export const AXES: Axis[] = [
  { k: "Confidentialité", d: "Comptes, cloud, télémétrie, chiffrement" },
  { k: "Lecture vidéo", d: "Moteur, HW, post-traitement, audio" },
  { k: "Manga & BD", d: "Lecture écrite native et progression" },
  { k: "Appareils", d: "Mobile, TV, consoles, accès distant" },
  { k: "Simplicité", d: "Installation et administration" },
  { k: "Prix & liberté", d: "Licence, péages, publicité" },
];
export const RADAR: Record<ProductId, number[]> = {
  av: [10, 9.5, 9.5, 7.5, 8.5, 10],
  plex: [4, 7, 0, 10, 7, 4],
  jelly: [9, 8, 4, 8, 5, 10],
  emby: [6, 8, 1, 9, 6, 5],
  kodi: [9, 9, 1, 7, 8, 10],
};
export const FORCES: Force[] = [
  {
    icon: "i-lock",
    t: "Coffre AES-256-GCM + Argon2id",
    tag: "UNIQUE",
    d: "Vidéos, photos et albums chiffrés, jamais en clair sur disque, clés dérivées par Argon2id. Aucun des quatre concurrents ne propose quoi que ce soit d\u2019approchant.",
  },
  {
    icon: "i-shield",
    t: "Local-first radical",
    d: "Ni compte, ni cloud, ni télémétrie. Vos fichiers restent chez vous — TMDB, OpenLibrary ou le Tunnel HTTPS ponctuel ne s\u2019activent que si vous le décidez.",
  },
  {
    icon: "i-book",
    t: "Une vraie bibliothèque écrite",
    tag: "UNIQUE",
    d: "Manga, webtoon, BD, comics, romans (CBZ, EPUB, PDF, page-flip) : progression par page, cache LRU 1,5 Go et statuts synchronisés.",
  },
  {
    icon: "i-play",
    t: "Moteur hybride + Égaliseur 10 bandes",
    d: "Lecture GPU directe ou libmpv selon le flux, Anime4K-lite, égaliseur 10 bandes avec profils sauvegardés, spatialisation audio et comparaison A/B.",
  },
  {
    icon: "i-devices",
    t: "Diffuser TV/Mobile + Android Diffusion APK",
    d: "Diffusez sur Smart TV (Tizen, webOS, Android TV) ou smartphone avec app compagnon Android (QR code + mDNS), Tunnel HTTPS intégré et transcodage ffmpeg HLS.",
  },
  {
    icon: "i-spark",
    t: "Automatisations & Découverte",
    d: "Watcher temps réel, Watchlist synchronisée, Booster de fin de scan, Roulette multi-catégories, sélecteur d\u2019affiches TMDB et Torrent fournisseurs (Decypharr/Torznab).",
  },
  {
    icon: "i-coin",
    t: "Gratuit, AGPL-3.0, sans étage payant",
    d: "Pas de Pass, pas de Premiere, pas de chaînes FAST sponsorisées. Licence libre copyleft AGPL-3.0, code auditable — le contraire du freemium.",
  },
  {
    icon: "i-bolt",
    t: "Vélocité de développement",
    d: "Plus de 30 releases et 180+ commits, interface 3D Three.js, thèmes transparents et CI multiplateforme Windows / macOS / Linux + APK Android.",
  },
];
export const LIMITES: Limite[] = [
  {
    icon: "i-devices",
    t: "Pas encore d\u2019app native iOS ni consoles",
    d: "Android est couvert par l\u2019APK AetherVault Diffusion et les Smart TV / mobiles par le mode Diffuser web — mais il n\u2019existe pas encore d\u2019app native App Store (iOS/tvOS), PlayStation ou Xbox.",
    mit: "Sur iPhone/iPad, le navigateur Safari passe via Diffuser ; pour une app Store native partout, Plex ou Emby gardent de l\u2019avance.",
  },
  {
    icon: "i-share",
    t: "Le serveur distant dépend du PC allumé",
    d: "Le streaming à distance fonctionne désormais via Tunnel HTTPS cloudflared et transcodage ffmpeg HLS, mais AetherVault reste centré sur votre ordinateur personnel plutôt qu\u2019un NAS headless Docker.",
    mit: "Pour un serveur H24 sans PC allumé, Jellyfin en conteneur NAS reste plus adapté.",
  },
  {
    icon: "i-clock",
    t: "Projet jeune, communauté plus restreinte",
    d: "v0.9.1 : l\u2019écosystème de plugins communautaires n\u2019est pas encore au niveau des vétérans.",
    mit: "Jellyfin (2018) et Kodi (2002) offrent des communautés de centaines de contributeurs et des centaines d\u2019extensions.",
  },
  {
    icon: "i-play",
    t: "libmpv à fournir soi-même en build dev",
    d: "LGPL oblige : le binaire libmpv s\u2019ajoute à la main pour compiler depuis les sources. Les installateurs officiels l\u2019embarquent, et ffmpeg / cloudflared s\u2019installent en un clic sous Windows.",
    mit: "Pour 99 % des utilisateurs : prendre l\u2019installateur officiel.",
  },
  {
    icon: "i-warn",
    t: "Décodage matériel dépendant des pilotes hôtes",
    d: "Sur certaines machines aux pilotes GPU anciens ou codecs atypiques, le transcodage logiciel ou le repli libmpv prend le relais avec davantage de charge CPU.",
    mit: "Auto-guérison MSE sur TV déjà intégrée pour éviter les blocages de lecture.",
  },
  {
    icon: "i-tv",
    t: "AetherFy dépend de yt-dlp",
    d: "Le module vidéo / musique en ligne peut nécessiter une mise à jour rapide lorsque YouTube modifie ses formats amont.",
    mit: "Aucun traçage ni service tiers public activé par défaut.",
  },
];
export const DUELS: Duel[] = [
  {
    rival: "plex",
    head: "Le confort contre la souveraineté.",
    av: [
      ["Le coffre chiffré", "AES-256-GCM + Argon2id, inexistant chez Plex."],
      ["Zéro compte, zéro cloud", "vs authentification centrale et services Plex obligatoires."],
      ["Manga, BD, romans natifs", "Plex ne lit aucune bibliothèque écrite."],
      ["Gratuit intégral, AGPL-3.0", "vs Remote Watch Pass dès 1,99 $/mois et Pass à 249,99 $ à vie*."],
    ],
    rv: [
      ["Apps partout", "TV, consoles, mobiles : 18 ans d\u2019écosystème."],
      ["Streaming distant clé en main", "relay Plex, transcodage serveur, partage famille."],
      ["Plexamp & musique mature", "un écosystème audio complet et rodé."],
      ["Compatibilité éprouvée", "des milliers d\u2019appareils certifiés, polish maximal."],
    ],
    verdict:
      "Gardez <b>Plex</b> pour les apps natives iOS, consoles et partage famille multi-utilisateurs à grande échelle. Choisissez <b>AetherVault</b> si vous voulez souveraineté totale, coffre chiffré, Diffuser TV/Android APK et Tunnel HTTPS gratuit — sans aucun abonnement.",
  },
  {
    rival: "jelly",
    head: "Deux philosophies libres, deux architectures.",
    av: [
      ["Zéro serveur à administrer", "installateur, dossier, scan + Tunnel HTTPS en un clic sans ouvrir de port."],
      ["Coffre AES-256-GCM + Argon2id", "le chiffrement au repos n\u2019existe pas côté Jellyfin."],
      ["Vraie lecture écrite", "CBZ, EPUB, PDF, page-flip vs EPUB sommaire."],
      ["GPU + libmpv + égaliseur 10 bandes", "spatialisation et lecture desktop bien plus armées."],
    ],
    rv: [
      ["Clients iOS & consoles natifs", "App Store iOS/tvOS, Xbox, PS, etc."],
      ["Serveur autonome H24 (Docker/NAS)", "pensé pour tourner sans PC de bureau allumé."],
      ["Plugins, EPG, DVR", "TV live complète et écosystème extensible."],
      ["Communauté massive", "des centaines de contributeurs depuis 2018."],
    ],
    verdict:
      "<b>Jellyfin</b> reste le roi du homelab Docker H24. <b>AetherVault</b> est le choix de ceux qui veulent zéro administration, un coffre chiffré, Diffuser + Android Diffusion et Tunnel HTTPS instantané.",
  },
  {
    rival: "emby",
    head: "Le premium fermé face à l\u2019AGPL-3.0 ouvert.",
    av: [
      ["Gratuit sans étage payant", "pas de Premiere pour débloquer le meilleur."],
      ["Code AGPL-3.0 auditable", "vs cœur propriétaire fermé depuis 2018."],
      ["Coffre chiffré & EXIF filtré", "la confidentialité comme fonction, pas comme promesse."],
      ["Bibliothèque écrite native", "manga, webtoon, BD, romans avec suivi complet."],
    ],
    rv: [
      ["TV live + DVR rodés", "EPG, enregistrements, guide des programmes."],
      ["Apps TV & mobiles complètes", "salon, chambre, poche : tout est couvert."],
      ["Transcodage serveur", "lecture fluide sur n\u2019importe quel écran, n\u2019importe où."],
      ["Maturité (2015)", "une décennie de stabilisation et d\u2019écosystème."],
    ],
    verdict:
      "Emby facture Premiere pour ce qu\u2019AetherVault offre gratuitement (accélération matérielle, Android Diffusion, Diffuser TV) tout en gardant un cœur fermé. <b>Victoire nette d\u2019AetherVault sur le prix, la confidentialité et la transparence</b> ; Emby garde iOS/DVR et un serveur headless dédié.",
  },
  {
    rival: "kodi",
    head: "Le même terrain, vingt-quatre ans d\u2019écart.",
    av: [
      ["UI moderne", "héro, rangées, thème Transparent, fonds animés, sons d\u2019interface."],
      ["Métadonnées & collections automatiques", "TMDB, sagas, décennies — sans configurer douze scrapers."],
      ["Coffre chiffré & profils", "la confidentialité et le multi-utilisateur, nativement."],
      ["Manga / BD / romans intégrés", "là où Kodi renvoie vers des addons tiers."],
    ],
    rv: [
      ["Addons pour (presque) tout", "un écosystème tentaculaire depuis 2002."],
      ["TV live / PVR complet", "tuners, EPG, enregistrement : le salon total."],
      ["Éprouvé sur 20 ans de HTPC", "toutes les configurations exotiques sont déjà passées."],
      ["Skins & personnalisation extrême", "Kodi peut ressembler à n\u2019importe quoi."],
    ],
    verdict:
      "Kodi lit tout mais n\u2019organise rien sans huile de coude. <b>AetherVault</b> offre l\u2019expérience Netflix-style que Kodi promet depuis toujours — avec un coffre en plus. <b>Kodi</b> garde l\u2019avantage salon / TV et addons.",
  },
];
export const QUIZ: QuizQuestion[] = [
  {
    q: "Où regardez-vous vos médias ?",
    opts: [
      {
        t: "Sur mon ordinateur, toujours",
        w: { av: 3, kodi: 2 },
        why: {
          av: "Vous regardez sur votre machine : c\u2019est le terrain natal d\u2019AetherVault.",
          kodi: "Un HTPC local est le royaume historique de Kodi.",
        },
      },
      {
        t: "Surtout TV du salon & Android",
        w: { plex: 3, emby: 2, jelly: 2, av: 2 },
        why: {
          av: "Diffuser (TV / Téléphone) + APK Android Diffusion + télécommande QR couvrent déjà TV et Android.",
          plex: "Les apps natives TV, consoles et iOS de Plex restent les plus nombreuses.",
          emby: "Les clients TV et mobiles d\u2019Emby sont complets et soignés.",
          jelly: "Clients natifs sur Android TV, Roku, iOS et Web.",
        },
      },
      {
        t: "Un peu partout, y compris en déplacement",
        w: { plex: 3, jelly: 2, emby: 2, av: 2 },
        why: {
          av: "Le Tunnel HTTPS intégré + transcodage ffmpeg HLS permet de streamer à distance tant que votre PC reste allumé.",
          plex: "L\u2019accès distant clé en main (relay) change tout au quotidien.",
          jelly: "Votre serveur Jellyfin vous suit partout, si vous le sécurisez.",
          emby: "Emby diffuse sur tous vos écrans, où que vous soyez.",
        },
      },
    ],
  },
  {
    q: "La confidentialité, c\u2019est…",
    opts: [
      {
        t: "Non négociable — j\u2019ai des fichiers à chiffrer",
        w: { av: 4, jelly: 1 },
        why: { av: "Le coffre AES-256-GCM + Argon2id n\u2019existe chez aucun concurrent." },
      },
      {
        t: "Importante, sans paranoïa",
        w: { av: 2, jelly: 2, kodi: 1 },
        why: {
          av: "Zéro compte, zéro cloud : la confidentialité sans effort.",
          jelly: "Le libre auto-hébergé coche vos cases sans péage.",
          kodi: "100 % offline, aucune donnée ne sort du salon.",
        },
      },
      {
        t: "Secondaire — je veux surtout que ça marche",
        w: { plex: 2, emby: 1 },
        why: {
          plex: "Le confort avant tout : Plex assume le cloud managé.",
          emby: "Emby privilégie l\u2019expérience utilisateur avant la doctrine.",
        },
      },
    ],
  },
  {
    q: "Mangas, BD, romans dans votre collection ?",
    opts: [
      {
        t: "Oui — une grosse partie",
        w: { av: 4 },
        why: { av: "Bibliothèque écrite native : tomes, chapitres, progression par page. Unique." },
      },
      {
        t: "Quelques titres seulement",
        w: { av: 2, jelly: 1 },
        why: {
          av: "Même quelques tomes profitent du vrai lecteur intégré.",
          jelly: "Jellyfin dépanne sur les livres, sans plus.",
        },
      },
      {
        t: "Non, vidéo uniquement",
        w: { kodi: 1, plex: 1, jelly: 1 },
        why: {
          kodi: "100 % vidéo : le vétéran du salon reste redoutable.",
          plex: "Sur la vidéo pure, le polish Plex parle.",
          jelly: "Jellyfin couvre toute la vidéo, gratuitement.",
        },
      },
    ],
  },
  {
    q: "Installer et administrer un serveur ?",
    opts: [
      {
        t: "Jamais — une app qui s\u2019installe, c\u2019est tout",
        w: { av: 3, kodi: 2, plex: 1 },
        why: {
          av: "Zéro serveur, zéro Docker : un installateur et vos dossiers.",
          kodi: "Kodi s\u2019installe comme un lecteur classique.",
          plex: "Plex cache bien son serveur derrière le cloud.",
        },
      },
      {
        t: "J\u2019aime ça — homelab assumé",
        w: { jelly: 3, emby: 1 },
        why: {
          jelly: "Le self-hosting est la raison d\u2019être de Jellyfin.",
          emby: "Emby récompense aussi les administrateurs soigneux.",
        },
      },
      {
        t: "Du managé — peu importe qui opère",
        w: { plex: 3, emby: 2 },
        why: {
          plex: "Plex opère l\u2019infrastructure pour vous, bout en bout.",
          emby: "Emby Connect simplifie la mise en relation.",
        },
      },
    ],
  },
  {
    q: "Votre budget ?",
    opts: [
      {
        t: "0 €, pour toujours",
        w: { av: 2, jelly: 2, kodi: 2 },
        why: {
          av: "Gratuit intégral, AGPL-3.0, aucun étage payant — jamais.",
          jelly: "Tout est gratuit, y compris le transcodage matériel.",
          kodi: "Gratuit depuis 2002, addons compris.",
        },
      },
      {
        t: "Un abonnement si l\u2019expérience suit",
        w: { plex: 2, emby: 2 },
        why: {
          plex: "Le Pass débloque le meilleur de Plex.",
          emby: "Premiere ouvre TV, sync et transcodage HW.",
        },
      },
      {
        t: "Un achat unique, éventuellement",
        w: { emby: 2, plex: 1 },
        why: {
          emby: "Premiere à vie (~119 $*) est pensé pour vous.",
          plex: "Le Pass à vie existe, mais à 249,99 $*.",
        },
      },
    ],
  },
];
export const GENERIC: Record<ProductId, string[]> = {
  av: [
    "Local-first, chiffré, gratuit : votre médiathèque ne rend de comptes à personne.",
    "Lecteur libmpv haut de gamme et bibliothèque écrite que personne d\u2019autre n\u2019a.",
  ],
  plex: [
    "La couverture d\u2019appareils la plus large du marché.",
    "Le confort managé : ça marche, partout, sans y penser.",
  ],
  jelly: [
    "Libre, gratuit, auto-hébergé : le couteau suisse du self-hosting.",
    "Transcodage, plugins, TV live — sans jamais payer.",
  ],
  emby: ["Des clients soignés et une TV live rodée.", "Un serveur familial mature, plus souple que Plex."],
  kodi: ["Vingt-quatre ans de lecture locale, tous formats.", "Addons et skins : le salon sur mesure."],
};
export const FAQ: FaqItem[] = [
  {
    q: "AetherVault peut-il remplacer Plex pour toute la famille ?",
    a: "<b>En grande partie oui désormais.</b> Grâce au mode <b>Diffuser</b> (TV &amp; interface Téléphone), au transcodage <b>ffmpeg HLS</b>, au <b>Tunnel HTTPS</b> à distance et à l\u2019application compagnon <b>AetherVault Diffusion Android</b>, vous pouvez regarder vos médias sur TV et smartphone. Plex garde uniquement l\u2019avantage des apps natives iOS, Apple TV et consoles de salon.",
  },
  {
    q: "Mes données partent-elles quelque part ?",
    a: "<b>Non, par conception.</b> Aucun compte, aucun cloud, aucune télémétrie. Seules options activées par vos soins : TMDB / OpenLibrary, AetherFy, vos API Torrent (Decypharr/Torznab) ou le Tunnel HTTPS ponctuel. Le coffre, lui, ne quitte jamais le disque — et reste bloqué hors session et dans Diffuser.",
  },
  {
    q: "Pourquoi le coffre est-il un argument si décisif ?",
    a: "Parce que <b>personne d\u2019autre ne le fait</b>. AES-256-GCM (chiffrement authentifié), clés dérivées par Argon2id (résistant aux attaques GPU), secrets jamais en clair sur disque, EXIF préservés mais GPS volontairement exclu, scan asynchrone optimisé. Plex, Jellyfin, Emby et Kodi stockent tout en clair.",
  },
  {
    q: "C\u2019est gratuit… quel est le piège ?",
    a: "Il n\u2019y a pas de piège commercial : <b>licence AGPL-3.0, aucune fonction payante, pas de pub</b>. Projet jeune (v0.9.1) et pas encore d\u2019app native iOS/consoles, même si Android possède désormais son APK dédié <b>AetherVault Diffusion</b>. En build depuis les sources, il faut fournir libmpv ; les installateurs officiels l\u2019embarquent.",
  },
  {
    q: "Puis-je vraiment lire mes mangas et mes BD ?",
    a: "<b>Oui, nativement.</b> Formats CBZ/ZIP, EPUB, PDF et dossiers d\u2019images avec lecteur plein écran, effet tourne-page (page-flip), défilement vertical/manga, cache disque auto-régulé à 1,5 Go et progression par profil.",
  },
  {
    q: "Comment migrer depuis Plex, Jellyfin ou Kodi ?",
    a: "Pointez vos dossiers existants : le scanner détecte saisons, épisodes et tomes, enrichit via TMDB / OpenLibrary, génère les vignettes (~1 s par épisode) et le watcher surveille les nouveautés en temps réel. <b>Limite honnête :</b> l\u2019historique de visionnage ne s\u2019importe pas encore — vos statuts repartent de zéro (les médias déjà vus peuvent être marqués « Vu » en un clic, par titre ou série entière).",
  },
];

/* ------------------------------------------------------------------ */
/* Instantané éditorial — chiffres et dates repris à plusieurs endroits */
/* ------------------------------------------------------------------ */
export const SNAPSHOT = {
  version: "0.9.1",
  codename: "Diffusion",
  publishedOn: "27 déc. 2026",
  lastCommitOn: "27 déc. 2026",
  releases: 33,
  commits: 183,
} as const;

/** Versions récentes affichées dans la frise de la section « Forces & limites ». */
export const TIMELINE: [version: string, date: string][] = [
  ["0.7.0", "9 oct."],
  ["0.7.9", "12 nov."],
  ["0.8.9", "20 déc."],
  ["0.9.0", "21 déc."],
  ["0.9.1", "27 déc."],
];

export const TOTAL_CRITERIA = GROUPS.reduce((sum, g) => sum + g.rows.length, 0);

/** Sections de la page, dans l'ordre, pour la sous-navigation et le scroll-spy. */
export const SECTIONS = [
  { id: "essentiel", label: "L’essentiel" },
  { id: "comparatif", label: `${TOTAL_CRITERIA} critères` },
  { id: "scores", label: "Scores" },
  { id: "coffre", label: "Le coffre" },
  { id: "bilan", label: "Forces & limites" },
  { id: "duels", label: "Duels" },
  { id: "quiz", label: "Quiz" },
  { id: "faq", label: "FAQ" },
] as const;
