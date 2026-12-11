(function(){const R=String.raw;window.SMM=window.SMM||{};SMM.chap=SMM.chap||{};
SMM.chap["fin-3"]={
ue:"finance",titre:"La valeur, la performance et les risques d'une action",source:"Cours 1 · chapitre 3",
but:"Savoir ce que vaut une action, mesurer ce qu'elle rapporte (rendement, rentabilité) et le risque qu'elle fait courir (écart-type, bêta), puis relier risque et rentabilité attendue avec le Medaf.",
examen:"Gros morceau du Dossier 1. En 2026 : taux de rendement, donnée manquante dans un écart-type, comparaison de bêtas, conclusions erronées d'un investisseur, ETF et risque réduit, niveau d'indice pour 10 % de rentabilité, calcul et commentaire d'un bêta.",
fiche:[
{h:"Les chiffres de base d'une action",b:R`<table><tr><th>Indicateur</th><th>Formule</th></tr>
<tr><td>Capitalisation boursière</td><td>cours × nombre d'actions</td></tr>
<tr><td>Prix d'émission</td><td>valeur nominale + prime d'émission</td></tr>
<tr><td>BNPA</td><td>bénéfice net / nombre d'actions</td></tr>
<tr><td>DPA</td><td>dividende total / nombre d'actions</td></tr>
<tr><td>Taux de distribution</td><td>dividendes / bénéfice</td></tr>
<tr><td>Flottant</td><td>part du capital réellement échangée en Bourse</td></tr></table>
<p>Valeur nominale (fixée dans les statuts) ≠ prix d'émission (payé à l'augmentation de capital) ≠ cours (fixé chaque jour par le marché).</p>`},
{h:"Valeur : le modèle de Gordon-Shapiro",b:R`<p>Une action vaut ses dividendes futurs actualisés au taux exigé par l'actionnaire. Avec des dividendes qui croissent au taux $g$ pour toujours :</p>
<p class="f">$V_0=\dfrac{DPA_1}{R_{cp}-g}$ avec $R_{cp}>g$ et $DPA_1$ = <b>prochain</b> dividende.</p>`},
{h:"Performance : rendement ou rentabilité ?",b:R`<table><tr><th></th><th>Formule</th><th>Ce que ça mesure</th></tr>
<tr><td>Taux de rendement</td><td>$\dfrac{DPA}{\text{cours}}$</td><td>le dividende seul</td></tr>
<tr><td>Taux de rentabilité</td><td>$\dfrac{DPA+(P_1-P_0)}{P_0}$</td><td>dividende + plus ou moins-value</td></tr>
<tr><td>Rentabilité moyenne</td><td>$\bar R=\frac{1}{n}\sum R_i$</td><td>moyenne arithmétique des rentabilités annuelles</td></tr>
<tr><td>Portefeuille de 2 actions</td><td>$R_P=x_A R_A+x_B R_B$</td><td>moyenne pondérée par les poids investis</td></tr></table>`},
{h:"Risque total, risque de marché, risque spécifique",b:R`<p class="f">$\sigma^2=\dfrac{1}{n-1}\sum (R_i-\bar R)^2$ · $\sigma=\sqrt{\sigma^2}$ · coefficient de variation $=\sigma/\bar R$ · Sharpe $=\dfrac{\bar R-R_0}{\sigma}$</p>
<table><tr><th>Risque</th><th>Origine</th><th>Diversifiable ?</th><th>Rémunéré ?</th></tr>
<tr><td>De marché (systématique)</td><td>conjoncture, taux, crises : touche toutes les actions</td><td>non</td><td>oui, via le bêta</td></tr>
<tr><td>Spécifique</td><td>propre à l'entreprise (grève, procès, produit raté)</td><td>oui</td><td>non</td></tr></table>
<p>Un ETF qui réplique un indice élimine le risque spécifique : il ne reste que le risque de marché (bêta = 1).</p>`},
{h:"Bêta et Medaf",b:R`<p class="f">$\beta_{cp}=\dfrac{\text{Cov}(R_A,R_M)}{\sigma^2(R_M)}$ · $R_{cp}=R_0+\beta_{cp}\,(R_M-R_0)$</p>
<table><tr><th>Bêta</th><th>Lecture</th></tr><tr><td>&lt; 1</td><td>action défensive, amplifie moins le marché</td></tr><tr><td>= 1</td><td>suit le marché</td></tr><tr><td>&gt; 1</td><td>action offensive, amplifie le marché</td></tr></table>
<p>Le bêta dépend du risque d'exploitation (levier d'exploitation, levier d'activité) et du risque financier (endettement). Alpha de Jensen = rentabilité réelle − rentabilité Medaf : positif ⇒ action sous-évaluée.</p>
<p>Au-delà du Medaf : le <b>MEA (APT)</b> de Ross et Roll utilise plusieurs facteurs communs ; <b>Fama et French</b> ajoutent la taille et le ratio valeur comptable / capitalisation (modèle à 3 facteurs).</p>`}
],
pieges:[
"Rendement (dividende seul) ≠ rentabilité (dividende + plus-value).",
"Gordon-Shapiro prend le dividende de l'année SUIVANTE, pas le dernier versé.",
"La variance d'un échantillon se divise par n − 1, pas par n.",
"Le risque spécifique n'est pas rémunéré : seul le risque de marché (bêta) l'est.",
"Un ETF ne supprime pas le risque de marché, seulement le risque spécifique.",
"Pour comparer deux bêtas, il faut connaître risque d'exploitation ET endettement : un seul critère ne suffit pas.",
"Medaf : la prime de risque du marché est $R_M-R_0$ ; si l'énoncé donne directement « prime de risque du marché », ne retranche pas $R_0$ une seconde fois."
],
notions:[
{t:"Valeur nominale, prix d'émission, cours",x:R`La valeur nominale est fixée dans les statuts. Le prix d'émission (nominal + prime d'émission) est payé lors d'une augmentation de capital. Le cours est fixé chaque jour par l'offre et la demande.`,
 s:R`Trois prix pour une même action : celui écrit sur les papiers de l'entreprise (nominal), celui payé quand l'entreprise crée de nouvelles actions (émission), et celui de la Bourse aujourd'hui (cours). Seul le cours bouge tous les jours.`},
{t:"Capitalisation boursière",x:R`Cours × nombre d'actions composant le capital : c'est la valeur de marché des capitaux propres d'une société cotée.`,
 s:R`Si une action vaut 50 € et qu'il y en a 1 million, la Bourse estime l'entreprise à 50 millions pour ses actionnaires.`,f:1},
{t:"Marché primaire et secondaire, flottant",x:R`Les actions sont émises sur le marché primaire puis échangées sur le marché secondaire. Le flottant est la part du capital réellement disponible à l'échange.`,
 s:R`Si la famille fondatrice garde 70 % des actions et ne les vend jamais, seules 30 % circulent en Bourse : c'est le flottant.`},
{t:"BNPA, DPA, taux de distribution",x:R`BNPA = bénéfice net / nombre d'actions. DPA = dividendes / nombre d'actions. Taux de distribution = dividendes / bénéfice.`,
 s:R`Bénéfice de 10 M€, 1 M d'actions : chaque action « gagne » 10 €. Si l'entreprise en verse 4 € en dividende, elle distribue 40 % de son bénéfice et garde le reste.`,f:1},
{t:"Gordon-Shapiro",x:R`Une action vaut la somme de ses dividendes futurs actualisés. Si le dividende croît à taux constant $g$ : $V_0=\dfrac{DPA_1}{R_{cp}-g}$, avec $DPA_1$ le prochain dividende.`,
 s:R`C'est la rente perpétuelle croissante du chapitre 1 appliquée aux dividendes. Dividende prochain 2 €, croissance 3 %, exigence 8 % : $2/(0{,}08-0{,}03)=40$ €.`,f:1},
{t:"Taux de rendement",x:R`$\dfrac{DPA}{\text{cours}}$ : ce que rapporte le dividende seul, en % du prix.`,
 s:R`Action à 40 €, dividende 2 € : 5 % de rendement. On ne regarde pas si le cours a monté ou baissé.`,f:1},
{t:"Taux de rentabilité",x:R`$\dfrac{DPA+(P_n-P_{n-1})}{P_{n-1}}$ : dividende ET variation du cours.`,
 s:R`Achetée 40 €, revendue 42 € un an après, avec 2 € de dividende : tu as gagné 4 € sur 40, soit 10 %.`,f:1},
{t:"Rentabilité moyenne",x:R`Moyenne arithmétique des rentabilités annuelles : $\bar R=\frac1n\sum R_i$. Sur plusieurs années, on peut aussi calculer une rentabilité actuarielle (le taux qui égalise prix payé et flux reçus).`,
 s:R`+10 %, +4 %, −2 % sur trois ans : en moyenne +4 % par an.`},
{t:"Gestion passive, gestion active",x:R`La gestion passive réplique un indice (ETF, bêta = 1). La gestion active cherche à battre l'indice en choisissant les titres.`,
 s:R`Passif : tu achètes « tout le CAC 40 » d'un coup et tu suis le marché. Actif : tu essaies de choisir les meilleures actions pour faire mieux que lui.`},
{t:"Rentabilité d'un portefeuille",x:R`$R_P=x_A R_A+x_B R_B$ où $x$ = part de chaque titre dans le portefeuille.`,
 s:R`60 % dans une action qui rapporte 10 %, 40 % dans une qui rapporte 5 % : $0{,}6\times10+0{,}4\times5=8$ %.`,f:1},
{t:"Indices boursiers",x:R`Un indice mesure l'évolution d'un panier d'actions (CAC 40, SBF 120…). Il sert de référence pour la rentabilité du marché $R_M$.`,
 s:R`Le CAC 40, c'est la « moyenne pondérée » des 40 plus grosses entreprises françaises. Quand on parle de « rentabilité du marché », on parle souvent de lui.`},
{t:"Variance et écart-type",x:R`$\sigma^2=\dfrac{1}{n-1}\sum (R_i-\bar R)^2$ et $\sigma=\sqrt{\sigma^2}$. L'écart-type mesure le risque total : la dispersion des rentabilités autour de leur moyenne.`,
 s:R`Une action qui fait +5 % chaque année ne surprend jamais : écart-type nul. Une qui fait +40 % puis −30 % est imprévisible : écart-type élevé, donc risquée.`,f:1},
{t:"Coefficient de variation et ratio de Sharpe",x:R`Coefficient de variation = $\sigma/\bar R$ (risque par point de rentabilité). Sharpe = $(\bar R-R_0)/\sigma$ (rentabilité au-delà du sans risque par unité de risque).`,
 s:R`Deux façons de comparer des actions qui n'ont pas le même risque. Sharpe élevé = bonne récompense pour le risque pris.`,f:1},
{t:"Risque de marché (systématique)",x:R`Lié à l'environnement général (conjoncture, taux, crises) : il touche toutes les actions et ne peut pas être supprimé par la diversification. C'est le seul risque rémunéré.`,
 s:R`Quand toute l'économie tousse, toutes les actions baissent un peu. Avoir 50 actions ne te protège pas de ça.`},
{t:"Risque spécifique",x:R`Propre à l'entreprise (grève, procès, échec d'un produit). Il disparaît quand on diversifie : les mauvaises nouvelles d'une entreprise sont compensées par les bonnes d'une autre. Il n'est pas rémunéré.`,
 s:R`Si tu as une seule action et qu'elle rate son produit, tu perds gros. Avec 40 actions, ce raté pèse peu. Comme il suffit de diversifier pour l'éviter, personne ne te paie pour le supporter.`},
{t:"ETF et diversification",x:R`Un ETF réplique un indice : il élimine le risque spécifique et ne laisse que le risque de marché. Son bêta est égal à 1.`,
 s:R`Acheter un ETF CAC 40, c'est acheter un petit morceau des 40 entreprises d'un coup : tu gardes le risque du marché, pas celui d'une entreprise en particulier.`},
{t:"Coefficient bêta",x:R`$\beta_{cp}=\dfrac{\text{Cov}(R_A,R_M)}{\sigma^2(R_M)}$ : sensibilité de la rentabilité de l'action à celle du marché.`,
 s:R`Bêta de 1,5 : quand le marché fait +10 %, l'action fait en moyenne +15 % ; quand il fait −10 %, elle fait −15 %.`,f:1},
{t:"Lire un bêta",x:R`$\beta<1$ : action défensive. $\beta=1$ : suit le marché. $\beta>1$ : action offensive (agressive), plus risquée.`,
 s:R`Supermarché, électricité : on en a besoin même en crise ⇒ bêta faible. Luxe, automobile : on achète moins en crise ⇒ bêta fort.`},
{t:"Covariance et corrélation",x:R`$\text{Cov}=\frac{1}{n-1}\sum (R_{A,i}-\bar R_A)(R_{M,i}-\bar R_M)$. Le coefficient de corrélation $\rho=\dfrac{\text{Cov}}{\sigma_A\sigma_B}$ est compris entre −1 et 1.`,
 s:R`La covariance dit si deux actions montent et baissent ensemble. La corrélation fait pareil mais sur une échelle de −1 (toujours opposées) à +1 (toujours ensemble). Plus elle est faible, mieux on diversifie.`,f:1},
{t:"Ce qui fait le bêta",x:R`Le bêta des capitaux propres dépend du risque d'exploitation (levier d'exploitation : poids des charges fixes ; levier d'activité : sensibilité du résultat au chiffre d'affaires) et du risque financier (endettement).`,
 s:R`Beaucoup de charges fixes ou beaucoup de dettes = le résultat bouge fort au moindre changement de ventes = bêta élevé. Pour comparer deux bêtas, il faut regarder les deux à la fois.`},
{t:"Medaf",x:R`$R_{cp}=R_0+\beta_{cp}\,(R_M-R_0)$ : rentabilité exigée = taux sans risque + bêta × prime de risque du marché. C'est aussi le coût des capitaux propres.`,
 s:R`Sans risque, tu as $R_0$. Pour chaque unité de bêta, tu demandes en plus la prime du marché. Taux sans risque 2 %, prime du marché 5 %, bêta 1,2 : $2+1{,}2\times5=8$ %.`,f:1},
{t:"Sur ou sous-évaluée : l'alpha de Jensen",x:R`Alpha = rentabilité réelle − rentabilité attendue (Medaf). Alpha > 0 : l'action rapporte plus que ce que justifie son risque, elle est sous-évaluée. Alpha < 0 : surévaluée.`,
 s:R`Si une action rapporte 16 % alors que son risque ne justifie que 8 %, c'est une bonne affaire : elle est trop peu chère.`},
{t:"Limites du Medaf",x:R`Il repose sur des hypothèses fortes (marché parfait, investisseurs rationnels, une seule période) et un seul facteur de risque, le bêta, lui-même estimé sur le passé.`,
 s:R`Le Medaf est simple et utile, mais il suppose un monde idéal et explique tout avec un seul chiffre.`},
{t:"Modèles à plusieurs facteurs",x:R`Le MEA ou APT (Ross et Roll) explique la rentabilité par plusieurs facteurs communs. Fama et French ajoutent au marché la taille (petites capitalisations plus risquées) et le ratio valeur comptable / capitalisation : modèle à 3 facteurs.`,
 s:R`Un seul bêta ne suffit pas toujours. Les petites entreprises et celles dont la Bourse se méfie (cotées sous leur valeur comptable) rapportent en moyenne plus : ce sont des risques en plus.`}
],
flash:[
["Taux de rendement d'une action ?","DPA / cours."],
["Taux de rentabilité d'une action ?",R`$\frac{DPA+(P_1-P_0)}{P_0}$`],
["Formule de Gordon-Shapiro ?",R`$V_0=\frac{DPA_1}{R_{cp}-g}$`],
["Quel dividende dans Gordon-Shapiro ?","Le prochain (année N+1)."],
["Variance : diviser par n ou n − 1 ?","n − 1."],
["Formule du bêta ?",R`$\beta=\frac{Cov(R_A,R_M)}{\sigma^2(R_M)}$`],
["Formule du Medaf ?",R`$R_{cp}=R_0+\beta(R_M-R_0)$`],
["Quel risque est rémunéré ?","Le risque de marché (systématique)."],
["Quel risque supprime la diversification ?","Le risque spécifique."],
["Bêta d'un ETF indiciel ?","1."],
["Bêta < 1 ?","Action défensive."],
["Alpha de Jensen positif ?","Action sous-évaluée."],
["Ratio de Sharpe ?",R`$(\bar R-R_0)/\sigma$`],
["Fama et French : facteurs ajoutés ?","Taille et ratio valeur comptable / capitalisation."],
["Deux sources du bêta ?","Risque d'exploitation et risque financier (endettement)."]
],
qcm:[
{q:"Action à 50 €, dividende 2 €. Taux de rendement :",o:["2 %","4 %","25 %","On ne peut pas savoir"],a:1,e:R`$2/50=4\,\%$.`},
{q:"Achat 50 €, dividende 2 €, revente 53 €. Taux de rentabilité :",o:["4 %","6 %","10 %","3 %"],a:2,e:R`$(2+3)/50=10\,\%$.`},
{q:"Dans Gordon-Shapiro, on utilise :",o:["Le dernier dividende versé","Le prochain dividende","La moyenne des dividendes","Le BNPA"],a:1,e:"$DPA_1$, le dividende de l'année qui vient."},
{q:"Le risque supprimé par la diversification est :",o:["Le risque de marché","Le risque spécifique","Le risque de taux","Tous les risques"],a:1,e:"Le risque de marché reste."},
{q:"Un ETF CAC 40 permet de réduire :",o:["Le risque de marché","Le risque spécifique","Le bêta","Le risque de change"],a:1,e:"Il réplique l'indice : il ne reste que le risque de marché (bêta = 1)."},
{q:"Taux sans risque 2 %, prime de risque du marché 5 %, bêta 1,4. Coût des capitaux propres :",o:["7 %","9 %","8,4 %","4,8 %"],a:1,e:R`$2+1{,}4\times5=9\,\%$.`},
{q:"Un bêta de 0,6 caractérise une action :",o:["Offensive","Défensive","Sans risque","Surévaluée"],a:1,e:"Elle amplifie moins que le marché."},
{q:"Pour savoir laquelle de deux sociétés a le bêta le plus élevé, il faut connaître :",o:["Seulement leur endettement","Seulement leur activité","Leur risque d'exploitation ET leur endettement","Leur dividende"],a:2,e:"Question piège de l'examen 2026 : une seule information ne suffit pas."},
{q:"Rentabilité réelle 16 %, rentabilité Medaf 8 %. L'action est :",o:["Surévaluée","Sous-évaluée","Bien évaluée","Sans risque"],a:1,e:"Alpha de Jensen = +8 %."},
{q:"La variance d'un échantillon de 5 années se divise par :",o:["5","4","6","25"],a:1,e:"n − 1 = 4."},
{q:"Le seul risque rémunéré par le marché est :",o:["Le risque spécifique","Le risque de marché","Le risque total","Aucun"],a:1,e:"Via le bêta dans le Medaf."},
{q:"Le modèle de Fama et French ajoute au Medaf :",o:["Le taux d'inflation","La taille et le ratio valeur comptable / capitalisation","Les dividendes","Le flottant"],a:1,e:"Modèle à 3 facteurs."},
{q:"60 % dans A (10 %) et 40 % dans B (5 %). Rentabilité du portefeuille :",o:["7,5 %","8 %","6 %","15 %"],a:1,e:R`$0{,}6\times10+0{,}4\times5=8\,\%$.`},
{q:"Le coefficient de corrélation est compris entre :",o:["0 et 1","−1 et 1","0 et l'infini","−100 et 100"],a:1,e:"Normalisé entre −1 et 1."}
],
exos:[
{n:"Découverte",t:"Rendement ou rentabilité ?",e:R`Action achetée 80 € le 1er janvier, dividende 3,20 € en juin, cours de 76 € le 31 décembre. Pose le taux de rendement puis le taux de rentabilité.`,
 c:R`Rendement = $3{,}20/80$ (= 4 %).<br>Rentabilité = $\dfrac{3{,}20+(76-80)}{80}$ (= −1 %). Le dividende ne compense pas la baisse du cours.`},
{n:"Entraînement",t:"Valeur par Gordon-Shapiro",e:R`Dernier dividende versé : 1,50 €. Croissance attendue : 2 % par an. Rentabilité exigée : 7 %. Pose la valeur de l'action aujourd'hui.`,
 c:R`Prochain dividende : $1{,}50\times1{,}02$.<br>$V_0=\dfrac{1{,}50\times1{,}02}{0{,}07-0{,}02}$ (= 30,60 €). Piège : ne pas prendre 1,50 directement.`},
{n:"Entraînement",t:"Medaf et alpha de Jensen",e:R`Rentabilité effective du titre X : 16 %. Taux sans risque : 1 %. Prime de risque du marché : 3,5 %. Bêta : 2.<br>(a) Coût des capitaux propres selon le Medaf. (b) Alpha de Jensen et conclusion.`,
 c:R`(a) $1+2\times3{,}5=8\,\%$.<br>(b) Alpha = 16 − 8 = +8 % : le titre rapporte plus que son risque ne le justifie, il est <b>sous-évalué</b>.`},
{n:"Type examen",t:"Pourquoi on ne peut pas conclure (examen 2026)",e:R`S1 a un levier d'exploitation plus élevé que S2. S2 est beaucoup plus endettée que S1. Peut-on dire laquelle a le bêta des capitaux propres le plus élevé ?`,
 c:R`Non. Le bêta dépend du <b>risque d'exploitation</b> (ici plus fort pour S1) et du <b>risque financier</b> (ici plus fort pour S2). Les deux effets jouent en sens contraire : sans les chiffrer, on ne peut pas savoir lequel l'emporte.`},
{n:"Type examen",t:"ETF et niveau d'indice",e:R`Un investisseur achète un ETF CAC 40 quand l'indice vaut 7 500 points. L'ETF ne verse pas de dividende. (a) Quel risque l'ETF réduit-il ? (b) Pose le niveau que doit atteindre le CAC 40 dans un an pour une rentabilité de 10 %.`,
 c:R`(a) Le <b>risque spécifique</b> : l'ETF réplique un indice diversifié ; il ne reste que le risque de marché.<br>(b) $7\,500\times1{,}10$ (= 8 250 points).`},
{n:"Type examen",t:"Bêta à commenter",e:R`Covariance entre l'action S3 et le marché : 0,0060. Variance du marché : 0,0040. Pose le bêta et commente.`,
 c:R`$\beta=\dfrac{0{,}0060}{0{,}0040}=1{,}5$ : action <b>offensive</b>, elle amplifie les variations du marché de 50 % (à la hausse comme à la baisse). Elle est plus risquée que le marché, donc l'actionnaire exige une rentabilité plus forte.`},
{n:"Type examen",t:"Les erreurs de l'investisseur",e:R`Un investisseur affirme : « J'ai 30 actions différentes, donc je n'ai plus aucun risque » et « mon action a un écart-type élevé, elle me rapportera donc forcément beaucoup ». Explique ce qui est faux.`,
 c:R`① La diversification supprime le risque <b>spécifique</b>, pas le risque de <b>marché</b> : une crise fera baisser tout le portefeuille.<br>② Seul le risque de marché (bêta) est rémunéré. Un écart-type élevé peut venir surtout du risque spécifique, qui ne donne droit à aucune rentabilité supplémentaire ; et une rentabilité « attendue » n'est jamais garantie.`}
],
mini:[
{g:"Les chiffres d'une action",items:[
{n:"Capitalisation boursière",q:R`Cours 25 €, 4 millions d'actions. Capitalisation ?`,r:R`100 M€.`},
{n:"BNPA, DPA, taux de distribution",q:R`Bénéfice 12 M€, dividendes 3 M€, 2 M d'actions. BNPA, DPA, taux de distribution ?`,r:R`BNPA 6 €, DPA 1,50 €, taux de distribution 25 %.`},
{n:"Valeur nominale, prix d'émission, cours",q:R`Nominal 10 €, prime d'émission 35 €. Prix d'émission ?`,r:R`45 €.`},
{n:"Marché primaire et secondaire, flottant",q:R`Un fonds achète des actions déjà cotées à un autre fonds. Quel marché ?`,r:R`Secondaire.`}]},
{g:"Valeur et performance",items:[
{n:"Gordon-Shapiro",q:R`Prochain dividende 3 €, croissance 1 %, exigence 7 %. Valeur ?`,r:R`$3/(0{,}07-0{,}01)=50$ €.`},
{n:"Gordon-Shapiro",q:R`Dernier dividende 2 €, croissance 4 %, exigence 9 %. Pose la valeur.`,r:R`$\dfrac{2\times1{,}04}{0{,}09-0{,}04}$`},
{n:"Taux de rendement",q:R`Cours 120 €, dividende 4,80 €. Rendement ?`,r:R`4 %.`},
{n:"Taux de rentabilité",q:R`Achat 30 €, dividende 1 €, revente 32 €. Rentabilité ?`,r:R`$3/30=10$ %.`},
{n:"Rentabilité d'un portefeuille",q:R`25 % en A (12 %), 75 % en B (4 %). Rentabilité du portefeuille ?`,r:R`$0{,}25\times12+0{,}75\times4=6$ %.`}]},
{g:"Mesurer le risque",items:[
{n:"Variance et écart-type",q:R`Rentabilités : 4 %, 8 %, 6 %. Pose la variance (moyenne 6 %).`,r:R`$\dfrac{(4-6)^2+(8-6)^2+(6-6)^2}{3-1}=4$ (en %²), écart-type 2 %.`},
{n:"Coefficient de variation et ratio de Sharpe",q:R`$\bar R$ = 9 %, $R_0$ = 1 %, σ = 16 %. Sharpe ?`,r:R`$(9-1)/16=0{,}5$.`},
{n:"Risque spécifique",q:R`Un incendie détruit l'usine d'une entreprise. Risque de marché ou spécifique ?`,r:R`Spécifique.`},
{n:"Risque de marché (systématique)",q:R`La BCE relève fortement ses taux et toute la Bourse baisse. Quel risque ?`,r:R`Risque de marché.`},
{n:"ETF et diversification",q:R`Bêta d'un ETF qui réplique le CAC 40 ?`,r:R`1.`}]},
{g:"Bêta et Medaf",items:[
{n:"Coefficient bêta",q:R`Cov(A, M) = 0,003 ; variance du marché = 0,004. Bêta ?`,r:R`0,75.`},
{n:"Lire un bêta",q:R`Bêta 1,3 et le marché baisse de 10 %. Variation attendue de l'action ?`,r:R`−13 %.`},
{n:"Ce qui fait le bêta",q:R`Une entreprise s'endette beaucoup plus. Son bêta des capitaux propres monte ou baisse ?`,r:R`Il monte (risque financier plus fort).`},
{n:"Medaf",q:R`$R_0$ = 1,5 %, $R_M$ = 7,5 %, β = 0,8. Pose le coût des capitaux propres.`,r:R`$1{,}5+0{,}8\times(7{,}5-1{,}5)=6{,}3$ %.`},
{n:"Sur ou sous-évaluée : l'alpha de Jensen",q:R`Rentabilité réelle 5 %, Medaf 7 %. Conclusion ?`,r:R`Alpha −2 % : surévaluée.`},
{n:"Modèles à plusieurs facteurs",q:R`Selon Fama et French, une petite capitalisation exige-t-elle plus ou moins de rentabilité ?`,r:R`Plus : elle est plus risquée pour l'actionnaire.`}]}
]};})();
