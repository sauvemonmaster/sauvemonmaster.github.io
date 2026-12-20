(function(){const R=String.raw;window.SMM=window.SMM||{};SMM.chap=SMM.chap||{};
SMM.chap["fin-10"]={
ue:"finance",titre:"L'évaluation par l'approche comparative",source:"Cours 2 · Partie 3 · chapitre 3",
but:"Évaluer une société (la cible) à partir des prix de sociétés qui lui ressemblent (les comparables), grâce à des multiples.",
examen:"Dossier 3. En 2026 : calculer un PER, en déduire le taux de rentabilité attendu par les investisseurs, puis la VCP d'une autre société par comparaison.",
fiche:[
{h:"Deux méthodes : multiples de VGE ou PER ?",b:R`<table><tr><th></th><th>Méthode 1 : multiple de VGE</th><th>Méthode 2 : PER</th></tr>
<tr><td>Multiple</td><td>VGE/CA, VGE/EBE ou VGE/REX</td><td>capitalisation / résultat net</td></tr>
<tr><td>On obtient</td><td>la VGE, puis la VCP en retirant les dettes nettes</td><td>directement la VCP</td></tr>
<tr><td>Avantage</td><td>indépendant de la structure de financement</td><td>plus simple et plus rapide</td></tr></table>
<p><b>Exemple</b> (exercice du cours) : comparables avec VGE/EBE de 6 et 8 (moyenne 7) et PER de 12 et 14 (moyenne 13). Cible : EBE 50, résultat net 20, dettes nettes 120. Méthode 1 : $7\times50-120=230$. Méthode 2 : $13\times20=260$. On obtient une fourchette de 230 à 260.</p>`},
{h:"La démarche en 3 étapes",b:R`<p>① Constituer un <b>échantillon de comparables</b> (même secteur, taille, croissance, risque, rentabilité, structure financière, zone géographique). ② Choisir l'<b>inducteur de valeur</b> (CA, EBE, résultat d'exploitation, résultat net). ③ Calculer le <b>multiple</b> moyen des comparables et l'appliquer à la cible.</p>`},
{h:"Deux familles de multiples",b:R`<table><tr><th>Multiple</th><th>Formule</th><th>Donne</th><th>Puis</th></tr>
<tr><td>De VGE</td><td>$\dfrac{VGE}{CA}$, $\dfrac{VGE}{EBE}$, $\dfrac{VGE}{REX}$</td><td>la VGE de la cible</td><td>VCP = VGE + HE − dettes nettes</td></tr>
<tr><td>De capitaux propres</td><td>$PER=\dfrac{\text{capitalisation}}{\text{résultat net}}=\dfrac{\text{cours}}{BNPA}$</td><td>directement la VCP</td><td>+ actifs hors exploitation</td></tr></table>
<p>Règle de cohérence : un inducteur <b>avant</b> frais financiers (CA, EBE, REX) va avec la VGE ; le résultat net (après frais financiers) va avec les capitaux propres.</p>
<p class="f">Taux de rentabilité du bénéfice $=\dfrac{1}{PER}$ (PER 20 ⇒ 5 %).</p>`}
],
pieges:["Ne pas appliquer un multiple de VGE à un résultat net, ni un PER à un EBE.","Un multiple de VGE donne une VGE : il faut encore retirer les dettes.","Un PER élevé = forte croissance attendue ou faible risque, pas forcément une action « chère ».","Un échantillon mal choisi donne une valeur fausse."],
notions:[
{t:"Principe",x:R`On estime la valeur d'une société à partir des prix observés de sociétés comparables : c'est l'approche comparative ou analogique (méthode des multiples, des comparables).`,s:R`Comme pour un appartement : on regarde à combien se sont vendus des biens semblables dans le quartier.`},
{t:"Cible et comparables",x:R`La cible est la société à évaluer ; les comparables sont des sociétés semblables dont on connaît la valeur.`,s:R`La cible, c'est celle qu'on veut évaluer. Les comparables, ses « jumelles » cotées.`},
{t:"Choisir les comparables",x:R`Même secteur, taille proche, perspectives de croissance, risque, rentabilité et structure financière comparables. Un échantillon non pertinent fausse l'évaluation.`,s:R`Comparer une PME locale à un géant mondial, ça ne marche pas.`},
{t:"Inducteur de valeur",x:R`Élément qui explique la valeur : chiffre d'affaires, EBE, résultat d'exploitation, résultat net. Un seul inducteur est réducteur : on en utilise souvent plusieurs.`,s:R`Le « critère » sur lequel on compare : les ventes, les bénéfices…`},
{t:"Multiple",x:R`Ratio valeur / inducteur observé sur les comparables, puis appliqué à l'inducteur de la cible.`,s:R`Si les comparables valent 8 fois leur EBE, la cible vaudra environ 8 fois le sien.`,f:1},
{t:"Multiples de VGE",x:R`VGE/CA, VGE/EBE, VGE/REX : inducteurs avant frais financiers, indépendants de la structure de financement. Ils donnent la VGE de la cible.`,s:R`Ils mesurent toute l'entreprise, dettes comprises. Il faudra retirer les dettes ensuite.`,f:1},
{t:"PER",x:R`$PER=\dfrac{\text{capitalisation}}{\text{résultat net}}=\dfrac{\text{cours}}{BNPA}$ : multiple de capitaux propres, qui donne directement la VCP.`,s:R`Le nombre d'années de bénéfice que l'investisseur accepte de payer. PER de 15 : il paie 15 fois le bénéfice annuel.`,f:1},
{t:"Lire un PER",x:R`Un PER élevé traduit une forte croissance attendue des bénéfices ou un faible risque. Son inverse est le taux de rentabilité du bénéfice : $1/PER$.`,s:R`Les investisseurs paient cher aujourd'hui parce qu'ils croient que les bénéfices vont grimper.`},
{t:"De la VGE à la VCP",x:R`$VCP=VGE+\text{actifs hors exploitation}+\text{immobilisations financières}-\text{dettes nettes}-\text{provisions non récurrentes}$.`,s:R`Même passage que pour les FTDE.`,f:1},
{t:"Avec le PER",x:R`$VCP=PER\times\text{résultat net}+\text{actifs hors exploitation}-\text{provisions non récurrentes}$.`,s:R`Le PER donne directement la valeur des actions, on ajuste seulement les éléments exceptionnels.`,f:1}
],
flash:[["Les 3 étapes ?","Comparables, inducteur, multiple appliqué."],["PER ?","Capitalisation / résultat net (= cours / BNPA)."],["Inverse du PER ?","Taux de rentabilité du bénéfice."],["Multiple de VGE avec quel inducteur ?","Avant frais financiers : CA, EBE, REX."],["Un multiple de VGE donne… ?","La VGE : il faut retirer les dettes."]],
qcm:[{q:"PER de 25. Taux de rentabilité attendu sur le bénéfice :",o:["25 %","4 %","2,5 %","0,25 %"],a:1,e:"1/25."},{q:"Multiple VGE/EBE moyen 7, EBE cible 100, dettes nettes 250. VCP :",o:["700","450","950","350"],a:1,e:"VGE 700 − 250."},{q:"Avec un PER, on applique le multiple au :",o:["CA","EBE","Résultat net","REX"],a:2,e:"Cohérence capitaux propres / résultat net."},{q:"Un PER élevé signale plutôt :",o:["Une faillite proche","Une forte croissance attendue","Beaucoup de dettes","Un faible bénéfice passé seulement"],a:1,e:"Ou un risque faible."}],
exos:[{n:"Type examen",t:"PER et rentabilité (format 2026)",e:R`Société S2 : capitalisation 600 M€, résultat net 40 M€. (a) Calcule son PER et déduis-en le taux de rentabilité attendu. (b) S3, comparable, a un résultat net de 12 M€ et 5 M€ d'actifs hors exploitation. Pose sa VCP.`,c:R`(a) PER = 600 / 40 = 15 ⇒ taux = 1/15 ≈ 6,7 %.<br>(b) $VCP_{S3}=15\times12+5=185$ M€.`},{n:"Entraînement",t:"Multiples moyens",e:R`Comparables : VGE/EBE de 6 et 8 ; PER de 12 et 14. Cible : EBE 50, résultat net 20, dettes nettes 120. Pose les deux estimations de la VCP.`,c:R`Par l'EBE : $7\times50-120=230$.<br>Par le PER : $13\times20=260$.<br>On obtient une fourchette (230 à 260).`}],
mini:[{g:"Multiples",items:[{n:"PER",q:R`Cours 60 €, BNPA 4 €. PER ?`,r:R`15.`},{n:"Multiples de VGE",q:R`VGE/CA = 1,2, CA cible 500. VGE ?`,r:R`600.`},{n:"Choisir les comparables",q:R`Cite 3 critères de choix des comparables.`,r:R`Secteur, taille, croissance (aussi : risque, rentabilité, structure financière).`}]}]
};})();
