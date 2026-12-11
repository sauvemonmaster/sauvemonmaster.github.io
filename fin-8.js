(function(){const R=String.raw;window.SMM=window.SMM||{};SMM.chap=SMM.chap||{};
SMM.chap["fin-8"]={
ue:"finance",titre:"Le contexte et la démarche de l'évaluation",source:"Cours 2 · Partie 3 · chapitre 1",
but:"Comprendre pourquoi on évalue une entreprise, ce qu'on cherche à estimer (la valeur de marché des capitaux propres, VCP) et les deux démarches et deux familles de méthodes possibles.",
examen:"Base de tout le Dossier 3 : savoir passer de la valeur des actifs (VGE) à la VCP, et distinguer valeur et prix.",
fiche:[
{h:"Pourquoi évaluer",b:R`<p>Cession ou acquisition, introduction en Bourse, fusion, transmission, augmentation de capital, litige, évaluation d'un portefeuille. Chaque partie a ses intérêts : le vendeur veut une valeur haute, l'acheteur une valeur basse. On obtient donc plusieurs estimations, d'où une <b>fourchette</b>.</p>
<p><b>Valeur ≠ prix</b> : la valeur est une estimation ; le prix résulte de la négociation (rapport de force, synergies, urgence, concurrence entre acheteurs).</p>`},
{h:"Ce qu'on cherche : la VCP",b:R`<table><tr><th>Démarche</th><th>Calcul</th></tr>
<tr><td>Directe</td><td>on évalue directement les capitaux propres (dividendes, PER)</td></tr>
<tr><td>Indirecte</td><td>on évalue l'actif économique, puis on retire les dettes</td></tr></table>
<p class="f">$VCP=VGE+\text{actifs hors exploitation}-\text{dettes financières nettes}$</p>
<p>Bilan en valeurs de marché : à gauche la VGE (valeur des actifs d'exploitation), à droite VCP + VDF.</p>`},
{h:"Les deux familles de méthodes",b:R`<table><tr><th>Approche</th><th>Méthodes</th></tr>
<tr><td>Intrinsèque</td><td>flux actualisés (FTDE, dividendes), patrimoniale (ANCC), mixte</td></tr>
<tr><td>Comparative (analogique)</td><td>multiples de sociétés comparables (VGE/EBE, PER…)</td></tr></table>
<p>Pour une société cotée, la capitalisation boursière est une première estimation de la VCP.</p>`}
],
pieges:["Valeur ≠ prix.","La VGE est la valeur des actifs d'exploitation, pas celle des capitaux propres.","Valeur de marché ≠ valeur comptable."],
notions:[
{t:"Les circonstances d'une évaluation",x:R`Cession, acquisition, introduction en Bourse, fusion, transmission familiale, augmentation de capital, litige entre associés.`,s:R`On évalue une entreprise dès qu'elle change de mains ou que son capital bouge.`},
{t:"Valeur et prix",x:R`La valeur est une estimation. Le prix est fixé par la négociation et peut s'en écarter (synergies attendues, rapport de force, urgence, concurrence entre acheteurs).`,s:R`La valeur, c'est ce que l'entreprise « devrait » valoir. Le prix, c'est ce que quelqu'un accepte de payer.`},
{t:"Des intérêts divergents",x:R`Vendeur, acheteur, salariés, fisc n'ont pas les mêmes attentes : les méthodes retenues et les résultats diffèrent. On aboutit à une fourchette de valeurs.`,s:R`Le vendeur tire vers le haut, l'acheteur vers le bas. D'où une fourchette.`},
{t:"L'objectif : la VCP",x:R`L'évaluation cherche la valeur de marché des capitaux propres (VCP), c'est-à-dire ce que valent les titres détenus par les actionnaires.`,s:R`On cherche combien valent les actions, au total.`},
{t:"Démarche indirecte",x:R`On estime la valeur des actifs d'exploitation (VGE), on ajoute les actifs hors exploitation, puis on retire l'endettement financier net : $VCP=VGE+\text{HE}-\text{EFN}$.`,s:R`On évalue la maison entière, puis on retire ce qui reste à rembourser sur le crédit : il reste la part du propriétaire.`,f:1},
{t:"Bilan en valeurs de marché",x:R`À l'actif, la VGE (valeur des actifs) ; au passif, la VCP et la valeur de marché des dettes financières.`,s:R`Le même bilan qu'en compta, mais avec des valeurs « de marché » au lieu des valeurs historiques.`},
{t:"Approche intrinsèque",x:R`La valeur vient de l'entreprise elle-même : ses flux futurs (FTDE, dividendes) ou son patrimoine (ANCC).`,s:R`On regarde l'entreprise de l'intérieur : ce qu'elle va rapporter ou ce qu'elle possède.`},
{t:"Approche comparative",x:R`La valeur est déduite de prix observés pour des sociétés comparables, via des multiples.`,s:R`On regarde à combien se vendent des entreprises qui lui ressemblent.`},
{t:"Valeur de marché ou comptable",x:R`La valeur comptable repose sur des coûts historiques ; la valeur de marché reflète les perspectives. Elles diffèrent presque toujours.`,s:R`Le bilan dit ce que les choses ont coûté ; le marché dit ce qu'elles valent aujourd'hui.`}
],
flash:[["Valeur ou prix : lequel vient de la négociation ?","Le prix."],["VCP par la démarche indirecte ?","VGE + actifs hors exploitation − endettement financier net."],["Les 2 familles de méthodes ?","Intrinsèque et comparative."],["Première estimation de la VCP d'une société cotée ?","Sa capitalisation boursière."]],
qcm:[{q:"VGE 900, actifs hors exploitation 50, endettement financier net 300. VCP :",o:["650","1 250","600","950"],a:0,e:"900 + 50 − 300."},{q:"Le prix d'acquisition peut dépasser la valeur à cause de :",o:["Synergies attendues par l'acheteur","La TVA","L'amortissement","Le flottant"],a:0,e:"L'acheteur paie une partie des synergies."},{q:"Les méthodes par les flux appartiennent à l'approche :",o:["Comparative","Intrinsèque","Patrimoniale seulement","Boursière"],a:1,e:"La valeur vient de l'entreprise elle-même."}],
exos:[{n:"Entraînement",t:"De la VGE à la VCP",e:R`VGE 2 400 k€. Terrain non utilisé par l'exploitation : 150 k€. Dettes financières 900 k€, trésorerie active 100 k€. Pose la VCP.`,c:R`$VCP=2\,400+150-(900-100)=1\,750$ k€.`}],
mini:[{g:"Les bases",items:[{n:"Valeur et prix",q:R`Un acheteur paie plus que la valeur estimée. Donne une raison.`,r:R`Synergies attendues, concurrence entre acheteurs, prise de contrôle…`},{n:"Démarche indirecte",q:R`VGE 500, EFN 200, pas d'actif hors exploitation. VCP ?`,r:R`300.`}]}]
};})();
