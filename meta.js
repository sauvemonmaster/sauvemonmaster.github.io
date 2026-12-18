/* sauvemonmaster — structure du semestre 1 (Master CCA Cnam-Intec 2026-2027) */
window.SMM = window.SMM || {};
SMM.semestre = "Semestre 1 · 2026-2027";

/* Dates officielles (Calendrier examens & QCU MCCA 26-27, heure de Paris) */
SMM.dates = [
  { ue: "anglais", type: "QCU", date: "2027-01-06", h: "7h – 23h59" },
  { ue: "msi", type: "QCU", date: "2027-01-07", h: "7h – 23h59" },
  { ue: "cg", type: "QCU", date: "2027-01-08", h: "7h – 23h59" },
  { ue: "finance", type: "QCU", date: "2027-01-09", h: "7h – 23h59" },
  { ue: "finance", type: "Examen", date: "2027-01-13", h: "9h00 · 3 h" },
  { ue: "cg", type: "Examen", date: "2027-01-13", h: "14h00 · 3 h" },
  { ue: "msi", type: "Examen", date: "2027-01-15", h: "9h00 · 3 h" },
  { ue: "anglais", type: "Examen", date: "2027-01-15", h: "14h00 · 3 h" }
];

/* Modalités (identiques pour les 4 UE, cf. présentation des cours) */
SMM.notation = {
  examen: 0.7, cc: 0.3,
  ccDetail: ["Devoir 1 (Deli)", "Devoir 2 (Deli)", "QCU Moodle"],
  regle: "Semestre validé avec une moyenne ≥ 10/20, aucune note d'examen écrit < 6/20 et aucune moyenne d'UE < 6/20. Ni les semestres ni les années ne se compensent."
};

