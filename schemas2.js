/* Schémas visuels MSI, CG, Anglais : SMM.schemas[chapitre][titre] (s'ajoute à schemas.js) */
(function(){
window.SMM=window.SMM||{};SMM.schemas=SMM.schemas||{};
const W=(h,c)=>`<figure class="sch">${h}${c?`<figcaption>${c}</figcaption>`:''}</figure>`;
const ch=(a,c)=>W(`<div class="sflow">${a.map(e=>`<div class="sbox">${e}</div>`).join('<span class="sar">↓</span>')}</div>`,c);
const hz=(a,c)=>W(`<div class="shz">${a.map(e=>`<div class="sbox">${e}</div>`).join('<span class="sar">→</span>')}</div>`,c);
const gr=(a,c,n)=>W(`<div class="sgrid" style="grid-template-columns:repeat(${n||2},1fr)">${a.map(e=>`<div class="sbox"><b>${e[0]}</b><br>${e[1]}</div>`).join('')}</div>`,c);
const vs=(a,b,c)=>W(`<div class="svs"><div class="sbox"><b>${a[0]}</b><br>${a[1]}</div><span class="vs">≠</span><div class="sbox"><b>${b[0]}</b><br>${b[1]}</div></div>`,c);
const fo=(f,c)=>W(`<div class="sbox" style="text-align:center;font-size:16px"><b>${f}</b></div>`,c);
const add=(id,o)=>{SMM.schemas[id]=Object.assign(SMM.schemas[id]||{},o)};
/* ---------- MSI ---------- */
add('msi-1',{
 'SI et informatique':vs(['SI','personnes + procédures + données + technique'],['Système informatique','la partie technique seulement'],'Le SI contient le système informatique.'),
 'Donnée, information, connaissance':hz(['<b>Donnée</b><br>« 120 »','<b>Information</b><br>« 120 ventes ce mois »','<b>Connaissance</b><br>on sait quoi faire']),
 'Modèle IMC de Simon':hz(['<b>I</b> Intelligence<br>repérer','<b>M</b> Modélisation<br>imaginer','<b>C</b> Choix<br>décider'],'Trois phases pour décider.')});
add('msi-2',{
 'Environnement VICA':gr([['V','Volatilité : ça change vite'],['I','Incertitude : on ne prévoit pas'],['C','Complexité : tout est lié'],['A','Ambiguïté : c\'est flou']],'Les 4 mots du monde VICA.')});
add('msi-3',{
 'Processus métier, support, pilotage':gr([['Pilotage','fixer la stratégie, suivre'],['Métier','vendre, produire, livrer'],['Support','achats, paie, RH']],'Le métier crée la valeur, le support l\'aide, le pilotage dirige.',3)});
add('msi-4',{
 'MOA et MOE':vs(['MOA','le client : exprime le besoin, valide'],['MOE','le réalisateur : conçoit et livre'],'Le besoin d\'un côté, la réalisation de l\'autre.')});
add('msi-5',{
 'Veille stratégique':hz(['Repérer les signaux faibles','Analyser','Décider','Agir'],'Anticiper menaces et opportunités.')});
add('msi-7',{
 'Urbanisation du SI':hz(['<b>1</b> Métier','<b>2</b> Fonctionnelle','<b>3</b> Applicative','<b>4</b> Technique'],'On part du besoin pour finir par la technique.')});
add('msi-8',{
 'Contenu du schéma directeur':hz(['Diagnostic de l\'existant','Cible (urbanisation)','Projets et priorités','Calendrier et budget'],'De l\'existant à la cible.')});
add('msi-9',{
 'Cascade et cycle en V':ch(['Besoins ➜ <b>recette</b>','Spécifications ➜ <b>tests d\'intégration</b>','Conception ➜ <b>tests unitaires</b>','Réalisation (le fond du V)'],'Chaque phase de conception a son test en face.'),
 'Matrice RACI':gr([['R','Responsable : fait'],['A','Approbateur : décide'],['C','Consulté : conseille'],['I','Informé : est tenu au courant']],'Qui fait quoi dans le projet.')});
add('msi-10',{
 'Indices de performance':fo('IPC = CBTE ÷ CRTE  ·  IPD = CBTE ÷ CBTP','Supérieur à 1 : mieux que prévu. Inférieur à 1 : dérive.'),
 'CMMI':ch(['5 Optimisé','4 Maîtrisé (mesuré)','3 Défini','2 Géré','1 Initial : improvisé'],'On monte les niveaux de maturité un par un.')});
add('msi-11',{
 'Du MRP à l\'ERP':hz(['MRP<br>années 60-70<br>matières','MRP 2<br>années 80<br>production','ERP<br>années 90<br>toute l\'entreprise'],'Le périmètre s\'élargit à chaque étape.'),
 'Stratégies de déploiement':vs(['Big bang','tout, partout, en même temps : rapide mais risqué'],['Progressif','module par module : lent mais sûr']),
 'Types de maintenance':gr([['Corrective','corriger un bug'],['Préventive','éviter la panne'],['Évolutive','ajouter une fonction'],['Adaptative','suivre la loi ou le matériel']],'Quatre raisons de modifier un logiciel.')});
add('msi-12',{
 'Régie, forfait, centre de services':gr([['Régie','compétences louées · moyens'],['Forfait','résultat à prix fixe · résultat'],['Centre de services','service rendu · SLA']],'Du moins engageant au plus engageant pour le prestataire.',3),
 'Onshore, nearshore, offshore':hz(['<b>Onshore</b><br>même pays<br>cher','<b>Nearshore</b><br>pays proche<br>intermédiaire','<b>Offshore</b><br>pays lointain<br>moins cher'])});
add('msi-13',{
 'Les modalités de transfert (Nonaka et Takeuchi)':hz(['<b>S</b> Socialisation<br>tacite → tacite','<b>E</b> Externalisation<br>tacite → explicite','<b>C</b> Combinaison<br>explicite → explicite','<b>I</b> Internalisation<br>explicite → tacite'],'La spirale de la connaissance (Nonaka et Takeuchi).')});
add('msi-14',{
 'Efficacité et efficience':vs(['Efficacité','atteindre l\'objectif'],['Efficience','l\'atteindre avec peu de ressources']),
 'RUN et BUILD':vs(['RUN','faire tourner l\'existant (60 à 80 %)'],['BUILD','construire et faire évoluer'],'Plus de BUILD aujourd\'hui, plus de RUN demain.'),
 'TCO':fo('TCO = coûts directs + coûts indirects','Sur toute la durée de vie, pas seulement le prix d\'achat.')});
add('msi-15',{
 'Phases de l\'audit':hz(['1 Planification','2 Exécution','3 Rapport','4 Suivi'],'Quatre phases dans l\'ordre.'),
 'Évaluer les risques':fo('Score de risque = probabilité × impact','Plus le score est haut, plus on audite en profondeur.')});
/* ---------- CG ---------- */
add('cg-1',{
 'Pilotage cybernétique':ch(['<b>Plan</b> : fixer la norme','<b>Do</b> : agir','<b>Check</b> : mesurer l\'écart','<b>Act</b> : corriger'],'Boucle de régulation (Deming) : on recommence sans cesse.'),
 'ROI':fo('ROI = taux de marge × rotation des actifs','Pyramide : Résultat/CA × CA/Actifs.'),
 'Bénéfice résiduel et EVA':fo('Bénéfice résiduel = résultat − capitaux × taux exigé','Positif : l\'investissement rapporte plus qu\'il ne coûte.'),
 'Modes de contrôle (Ouchi)':gr([['Marché','par les prix'],['Bureaucratie','par les règles'],['Clan','par les valeurs']],'Trois façons de contrôler.',3),
 'Coûts partiels et seuil de rentabilité':ch(['MCV = CA − coûts variables','Seuil de rentabilité = coûts fixes ÷ taux de MCV','Au-delà du seuil : bénéfice']),
 'Méthode ABC':hz(['Ressources','Activités','Produits'],'Les produits consomment des activités, qui consomment des ressources.')});
add('cg-2',{
 'Exit, Voice, Loyalty':gr([['Exit','partir'],['Voice','protester'],['Loyalty','rester fidèle']],'Les trois réactions face à une situation insatisfaisante.',3),
 'Types de coalitions et configurations':gr([['Instrument','externe dominée'],['Système clos','externe passive · bureaucratique'],['Autocratie','externe passive · personnalisée'],['Missionnaire','externe passive · idéologique'],['Méritocratie','externe passive · professionnelle'],['Arène politique','externe divisée · politisée']],'Six configurations de pouvoir.',2)});
add('cg-3',{
 'Mécanismes de gouvernance':gr([['Spécifiques · intentionnels','conseil, audit, rémunération'],['Spécifiques · spontanés','culture, confiance'],['Non spécifiques · intentionnels','lois, normes'],['Non spécifiques · spontanés','marchés']],'Classement de Charreaux.'),
 'Systèmes moniste, dissocié et dual':gr([['Moniste','un PDG (président + DG)'],['Dissocié','président ≠ directeur général'],['Dual','directoire + conseil de surveillance']],'Trois façons de partager le pouvoir.',3)});
add('cg-4',{
 'Les 5 P de Mintzberg':gr([['Plan','prévu à l\'avance'],['Ploy','manœuvre'],['Pattern','habitude qui se répète'],['Position','place sur le marché'],['Perspective','vision du dirigeant']],'Cinq sens du mot stratégie.',2),
 'Management stratégique':hz(['Diagnostic','Choix','Mise en œuvre','Contrôle'],'Le contrôle de gestion intervient à chaque étape.')});
add('cg-5',{
 'Matrice d\'Ansoff':gr([['Pénétration','produit connu · marché connu'],['Dév. de produits','nouveau produit · marché connu'],['Dév. de marchés','produit connu · nouveau marché'],['Diversification','nouveau · nouveau']],'Le risque augmente avec la nouveauté.'),
 'PESTEL':gr([['P','Politique'],['E','Économique'],['S','Socioculturel'],['T','Technologique'],['E','Écologique'],['L','Légal']],'Le macro-environnement.',3),
 'Cycle de vie du produit':hz(['Lancement','Croissance','Maturité','Déclin'],'Ventes faibles, puis fortes, puis stables, puis en baisse.'),
 'Domination par les coûts':gr([['Coûts','vendre moins cher'],['Différenciation','vendre plus cher'],['Focalisation','cible étroite']],'Les trois choix de Porter.',3)});
add('cg-6',{
 'Ordre de construction des budgets':hz(['Ventes','Production','Approvisionnements','Investissements','Trésorerie'],'La trésorerie vient en dernier : elle résume tout.'),
 'Écart sur matières':ch(['Écart sur prix = (Pr − Pp) × Qr','Écart sur quantité = (Qr − Qp) × Pp','Écart total = prix + quantité'],'Positif = défavorable (on dépense plus que prévu).'),
 'Top-down et bottom-up':vs(['Top-down','la direction impose · rapide'],['Bottom-up','les équipes proposent · motivant']),
 'Les phases de la gestion de projet':hz(['Conception','Exécution','Clôture'],'Triangle à tenir : qualité, coûts, délais.'),
 'Stratégie délibérée et émergente':fo('Stratégie réalisée = délibérée + émergente','Ce qu\'on avait voulu + ce qui est apparu en route.')});
/* ---------- Anglais ---------- */
add('ang-1',{
 'Mots d\'addition et d\'opposition':vs(['Addition  ＋','moreover · furthermore · in addition'],['Opposition  ≠','however · whereas · nevertheless']),
 'Cause et conséquence':vs(['Cause  ←','because · since · due to'],['Conséquence  →','therefore · thus · as a result']),
 'Le ton':gr([['Neutral','factuel'],['Critical','critique'],['Ironic','ironique'],['Alarming','alarmant']],'Choisis un adjectif pour le ton.')});
add('ang-2',{
 'Present simple et continuous':vs(['Simple','habitude, fait · always, usually'],['Continuous','en cours · now, at the moment']),
 'Preterite':hz(['passé','terminé','daté : yesterday, ago, in 2008'],'Action finie dans le passé.'),
 'Present perfect':hz(['<b>passé</b>','have / has + participe','<b>présent</b> : le bilan compte'],'Since + point de départ · for + durée.'),
 'Since, for, ago':gr([['since','2020 (point de départ)'],['for','3 years (durée)'],['ago','3 years ago (+ preterite)']],'Trois repères de temps.',3),
 'Le passif':fo('be + participe passé (+ by …)','Banks were robbed by thieves.'),
 'Le futur':vs(['will','prédiction, décision sur le moment'],['be going to','intention, signe visible']),
 'Past perfect':hz(['had + participe passé','avant','une autre action passée'],'Le plus-que-parfait.')});
add('ang-3',{
 'Adam Smith':fo('Intérêt personnel → marché → bien commun','La main invisible.'),
 'Keynes':ch(['Récession','Demande qui baisse','L\'État dépense','Demande relancée'],'Relancer par la dépense publique.'),
 'Market structures':gr([['Monopoly','1 vendeur'],['Duopoly','2 vendeurs'],['Oligopoly','quelques vendeurs'],['Competition','nombreux vendeurs']],'Plus de vendeurs, plus de concurrence.',2),
 'Schumpeter and creative destruction':hz(['Innovation','Anciens emplois détruits','Nouveaux emplois créés'],'Destruction créatrice.')});
add('ang-4',{
 'Types of banks':gr([['Retail','particuliers · dépôts, prêts'],['Investment','entreprises · fusions, émissions'],['Central','émet la monnaie · taux directeurs']],'Trois types de banques.',3),
 'How banks make money':fo('Marge d\'intérêt = taux des prêts − taux des dépôts','Plus les commissions.'),
 'Subprime crisis':ch(['Prêts à des emprunteurs fragiles','Titrisation et revente','Défauts de paiement','Crise bancaire mondiale (2008)'],'Un risque caché dans les titres.'),
 'Interest rates and inflation':vs(['Taux ↑','emprunts plus chers · moins de ventes · inflation ↓'],['Taux ↓','emprunts moins chers · plus de ventes · inflation ↑']),
 'Strong and weak currency':vs(['Monnaie forte','exports plus chers · imports moins chers'],['Monnaie faible','exports plus faciles · imports plus chers']),
 'Bull and bear markets':vs(['Bull  ▲','marché haussier · optimiste'],['Bear  ▼','marché baissier · pessimiste']),
 'Bubbles and crashes':ch(['Spéculation','Cours très au-dessus de la valeur réelle','Bulle qui éclate','Krach']),
 'Start-up funding':hz(['Fondateurs, famille','Business angels','Capital-risque','Introduction en Bourse'],'Du plus petit au plus gros financement.')});
add('ang-5',{
 'Balance sheet':fo('Assets = Liabilities + Equity','Ce qu\'on possède = ce qu\'on doit + les fonds propres.'),
 'Income statement':fo('Revenue − Expenses = Net income','Performance sur une période.'),
 'The cashflow statement':gr([['Operating','exploitation'],['Investing','investissement'],['Financing','financement']],'Trois sections du tableau de flux.',3),
 'Internal vs external audit':vs(['Internal','salariés de l\'entreprise'],['External','cabinet indépendant (Big Four)']),
 'Enron and SOX':ch(['Dettes cachées hors bilan','Faillite d\'Enron (2001)','Chute d\'Arthur Andersen','Loi SOX (2002)'],'Un scandale qui change la loi.')});
add('ang-6',{
 'Shareholder vs stakeholder concept':vs(['Shareholder','le profit des actionnaires (Friedman)'],['Stakeholder','toutes les parties prenantes']),
 'CSR':gr([['People','social'],['Planet','environnement'],['Profit','économie']],'Les 3 P de la RSE.',3),
 'Agency theory':hz(['Principal (shareholders)','donnent mission','Agent (managers)'],'Risque : l\'agent suit son propre intérêt.')});
})();
