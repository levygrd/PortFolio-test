/* ============================================================
   Données des pages projet (projet.html?p=<slug>)
   Pour modifier un projet, change uniquement ce fichier.

   Champs d'un projet :
     slug, title, kicker, color, tagline, stack[]
     facts   : [["Période","…"], ["Mon rôle","…"], …]
     lead    : grand paragraphe d'introduction
     blocks  : [{h:"Titre", p:["paragraphe", …], ul:["puce", …]}]
     gallery : [{src:"images/….png", alt:"…", cap:"légende"}]  (vide = pas de galerie)
     links   : [{l:"Texte", u:"https://…", main:true}]
     comp    : [{n:"Compétence", ind:"indicateur de la grille E5",
                 why:"ce que le projet démontre",
                 proofs:[{l:"preuve", u:"lien (optionnel)"}]}]
   ============================================================ */

/* Compétences du référentiel (grille E5) */
const CA = "Gérer le patrimoine informatique";
const CB = "Répondre aux incidents et aux demandes d’assistance et d’évolution";
const CC = "Développer la présence en ligne de l’organisation";
const CD = "Travailler en mode projet";
const CE = "Mettre à disposition des utilisateurs un service informatique";
const CF = "Organiser son développement professionnel";

const GH = "https://github.com/levygrd/";

