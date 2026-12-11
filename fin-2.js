(function(){const R=String.raw;window.SMM=window.SMM||{};SMM.chap=SMM.chap||{};
SMM.chap["fin-2"]={
ue:"finance",titre:"La valeur, la performance et les risques d'une obligation",source:"Cours 1 · chapitre 2",
but:"Savoir lire une obligation (coupon, prix, remboursement), calculer sa valeur et son rendement, et expliquer les trois risques qu'elle fait courir : taux, défaut, liquidité.",
examen:"Gros morceau du Dossier 1. En 2026 : sensibilité, incohérences dans un texte d'émission, prix de remboursement, valeur après 3 ans avec une prime de risque, choix entre deux obligations, anomalie de la courbe des taux.",
fiche:[
{h:"La carte d'identité d'une obligation",b:R`<p>Acheter une obligation, c'est <b>prêter</b> à l'émetteur (entreprise, État, collectivité). On reçoit des <b>coupons</b> chaque année puis le <b>remboursement</b>. C'est un titre de <b>créance</b>, pas de propriété.</p>
<table><tr><th>Terme</th><th>Ce que c'est</th></tr>
<tr><td>Valeur nominale</td><td>base de calcul des coupons (souvent 1 000 € ou 100 %)</td></tr>
<tr><td>Prix d'émission</td><td>ce que paie le souscripteur à l'émission (peut être sous le pair)</td></tr>
<tr><td>Prix de remboursement</td><td>au pair (= nominal) ou au-dessus</td></tr>
<tr><td>Prime de remboursement</td><td>prix de remboursement − prix d'émission : un bonus de rendement</td></tr>
<tr><td>Coupon</td><td>$\text{Nominal}\times\text{taux nominal}$, fixe chaque année</td></tr>
<tr><td>In fine</td><td>tout est remboursé à la fin</td></tr>
<tr><td>Maturité</td><td>temps restant jusqu'au remboursement</td></tr></table>`},
{h:"Prix coté et coupon couru",b:R`<p>Les obligations sont cotées <b>en % du nominal</b> et <b>au pied du coupon</b> (sans les intérêts courus).</p>
<p class="f">$\text{Coupon couru}=\text{coupon annuel}\times\dfrac{\text{jours depuis le dernier coupon}}{365}$</p>
<p class="f">$\text{Prix total payé}=\text{prix au pied du coupon}+\text{coupon couru}$</p>
<p>Le coupon couru ne peut jamais dépasser le coupon annuel.</p>`},
{h:"Valeur et rendement",b:R`<p><b>Valeur</b> = coupons restants et remboursement actualisés au <b>taux de rendement du marché</b> (taux sans risque + prime de risque) :</p>
<p class="f">$V=C\,\dfrac{1-(1+Trm)^{-n}}{Trm}+Pr\,(1+Trm)^{-n}$</p>
<p><b>Trab</b> (taux de rendement actuariel brut) = le taux qui égalise le prix d'émission et les flux reçus :</p>
<p class="f">$Pe=C\,\dfrac{1-(1+Trab)^{-n}}{Trab}+Pr\,(1+Trab)^{-n}$</p>
<p>Émise et remboursée au pair ⇒ Trab = taux nominal. Le calcul suppose les coupons réinvestis au Trab.</p>`},
{h:"Les trois risques",b:R`<table><tr><th>Risque</th><th>D'où il vient</th><th>Mesure</th><th>Rémunéré ?</th></tr>
<tr><td>De taux</td><td>les taux du marché bougent ⇒ la valeur bouge en sens inverse</td><td>maturité, sensibilité</td><td>non</td></tr>
<tr><td>De défaut</td><td>l'émetteur ne peut plus payer</td><td>notation (AAA → D)</td><td>oui, prime de risque</td></tr>
<tr><td>De liquidité</td><td>difficile de vendre vite sans casser le prix</td><td>volumes échangés</td><td>oui, prime de risque</td></tr></table>
<p class="f">$\text{Taux de rendement attendu}=\text{taux sans risque}+\text{prime de risque (spread)}$</p>`},
{h:"Sensibilité et courbe des taux",b:R`<p class="f">$S=\dfrac{\Delta V/V}{\Delta Trm}=\dfrac{V_2-V_1}{V_1\,(T_2-T_1)}$ — toujours <b>négative</b>.</p>
<p>S = −4 : si les taux montent de 1 point, la valeur baisse d'environ 4 %. Plus la maturité est longue, plus la sensibilité est forte (en valeur absolue).</p>
<p><b>Courbe des taux</b> : rendement selon la maturité. Normalement <b>croissante</b> : plus on prête longtemps, plus le risque est grand, plus on exige de rendement. Une courbe qui descend avec la maturité est une <b>anomalie</b> (courbe inversée).</p>`}
],
pieges:[
"Prix coté ≠ prix payé : on ajoute le coupon couru.",
"Un coupon couru supérieur au coupon annuel est impossible : incohérence à repérer.",
"Trab = taux nominal seulement si émission ET remboursement au pair.",
"Une émission se fait sur le marché primaire, jamais « sur le marché secondaire ».",
"La sensibilité est négative ; une sensibilité positive est une erreur.",
"Le risque de taux n'est pas rémunéré ; seuls le défaut et l'illiquidité donnent une prime.",
"Celui qui garde l'obligation jusqu'au bout n'a pas de risque de taux (il est remboursé au prix prévu).",
"Investment grade = risque faible, pas nul."
],
notions:[
{t:"L'obligation, un prêt découpé en morceaux",x:R`L'émetteur emprunte à une multitude de prêteurs : la somme est divisée en titres de même valeur (souvent 1 000 €). Chaque titre est une créance, rémunérée par un coupon et remboursée à l'échéance.`,
 s:R`Une entreprise veut emprunter 10 millions. Plutôt qu'une seule banque, elle découpe l'emprunt en 10 000 « tickets » de 1 000 € que des investisseurs achètent. Chaque ticket rapporte des intérêts et sera remboursé.`},
{t:"Emprunt bancaire ou obligataire",x:R`L'emprunt bancaire se négocie avec une banque. L'emprunt obligataire s'adresse au marché et suppose une entreprise d'une certaine taille, mais permet de lever de gros montants auprès de nombreux prêteurs.`,
 s:R`Le prêt bancaire, c'est un seul prêteur. L'obligation, c'est des milliers de prêteurs anonymes, accessibles surtout aux grandes entreprises et aux États.`},
{t:"Marché primaire, marché secondaire",x:R`L'obligation est émise sur le <b>marché primaire</b> (l'émetteur reçoit l'argent). Elle s'échange ensuite sur le <b>marché secondaire</b>, où son prix dépend de l'offre et de la demande.`,
 s:R`Primaire = neuf, acheté directement à l'émetteur. Secondaire = occasion, revendu entre investisseurs. Dire qu'une obligation est « émise sur le marché secondaire » est une incohérence.`},
{t:"Valeur nominale et coupon",x:R`Le coupon annuel = valeur nominale × taux d'intérêt nominal. Avec un taux fixe, il est identique chaque année.`,
 s:R`Nominal 1 000 €, taux 3 % : tu touches 30 € par an, tous les ans, quoi qu'il arrive sur les marchés.`,f:1},
{t:"Prix d'émission, de remboursement et prime",x:R`Le prix d'émission peut être inférieur au nominal. Le remboursement se fait au pair ou au-dessus. La prime de remboursement (remboursement − émission) augmente le rendement.`,
 s:R`Tu paies 98 €, on te rend 100 € : les 2 € d'écart sont un bonus en plus des coupons. C'est une façon de rendre l'obligation plus attractive sans toucher au coupon.`},
{t:"Maturité",x:R`Durée restant à courir jusqu'au remboursement. À l'émission, elle est égale à la durée de vie de l'emprunt.`,
 s:R`Une obligation de 6 ans achetée 2 ans après son émission a une maturité de 4 ans : c'est le temps qu'il te reste avant d'être remboursé.`},
{t:"Coupon couru",x:R`L'obligation produit 1/365e d'intérêt par jour. Si on la vend entre deux coupons, l'acheteur rembourse au vendeur les intérêts accumulés : $\text{coupon couru}=\text{coupon}\times\dfrac{\text{jours}}{365}$.`,
 s:R`Si tu vends ton obligation 3 mois après le dernier coupon, ces 3 mois d'intérêts sont à toi. L'acheteur te les paie en plus du prix.`,f:1},
{t:"Cotation au pied du coupon",x:R`Le prix est coté en % du nominal et sans le coupon couru. Prix total = prix au pied du coupon + coupon couru.`,
 s:R`Le prix affiché à la Bourse est « hors intérêts » pour pouvoir comparer facilement. Pour savoir ce que tu paies vraiment, ajoute le coupon couru. Exemple : prix total 98 %, coupon couru 2 % ⇒ cours coté 96 %.`,f:1},
{t:"Valeur d'une obligation",x:R`Somme des coupons restants et du prix de remboursement, actualisés au taux de rendement du marché (Trm) d'obligations comparables.`,
 s:R`On ramène à aujourd'hui tout ce que l'obligation va encore te verser, avec le taux qu'offrent aujourd'hui des obligations du même genre. Ça donne son « juste prix ».`,f:1},
{t:"Obligations comparables",x:R`Deux obligations sont comparables si elles ont le même risque : même maturité, même notation (risque de défaut), même liquidité. Elles doivent alors offrir le même rendement (loi du prix unique).`,
 s:R`Comparable = même durée restante, même solidité de l'emprunteur, aussi facile à revendre. Si deux obligations identiques avaient des prix différents, tout le monde achèterait la moins chère et les prix se rejoindraient.`},
{t:"Taux de rendement actuariel brut (Trab)",x:R`Taux qui égalise le prix d'émission et la somme actualisée des coupons et du remboursement. « Actuariel » = intérêts composés ; « brut » = avant impôt.`,
 s:R`C'est le vrai rendement annuel de l'obligation si tu la gardes jusqu'au bout, en comptant les coupons ET la prime de remboursement.`,f:1},
{t:"Trab et taux nominal",x:R`Si l'obligation est émise et remboursée au pair, le Trab est égal au taux nominal. Avec une prime (émission sous le pair ou remboursement au-dessus), le Trab est supérieur au taux nominal.`,
 s:R`Tu paies 100, on te rend 100 : ton rendement, c'est juste le coupon. Tu paies 100 et on te rend 102 : tu gagnes plus que le coupon.`},
{t:"Un coupon trop faible ⇒ remboursement au-dessus du pair",x:R`Si une obligation est émise au pair avec un taux nominal inférieur au rendement des comparables, elle doit être remboursée au-dessus du pair pour offrir le même rendement.`,
 s:R`Coupon de 1,75 % alors que le marché donne 2 % : personne n'achète, sauf si on promet de rembourser un peu plus que le nominal pour compenser.`},
{t:"Réinvestissement des coupons",x:R`Le calcul du Trab suppose que les coupons sont réinvestis au Trab lui-même. L'approximation est faible, sauf si le taux de réinvestissement réel est très différent.`,
 s:R`Le calcul fait comme si tu replaçais chaque coupon reçu au même taux. Dans la vraie vie ce n'est pas exact, mais c'est une approximation acceptable.`},
{t:"Les trois risques",x:R`Une obligation à taux fixe expose à trois risques : le risque de taux, le risque de défaut et le risque de liquidité.`,
 s:R`Trois questions : et si les taux bougent ? et si l'emprunteur fait faillite ? et si je n'arrive pas à revendre ?`},
{t:"Risque de taux",x:R`Quand les taux du marché montent, la valeur des obligations déjà émises baisse (et inversement). Celui qui revend avant l'échéance peut subir une moins-value ; celui qui garde jusqu'au bout est remboursé au prix prévu.`,
 s:R`Ton obligation paie 2 %. Les nouvelles paient 4 %. Personne ne voudra de la tienne au même prix : sa valeur baisse. Mais si tu la gardes jusqu'au bout, tu seras quand même remboursé.`},
{t:"Maturité et risque de taux",x:R`Plus la maturité est longue, plus la valeur réagit aux variations de taux. Pour limiter le risque, on choisit des maturités courtes.`,
 s:R`Un coupon trop faible pendant 1 an, ce n'est pas grave. Pendant 20 ans, c'est un gros manque à gagner : la valeur chute beaucoup plus.`},
{t:"Sensibilité",x:R`Variation relative de la valeur pour une variation absolue du taux du marché : $S=\dfrac{V_2-V_1}{V_1\,(T_2-T_1)}$. Elle est négative et diminue à l'approche de l'échéance.`,
 s:R`S = −4 veut dire : +1 point de taux ⇒ −4 % de valeur. C'est le « thermomètre » du risque de taux. Pour perdre au plus 5 % si les taux montent de 1,25 point, il faut |S| ≤ 0,05 / 0,0125 = 4.`,f:1},
{t:"Utiliser la sensibilité",x:R`Si on anticipe une baisse des taux, on achète des obligations à forte sensibilité pour faire une plus-value à la revente. Si on anticipe une hausse, on choisit une faible sensibilité.`,
 s:R`Tu paries que les taux vont baisser ? Prends des obligations qui réagissent beaucoup (longues). Tu crains une hausse ? Prends des obligations courtes, qui bougent peu.`},
{t:"Duration",x:R`La duration est la durée de vie moyenne de l'obligation, chaque flux étant pondéré par sa valeur actualisée. Elle complète la maturité pour mesurer l'exposition au risque de taux.`,
 s:R`Avec des coupons, tu récupères une partie de ton argent avant l'échéance. La duration dit « en moyenne, au bout de combien de temps je récupère mon argent ». Elle est plus courte que la maturité.`},
{t:"Le risque de taux n'est pas rémunéré",x:R`Le rendement d'une obligation ne dépend pas du risque de taux auquel elle expose. Il ne paie que le temps (taux sans risque) et les risques de défaut et de liquidité.`,
 s:R`Personne ne te paie un bonus parce que ton obligation est sensible aux taux. Le bonus (la prime) ne vient que du risque de faillite et de la difficulté à revendre.`},
{t:"Risque de défaut et notation",x:R`Risque que l'émetteur ne paie pas les coupons ou le remboursement. Les agences (S&P, Moody's, Fitch) le notent : de AAA à BBB− = investment grade ; de BB+ à D = high yield (spéculatif), avec une prime de risque élevée.`,
 s:R`La note, c'est le bulletin de santé de l'emprunteur. AAA = très solide. BB ou moins = fragile : il doit payer plus cher pour emprunter.`},
{t:"Risque de liquidité",x:R`Un titre est liquide s'il peut être acheté ou vendu vite sans faire bouger son prix. S'il ne l'est pas, on risque de vendre moins cher ou d'acheter plus cher. Il se mesure par les volumes échangés.`,
 s:R`Si 50 000 titres s'échangent par jour, tu revends tes 5 000 en un rien de temps. S'il n'en passe que 100 par jour, il te faudra des semaines, ou accepter un prix plus bas.`},
{t:"Prime de risque (spread de crédit)",x:R`Supplément de rendement exigé pour accepter le risque de défaut et/ou de liquidité. Taux de rendement attendu = taux sans risque + prime de risque. 100 points de base = 1 %.`,
 s:R`Prêter à l'État français, c'est sûr : tu as le taux sans risque. Prêter à une entreprise fragile, tu demandes un supplément : c'est la prime.`,f:1},
{t:"Taux sans risque",x:R`Rendement d'une obligation parfaitement liquide, émise par un émetteur sans risque de défaut (notée AAA).`,
 s:R`C'est le taux plancher : ce que tu gagnes en prêtant à quelqu'un dont tu es sûr qu'il te remboursera.`},
{t:"Si deux obligations ont des rendements différents",x:R`À même taux sans risque et même liquidité, une obligation qui doit offrir un rendement plus élevé présente forcément un risque de défaut plus important.`,
 s:R`Raisonnement d'examen : on élimine ce qui est identique (taux sans risque, liquidité) ; ce qui reste explique la différence.`},
{t:"Courbe des taux",x:R`Elle relie le rendement des obligations à leur maturité. Elle est normalement croissante : plus la maturité est longue, plus le risque est grand et plus le rendement exigé est élevé. Une courbe décroissante (inversée) est une anomalie, souvent liée à une crise ou à des anticipations de baisse des taux.`,
 s:R`Prêter 30 ans, c'est plus risqué que prêter 1 an : on demande plus. La courbe monte donc normalement. Si elle descend, c'est anormal et ça mérite une explication.`},
{t:"Efficience et annonce d'une dégradation",x:R`Si le prix ne bouge pas à l'annonce d'une baisse de note, soit le marché n'est pas efficient (l'information n'est pas intégrée), soit l'information était déjà anticipée et donc « dans les cours ».`,
 s:R`Deux explications possibles : le marché a raté l'info, ou il l'avait déjà devinée avant l'annonce. À l'examen, donne les deux.`}
],
flash:[
["Coupon annuel ?","Valeur nominale × taux nominal."],
["Prix total payé pour une obligation ?","Prix au pied du coupon + coupon couru."],
["Formule du coupon couru ?",R`Coupon × jours écoulés / 365`],
["Valeur d'une obligation ?",R`$C\frac{1-(1+Trm)^{-n}}{Trm}+Pr(1+Trm)^{-n}$`],
["Quand Trab = taux nominal ?","Émission et remboursement au pair."],
["Les 3 risques d'une obligation à taux fixe ?","Taux, défaut, liquidité."],
["Quel risque n'est pas rémunéré ?","Le risque de taux."],
["Formule de la sensibilité ?",R`$S=\frac{V_2-V_1}{V_1(T_2-T_1)}$`],
["Signe de la sensibilité ?","Toujours négatif."],
["S = −3 et les taux montent de 0,5 point ?","Valeur ≈ −1,5 %."],
["Investment grade ?","Notes de AAA à BBB−."],
["High yield ?","Notes de BB+ à D : spéculatif, forte prime de risque."],
["Rendement attendu d'une obligation ?","Taux sans risque + prime de risque."],
["100 points de base = ?","1 %."],
["Forme normale de la courbe des taux ?","Croissante avec la maturité."],
["Qui n'a pas de risque de taux ?","Celui qui garde l'obligation jusqu'à l'échéance."],
["Critères d'obligations comparables ?","Même maturité, même notation, même liquidité."]
],
qcm:[
{q:"Une obligation est « émise le 31/03/N sur le marché secondaire ». C'est :",o:["Correct","Incohérent : on émet sur le marché primaire","Correct si elle est cotée","Correct pour un État"],a:1,e:"Incohérence relevée dans l'examen 2026."},
{q:"Le coupon couru d'une obligation à 3,5 % est annoncé à 4 %. C'est :",o:["Possible en fin d'année","Impossible : il ne peut dépasser le coupon annuel","Possible si le taux monte","Normal"],a:1,e:"Le coupon couru est une fraction du coupon annuel."},
{q:"Prix total 98 %, coupon couru 2 %. Cours au pied du coupon :",o:["100 %","96 %","98 %","94 %"],a:1,e:"98 − 2 = 96 %."},
{q:"Une obligation émise au pair, taux nominal 1,75 %, comparables à 2 %. Elle doit être :",o:["Remboursée sous le pair","Remboursée au-dessus du pair","Remboursée au pair","Émise au-dessus du pair"],a:1,e:"Il faut une prime de remboursement pour atteindre 2 %."},
{q:"Les taux du marché montent. La valeur des obligations à taux fixe :",o:["Monte","Baisse","Ne bouge pas","Monte si la maturité est courte"],a:1,e:"Sens inverse."},
{q:"Laquelle est la plus exposée au risque de taux ?",o:["Maturité 3 ans","Maturité 4 ans","Même exposition","On ne peut pas savoir"],a:1,e:"Critère de choix : la maturité la plus longue."},
{q:"Entre une BBB et une AAA (même liquidité), laquelle doit offrir la plus forte prime ?",o:["AAA","BBB","Aucune","Les deux pareil"],a:1,e:"Note plus faible = risque de défaut plus fort."},
{q:"Sensibilité maximale pour perdre au plus 5 % si les taux montent de 125 points de base :",o:["−4","−6,25","−0,0625","−5"],a:0,e:"$0{,}05/0{,}0125=4$ ⇒ S ≥ −4."},
{q:"Une sensibilité calculée à +2,5 signifie :",o:["Une obligation très sûre","Une erreur : elle doit être négative","Une forte maturité","Un coupon élevé"],a:1,e:"Valeur et taux évoluent toujours en sens inverse."},
{q:"Pourquoi une obligation O2 a-t-elle un Trab supérieur à O1, à liquidité et taux sans risque identiques ?",o:["Coupon plus élevé","Risque de défaut plus élevé","Maturité plus longue","Prime de remboursement"],a:1,e:"C'est la seule composante qui reste."},
{q:"Le risque de liquidité se repère surtout avec :",o:["La notation","Les volumes échangés","Le coupon","La maturité"],a:1,e:"Peu de volumes = titre difficile à revendre."},
{q:"Une courbe des taux qui baisse quand la maturité augmente est :",o:["Normale","Une anomalie (courbe inversée)","Impossible","Le signe d'un marché efficient"],a:1,e:"Normalement, plus on prête longtemps, plus on exige de rendement."},
{q:"Le Trab suppose que les coupons sont réinvestis :",o:["Au taux sans risque","Au Trab","À 0 %","Au taux nominal"],a:1,e:"Hypothèse du calcul actuariel."},
{q:"Une obligation de maturité exactement 4 ans a un coupon couru de :",o:["Un coupon entier","Zéro","Un demi-coupon","On ne sait pas"],a:1,e:"Maturité entière : on est pile à une date de coupon."}
],
exos:[
{n:"Découverte",t:"Prix coté",e:R`Le prix total à payer pour une obligation O1 est de 98 %. Le coupon couru est de 2 %. Quel est le cours coté ?`,
 c:R`Cours au pied du coupon = 98 % − 2 % = <b>96 %</b>.`},
{n:"Entraînement",t:"Alpha ou Delta ?",e:R`Portefeuille d'environ 5 M€ (titres à 1 000 €). Alpha : maturité 5 ans, note AA− stable, 50 000 titres échangés par jour. Delta : même maturité, note dégradée de AA− à BB, une centaine de titres échangés par jour.<br>(a) Pourquoi Delta devrait-il rapporter plus ?<br>(b) Le cours de Delta n'a presque pas bougé à l'annonce de la dégradation. Qu'en déduire sur l'efficience ?<br>(c) Quel autre risque concerne Delta et pas Alpha ?`,
 c:R`(a) Sa note a chuté (BB = high yield) : le risque de défaut est plus fort, les investisseurs exigent une prime plus élevée.<br>(b) Deux hypothèses : soit le marché n'est pas efficient (l'information n'est pas intégrée) ; soit l'information était déjà anticipée et donc déjà dans le cours.<br>(c) Le risque de liquidité : 5 000 titres à placer, Alpha en échange 10 fois plus par jour, Delta seulement 100 : constituer ou vendre le portefeuille prendrait des semaines.`},
{n:"Entraînement",t:"Valeur et sensibilité d'Alpha",e:R`Taux sans risque 0,5 %, prime des comparables 200 points de base. Coupon 3 %, remboursement au pair in fine, maturité exactement 4 ans.<br>(a) Pose le calcul de la valeur.<br>(b) Les taux pourraient monter de 125 points de base. Quelle sensibilité maximale pour ne pas perdre plus de 5 % ?`,
 c:R`(a) Taux d'actualisation = 0,5 % + 2 % = 2,5 %. Pas de coupon couru (maturité entière).<br>$V=3\times\dfrac{1-1{,}025^{-4}}{0{,}025}+100\times1{,}025^{-4}$<br>(b) $|S|\le\dfrac{0{,}05}{0{,}0125}=4$, donc S ≥ −4.`},
{n:"Entraînement",t:"O1 et O2",e:R`O1 et O2 sont émises le 01/12/N, remboursables in fine le 01/12/N+4, liquidité parfaite. Le Trab de O2 dépasse celui de O1 de 50 points de base. O1 : émise à 100 %, remboursée à 100 %, taux 1,5 %. O2 : remboursée à 100,5 %, taux 1,8 %.<br>(a) Seule explication possible à l'écart de Trab ?<br>(b) Trab de O1 et prix d'émission de O2 (posé).`,
 c:R`(a) Même taux sans risque, même liquidité : seul le <b>risque de défaut</b> de l'émetteur de O2 peut expliquer un rendement plus élevé.<br>(b) O1 émise et remboursée au pair ⇒ Trab = 1,5 %. Donc Trab O2 = 2 %.<br>$Pe_{O2}=1{,}8\times\dfrac{1-1{,}02^{-4}}{0{,}02}+100{,}5\times1{,}02^{-4}$`},
{n:"Type examen",t:"Trouve les incohérences (examen 2026)",e:R`« Une obligation O2 a été émise le 31/03/N sur le marché secondaire au prix de 99 % avec un taux nominal de 3,5 %. Les investisseurs bénéficient d'une prime de risque de 150 points de base. Remboursement au pair, in fine, dans cinq ans. En N+1, le coupon couru est égal à 4 %. » Relève les incohérences.`,
 c:R`① Une émission a lieu sur le marché <b>primaire</b>, pas secondaire.<br>② Le coupon couru (4 %) ne peut pas dépasser le coupon annuel (3,5 %).<br>Bon réflexe : vérifier chaque mot technique du texte (marché, prix, coupon, maturité, prime).`},
{n:"Type examen",t:"Courbe des taux",e:R`Un graphique montre des Treasury Bonds de maturité 10 à 30 ans dont le rendement passe de 2 % à 1 %. Explique pourquoi c'est une anomalie.`,
 c:R`Normalement, la courbe des taux est <b>croissante</b> : plus la maturité est longue, plus le risque (défaut, incertitude) est grand et plus l'investisseur exige un rendement élevé. Une courbe décroissante (inversée) va à l'encontre de ce principe : c'est une anomalie, qui traduit en général des anticipations de baisse des taux ou une situation de crise.`},
{n:"Type examen",t:"Choisir entre O4 et O5",e:R`O4 : taux 4 %, note BBB, maturité 4 ans, liquidité parfaite. O5 : taux 3,25 %, note AAA, maturité 3 ans, liquidité parfaite. (a) Laquelle doit offrir la plus forte prime de risque ? (b) Laquelle est la plus exposée au risque de taux ? Un critère pour chaque.`,
 c:R`(a) <b>O4</b> : note BBB < AAA, risque de défaut plus élevé (liquidité identique).<br>(b) <b>O4</b> : maturité plus longue (4 ans contre 3).`}
]};})();
(function(){const R=String.raw;SMM.chap["fin-2"].mini=[
{g:"Caractéristiques d'une obligation",items:[
{n:"Valeur nominale et coupon",q:R`Nominal 1 000 €, taux nominal 2,4 %. Quel coupon annuel ?`,r:R`$1\,000\times0{,}024=24$ €.`},
{n:"Prix d'émission, de remboursement et prime",q:R`Émise à 98 %, remboursée à 101 %. Quelle prime de remboursement ?`,r:R`101 − 98 = 3 % du nominal.`},
{n:"Marché primaire, marché secondaire",q:R`Un investisseur achète une obligation à un autre investisseur. Quel marché ?`,r:R`Le marché secondaire.`},
{n:"Maturité",q:R`Obligation de 7 ans émise il y a 3 ans. Quelle maturité aujourd'hui ?`,r:R`4 ans.`},
{n:"L'obligation, un prêt découpé en morceaux",q:R`Titre de créance ou de propriété ?`,r:R`De créance : l'obligataire est un prêteur, pas un associé.`}]},
{g:"Coupon couru et cotation",items:[
{n:"Coupon couru",q:R`Coupon annuel 3 %, 73 jours depuis le dernier coupon. Pose le coupon couru.`,r:R`$3\,\%\times\dfrac{73}{365}$ (= 0,6 %).`},
{n:"Cotation au pied du coupon",q:R`Cours coté 101,2 %, coupon couru 1,3 %. Prix total payé ?`,r:R`101,2 + 1,3 = 102,5 % du nominal.`},
{n:"Coupon couru",q:R`Taux nominal 2 %. On t'annonce un coupon couru de 2,4 %. Possible ?`,r:R`Non : il ne peut pas dépasser le coupon annuel (2 %).`}]},
{g:"Valeur, Trab et comparables",items:[
{n:"Valeur d'une obligation",q:R`Coupon 4, remboursement 100 dans 3 ans, Trm 3 %. Pose la valeur.`,r:R`$4\times\dfrac{1-1{,}03^{-3}}{0{,}03}+100\times1{,}03^{-3}$`},
{n:"Valeur d'une obligation",q:R`Taux sans risque 1 %, prime des comparables 150 pb. Quel Trm utiliser ?`,r:R`1 % + 1,5 % = 2,5 %.`},
{n:"Taux de rendement actuariel brut (Trab)",q:R`Émise à 97, coupon 2, remboursée 100 dans 5 ans. Pose l'équation du Trab.`,r:R`$97=2\times\dfrac{1-(1+Trab)^{-5}}{Trab}+100\,(1+Trab)^{-5}$`},
{n:"Trab et taux nominal",q:R`Émise au pair, remboursée au pair, taux 1,8 %. Trab ?`,r:R`1,8 %.`},
{n:"Un coupon trop faible ⇒ remboursement au-dessus du pair",q:R`Émise au pair, coupon 1,5 %, comparables à 2 %, 4 ans. Pose l'équation du prix de remboursement $Pr$.`,r:R`$100=1{,}5\times\dfrac{1-1{,}02^{-4}}{0{,}02}+Pr\times1{,}02^{-4}$`},
{n:"Obligations comparables",q:R`Cite les 3 critères pour dire que deux obligations sont comparables.`,r:R`Même maturité, même risque de défaut (notation), même liquidité.`}]},
{g:"Risque de taux et sensibilité",items:[
{n:"Risque de taux",q:R`Les taux passent de 3 % à 4 %. La valeur d'une obligation à 3 % déjà émise ?`,r:R`Elle baisse.`},
{n:"Sensibilité",q:R`S = −5, les taux baissent de 0,4 point. Variation de valeur ?`,r:R`$-5\times(-0{,}004)=+2\,\%$.`},
{n:"Sensibilité",q:R`V passe de 102 à 99 quand le taux passe de 2 % à 2,5 %. Pose la sensibilité.`,r:R`$S=\dfrac{99-102}{102\times(0{,}025-0{,}02)}$`},
{n:"Maturité et risque de taux",q:R`Obligation à 2 ans ou à 12 ans : laquelle est la plus sensible ?`,r:R`Celle à 12 ans.`},
{n:"Utiliser la sensibilité",q:R`Tu anticipes une baisse des taux et veux une plus-value. Forte ou faible sensibilité ?`,r:R`Forte sensibilité (maturité longue).`},
{n:"Le risque de taux n'est pas rémunéré",q:R`Une obligation plus sensible au risque de taux offre-t-elle pour ça un rendement plus élevé ?`,r:R`Non : seuls le risque de défaut et l'illiquidité sont rémunérés.`}]},
{g:"Défaut, liquidité, prime et courbe des taux",items:[
{n:"Risque de défaut et notation",q:R`Classe : BB+, AAA, BBB−. Lesquelles sont investment grade ?`,r:R`AAA et BBB−. BB+ est high yield.`},
{n:"Risque de liquidité",q:R`Tu veux placer 3 000 titres. A s'échange à 30 000 titres/jour, B à 80. Lequel est le plus risqué côté liquidité ?`,r:R`B : il faudrait des semaines pour acheter ou vendre.`},
{n:"Prime de risque (spread de crédit)",q:R`Taux sans risque 2 %, rendement attendu 3,25 %. Prime en points de base ?`,r:R`125 pb.`},
{n:"Si deux obligations ont des rendements différents",q:R`Même liquidité, même taux sans risque, mais O2 rapporte plus que O1. Pourquoi ?`,r:R`Risque de défaut plus élevé pour l'émetteur de O2.`},
{n:"Courbe des taux",q:R`Normalement, la courbe des taux monte ou descend avec la maturité ? Pourquoi ?`,r:R`Elle monte : prêter plus longtemps est plus risqué, on exige plus.`}]}
];})();