SMM.ues = [
  {
    id: "finance", abr: "Finance", code: "UE 532", nom: "Finance", court: "Finance", couleur: "#c1002a",
    examen: {
      format: "Écrit de 3 h · aucun document · calculatrice interdite (session 2026)",
      attendus: [
        "3 dossiers indépendants, toujours les mêmes : actifs financiers (≈ 45 pts), projets d'investissement (≈ 28 pts), évaluation d'entreprise (≈ 27 pts).",
        "« Posez le calcul » : sans calculatrice, on te note sur la formule correctement posée, pas sur le résultat.",
        "« Explicitez les erreurs / incohérences » : un calcul ou un texte faux est donné, tu dois dire ce qui cloche et pourquoi.",
        "Toutes les réponses doivent être justifiées. Répartis ton temps selon le barème (≈ 1 min 45 par point)."
      ]
    },
    parties: [
      { nom: "Cours 1 · Partie 1 — La valeur", chapitres: [
        { id: "fin-1", num: 1, titre: "La valeur et le temps", dossier: "Dossier 1" },
        { id: "fin-2", num: 2, titre: "La valeur, la performance et les risques d'une obligation", dossier: "Dossier 1" },
        { id: "fin-3", num: 3, titre: "La valeur, la performance et les risques d'une action", dossier: "Dossier 1" },
        { id: "fin-4", num: 4, titre: "La valeur et l'information", dossier: "Dossier 1" },
        { id: "fin-5", num: 5, titre: "Les innovations financières", dossier: "Cours / QCU" }
      ]},
      { nom: "Cours 2 · Partie 2 — Investissement et financement", chapitres: [
        { id: "fin-6", num: 6, titre: "La politique d'investissement", dossier: "Dossier 2" },
        { id: "fin-7", num: 7, titre: "La politique de financement", dossier: "Dossier 2" }
      ]},
      { nom: "Cours 2 · Partie 3 — Évaluation de l'entreprise", chapitres: [
        { id: "fin-8", num: 8, titre: "Le contexte et la démarche de l'évaluation", dossier: "Dossier 3" },
        { id: "fin-9", num: 9, titre: "L'évaluation par les flux", dossier: "Dossier 3" },
        { id: "fin-10", num: 10, titre: "L'évaluation par l'approche comparative", dossier: "Dossier 3" },
        { id: "fin-11", num: 11, titre: "Les approches patrimoniales et mixtes", dossier: "Dossier 3" },
        { id: "fin-12", num: 12, titre: "Autres évaluations particulières", dossier: "Dossier 3" },
        { id: "fin-13", num: 13, titre: "Synthèse et comparaison des méthodes", dossier: "Dossier 3" }
      ]}

    ]
  },
  {
    id: "cg", abr: "CG", code: "UE 533", nom: "Contrôle de gestion et stratégie", court: "Contrôle de gestion", couleur: "#1d4e89",
    examen: { format: "Écrit de 3 h · aucun document · calculatrice « mode examen » autorisée", attendus: ["2 dossiers sur une étude de cas réelle (Adidas 2026, Michelin 2025) : Gouvernance et stratégie (25 à 28 pts) puis Calcul de coûts (12 à 15 pts), sur 40.", "Dossier 1 : définir puis appliquer au cas (gouvernance, coalitions de Mintzberg, parties prenantes, RSE, loi PACTE, DAS, 5 forces, chaîne de valeur, stratégies génériques, diversification, Goold et Campbell).", "Dossier 2 : tableau de répartition des charges indirectes, marges, seuil et marge de sécurité, ou écarts sur matières et main-d'œuvre.", "Toujours : définir la notion avant de l'appliquer, et justifier avec des éléments du cas."] },
    parties: [
      { nom: "Cours 1 · Partie 1 — Gouvernance et contrôle de gestion", chapitres: [
        { id: "cg-1", num: 1, titre: "Contrôle de gestion, contrôle organisationnel et contrôleur de gestion" },
        { id: "cg-2", num: 2, titre: "Exercice du pouvoir et contrôle de gestion" },
        { id: "cg-3", num: 3, titre: "Gouvernance d'entreprise et contrôle de gestion" }
      ]},
      { nom: "Cours 2 · Partie 2 — Management stratégique et contrôle de gestion", chapitres: [
        { id: "cg-4", num: 4, titre: "La stratégie et le management stratégique" },
        { id: "cg-5", num: 5, titre: "Le management stratégique et le SCDG" },
        { id: "cg-6", num: 6, titre: "Le « pilotage » stratégique et ses outils" }
      ]}
    ]
  },
  {
    id: "msi", abr: "MSI", code: "UE 535", nom: "Management des systèmes d'information", court: "MSI", couleur: "#2f6b4f",
    examen: { format: "Écrit de 3 h · aucun document · calculatrice interdite", attendus: ["2 ou 3 dossiers sur un cas d'entreprise, notés sur 20 : alignement / réalignement du SI, gouvernance du SI, projet (SIRH, PGI, CRM) et son suivi.", "Il faut définir les termes techniques et expliciter tes démarches, même quand la question ne le demande pas.", "Classiques : modèle SAM, organisation de la DSI, MOA/MOE, planification (tâches, antériorités, chemin critique), suivi de projet, choix d'un progiciel."] },
    parties: [
      { nom: "Cours 1 · Partie 1 — Les SI et leur impact", chapitres: [
        { id: "msi-1", num: 1, titre: "Introduction à la MSI" },
        { id: "msi-2", num: 2, titre: "La maturité numérique" },
        { id: "msi-3", num: 3, titre: "Les processus et le SI" },
        { id: "msi-4", num: 4, titre: "La gouvernance SI et la fonction SI" },
        { id: "msi-5", num: 5, titre: "Le système d'information et la stratégie" },
        { id: "msi-6", num: 6, titre: "L'alignement stratégique" },
        { id: "msi-7", num: 7, titre: "L'urbanisation du SI" },
        { id: "msi-8", num: 8, titre: "Le schéma directeur" }
      ]},
      { nom: "Cours 2 · Partie 2 — Le projet SI et la performance", chapitres: [
        { id: "msi-9", num: 9, titre: "La mise en place d'un projet SI" },
        { id: "msi-10", num: 10, titre: "Le suivi d'un projet SI" },
        { id: "msi-11", num: 11, titre: "Les logiciels métiers" },
        { id: "msi-12", num: 12, titre: "Relations contractuelles avec des ESN" },
        { id: "msi-13", num: 13, titre: "La gestion des connaissances" },
        { id: "msi-14", num: 14, titre: "La mesure de la performance informatique" },
        { id: "msi-15", num: 15, titre: "Démarche d'audit" }
      ]}
    ]
  },
  {
    id: "anglais", abr: "Anglais", code: "UE 536", nom: "Anglais des affaires", court: "Anglais", couleur: "#8a5a00",
    examen: { format: "Écrit de 3 h · aucun document · un article de presse et 4 questions en anglais, sur 20", attendus: ["Q1 : présenter les arguments du texte et le ton du journaliste (6-10 lignes, 4 pts).", "Q2 et Q3 : répondre en reformulant le texte ET en ajoutant tes connaissances (8-14 lignes, 5-6 pts).", "Q4 : expliquer un paragraphe en le reformulant puis le commenter (10-14 lignes, 5 pts).", "Full sentences, reformulation (pas de copier-coller du texte), mots de liaison, connaissances du thème (2026 : audit, Big Four, rémunération des dirigeants)."] },
    parties: [
      { nom: "Toolbox — méthode et grammaire", chapitres: [
        { id: "ang-1", num: 1, titre: "Méthodologie : synthèse, reformulation, mots de liaison" },
        { id: "ang-2", num: 2, titre: "Grammaire : temps, passif, futur, articles, adjectifs, adverbes" },
        { id: "ang-3", num: 3, titre: "Facts you should know : théories économiques et médias" }
      ]},
      { nom: "Thèmes du semestre", chapitres: [
        { id: "ang-4", num: 4, titre: "Money, money, money : banking, funding, fintech, markets, ESG" },
        { id: "ang-5", num: 5, titre: "Accounting and auditing" },
        { id: "ang-6", num: 6, titre: "Governance, stakeholders and CSR" }
      ]}
    ]
  }
];

