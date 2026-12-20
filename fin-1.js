(function(){const R=String.raw;window.SMM=window.SMM||{};SMM.chap=SMM.chap||{};
SMM.chap["fin-1"]={
ue:"finance",titre:"La valeur et le temps",source:"Cours 1 · chapitre 1",
but:"Comprendre pourquoi 100 € aujourd'hui ne valent pas 100 € dans 3 ans, et savoir déplacer une somme dans le temps : vers le futur (capitaliser) ou vers aujourd'hui (actualiser).",
examen:"Tombe dans le Dossier 1 (actifs financiers). En 2026 : « explicitez les erreurs commises dans ces calculs de valeur acquise et de rentabilité ». Sert ensuite dans TOUS les chapitres (obligations, actions, VAN, évaluation).",
fiche:[
{h:"Deux méthodes : intérêt simple ou composé ?",b:R`<table><tr><th></th><th>Méthode 1 : intérêt simple</th><th>Méthode 2 : intérêt composé</th></tr>
<tr><td>Principe</td><td>les intérêts ne rapportent pas d'intérêts</td><td>les intérêts s'ajoutent au capital et en rapportent</td></tr>
<tr><td>Quand</td><td>durée courte (moins d'un an)</td><td>durée longue (plus d'un an)</td></tr>
<tr><td>Valeur acquise</td><td>$C_n=C_0(1+t\times n)$</td><td>$C_n=C_0(1+t)^n$</td></tr>
<tr><td>Taux d'une autre période</td><td>proportionnel : on divise</td><td>équivalent : on passe par la puissance</td></tr></table>
<p><b>Exemple</b> (exercice du cours) : un placement rapporte 6 % par an. Pour 4 mois en intérêts simples, le taux mensuel est $6\,\%/12=0{,}5\,\%$. Pour 3 ans capitalisés chaque mois, le taux mensuel est $(1{,}06)^{1/12}-1$, un peu moins de 0,5 %.</p>`},
{h:"L'idée de départ",b:R`<p>Prêter son argent, c'est renoncer à le dépenser tout de suite. En échange, on exige un <b>intérêt</b> : c'est le prix du temps. Une somme n'a donc de valeur qu'<b>à une date donnée</b>.</p>
<table><tr><th>Opération</th><th>Sens</th><th>Ce qu'on cherche</th></tr>
<tr><td>Capitaliser</td><td>aujourd'hui → futur</td><td>la valeur acquise $C_n$</td></tr>
<tr><td>Actualiser</td><td>futur → aujourd'hui</td><td>la valeur actuelle $C_0$</td></tr></table>`},
{h:"Intérêt simple ou composé ?",b:R`<table><tr><th></th><th>Intérêt simple</th><th>Intérêt composé</th></tr>
<tr><td>Quand ?</td><td>durée ≤ 1 an, intérêt payé en une fois</td><td>durée > 1 an (le cas courant en finance)</td></tr>
<tr><td>Les intérêts produisent des intérêts ?</td><td>non</td><td>oui (capitalisation)</td></tr>
<tr><td>Valeur acquise</td><td>$C_n=C_0(1+t\times n)$</td><td>$C_n=C_0(1+t)^n$</td></tr>
<tr><td>Valeur actuelle</td><td>$C_0=\dfrac{C_n}{1+t\times n}$</td><td>$C_0=C_n(1+t)^{-n}$</td></tr></table>
<p class="warn">Règle d'or : le taux et la durée sont toujours dans la <b>même unité</b> (taux mensuel ↔ nombre de mois).</p>`},
{h:"Séries de versements constants",b:R`<table><tr><th>Ce qu'on calcule</th><th>Formule (flux de 1 à n)</th></tr>
<tr><td>Valeur acquise en $n$</td><td>$V_n=C\,\dfrac{(1+t)^n-1}{t}$</td></tr>
<tr><td>Valeur actuelle en 0</td><td>$V_0=C\,\dfrac{1-(1+t)^{-n}}{t}$</td></tr>
<tr><td>Rente perpétuelle constante</td><td>$V_0=\dfrac{C}{t}$</td></tr>
<tr><td>Rente perpétuelle croissante (taux $g$)</td><td>$V_0=\dfrac{C_1}{t-g}$</td></tr></table>
<p>Le crochet suppose que le <b>dernier flux tombe pile à la date du calcul</b> (valeur acquise) ou que le premier tombe <b>une période après</b> la date du calcul (valeur actuelle). Sinon, on ajoute un <b>correctif</b> $(1+t)^{k}$ où $k$ = nombre de périodes de décalage.</p>`},
{h:"Taux proportionnel ou équivalent ?",b:R`<table><tr><th></th><th>Proportionnel</th><th>Équivalent</th></tr>
<tr><td>Annuel → périodique</td><td>$t_p=\dfrac{t_a}{p}$</td><td>$t_p=(1+t_a)^{1/p}-1$</td></tr>
<tr><td>Périodique → annuel</td><td>$t_a=t_p\times p$</td><td>$t_a=(1+t_p)^p-1$</td></tr>
<tr><td>Va avec</td><td>l'intérêt simple</td><td>l'intérêt composé</td></tr></table>
<p>Le taux équivalent est toujours <b>plus petit</b> que le proportionnel (les intérêts se recomposent en cours d'année).</p>`},
{h:"Valeur et rentabilité d'un actif",b:R`<p><b>Valeur</b> = ce qu'on accepte de payer aujourd'hui pour obtenir la rentabilité voulue = les flux futurs actualisés au taux exigé :</p>
<p class="f">$V=\sum_{t=1}^{n} FT_t\,(1+Tr)^{-t}$ avec $Tr$ = taux sans risque + prime de risque.</p>
<table><tr><th>Durée de détention</th><th>Taux de rentabilité</th></tr>
<tr><td>1 an</td><td>$Tr=\dfrac{C_n-C_0}{C_0}$ (revenus compris)</td></tr>
<tr><td>moins d'1 an</td><td>même calcul, puis on <b>annualise</b> (× 12 pour des mois, × 360 pour des jours)</td></tr>
<tr><td>plus d'1 an</td><td>taux <b>actuariel</b> : le $Tr$ qui égalise prix payé et flux actualisés</td></tr></table>
<p>Pour un actif à revenus fixes : <b>taux exigé ↑ ⇒ valeur ↓</b>, et inversement.</p>`}
],
pieges:[
"Mélanger intérêt simple et composé : au-delà d'un an, c'est composé.",
"Taux annuel avec une durée en mois (ou l'inverse) : toutes les formules deviennent fausses.",
"Utiliser un taux proportionnel dans un calcul en intérêts composés : il faut le taux équivalent.",
"Oublier le correctif (1 + t)^k quand le dernier versement n'est pas à la date du calcul.",
"Sans précision, une série de flux est placée de 1 à n (pas de 0 à n − 1).",
"Oublier d'annualiser une rentabilité calculée sur quelques mois.",
"Une valeur acquise ne peut jamais être inférieure à la somme des versements si le taux est positif : bon réflexe pour repérer une erreur."
],
notions:[
{t:"Pourquoi le temps a une valeur",x:R`Celui qui accepte de ne pas toucher son argent tout de suite attend une rémunération pour cette privation : l'intérêt. La valeur d'une somme dépend donc de la date à laquelle on la reçoit.`,
 s:R`Imagine qu'un ami te demande 100 € et te les rend dans un an. Tu voudras un petit bonus, parce que pendant un an tu n'as pas pu utiliser ton argent. Ce bonus, c'est l'intérêt. Conclusion : 100 € maintenant valent plus que 100 € plus tard.`},
{t:"Calcul en temps discret",x:R`Les intérêts se calculent entre deux dates séparées d'au moins un jour (jour, mois, trimestre, année). C'est le mode de calcul de la vie courante.`,
 s:R`On compte le temps en « paquets » : des jours, des mois, des années. Jamais en secondes. Ça suffit pour tous les calculs du cours.`},
{t:"Valeur acquise",x:R`Montant que représente un capital après avoir été placé un certain temps et rémunéré par des intérêts.`,
 s:R`Tu mets 1 000 € sur un livret. Ce que tu as sur le compte à la fin (1 000 € + les intérêts), c'est la valeur acquise.`},
{t:"Taux négatifs (2014-2022)",x:R`Entre 2014 et 2022, certaines opérations entre banques ont eu des taux nominaux négatifs : le prêteur paie un intérêt au lieu d'en recevoir. C'est une situation exceptionnelle.`,
 s:R`Normalement, quand tu prêtes, on te paie. Pendant quelques années, c'était l'inverse entre banques : prêter coûtait de l'argent. Juste à connaître comme curiosité.`},
{t:"Intérêt simple : quand l'utiliser",x:R`Les intérêts ne sont pas ajoutés au capital et ne produisent donc pas eux-mêmes d'intérêts. On l'utilise pour les opérations d'<b>un an maximum</b> avec un intérêt versé en une seule fois.`,
 s:R`C'est le calcul « tout bête » : chaque mois tu gagnes exactement la même somme, calculée sur ton capital de départ. On l'utilise seulement pour les placements courts (un an ou moins).`},
{t:"Intérêt simple : les formules",x:R`Intérêt : $i=C_0\times t\times n$. Valeur acquise : $C_n=C_0(1+t\times n)$.`,
 s:R`Exemple : 20 000 € à 0,5 % par mois pendant 3 mois. Intérêt = 20 000 × 0,005 × 3 = 300 €. Tu récupères 20 300 €.`,f:1},
{t:"Même unité pour le taux et la durée",x:R`La durée et le taux doivent être exprimés dans la même unité de temps. Cette règle vaut pour toutes les formules du chapitre.`,
 s:R`Si ton taux est mensuel, compte la durée en mois. Si ton taux est annuel, compte en années (3 mois = 0,25 an). Mélanger les deux, c'est comme additionner des euros et des dollars.`},
{t:"Intérêt composé (capitalisation)",x:R`À la fin de chaque période, les intérêts s'ajoutent au capital et rapportent à leur tour des intérêts les périodes suivantes. C'est le mode de calcul normal au-delà d'un an.`,
 s:R`Effet boule de neige : la 2e année, tu gagnes des intérêts sur ton capital ET sur les intérêts de la 1re année. Plus le temps passe, plus ça grossit vite.`},
{t:"Valeur acquise d'un capital (composé)",x:R`$C_n=C_0\times(1+t)^n$`,
 s:R`1 000 € à 10 % pendant 2 ans : 1 000 × 1,1 = 1 100 la 1re année, puis 1 100 × 1,1 = 1 210 la 2e. En une ligne : 1 000 × 1,1².`,f:1},
{t:"Valeur acquise d'une série de versements (1 à n)",x:R`Pour $n$ versements constants $C$ placés de la date 1 à la date $n$ : $V_n=C\times\dfrac{(1+t)^n-1}{t}$. Conditions : $n$ entier, flux également espacés, <b>dernier flux à la date du calcul</b>.`,
 s:R`Tu verses la même somme chaque année et tu veux savoir combien tu as à la fin. Le crochet fait le calcul d'un coup, à condition que ton dernier versement tombe le jour où tu fais le bilan.`,f:1},
{t:"Le correctif quand le dernier versement est plus tôt",x:R`Si le dernier versement intervient $k$ périodes avant la date du calcul, on multiplie le résultat par $(1+t)^k$. Cas typique : flux de 0 à $n-1$, valeur acquise en $n$ : $V_n=C\,\dfrac{(1+t)^n-1}{t}\,(1+t)$.`,
 s:R`Le crochet t'emmène jusqu'à la date du dernier versement. S'il reste encore 2 trimestres avant ta date de bilan, l'argent continue de rapporter : tu multiplies par (1 + t)² pour le faire « avancer » ces 2 trimestres.`},
{t:"Méthode en 2 comptages",x:R`1) Compter le nombre de flux → la puissance dans le crochet. 2) Compter les périodes entre le dernier flux et la date du calcul → la puissance du correctif.`,
 s:R`Dessine toujours une frise avec les dates. Compte les versements (puissance du crochet), puis compte les cases vides entre le dernier versement et la date demandée (puissance du correctif).`},
{t:"Taux proportionnel",x:R`En intérêt simple, on passe d'un taux annuel à un taux périodique par une simple division : $t_p=\dfrac{t_a}{p}$ ($p$ = nombre de périodes dans l'année ; 360 jours par convention).`,
 s:R`12 % par an en intérêt simple, c'est 1 % par mois. On divise, point.`,f:1},
{t:"Taux équivalent",x:R`En intérêt composé, le taux périodique doit donner le même résultat sur un an que le taux annuel : $t_p=(1+t_a)^{1/p}-1$ et $t_a=(1+t_p)^p-1$.`,
 s:R`Avec les intérêts composés, diviser par 12 donnerait trop : les intérêts mensuels se recomposent. Le taux équivalent est le taux mensuel qui, composé 12 fois, redonne exactement le taux annuel.`,f:1},
{t:"Proportionnel > équivalent",x:R`À cause de la composition des intérêts, le taux équivalent est toujours inférieur au taux proportionnel sur la même période.`,
 s:R`10 % par an : proportionnel trimestriel = 2,5 % ; équivalent trimestriel ≈ 2,41 %. L'équivalent est plus petit, car les intérêts des premiers trimestres rapportent déjà.`},
{t:"Pourquoi actualiser",x:R`On ne peut pas additionner des sommes reçues à des dates différentes. Actualiser, c'est ramener chaque somme à aujourd'hui pour pouvoir les comparer et les additionner.`,
 s:R`100 € dans 1 an + 100 € dans 5 ans ≠ 200 € aujourd'hui. On convertit d'abord chaque somme en « euros d'aujourd'hui », comme on convertirait des devises, puis on additionne.`},
{t:"Valeur actuelle d'un capital",x:R`Intérêt simple : $C_0=\dfrac{C_n}{1+t\times n}$. Intérêt composé : $C_0=C_n(1+t)^{-n}$.`,
 s:R`C'est le calcul de la valeur acquise à l'envers. Question à se poser : « combien dois-je placer aujourd'hui pour avoir $C_n$ plus tard ? »`,f:1},
{t:"Pourquoi la valeur actuelle est plus petite",x:R`La valeur actuelle est toujours inférieure à la valeur future. L'écart est ce qu'on accepte de perdre pour toucher l'argent tout de suite, sans risque de défaut et avec plus de liquidité.`,
 s:R`Recevoir l'argent maintenant, c'est plus sûr et plus pratique. On accepte donc de recevoir un peu moins si c'est tout de suite.`},
{t:"Valeur actuelle d'une série de versements",x:R`Pour $n$ versements $C$ placés de 1 à $n$ : $V_0=C\times\dfrac{1-(1+t)^{-n}}{t}$. Si l'énoncé ne précise rien, on suppose les flux placés de 1 à $n$.`,
 s:R`Un prêt immobilier en est un exemple : la banque te prête aujourd'hui une somme égale à toutes tes mensualités futures ramenées à aujourd'hui.`,f:1},
{t:"Rente perpétuelle constante",x:R`Si $n$ tend vers l'infini : $V_0=\dfrac{C}{t}$.`,
 s:R`Un revenu de 1 000 € par an pour toujours, avec un taux de 5 % : il vaut 1 000 / 0,05 = 20 000 € aujourd'hui. Les flux très lointains ne valent presque plus rien, c'est pour ça que l'infini donne un chiffre fini.`,f:1},
{t:"Rente perpétuelle croissante",x:R`Si les flux croissent au taux $g$ indéfiniment, avec $C_1$ le premier flux : $V_0=\dfrac{C_1}{t-g}$ (il faut $t>g$).`,
 s:R`Même idée, mais le revenu augmente un peu chaque année. On retire la croissance du taux. C'est exactement la formule de Gordon-Shapiro qu'on reverra pour les actions.`,f:1},
{t:"Valeur d'un actif",x:R`La valeur d'un actif est la somme maximale à payer aujourd'hui pour obtenir la rentabilité souhaitée, compte tenu des revenus attendus : $V=\sum FT_t(1+Tr)^{-t}$.`,
 s:R`Un actif vaut ce qu'il te rapportera dans le futur, ramené à aujourd'hui. Si tu le paies plus cher que ça, tu gagneras moins que prévu.`,f:1},
{t:"Ce qui fait la valeur d'un actif",x:R`Deux éléments : les flux de trésorerie qu'il génère et le taux de rentabilité exigé (taux sans risque + prime de risque).`,
 s:R`Plus un actif rapporte, plus il vaut cher. Plus il est risqué, plus on exige un taux élevé, donc moins il vaut cher.`},
{t:"Taux de rentabilité sur un an",x:R`$Tr=\dfrac{C_n-C_0}{C_0}$ où $C_n$ inclut les revenus perçus. Sur moins d'un an, le taux obtenu est périodique et doit être annualisé (× 12 pour des mois, × 360 pour des jours).`,
 s:R`Tu achètes 100, tu revends 108 un an après : 8 % de rentabilité. Si c'était en 6 mois, 8 % sur 6 mois, ça fait environ 16 % par an : on annualise pour pouvoir comparer.`,f:1},
{t:"Taux de rentabilité actuariel",x:R`Sur plus d'un an, c'est le taux qui rend égaux le prix payé et la somme des flux actualisés : $\text{Prix}=\sum FT_t(1+Tr)^{-t}$.`,
 s:R`On cherche le taux « caché » qui fait coller le prix payé aujourd'hui avec tout ce que l'actif te rapporte ensuite. Sans calculatrice, on te demandera surtout de poser cette égalité.`,f:1},
{t:"Valeur et taux varient en sens inverse",x:R`Pour un actif à revenus fixes, si le taux exigé augmente, la valeur baisse (et inversement).`,
 s:R`Les revenus ne bougent pas. Pour gagner plus en pourcentage, il faut donc payer moins cher au départ. C'est la clé du risque de taux des obligations (chapitre 2).`}
],
flash:[
["Capitaliser ou actualiser : lequel va vers le futur ?","Capitaliser (calcul de la valeur acquise)."],
["Formule de la valeur acquise en intérêt simple ?",R`$C_n=C_0(1+t\times n)$`],
["Formule de la valeur acquise en intérêt composé ?","$C_n=C_0(1+t)^n$"],
["Jusqu'à quelle durée utilise-t-on l'intérêt simple ?","1 an maximum, intérêt payé en une fois."],
["Valeur acquise de n versements C (1 à n) ?",R`$V_n=C\dfrac{(1+t)^n-1}{t}$`],
["Valeur actuelle de n versements C (1 à n) ?",R`$V_0=C\dfrac{1-(1+t)^{-n}}{t}$`],
["Que vaut une rente perpétuelle constante ?","$V_0=C/t$"],
["Que vaut une rente perpétuelle croissante ?","$V_0=C_1/(t-g)$, avec $t>g$"],
["Taux équivalent trimestriel à partir de 8 % annuel ?","$(1,08)^{1/4}-1$"],
["Taux proportionnel mensuel à partir de 12 % annuel ?","12 % / 12 = 1 %"],
["Le taux équivalent est-il plus grand ou plus petit que le proportionnel ?","Toujours plus petit."],
["Quand ajoute-t-on un correctif (1 + t)^k ?","Quand le dernier versement tombe k périodes avant la date du calcul."],
["Sans précision, où sont placés les flux d'une série ?","De 1 à n."],
["Rentabilité sur 7 mois : que faut-il faire ?","L'annualiser : × 12/7."],
["Taux exigé en hausse : que fait la valeur d'un actif à revenus fixes ?","Elle baisse."],
["Règle des 72 ?","Temps de doublement ≈ 72 / taux en %. Taux pour doubler en n ans ≈ 72 / n."]
],
qcm:[
{q:"Un placement de 8 mois se calcule normalement :",o:["En intérêts simples","En intérêts composés","Au choix","Avec un taux équivalent"],a:0,e:"Durée inférieure à un an et intérêt payé en une fois : intérêts simples."},
{q:R`$10\,000\times(1+0{,}03/4\times 8)$ pour 8 trimestres à 3 % par an. L'erreur ?`,o:["Aucune","8 trimestres = 2 ans : il faut des intérêts composés","Il faut diviser par 12","Il faut multiplier par 4"],a:1,e:R`Au-delà d'un an, on capitalise : $10\,000\times(1{,}03)^{2}$. C'est exactement l'erreur à repérer dans l'examen 2026.`},
{q:"Le taux trimestriel équivalent à 8 % par an est :",o:["2 %","$(1{,}08)^{1/4}-1$","$(1{,}02)^4-1$","8 % / 3"],a:1,e:"Équivalent = racine p-ième de (1 + taux annuel), moins 1."},
{q:"Comparé au taux proportionnel, le taux équivalent est :",o:["Plus grand","Égal","Plus petit","Ça dépend du capital"],a:2,e:"Les intérêts se recomposent en cours d'année : il faut un taux périodique plus faible."},
{q:R`Le crochet $\frac{(1+t)^n-1}{t}$ donne la valeur à quelle date ?`,o:["À la date du premier versement","À la date du dernier versement","Une période après le dernier","Aujourd'hui"],a:1,e:"D'où le correctif si la date du calcul est plus tardive."},
{q:"5 versements trimestriels, le dernier tombe 2 trimestres avant la date du calcul. Le correctif est :",o:["$(1+t)^5$","$(1+t)^2$","$(1+t)^{-2}$","Aucun"],a:1,e:"On fait « avancer » la somme de 2 périodes."},
{q:"Quelqu'un place 20 000 € puis 5 × 3 000 € et annonce une valeur acquise de 35 000 €. Que dire ?",o:["C'est juste","C'est impossible : c'est la simple somme des versements","C'est trop élevé","On ne peut rien dire"],a:1,e:"Avec un taux positif, la valeur acquise dépasse forcément la somme des versements."},
{q:"Valeur actuelle de 1 000 € par an pour toujours au taux de 4 % :",o:["4 000 €","25 000 €","1 040 €","Infinie"],a:1,e:R`$1\,000/0{,}04=25\,000$.`},
{q:"Une rente perpétuelle croissante n'a de sens que si :",o:["$t>g$","$g>t$","$g=0$","$t=g$"],a:0,e:"Sinon le dénominateur est nul ou négatif."},
{q:"Tu détiens un actif 7 mois et gagnes 4 000 € sur 40 000 €. La rentabilité annuelle se pose :",o:[R`$\frac{4\,000}{40\,000}$`,R`$\frac{4\,000}{40\,000}\times\frac{12}{7}$`,R`$\frac{4\,000}{40\,000}\times 7\times 12$`,R`$\frac{4\,000}{7}\times 12$`],a:1,e:"On annualise en multipliant par 12/7 (erreur classique de l'examen 2026 : ×12 au lieu de ×12/7)."},
{q:"Le taux de rentabilité exigé d'un actif comprend :",o:["Le taux sans risque seulement","Une prime de risque seulement","Le taux sans risque + une prime de risque","Le taux d'inflation"],a:2,e:"Le temps est rémunéré par le taux sans risque, le risque par la prime."},
{q:"Le taux exigé sur une obligation à taux fixe monte. Sa valeur :",o:["Monte","Baisse","Ne bouge pas","Dépend du coupon"],a:1,e:"Revenus fixes : pour une rentabilité plus forte, il faut un prix plus bas."},
{q:"Taux pour doubler un capital en 10 ans (posé) :",o:["$2^{1/10}-1$","$2/10$","$(1{,}1)^{10}$",R`$10\sqrt2$`],a:0,e:"$(1+t)^{10}=2$. La règle des 72 donne ≈ 7,2 %."},
{q:"Sans précision de l'énoncé, n flux constants sont placés :",o:["De 0 à n − 1","De 1 à n","Au milieu de chaque période","À la fin seulement"],a:1,e:"Convention du cours."}
],
exos:[
{n:"Découverte",t:"Doubler son capital",e:R`Pose le calcul du taux d'intérêt annuel qui permet de doubler un capital en 10 ans, puis donne une estimation rapide sans calculatrice.`,
 c:R`$C(1+t)^{10}=2C \Rightarrow (1+t)^{10}=2 \Rightarrow t=2^{1/10}-1$.<br>Estimation : règle des 72 → $72/10\approx 7{,}2\,\%$.`},
{n:"Découverte",t:"Le bon taux pour le bon calcul",e:R`Un placement rapporte 6 % par an. Donne le taux mensuel à utiliser : (a) pour un placement de 4 mois en intérêts simples ; (b) pour un placement de 3 ans capitalisé chaque mois.`,
 c:R`(a) Taux proportionnel : $6\,\%/12=0{,}5\,\%$.<br>(b) Taux équivalent : $(1{,}06)^{1/12}-1$ (un peu moins de 0,5 %).`},
{n:"Entraînement",t:"Valeur d'un actif Alpha",e:R`Au 31/12/N, pose le calcul de la valeur d'un actif qui rapporte 41 181 € par an du 31/03/N+2 au 31/03/N+4 inclus. Les actifs comparables rapportent 10 %.`,
 c:R`Trois flux : dans 1,25 an, 2,25 ans et 3,25 ans.<br>$V=41\,181\times1{,}1^{-1{,}25}+41\,181\times1{,}1^{-2{,}25}+41\,181\times1{,}1^{-3{,}25}$<br>ou $V=41\,181\times\dfrac{1-1{,}1^{-3}}{0{,}1}\times1{,}1^{-0{,}25}$ : le crochet ramène au 31/03/N+1 (une période avant le 1er flux), puis on recule encore de 3 mois.`},
{n:"Entraînement",t:"Versements trimestriels",e:R`Un compte rapporte 0,75 % par trimestre (capitalisation trimestrielle). On place 20 000 € le 31/12/N, puis 3 000 € par trimestre du 30/06/N+1 au 30/06/N+2 inclus.<br>(a) On t'annonce 35 000 € au 31/12/N+2. Pourquoi est-ce forcément faux ?<br>(b) Pose le calcul de la valeur acquise au 31/12/N+2.`,
 c:R`(a) 35 000 € = 20 000 + 5 × 3 000 : c'est la simple somme des versements. Avec un taux positif, la valeur acquise est forcément supérieure.<br>(b) Frise : 20 000 € en 0, cinq versements de la date 2 à la date 6, calcul en 8.<br>$20\,000\times1{,}0075^{8}+3\,000\times\dfrac{1{,}0075^{5}-1}{0{,}0075}\times1{,}0075^{2}$<br>Le correctif $1{,}0075^2$ vient des 2 trimestres entre le dernier versement (30/06/N+2) et le 31/12/N+2.`},
{n:"Type examen",t:"Trouve les erreurs (examen 2026)",e:R`Taux annuel 3 %. On a posé :<br>① valeur acquise de 10 000 € sur 2 ans : $10\,000\times(1+\frac{0{,}03}{4}\times8)$<br>② valeur acquise de semestrialités de 5 000 € pendant 3,5 ans : $5\,000\times\dfrac{1{,}0074^{3{,}5}-1}{0{,}0074}$ avec $0{,}0074=(1{,}03)^{0{,}25}-1$<br>③ rentabilité annuelle d'un actif détenu 7 mois : $\dfrac{4\,000}{40\,000}\times12$<br>Explique les erreurs sans refaire le calcul.`,
 c:R`① Durée de 2 ans : il faut des <b>intérêts composés</b>, pas un calcul simple avec un taux proportionnel.<br>② Des <b>semestrialités</b> exigent un taux <b>semestriel</b> équivalent $(1{,}03)^{0{,}5}-1$ (pas trimestriel), et la puissance doit être le <b>nombre de versements</b> : 7 semestres, pas 3,5.<br>③ Sur 7 mois, on annualise par <b>× 12/7</b>, pas × 12.`},
{n:"Type examen",t:"Valeur et taux exigé",e:R`Un actif verse 500 € par an pendant 4 ans puis 10 000 € avec le dernier flux. Le taux exigé passe de 4 % à 5 %. Sans calculer, dis dans quel sens bouge sa valeur et pose les deux calculs.`,
 c:R`Revenus fixes : taux exigé ↑ ⇒ valeur ↓.<br>$V_{4\%}=500\,\dfrac{1-1{,}04^{-4}}{0{,}04}+10\,000\times1{,}04^{-4}$<br>$V_{5\%}=500\,\dfrac{1-1{,}05^{-4}}{0{,}05}+10\,000\times1{,}05^{-4}$ (plus petit).`}
]};})();
(function(){const R=String.raw;SMM.chap["fin-1"].mini=[
{g:"Le temps et l'intérêt simple",items:[
{n:"Pourquoi le temps a une valeur",q:R`On te propose 1 000 € aujourd'hui ou 1 000 € dans 2 ans. Que choisis-tu et pourquoi, en une phrase ?`,r:R`Aujourd'hui : on peut placer la somme et toucher des intérêts (et on évite le risque de ne pas être payé). 1 000 € futurs valent moins que 1 000 € présents.`},
{n:"Intérêt simple : quand l'utiliser",q:R`Placement de 9 mois, intérêt versé à l'échéance : simple ou composé ? Et pour 18 mois ?`,r:R`9 mois : intérêt simple (≤ 1 an, versé en une fois). 18 mois : intérêt composé.`},
{n:"Intérêt simple : les formules",q:R`Pose l'intérêt produit par 12 000 € placés 5 mois à 0,4 % par mois.`,r:R`$i=12\,000\times0{,}004\times5$ (= 240 €).`},
{n:"Intérêt simple : les formules",q:R`Pose la valeur acquise de 8 000 € placés 3 mois au taux annuel de 2 %.`,r:R`$C_n=8\,000\times(1+0{,}02\times\frac{3}{12})$ : la durée est convertie en années car le taux est annuel.`},
{n:"Même unité pour le taux et la durée",q:R`On a écrit $5\,000\times(1+0{,}03\times6)$ pour 6 mois au taux annuel de 3 %. Où est l'erreur ?`,r:R`Taux annuel mais durée en mois : il faut $0{,}03\times\frac{6}{12}$ (ou un taux mensuel de 0,25 % × 6).`}]},
{g:"Intérêt composé et séries de versements",items:[
{n:"Valeur acquise d'un capital (composé)",q:R`Pose la valeur acquise de 15 000 € placés 4 ans à 2,5 % par an.`,r:R`$15\,000\times1{,}025^{4}$`},
{n:"Intérêt composé (capitalisation)",q:R`Sur 3 ans à 5 %, la valeur acquise de 100 € est-elle plus grande en intérêts simples ou composés ?`,r:R`Composés : $100\times1{,}05^3$ > $100\times(1+0{,}05\times3)$, car les intérêts produisent des intérêts.`},
{n:"Valeur acquise d'une série de versements (1 à n)",q:R`2 000 € versés à la fin de chaque année pendant 6 ans, à 3 %. Pose la valeur acquise le jour du dernier versement.`,r:R`$2\,000\times\dfrac{1{,}03^{6}-1}{0{,}03}$`},
{n:"Le correctif quand le dernier versement est plus tôt",q:R`Même série, mais on veut la valeur acquise 2 ans après le dernier versement. Que change-t-on ?`,r:R`On multiplie par le correctif $1{,}03^{2}$ : $2\,000\times\dfrac{1{,}03^{6}-1}{0{,}03}\times1{,}03^{2}$.`},
{n:"Méthode en 2 comptages",q:R`4 versements mensuels du 31/01 au 30/04, calcul au 31/07, taux mensuel $t$. Donne la puissance du crochet et celle du correctif.`,r:R`Crochet : 4 (nombre de versements). Correctif : 3 (mai, juin, juillet entre le 30/04 et le 31/07) ⇒ $(1+t)^3$.`}]},
{g:"Taux proportionnel et taux équivalent",items:[
{n:"Taux proportionnel",q:R`Taux annuel 9 %, placement de 4 mois en intérêt simple. Quel taux mensuel ?`,r:R`$9\,\%/12=0{,}75\,\%$ par mois.`},
{n:"Taux équivalent",q:R`Pose le taux semestriel équivalent à 4 % par an.`,r:R`$(1{,}04)^{1/2}-1$`},
{n:"Taux équivalent",q:R`Un compte rapporte 0,5 % par mois, capitalisés. Pose le taux annuel équivalent.`,r:R`$(1{,}005)^{12}-1$ (un peu plus de 6 %).`},
{n:"Proportionnel > équivalent",q:R`Sans calcul : le taux trimestriel équivalent à 8 % est-il au-dessus ou en dessous de 2 % ?`,r:R`En dessous : le taux équivalent est toujours inférieur au proportionnel.`}]},
{g:"Actualisation et rentes",items:[
{n:"Valeur actuelle d'un capital",q:R`Pose ce qu'il faut placer aujourd'hui à 3 % pour avoir 10 000 € dans 5 ans.`,r:R`$10\,000\times1{,}03^{-5}$`},
{n:"Valeur actuelle d'un capital",q:R`Pose la valeur actuelle de 5 000 € reçus dans 4 mois, taux annuel 6 %, intérêt simple.`,r:R`$\dfrac{5\,000}{1+0{,}06\times\frac{4}{12}}$`},
{n:"Valeur actuelle d'une série de versements",q:R`Un prêt est remboursé par 10 annuités de 1 200 € (la 1re dans un an), taux 4 %. Pose le montant emprunté.`,r:R`$1\,200\times\dfrac{1-1{,}04^{-10}}{0{,}04}$`},
{n:"Rente perpétuelle constante",q:R`Un loyer de 6 000 € par an pour toujours, taux 3 %. Combien vaut-il ?`,r:R`$6\,000/0{,}03=200\,000$ €.`},
{n:"Rente perpétuelle croissante",q:R`Premier flux 500 € dans un an, croissance 2 % par an pour toujours, taux 7 %. Pose la valeur.`,r:R`$\dfrac{500}{0{,}07-0{,}02}$ (= 10 000 €).`}]},
{g:"Valeur et rentabilité d'un actif",items:[
{n:"Valeur d'un actif",q:R`Un actif rapporte 300 € dans 1 an et 5 300 € dans 2 ans. Rentabilité exigée 6 %. Pose sa valeur.`,r:R`$300\times1{,}06^{-1}+5\,300\times1{,}06^{-2}$`},
{n:"Taux de rentabilité sur un an",q:R`Achat 50 €, dividende 2 €, revente 53 € un an plus tard. Pose la rentabilité.`,r:R`$\dfrac{(53+2)-50}{50}$ (= 10 %).`},
{n:"Taux de rentabilité sur un an",q:R`Gain de 300 € en 3 mois sur 10 000 €. Pose la rentabilité annuelle.`,r:R`$\dfrac{300}{10\,000}\times\dfrac{12}{3}$ (= 12 %).`},
{n:"Taux de rentabilité actuariel",q:R`Prix 950 €, flux 50 € dans 1 an et 1 050 € dans 2 ans. Pose l'équation du taux actuariel.`,r:R`$950=50(1+Tr)^{-1}+1\,050(1+Tr)^{-2}$`},
{n:"Valeur et taux varient en sens inverse",q:R`Le taux exigé passe de 3 % à 2 %. La valeur d'un actif à revenus fixes monte ou baisse ?`,r:R`Elle monte.`}]}
];})();
