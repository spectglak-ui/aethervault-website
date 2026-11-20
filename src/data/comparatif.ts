/**
 * Données de la page « Comparatif » (AetherVault Media vs Plex, Jellyfin, Emby, Kodi).
 * Instantané éditorial daté du 18 nov. 2026 (v0.7.9.3 « Orbite ») — à mettre à jour ici,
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
    score: 8.2,
    type: "App de bureau",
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
      "Le coffre-fort multimédia. Une app Tauri (Rust + React) qui avale films, séries, anime, manga, BD, romans, musique et TV — chiffrée, hors ligne, sans le moindre compte.",
    price: "Gratuit, intégral",
    lic: "MIT",
    ideal: "les collectionneurs privacy-first sur PC, Mac et Linux — et les gros lecteurs de mangas.",
    feats: [
      ["Coffre privé AES-256-GCM + Argon2id", "unique sur le marché"],
      ["Manga, webtoon, BD, romans natifs", "avec progression par page"],
      ["libmpv + Anime4K-lite + spatialisation", "4 presets, ambiance cinéma A/B"],
      ["Métadonnées TMDB + OpenLibrary", "watcher temps réel, collections auto"],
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
        Y("MIT"),
        N("Propriétaire"),
        Y("GPL-2.0"),
        N("Cœur fermé depuis 2018"),
        Y("GPL-2.0"),
      ],
      ["Licence", "", T("MIT"), T("Propriétaire"), T("GPL-2.0"), T("Propriétaire"), T("GPL-2.0")],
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
      ["Romans & ebooks", "", Y("OpenLibrary + suivi"), N(), P("EPUB sommaire"), N(), N()],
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
      ["Notes perso & watchlist par profil", "", Y("½ étoile → 5 étoiles"), Y(), P("Favoris"), P(), Y()],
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
        T("libmpv + FFmpeg"),
        T("Maison, multi-clients"),
        T("Web + clients tiers"),
        T("Maison"),
        T("FFmpeg maison"),
      ],
      [
        "Accélération matérielle gratuite",
        "",
        Y("OpenGL headless"),
        N("Réservée au Pass"),
        Y(),
        N("Réservée à Premiere"),
        Y(),
      ],
      ["Presets de post-traitement", "", Y("4 presets · Anime4K-lite"), N(), N(), N(), P("Shaders avancés")],
      [
        "Spatialisation audio & ambiance cinéma",
        "",
        Y("4 niveaux + A/B"),
        N(),
        N(),
        N(),
        P("DSP via addons"),
      ],
      ["Transcodage pour lecture à distance", "", N("Lecture directe locale"), Y(), Y(), Y(), N()],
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
      ["Apps mobiles officielles", "", N(), Y("iOS / Android"), Y(), Y(), P("Android + remotes")],
      [
        "Apps TV & consoles",
        "",
        N("Mode TV dans l\u2019app"),
        Y("Partout"),
        Y("Android TV, etc."),
        Y(),
        P("Android TV"),
      ],
      [
        "Streaming hors domicile",
        "",
        N("LAN + partage chiffré"),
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
  av: [10, 9, 9, 3, 8, 10],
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
    d: "Vidéos, photos et lectures chiffrées, jamais en clair sur disque, clés dérivées par Argon2id. Aucun des quatre concurrents ne propose quoi que ce soit d\u2019approchant.",
  },
  {
    icon: "i-shield",
    t: "Local-first radical",
    d: "Ni compte, ni cloud, ni télémétrie. Vos fichiers ne quittent jamais la machine — TMDB / OpenLibrary sont les seules options en ligne, pour les métadonnées.",
  },
  {
    icon: "i-book",
    t: "Une vraie bibliothèque écrite",
    tag: "UNIQUE",
    d: "Manga, webtoon, BD, comics, romans : tomes et chapitres indexés, progression par page, statuts lus / en cours. Là où Plex et Emby n\u2019ont strictement rien.",
  },
  {
    icon: "i-play",
    t: "Lecteur libmpv survitaminé",
    d: "Rendu OpenGL headless, décodage matériel, 4 presets dont Anime4K-lite, spatialisation audio à 4 niveaux et ambiance cinéma avec comparaison A/B.",
  },
  {
    icon: "i-wand",
    t: "UX 2026, pas 2008",
    d: "Héro à la une avec bandes-annonces optionnelles, rangées Netflix-style, thème Transparent à 7 ambiances, fonds animés personnels, 19 sons d\u2019interface synthétisés.",
  },
  {
    icon: "i-spark",
    t: "Automatisations malignes",
    d: "Watcher temps réel, statuts Vu / En cours avec détection de générique de fin, collections par saga / décennie / qualité, notes et watchlist par profil.",
  },
  {
    icon: "i-coin",
    t: "Gratuit, MIT, sans étage payant",
    d: "Pas de Pass, pas de Premiere, pas de chaînes FAST sponsorisées. Licence permissive, code auditable — le contraire du freemium.",
  },
  {
    icon: "i-bolt",
    t: "Vélocité de développement",
    d: "23 releases en ~3 mois, 158 commits, 28 migrations SQL, CI multiplateforme Windows / macOS / Linux. Ça avance vite, et ça se voit au CHANGELOG.",
  },
];
export const LIMITES: Limite[] = [
  {
    icon: "i-devices",
    t: "Pas d\u2019apps mobiles ni TV",
    d: "C\u2019est une app de bureau (Windows / macOS / Linux). Le mode TV existe dans l\u2019application, le partage LAN chiffré dépanne — mais aucun client iOS, Android ou Apple TV.",
    mit: "Si vos écrans sont ailleurs, Plex, Jellyfin ou Emby gagnent ce round.",
  },
  {
    icon: "i-share",
    t: "Pas de streaming distant ni transcodage serveur",
    d: "Lecture directe locale uniquement : pas de relay pour regarder votre film dans le train, pas de transcodage pour adapter le débit à la 4G.",
    mit: "Jellyfin (à sécuriser soi-même) ou Plex (payant) couvrent ce besoin.",
  },
  {
    icon: "i-clock",
    t: "Projet jeune, communauté minuscule",
    d: "v0.7.9.3, 2 contributeurs, 1 étoile GitHub au compteur. Le bus factor est réel et l\u2019écosystème de plugins n\u2019est qu\u2019en roadmap long terme.",
    mit: "Jellyfin (2018) et Kodi (2002) offrent des communautés de centaines de contributeurs.",
  },
  {
    icon: "i-play",
    t: "libmpv à fournir soi-même en build dev",
    d: "LGPL oblige : le binaire libmpv s\u2019ajoute à la main pour compiler depuis les sources, sinon la lecture renvoie « Unavailable ». Les installateurs officiels, eux, l\u2019embarquent.",
    mit: "Pour 99 % des utilisateurs : prendre l\u2019installateur, et le problème n\u2019existe pas.",
  },
  {
    icon: "i-warn",
    t: "Robustesse en cours de consolidation",
    d: "La documentation technique liste elle-même les chantiers : compatibilité codecs selon plateformes, accélération GPU, synchro A/V, fichiers volumineux ou atypiques.",
    mit: "Panic safety déjà en place (isolation des fichiers pathologiques) — mais testez votre collection.",
  },
  {
    icon: "i-tv",
    t: "AetherFy dépend de yt-dlp",
    d: "Le module vidéo / musique en ligne casse quand l\u2019amont change — le CHANGELOG en témoigne (démarrages lents, tampons, PO tokens corrigés au fil des versions).",
    mit: "Bon point privacy : Cobalt public est désactivé par défaut, aucune URL envoyée à des tiers.",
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
      ["Gratuit intégral, MIT", "vs Remote Watch Pass dès 1,99 $/mois et Pass à 249,99 $ à vie*."],
    ],
    rv: [
      ["Apps partout", "TV, consoles, mobiles : 18 ans d\u2019écosystème."],
      ["Streaming distant clé en main", "relay Plex, transcodage serveur, partage famille."],
      ["Plexamp & musique mature", "un écosystème audio complet et rodé."],
      ["Compatibilité éprouvée", "des milliers d\u2019appareils certifiés, polish maximal."],
    ],
    verdict:
      "Gardez <b>Plex</b> si votre médiathèque vit sur la TV du salon et le téléphone dans le train. Choisissez <b>AetherVault</b> si elle vit sur votre machine — et que personne d\u2019autre n\u2019a à y entrer.",
  },
  {
    rival: "jelly",
    head: "Deux philosophies libres, deux architectures.",
    av: [
      ["Zéro serveur à administrer", "installateur, dossier, scan — pas de Docker ni de reverse proxy."],
      ["Coffre AES-256-GCM + Argon2id", "le chiffrement au repos n\u2019existe pas côté Jellyfin."],
      ["Vraie lecture écrite", "tomes, chapitres, progression par page vs EPUB sommaire."],
      ["libmpv + Anime4K-lite + spatialisation", "un poste de lecture desktop bien plus armé."],
    ],
    rv: [
      ["Clients mobiles & TV officiels", "le canapé et le train sont couverts."],
      ["Transcodage & accès distant", "votre serveur travaille pour tous vos écrans."],
      ["Plugins, EPG, DVR", "TV live complète et écosystème extensible."],
      ["Communauté massive", "des centaines de contributeurs depuis 2018."],
    ],
    verdict:
      "<b>Jellyfin</b> reste le roi du self-hosting familial. <b>AetherVault</b> est le choix des solitaires exigeants — et des lecteurs de mangas — qui ne veulent ni serveur, ni port ouvert, ni maintenance.",
  },
  {
    rival: "emby",
    head: "Le premium fermé face au MIT ouvert.",
    av: [
      ["Gratuit sans étage payant", "pas de Premiere pour débloquer le meilleur."],
      ["Code MIT auditable", "vs cœur propriétaire fermé depuis 2018."],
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
      "Emby facture Premiere ce qu\u2019AetherVault ne fera jamais payer — mais Emby diffuse partout où AetherVault reste local. <b>Victoire par KO sur le prix et la confidentialité, défaite logique sur la couverture d\u2019écrans.</b>",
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
        t: "Surtout TV du salon & mobiles",
        w: { plex: 3, emby: 2, jelly: 1 },
        why: {
          plex: "TV + mobiles : l\u2019écosystème d\u2019apps Plex est imbattable.",
          emby: "Les clients TV et mobiles d\u2019Emby sont complets et soignés.",
        },
      },
      {
        t: "Un peu partout, y compris en déplacement",
        w: { plex: 3, jelly: 2, emby: 2 },
        why: {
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
          av: "Gratuit intégral, MIT, aucun étage payant — jamais.",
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
    a: "<b>Honnêtement : non, pas encore.</b> Plex brille sur les apps TV / mobiles et le streaming à distance ; AetherVault est une app de bureau locale (le partage LAN chiffré dépanne à la maison). Pour un foyer multi-écrans nomade, Plex, Jellyfin ou Emby restent devant. Pour une médiathèque personnelle sur votre machine, AetherVault fait mieux — et gratuitement.",
  },
  {
    q: "Mes données partent-elles quelque part ?",
    a: "<b>Non, par conception.</b> Aucun compte, aucun cloud, aucune télémétrie. Seules options en ligne : l\u2019enrichissement TMDB / OpenLibrary (métadonnées) et le module AetherFy si vous l\u2019utilisez. Le CHANGELOG 0.7.5 a même désactivé Cobalt public par défaut pour que vos URL ne soient plus envoyées à des serveurs tiers. Le coffre, lui, ne quitte jamais le disque — chiffré.",
  },
  {
    q: "Pourquoi le coffre est-il un argument si décisif ?",
    a: "Parce que <b>personne d\u2019autre ne le fait</b>. AES-256-GCM (chiffrement authentifié), clés dérivées par Argon2id (résistant aux attaques GPU), secrets jamais en clair sur disque, EXIF préservés mais GPS volontairement exclu, scan parallélisé Rayon. Plex, Jellyfin, Emby et Kodi stockent tout en clair : quiconque accède au disque voit tout.",
  },
  {
    q: "C\u2019est gratuit… quel est le piège ?",
    a: "Il n\u2019y a pas de piège commercial : <b>licence MIT, aucune fonction payante, pas de pub</b>. Les contreparties sont ailleurs, et assumées : projet jeune (v0.7.x, 2 contributeurs), pas d\u2019apps mobiles / TV, pas de streaming distant. Note technique : libmpv est LGPL et embarquée dans les installateurs ; en build depuis les sources, il faut fournir le binaire soi-même.",
  },
  {
    q: "Puis-je vraiment lire mes mangas et mes BD ?",
    a: "<b>Oui, nativement.</b> Catégories Manga, Webtoon, BD, Comics, Roman et livres numériques ; séries, tomes, chapitres et volumes indexés automatiquement ; progression mémorisée par page / chapitre / volume et par profil ; statuts lus / en cours / à terminer ; lecture verticale, horizontale ou paginée. C\u2019est le rayon où AetherVault écrase les quatre concurrents d\u2019un coup.",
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
  version: "0.7.9.3",
  codename: "Orbite",
  publishedOn: "18 nov. 2026",
  lastCommitOn: "17 nov. 2026",
  releases: 23,
  commits: 158,
} as const;

/** Versions récentes affichées dans la frise de la section « Forces & limites ». */
export const TIMELINE: [version: string, date: string][] = [
  ["0.5.7", "18 sept."],
  ["0.7.0", "9 oct."],
  ["0.7.5", "15 oct."],
  ["0.7.8", "5 nov."],
  ["0.7.9.3", "12 nov."],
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