/* Chapitres déjà rédigés (les autres affichent « en préparation ») */
SMM.dispo = ["fin-1", "fin-2", "fin-3", "fin-4", "fin-5", "fin-6", "fin-7", "fin-8", "fin-9", "fin-10", "fin-11", "fin-12", "fin-13", "cg-1", "cg-2", "cg-3", "cg-4", "cg-5", "cg-6", "msi-1", "msi-2", "msi-3", "msi-4", "msi-5", "msi-6", "msi-7", "msi-8", "msi-9", "msi-10", "msi-11", "msi-12", "msi-13", "msi-14", "msi-15", "ang-1", "ang-2", "ang-3", "ang-4", "ang-5", "ang-6"];

/* Annales présentes dans ton dossier Cnam (S = sujet, C = corrigé) */
SMM.annales = {
  finance: {
    analyse: "Ce qui revient le plus, classé par fréquence (8 sujets réels, 2023 → 2026). Les calculs passent après : on s'entraîne d'abord à expliquer, justifier et repérer les erreurs.",
    tombe: [{ d: "Obligation : « inférieur ou supérieur ? » sans calculer", pts: "7 sessions sur 8", ch: ["fin-2"], items: "Trab, sensibilité, prix sous ou au-dessus du pair. Si le taux du marché monte, le prix baisse. Prix sous le pair : le Trab est supérieur au coupon. Donne toujours deux idées." }, { d: "Trouver les erreurs ou incohérences", pts: "7 sessions sur 8", ch: ["fin-2", "fin-3", "fin-1"], items: "Dans un calcul ou un texte donné : vérifie le taux, la période, la date, net ou brut, le signe. Écart-type et variance : 4 sessions sur 8." }, { d: "Actions : stratégie et outils", pts: "7 sessions sur 8", ch: ["fin-3", "fin-4"], items: "Gestion active ou passive, alpha de Jensen, ETF et risque spécifique, analyse fondamentale ou graphique, action sur ou sous-évaluée, diversification." }, { d: "Évaluation par les flux (FTDE)", pts: "8 sessions sur 8", ch: ["fin-9", "fin-12"], items: "Valeur des capitaux propres, dette en valeur de marché, décote d'illiquidité, erreurs dans le calcul posé, deux inconvénients de la méthode." }, { d: "Évaluation par les comparables", pts: "8 sessions sur 8", ch: ["fin-10"], items: "PER, multiples, valeur des capitaux propres. Deux limites de la méthode : 4 sessions sur 8." }, { d: "Modèle de Gordon-Shapiro", pts: "7 sessions sur 8", ch: ["fin-3", "fin-9"], items: "Justifier le taux d'actualisation, année du premier dividende, erreur dans le calcul posé, taux de croissance qui rend le marché efficient." }, { d: "Choix entre P2 et P3", pts: "6 sessions sur 8", ch: ["fin-6"], items: "Justifier un choix, formuler les hypothèses, conseiller : TIR, VAN, durée, taille, projets indépendants ou exclusifs." }, { d: "Bêta désendetté puis réendetté", pts: "6 sessions sur 8", ch: ["fin-6", "fin-7"], items: "Pourquoi le résultat est incohérent, supérieur ou inférieur sans calcul, puis coût du capital du projet." }, { d: "OCA et augmentation de capital", pts: "5 sessions sur 8", ch: ["fin-7"], items: "Avantage de l'OCA, prix de conversion, risques d'une augmentation de capital (à citer sans les définir)." }, { d: "Méthodes patrimoniales et mixtes", pts: "4 sessions sur 8", ch: ["fin-11"], items: "ANCC, à quoi sert la valeur de rendement pour compléter l'ANCC." }, { d: "Risque de taux et prime de risque", pts: "4 sessions sur 8", ch: ["fin-2"], items: "Quand un obligataire n'est pas exposé au risque de taux, notation et prime de risque." }, { d: "Placement : « deux justifications de l'intérêt »", pts: "3 sessions sur 8", ch: ["fin-1"], items: "Immobilisation de l'argent, risque de non-remboursement, inflation. Valeur acquise nécessairement supérieure ou erronée." }, { d: "TIR non réaliste, coût du capital comme taux", pts: "3 sessions sur 8", ch: ["fin-6"], items: "Pourquoi le TIR n'est pas réaliste ou pas plus utile, conditions pour utiliser le coût du capital comme taux d'actualisation." }],
    avertissement: "L'examen de Finance évolue : de moins en moins de questions trop calculatoires, plus de raisonnement, de justifications et de calculs à poser. Priorité aux exercices autocorrigés de fin de cours (ce sont les devoirs toujours d'actualité) et aux sujets 2025-2026. Les sujets plus anciens restent une base, mais leurs gros calculs ne reflètent plus l'examen.",
    liste: [
      { s: "Exercices autocorrigés · fin du cours 1 et du cours 2", f: "S C", note: "Priorité n°1 : les devoirs toujours d'actualité. Repris dans les exercices du site.", prio: true },
      { s: "Examen final 2026", f: "S C", note: "Sans calculatrice : « posez le calcul », « explicitez les erreurs ». Le modèle à suivre.", prio: true },
      { s: "Examen final 2025", f: "S", note: "Format récent.", prio: true },
      { s: "Rattrapage 2026 (S1) · Rattrapage 2025", f: "S", note: "Format récent.", prio: true },
      { s: "Examen final 2024 · Rattrapage 2024 (S1)", f: "S", note: "Base utile, plus calculatoire que l'examen actuel." },
      { s: "Examen janvier 2023 · Rattrapage 2023", f: "S", note: "Base utile, plus calculatoire que l'examen actuel." },
      { s: "Devoirs 1 et 2 · 2026-2027", f: "S", note: "Dossier Deli." },
      { s: "Applications · séries 1 et 2", f: "S C", note: "Dossier Exercices et fiches." }
    ]
  },
  cg: { analyse: "Ce qui revient le plus, classé par fréquence (5 sujets réels 2023 → 2026).", tombe: [{ d: "Configuration de Mintzberg et pouvoir", pts: "4 sessions sur 5", ch: ["cg-2"], items: "Coalition interne et externe, configuration organisationnelle, avantages et limites." }, { d: "Stratégie : environnement et positionnement", pts: "4 sessions sur 5", ch: ["cg-4", "cg-5"], items: "PESTEL, 5 forces de Porter, SWOT, chaîne de valeur, DAS, stratégies génériques, diversification." }, { d: "Gouvernance et parties prenantes", pts: "3 sessions sur 5", ch: ["cg-3"], items: "Définir la gouvernance, qualifier le modèle, RSE, loi PACTE, entreprise à mission." }, { d: "Tableau de bord et indicateurs", pts: "3 sessions sur 5", ch: ["cg-6"], items: "Balanced scorecard, indicateurs financiers et extra-financiers." }, { d: "Coûts : marges et coût de revient", pts: "3 sessions sur 5", ch: ["cg-1"], items: "Marge sur coût variable, marge sur coûts directs, coût de revient et profitabilité par produit, commentaire des résultats." }, { d: "Seuil de rentabilité et marge de sécurité", pts: "2 sessions sur 5", ch: ["cg-1"], items: "Calcul et signification pour l'entreprise." }, { d: "Répartition des charges indirectes et ABC", pts: "2 sessions sur 5", ch: ["cg-1"], items: "Tableau de répartition, unités d'œuvre, inducteurs." }, { d: "Écarts sur coûts", pts: "2 sessions sur 5", ch: ["cg-1", "cg-6"], items: "Écart sur prix, quantité, volume, taux, temps : favorable ou défavorable." }], liste: [
    { s: "Examens finaux 2018 → 2022, 2025, 2026", f: "S C" }, { s: "Examen final 2017", f: "S" },
    { s: "Janvier 2023 · Rattrapage 2023 · Rattrapage 2024 (S1)", f: "S C" },
    { s: "Septembre 2018, 2019, 2022", f: "S C" }, { s: "Septembre 2021", f: "S" },
    { s: "Examens d'essai 2018, 2019", f: "S C" }, { s: "Examen d'essai 2020", f: "S" },
    { s: "Devoir de synthèse 2021", f: "S C" },
    { s: "Devoirs et contrôles · 2022-2023 → 2025-2026", f: "S" }
  ]},
  msi: { analyse: "Ce qui revient le plus, classé par fréquence (6 sujets réels 2023 → 2026).", tombe: [{ d: "Gouvernance du SI et DSI", pts: "6 sessions sur 6", ch: ["msi-4"], items: "Avantages et limites d'une DSI centralisée, missions, place dans l'organigramme." }, { d: "Urbanisation, processus, PGI", pts: "6 sessions sur 6", ch: ["msi-3", "msi-7"], items: "Hétérogénéité du SI, intégration, alternatives au PGI, strates du SI." }, { d: "Conduite du changement", pts: "6 sessions sur 6", ch: ["msi-9"], items: "Résistances, actions pour les réduire, rôle de chaque acteur." }, { d: "Alignement stratégique", pts: "5 sessions sur 6", ch: ["msi-5", "msi-6"], items: "Le SI est-il désaligné ? Démarche de réalignement, modèle SAM." }, { d: "Choix de solution et SIRH", pts: "5 sessions sur 6", ch: ["msi-11"], items: "Critères, éditeur ou open source, fonctionnalités et défauts d'une solution SIRH." }, { d: "Audit, performance, connaissances", pts: "5 sessions sur 6", ch: ["msi-13", "msi-14", "msi-15"], items: "Audit informatique, risques, mesure de la performance, gestion des connaissances." }, { d: "Intégrateur, ESN, contrat", pts: "4 sessions sur 6", ch: ["msi-12"], items: "Rôle de l'intégrateur, relation contractuelle, niveau de service." }, { d: "Schéma directeur", pts: "3 sessions sur 6", ch: ["msi-8"], items: "Intérêt, grands axes." }, { d: "Projet : acteurs, planning, méthode", pts: "3 sessions sur 6", ch: ["msi-9", "msi-10"], items: "MOA et MOE, AMOA, jalons, agile ou cycle en V." }, { d: "Suivi du projet et valeur acquise", pts: "2 sessions sur 6", ch: ["msi-10"], items: "Suivi des coûts et délais." }], liste: [
    { s: "Examens finaux 2018 → 2026", f: "S C" },
    { s: "Rattrapage 2023 · Rattrapage 2024 (S1)", f: "S C" },
    { s: "Septembre 2018, 2019, 2021, 2022", f: "S C" },
    { s: "Sujet d'essai 2022", f: "S C" },
    { s: "Devoirs et contrôles · 2020-2021 → 2025-2026", f: "S" }
  ]},
  anglais: { analyse: "Ce qui revient le plus, classé par fréquence (4 sujets réels 2023 → 2026).", tombe: [{ d: "Présenter le texte et le ton", pts: "4 sessions sur 4", ch: ["ang-1"], items: "3 à 5 lignes : thème, idée principale, ton du journaliste, sans recopier." }, { d: "Reformuler avec ses mots et ajouter ses connaissances", pts: "4 sessions sur 4", ch: ["ang-1", "ang-4", "ang-5", "ang-6"], items: "Un point précis du texte, puis des faits que tu connais (banque, audit, gouvernance, finance)." }, { d: "Raisons, causes ou conséquences", pts: "3 sessions sur 4", ch: ["ang-1", "ang-6"], items: "Connecteurs de cause et de conséquence." }, { d: "Définition ou rôle, et commenter une citation", pts: "2 sessions sur 4", ch: ["ang-1", "ang-3"], items: "Expliquer en anglais simple puis donner son avis argumenté. La grammaire est toujours notée." }], liste: [
    { s: "Examens finaux 2020, 2021, 2022, 2025, 2026", f: "S C" },
    { s: "Janvier 2023 · Rattrapage 2023", f: "S C" },
    { s: "Septembre 2021, 2022", f: "S C" },
    { s: "Sujet « Audits »", f: "S C" },
    { s: "Devoirs et contrôles · 2019-2020 → 2025-2026", f: "S" }
  ]}
};