window.PROJETS = [

/* ───────────────────────── 1. PORTFOLIO ───────────────────────── */
{
  slug: "portfolio",
  title: "Ce portfolio",
  kicker: "Projet personnel · BTS SIO SLAM",
  color: "#c2418f",
  tagline: "La vitrine de mes projets, dessinée comme un bureau d’ordinateur.",
  stack: ["HTML", "CSS", "JavaScript"],
  facts: [
    ["Période", "novembre – décembre 2026"],
    ["Mon rôle", "Conception, intégration et rédaction"],
    ["Hébergement", "GitHub Pages"],
    ["Code", "index.html, projet.html et projets.js"]
  ],
  lead: "Un portfolio pour présenter mes projets de BTS SIO option SLAM, mes compétences et mon CV. Plutôt qu’un site classique, la page d’accueil est un dossier qui s’ouvre au scroll et déploie mes projets comme des documents posés sur un bureau.",
  blocks: [
    {
      h: "Le besoin",
      p: [
        "Je voulais un portfolio qui me démarque et qui serve aussi de support pour l’épreuve E5 : chaque projet doit rattacher clairement ses preuves aux compétences du référentiel.",
        "Je suis parti de la direction artistique d’un site de boisson que j’aimais (grandes typographies italiques, fonds sombres, lueurs de couleur) et je l’ai adaptée à l’univers informatique : au lieu de canettes, un dossier et des fichiers."
      ]
    },
    {
      h: "Ce que fait le site",
      ul: [
        "Animations pilotées par le scroll, écrites en JavaScript natif, sans aucune librairie.",
        "Une page par projet, avec description détaillée, captures et preuves de compétences.",
        "Navigation au clavier (flèches), responsive du téléphone à l’écran large, et une option pour couper les animations.",
        "Un CV imprimable en PDF et un bloc de contact."
      ]
    },
    {
      h: "Comment il évolue",
      p: [
        "Tout le contenu vient de blocs de données : ajouter un projet se résume à remplir une entrée dans index.html (carte du dossier) et dans projets.js (page détaillée). Le dépôt GitHub garde l’historique de chaque évolution."
      ]
    }
  ],
  gallery: [
    { src: "images/portfolio-accueil.jpg", alt: "Page d’accueil du portfolio", cap: "Le dossier ouvert, avec les projets posés en éventail." },
    { src: "images/portfolio-projet.jpg", alt: "Fiche d’un projet dans le dossier", cap: "La fiche d’un projet, avec ses compétences E5." }
  ],
  links: [
    { l: "Dépôt GitHub", u: GH + "PortFolio-Girard-Levy", main: true },
    { l: "Historique des modifications", u: GH + "PortFolio-Girard-Levy/commits/main" }
  ],
  comp: [
    {
      n: CC,
      ind: "Le site Web a évolué conformément au besoin exprimé.",
      why: "Le site est passé d’un premier jet à sa version actuelle en suivant mes retours : nouvelle direction artistique (un dossier à la place des canettes), correction d’un bug d’affichage au scroll, ajout des projets puis des pages détaillées.",
      proofs: [
        { l: "Historique Git du portfolio (9 commits entre le 23 novembre et le 3 décembre 2026)", u: GH + "PortFolio-Girard-Levy/commits/main" },
        { l: "README du dépôt", u: GH + "PortFolio-Girard-Levy/blob/main/README.md" }
      ]
    },
    {
      n: CF,
      ind: "L’identité professionnelle est pertinente et visible ; la veille est régulière.",
      why: "Le portfolio est ma vitrine professionnelle en ligne : il centralise mes projets, mon CV et mes liens GitHub et LinkedIn. J’y relie aussi ma veille technologique.",
      proofs: [
        { l: "Veille technologique sur la cryptographie post-quantique (espace Notion et présentation) : lien à ajouter" },
        { l: "Mon profil GitHub", u: "https://github.com/levygrd" }
      ]
    }
  ]
},

/* ───────────────────────── 2. SONY LIVEVIEW WEBCAM ───────────────────────── */
{
  slug: "sony-liveview-webcam",
  title: "Sony Liveview Webcam",
  kicker: "Application Windows",
  color: "#2fa37c",
  tagline: "Un appareil photo Sony devient une webcam pour Discord, Zoom ou OBS.",
  stack: ["Python", "Flask", "JavaScript", "PyInstaller", "Inno Setup"],
  facts: [
    ["Période", "juillet 2026"],
    ["Mon rôle", "Développement complet, packaging et documentation"],
    ["Appareil testé", "Sony Cyber-shot DSC-HX50V"],
    ["Version actuelle", "1.4.0 (licence MIT)"]
  ],
  lead: "Une application locale qui pilote un appareil photo Sony Cyber-shot en Wi-Fi et republie son flux vidéo en direct comme une webcam virtuelle du système. Le résultat s’utilise directement dans Discord, Zoom ou OBS, avec la qualité d’image d’un vrai appareil photo.",
  blocks: [
    {
      h: "Le besoin",
      p: [
        "L’appareil photo filme très bien, mais il n’est pas reconnu comme une webcam. Sony propose une API de contrôle à distance (la Camera Remote API, la même que celle de l’application mobile du constructeur) : j’ai décidé de m’en servir pour fabriquer ma propre webcam."
      ]
    },
    {
      h: "Ce que fait l’application",
      ul: [
        "Découverte de l’appareil sur le réseau et connexion en un clic (SSDP puis JSON-RPC).",
        "Flux liveview dans le navigateur, avec reprise automatique quand l’appareil coupe brièvement le flux pendant une prise de vue.",
        "Zoom, photo, enregistrement vidéo, flash, retardateur et galerie des photos prises.",
        "Deux versions installables côte à côte : une version navigateur (accessible aussi depuis un autre appareil du réseau) et une version application de bureau dans sa propre fenêtre.",
        "Icône dans la barre système et mise à jour automatique."
      ]
    },
    {
      h: "Mise à disposition auprès de l’utilisateur",
      p: [
        "Un projet utile ne s’arrête pas au code : j’ai packagé l’application avec PyInstaller, puis écrit un installeur Windows en Inno Setup (raccourcis sur le Bureau, lancement au démarrage en option, interface en français).",
        "Au lancement, l’application vérifie la dernière release publiée sur GitHub et se met à jour toute seule si une version plus récente existe. Le README guide l’utilisateur : installation, utilisation, dépannage, limites matérielles."
      ]
    }
  ],
  gallery: [],
  links: [
    { l: "Dépôt GitHub", u: GH + "sony-liveview-webcam", main: true },
    { l: "Lire le README", u: GH + "sony-liveview-webcam/blob/main/README.md" }
  ],
  comp: [
    {
      n: CE,
      ind: "Le service déployé est opérationnel et donne satisfaction à l’utilisateur. Un support d’information est disponible.",
      why: "L’application est livrée comme un vrai produit : installeur, mise à jour automatique, documentation d’installation et de dépannage. Un utilisateur sans connaissance de Python peut l’installer et s’en servir.",
      proofs: [
        { l: "installer.iss : installeur Windows (Inno Setup, v1.4.0, raccourcis et démarrage automatique)", u: GH + "sony-liveview-webcam/blob/main/installer.iss" },
        { l: "updater.py : vérification de la dernière release et mise à jour automatique", u: GH + "sony-liveview-webcam/blob/main/updater.py" },
        { l: "README : sections Installation, Utilisation et Dépannage", u: GH + "sony-liveview-webcam/blob/main/README.md#installation" },
        { l: "Fichiers de build PyInstaller (.spec) des deux versions", u: GH + "sony-liveview-webcam/blob/main/SonyLiveviewWebcam.spec" }
      ]
    }
  ]
},

/* ───────────────────────── 3. CODEFILAO ───────────────────────── */
{
  slug: "codefilao",
  title: "Stage chez CodeFilao",
  kicker: "Stage · Agence web à Bergerac",
  color: "#6d5bd0",
  tagline: "Deux réalisations en SvelteKit pour une agence de développement web.",
  stack: ["SvelteKit", "TypeScript", "Vite", "mdsvex", "JSON"],
  facts: [
    ["Lieu", "CodeFilao, Bergerac"],
    ["Mon rôle", "Développeur en stage"],
    ["Technologies", "SvelteKit, TypeScript, Vite"],
    ["Livrable", "Code et documentation des deux projets"]
  ],
  lead: "Pendant mon stage de BTS SIO à l’agence CodeFilao, j’ai travaillé sur deux réalisations en SvelteKit : un système qui transforme automatiquement des fichiers Markdown en pages du site de l’agence, et une application de présentation d’ateliers dont les données sont pilotées par des fichiers JSON.",
  blocks: [
    {
      h: "Projet 1 · Des pages web générées depuis du Markdown",
      p: [
        "Sur le site SvelteKit de CodeFilao, j’ai mis en place un système qui transforme automatiquement du contenu écrit en Markdown en pages web, grâce à mdsvex. Rédiger une nouvelle page devient aussi simple que d’ajouter un fichier, sans toucher au code des composants."
      ]
    },
    {
      h: "Projet 2 · rdv-des-entrepreneurz",
      p: [
        "J’ai construit l’application SvelteKit « rdv-des-entrepreneurz », dont la liste des ateliers est alimentée par des fichiers JSON : pour ajouter ou modifier un atelier, il suffit de changer les données, pas l’interface."
      ]
    },
    {
      h: "Documentation",
      p: [
        "J’ai documenté ces deux projets, ce qui permet à l’équipe de les reprendre et de les faire évoluer sans moi."
      ]
    }
  ],
  gallery: [],
  links: [],
  comp: [
    {
      n: CC,
      ind: "Le site Web a évolué conformément au besoin exprimé.",
      why: "Le système Markdown vers pages a fait évoluer le site SvelteKit de l’agence : le contenu devient modifiable simplement, par les équipes, sans repasser par le code.",
      proofs: [
        { l: "Système mdsvex intégré au site SvelteKit de CodeFilao" }
      ]
    },
    {
      n: CD,
      ind: "Le projet est documenté.",
      why: "Chaque réalisation du stage a fait l’objet d’une documentation écrite, livrée avec le code.",
      proofs: [
        { l: "Documentation du projet CodeFilao et du projet rdv-des-entrepreneurz : lien ou fichier à ajouter" }
      ]
    }
  ]
},

/* ───────────────────────── 4. IPHONE VIDEO MANAGER ───────────────────────── */
{
  slug: "iphone-video-manager",
  title: "iPhone Video Manager",
  kicker: "Application Windows",
  color: "#d9732b",
  tagline: "Trier, transférer et supprimer les vidéos d’un iPhone depuis le PC.",
  stack: ["Python", "CustomTkinter", "pymobiledevice3", "Inno Setup"],
  facts: [
    ["Période", "juillet 2026"],
    ["Mon rôle", "Développement complet, installeur et documentation"],
    ["Taille du code", "environ 1 600 lignes de Python"],
    ["Version actuelle", "1.1.0"]
  ],
  lead: "Une application Windows qui détecte un iPhone branché en USB, liste toutes ses vidéos avec des miniatures, et permet de les filtrer, de les transférer vers le PC ou de les supprimer, sans passer par l’explorateur Windows.",
  blocks: [
    {
      h: "Le besoin",
      p: [
        "Vider son iPhone de ses vidéos depuis Windows est pénible : l’explorateur ne montre que la pellicule, charge lentement des milliers de fichiers et ignore les vidéos enregistrées par des applications comme Blackmagic Camera ou FiLMiC Pro."
      ]
    },
    {
      h: "Ce que fait l’application",
      ul: [
        "Accès direct au téléphone par le protocole AFC, avec chargement progressif des vidéos et miniatures.",
        "Filtres par date, taille et format ; sélection par cases à cocher.",
        "Transfert vers un dossier du PC avec gestion des doublons, ou suppression des vidéos sélectionnées.",
        "Prise en charge des vidéos d’applications tierces, pas seulement de la pellicule."
      ]
    },
    {
      h: "Fiabilité et accompagnement de l’utilisateur",
      p: [
        "L’application vérifie que le composant Apple nécessaire (Apple Mobile Device Support) est bien installé et affiche un message d’aide si ce composant manque ou si la connexion au téléphone échoue.",
        "Trois modes d’installation sont proposés : un Setup Windows, un .exe portable ou le code source. Le README liste les prérequis, les étapes côté iPhone, la compilation et les limitations connues."
      ]
    }
  ],
  gallery: [],
  links: [
    { l: "Dépôt GitHub", u: GH + "iphone-video-manager", main: true },
    { l: "Lire le README", u: GH + "iphone-video-manager/blob/master/README.md" }
  ],
  comp: [
    {
      n: CE,
      ind: "Le service déployé est opérationnel. Les modalités d’accompagnement sont définies.",
      why: "L’application est prête à être donnée à un utilisateur : installeur Windows, vérification automatique des prérequis, messages d’aide et documentation en trois parcours d’installation.",
      proofs: [
        { l: "installer.iss : Setup Windows « Gestionnaire de vidéos iPhone » (v1.1.0)", u: GH + "iphone-video-manager/blob/master/installer.iss" },
        { l: "windows_check.py : détection d’Apple Mobile Device Support avant utilisation", u: GH + "iphone-video-manager/blob/master/ivm/windows_check.py" },
        { l: "build.ps1 : compilation de l’exécutable et du Setup", u: GH + "iphone-video-manager/blob/master/build.ps1" },
        { l: "README : Prérequis, Installation (options A, B, C) et Limitations connues", u: GH + "iphone-video-manager/blob/master/README.md" }
      ]
    }
  ]
},

/* ───────────────────────── 5. CASSE-BRIQUES ───────────────────────── */
{
  slug: "casse-briques",
  title: "Casse-briques",
  kicker: "Projet de groupe · Java",
  color: "#e5484d",
  tagline: "Un jeu de casse-briques en Java, développé à trois.",
  stack: ["Java", "Swing", "Programmation orientée objet", "Git"],
  facts: [
    ["Période", "4 septembre – 2 octobre 2026"],
    ["Équipe", "3 personnes · 43 commits"],
    ["Ma contribution", "24 commits sur 43"],
    ["Code", "15 classes Java"]
  ],
  lead: "Un jeu de casse-briques complet en Java Swing : une raquette, une balle, des niveaux, des briques spéciales et des bonus qui tombent. Le projet a été réalisé en équipe de trois, avec Git comme outil de partage du code.",
  blocks: [
    {
      h: "Le jeu",
      ul: [
        "Plusieurs niveaux, avec un mur de briques qui change d’un niveau à l’autre.",
        "Des briques spéciales, chacune dans sa classe : résistante, bonus, agrandissement, dédoublement, balle rapide, retour à la normale.",
        "Un affichage du niveau, du score et des vies, et un fond d’écran spatial assombri pour garder le jeu lisible."
      ]
    },
    {
      h: "Ma part du travail",
      p: [
        "J’ai pris en charge les bonus (qui tombent et s’activent au contact de la raquette, avec un compte à rebours de 10 secondes avant le retour à la normale), le score, la brique résistante, le menu de pause accessible avec la touche Échap, les menus, l’affichage et le fond d’écran. J’ai aussi rédigé le README du projet.",
        "Mes modifications se concentrent sur les classes EspaceJeu (le panneau de jeu), Mur, Bonus et CB (la fenêtre principale). Le générateur de niveaux est l’œuvre de Johan."
      ]
    },
    {
      h: "Travail en équipe",
      p: [
        "Une partie du travail s’est faite sur des branches (par exemple « Lévy-niveaux », fusionnée dans main le 18 septembre), puis fusionnée avec le travail des autres. Le détail de ce que chacun a fait se lit dans l’historique Git."
      ]
    }
  ],
  gallery: [
    { src: "images/casse-briques-jeu.png", alt: "Une partie de casse-briques au niveau 1", cap: "Niveau 1 : briques de plusieurs types, raquette, balle, niveau, score et vies." },
    { src: "images/casse-briques-pause.png", alt: "Le menu de pause du jeu", cap: "Le menu de pause, accessible avec la touche Échap : Reprendre ou Quitter." }
  ],
  links: [
    { l: "Dépôt GitHub", u: GH + "cassebriques", main: true },
    { l: "Mes commits", u: GH + "cassebriques/commits/main/?author=levygrd" }
  ],
  comp: [
    {
      n: CD,
      ind: "Le projet est documenté. Les activités personnelles sont planifiées et les livrables sont conformes.",
      why: "Le jeu est un projet d’équipe : les tâches sont réparties (niveaux, bonus, interface), le code est partagé avec Git et ma contribution est mesurable dans l’historique.",
      proofs: [
        { l: "Répartition des commits : levygrd 24, lucasthoo24-bot 11, Johan 8", u: GH + "cassebriques/graphs/contributors" },
        { l: "Mes commits : niveaux, bonus, score, brique résistante, menu pause, fond d’écran", u: GH + "cassebriques/commits/main/?author=levygrd" },
        { l: "EspaceJeu.java : panneau de jeu, pause, bonus et score", u: GH + "cassebriques/blob/main/EspaceJeu.java" },
        { l: "Mur.java : construction des niveaux", u: GH + "cassebriques/blob/main/Mur.java" },
        { l: "README du projet, rédigé en quatre versions le 2 octobre", u: GH + "cassebriques/blob/main/README.md" }
      ]
    }
  ]
},

/* ───────────────────────── 6. AZERTYPE ───────────────────────── */
{
  slug: "azertype",
  title: "AzerType",
  kicker: "Projet OpenClassrooms · BTS SIO",
  color: "#e8b64a",
  tagline: "S’entraîner à taper plus vite au clavier, directement dans le navigateur.",
  stack: ["HTML", "CSS", "JavaScript"],
  facts: [
    ["Période", "26 – 27 mai 2026"],
    ["Mon rôle", "Réalisation complète du projet"],
    ["Hébergement", "GitHub Pages"],
    ["Code", "JavaScript natif, découpé en modules"]
  ],
  lead: "Un petit jeu web pour apprendre à taper plus vite : l’application affiche un mot ou une phrase, le joueur la recopie et son score se calcule au fil de la partie. Il peut ensuite partager son résultat par e-mail.",
  blocks: [
    {
      h: "Le projet",
      p: [
        "AzerType est le projet fil rouge d’un parcours OpenClassrooms de JavaScript, que j’ai suivi en parallèle du BTS. C’est avec lui que j’ai commencé à programmer en JavaScript : manipulation du DOM, événements, validation de formulaire."
      ]
    },
    {
      h: "Fonctionnement",
      ul: [
        "Deux modes de jeu, Mots et Phrases, au choix avec des boutons radio.",
        "Validation du mot au bouton ou à la touche Entrée, score affiché en direct (par exemple 2 / 2), puis « Jeu terminé ! ».",
        "Une fenêtre de partage du score par e-mail avec contrôle du nom et de l’adresse saisis, et des messages d’erreur affichés dans la fenêtre pour guider l’utilisateur.",
        "Code découpé en fichiers : config.js (les mots et phrases), script.js (le jeu), popup.js (la fenêtre de partage) et main.js (l’assemblage)."
      ]
    },
    {
      h: "Mise en ligne",
      p: [
        "Le site est publié avec GitHub Pages, ce qui le rend utilisable par n’importe qui depuis un simple lien."
      ]
    }
  ],
  gallery: [
    { src: "images/azertype-jeu.png", alt: "Écran de jeu d’AzerType", cap: "Le joueur recopie le mot affiché, le score s’actualise en direct." },
    { src: "images/azertype-score.png", alt: "Fin de partie d’AzerType", cap: "Fin de partie : « Jeu terminé ! » et score final." },
    { src: "images/azertype-popup.png", alt: "Fenêtre de partage avec un message d’erreur", cap: "Partage du score : le formulaire contrôle l’adresse et affiche « Email invalide. »" }
  ],
  links: [
    { l: "Essayer le jeu", u: "https://levygrd.github.io/AzerType/", main: true },
    { l: "Code sur GitHub", u: GH + "AzerType" }
  ],
  comp: [
    {
      n: CE,
      ind: "Le service déployé est opérationnel et donne satisfaction à l’utilisateur.",
      why: "L’application est déployée sur GitHub Pages, accessible par un lien, et son formulaire guide l’utilisateur avec des messages d’erreur clairs plutôt que de le laisser bloqué.",
      proofs: [
        { l: "Application en ligne sur GitHub Pages", u: "https://levygrd.github.io/AzerType/" },
        { l: "script.js : vérification du nom et de l’adresse, et affichage des messages d’erreur", u: GH + "AzerType/blob/main/script/script.js" },
        { l: "Historique : messages d’erreur du formulaire construits et corrigés les 26 et 27 mai", u: GH + "AzerType/commits/main" }
      ]
    },
    {
      n: CF,
      ind: "L’environnement d’apprentissage personnel est délimité et expliqué.",
      why: "Je me suis formé seul au JavaScript avec un parcours OpenClassrooms, et j’ai mis en pratique chaque notion dans un projet que j’ai publié.",
      proofs: [
        { l: "Dépôt AzerType : 17 commits en deux jours, de la première version à la version finale", u: GH + "AzerType/commits/main" }
      ]
    }
  ]
},

/* ───────────────────────── 7. GLPI ───────────────────────── */
{
  slug: "gestion-parc-glpi",
  title: "Gestion de parc avec GLPI",
  kicker: "Projet de cours · BTS SIO",
  color: "#3b82d6",
  tagline: "De l’inventaire du parc à la clôture d’un ticket, avec GLPI.",
  stack: ["GLPI", "ITIL", "Gestion des incidents"],
  facts: [
    ["Livrable", "Dossier PDF de 8 pages"],
    ["Mon rôle", "Mise en place, tests et rédaction du dossier"],
    ["Référentiels étudiés", "ITIL, COBIT, CMMI, ISO 9001, ISO/IEC 20000"],
    ["Outil", "GLPI (gestion de parc et d’incidents)"]
  ],
  lead: "Un dossier qui présente une démarche de gestion de parc informatique : comparer les référentiels qualité, recenser le matériel et les logiciels dans GLPI, puis traiter un incident d’utilisateur de bout en bout, de la création du ticket à sa résolution.",
  blocks: [
    {
      h: "1 · La démarche qualité",
      p: [
        "Le dossier explique ce qu’est une démarche qualité (le cycle PDCA : Plan, Do, Check, Act) puis compare les principaux référentiels : ITIL pour la gestion des services, COBIT pour la gouvernance, CMMI pour la maturité des processus, ISO 9001 et ISO/IEC 20000 pour la qualité et les services informatiques. Un tableau résume la vocation et l’atout principal de chacun."
      ]
    },
    {
      h: "2 · L’inventaire du parc",
      p: [
        "Le parc est recensé dans GLPI : 2 ordinateurs, 2 moniteurs et 149 logiciels. Le tableau de bord de l’inventaire donne en un coup d’œil le nombre d’éléments par catégorie (ordinateurs, logiciels, matériel réseau, imprimantes…)."
      ]
    },
    {
      h: "3 · L’assistance aux utilisateurs",
      ul: [
        "Création d’un utilisateur, puis connexion avec ce compte.",
        "Création d’un ticket de type Incident : « Problème de son », urgence Moyenne, avec une description claire.",
        "Création d’un compte technicien, puis traitement du ticket qui apparaît avec le statut Nouveau.",
        "Réponse au demandeur, puis passage du ticket en Résolu et clôture de l’incident."
      ]
    }
  ],
  gallery: [
    { src: "images/glpi-inventaire.jpg", alt: "Tableau de bord de l’inventaire GLPI", cap: "Figure 1 du dossier : l’inventaire (2 ordinateurs, 2 moniteurs, 149 logiciels)." },
    { src: "images/glpi-ticket.jpg", alt: "Formulaire de création d’un ticket GLPI", cap: "Figure 7 : formulaire du ticket (type Incident, urgence, titre, description)." },
    { src: "images/glpi-reponse.jpg", alt: "Réponse du technicien dans GLPI", cap: "Figure 12 : rédaction de la réponse du technicien au demandeur." }
  ],
  links: [
    { l: "Lire le dossier complet (PDF)", u: "docs/gestion-parc-informatique-glpi.pdf", main: true }
  ],
  comp: [
    {
      n: CA,
      ind: "Le recensement du patrimoine informatique est réalisé au moyen d’un outil de gestion des actifs informatiques. Les référentiels, normes et standards sont mobilisés de façon pertinente.",
      why: "Le parc est recensé dans GLPI, l’outil de gestion d’actifs, et les référentiels ITIL, COBIT, CMMI et ISO sont comparés pour justifier la démarche.",
      proofs: [
        { l: "Tableau de bord de l’inventaire GLPI (figure 1, page 3)", u: "docs/gestion-parc-informatique-glpi.pdf#page=3" },
        { l: "Comparaison des référentiels ITIL, COBIT, CMMI, ISO 9001 et 20000 (pages 1 et 2)", u: "docs/gestion-parc-informatique-glpi.pdf#page=1" }
      ]
    },
    {
      n: CB,
      ind: "L’utilisation d’un logiciel de gestion de parc et d’incidents est maîtrisée. Le compte rendu d’intervention est clair et explicite.",
      why: "Un incident est suivi du début à la fin dans GLPI, côté utilisateur puis côté technicien, et chaque étape est documentée avec des captures annotées.",
      proofs: [
        { l: "Création du ticket d’incident (figures 6 et 7, pages 5 et 6)", u: "docs/gestion-parc-informatique-glpi.pdf#page=6" },
        { l: "Traitement du ticket par le technicien (figures 10 et 11, page 7)", u: "docs/gestion-parc-informatique-glpi.pdf#page=7" },
        { l: "Réponse au demandeur et clôture, statut Résolu (figures 12 et 13, page 8)", u: "docs/gestion-parc-informatique-glpi.pdf#page=8" }
      ]
    }
  ]
}

];
