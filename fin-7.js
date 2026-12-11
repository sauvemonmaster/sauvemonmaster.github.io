(function(){const R=String.raw;window.SMM=window.SMM||{};SMM.chap=SMM.chap||{};
SMM.chap["fin-7"]={
ue:"finance",titre:"La politique de financement",source:"Cours 2 · Partie 2 · chapitre 2",
but:"Connaître les sources de financement (internes, fonds propres, quasi-fonds propres, dettes, titres hybrides), leurs effets (dilution, DPS) et les théories qui relient structure financière et valeur de l'entreprise.",
examen:"Peut tomber dans le Dossier 2 (financement d'un projet) : dilution, valeur du DPS, OCA/OBSA, choix d'un financement justifié par une théorie (Modigliani-Miller, compromis, financement hiérarchique, signal, agence).",
fiche:[
{h:"Les sources de financement",b:R`<table><tr><th>Famille</th><th>Exemples</th></tr>
<tr><td>Internes</td><td>autofinancement (CAF − dividendes), cessions d'actifs</td></tr>
<tr><td>Fonds propres externes</td><td>augmentation de capital en numéraire</td></tr>
<tr><td>Quasi-fonds propres</td><td>capital-investissement, titres hybrides (OCA, ORA, OBSA)</td></tr>
<tr><td>Dettes</td><td>emprunt bancaire (indivis), emprunt obligataire, crédit-bail</td></tr></table>
<p class="f">$\text{Autofinancement}=CAF-\text{dividendes versés}$</p>`},
{h:"Augmentation de capital : dilution et DPS",b:R`<p>Émettre des actions nouvelles <b>dilue</b> les anciens actionnaires : dilution du <b>bénéfice / dividende par action</b>, du <b>capital</b> (part détenue) et du <b>contrôle</b> (droits de vote).</p>
<p>Le <b>droit préférentiel de souscription</b> (DPS) protège les anciens actionnaires : il leur permet de souscrire en priorité, ou de vendre ce droit pour compenser la baisse du cours.</p>
<p class="f">Cours théorique après opération $=\dfrac{N\,P+n\,E}{N+n}$ · $DPS=P-\text{cours après}$</p>
<p>$N$ actions anciennes au cours $P$, $n$ nouvelles émises au prix $E$. Valeur intrinsèque du DPS = ce calcul ; au-delà, c'est une valeur spéculative (valeur temps).</p>`},
{h:"Emprunts et titres hybrides",b:R`<table><tr><th>Titre</th><th>Principe</th></tr>
<tr><td>Emprunt indivis</td><td>un seul prêteur (banque) ; remboursement in fine, par amortissements constants ou par annuités constantes ; garanties et covenants</td></tr>
<tr><td>OCA</td><td>obligation convertible en actions au choix du porteur ; taux plus faible pour l'émetteur</td></tr>
<tr><td>OCEANE</td><td>convertible en actions nouvelles ou échangeable en actions existantes</td></tr>
<tr><td>ORA</td><td>obligation obligatoirement remboursée en actions</td></tr>
<tr><td>OBSA</td><td>obligation + bons permettant de souscrire plus tard des actions à prix fixé</td></tr></table>`},
{h:"Structure financière et valeur",b:R`<table><tr><th>Théorie</th><th>Idée</th></tr>
<tr><td>M&M sans impôt (1958)</td><td>la structure financière n'a pas d'effet sur la valeur ; le coût des CP augmente avec l'endettement</td></tr>
<tr><td>M&M avec impôt (1963)</td><td>la dette crée de la valeur grâce à l'économie d'impôt sur les intérêts</td></tr>
<tr><td>Compromis (trade-off)</td><td>dette utile jusqu'au point où les coûts de faillite compensent l'économie d'impôt</td></tr>
<tr><td>Financement hiérarchique (pecking order)</td><td>ordre de préférence : autofinancement, puis dette, puis augmentation de capital</td></tr>
<tr><td>Signal</td><td>s'endetter signale la confiance des dirigeants ; une augmentation de capital peut signaler une action surévaluée</td></tr>
<tr><td>Agence (Jensen et Meckling)</td><td>la dette discipline les dirigeants (moins de cash à gaspiller)</td></tr></table>`}
],
pieges:["CAF ≠ autofinancement : on retire les dividendes.","La dilution touche trois choses : bénéfice/dividende par action, capital, contrôle.","Le DPS n'est pas une perte : il compense la baisse du cours pour l'ancien actionnaire.","OCA : conversion au choix du porteur ; ORA : remboursement obligatoire en actions.","M&M sans impôt : la dette ne change pas la valeur, mais le coût des capitaux propres monte."],
notions:[
{t:"Objectif de la politique de financement",x:R`Réunir les fonds nécessaires aux investissements au coût le plus faible, en préservant l'indépendance et la solvabilité de l'entreprise.`,s:R`Trouver l'argent dont on a besoin, le moins cher possible, sans perdre le contrôle ni se mettre en danger.`},
{t:"CAF et autofinancement",x:R`La CAF est le surplus monétaire dégagé par l'activité. Autofinancement = CAF − dividendes versés.`,s:R`La CAF, c'est l'argent que l'entreprise a gagné ; l'autofinancement, c'est ce qu'il en reste après avoir payé les actionnaires.`,f:1},
{t:"Avantages et limites de l'autofinancement",x:R`Avantages : indépendance, pas de remboursement, pas de risque financier. Limites : rarement suffisant, et un autofinancement excessif prive les actionnaires de dividendes.`,s:R`Payer avec son propre argent, c'est confortable, mais souvent pas assez, et les actionnaires veulent aussi leur part.`},
{t:"Cessions d'actifs",x:R`Vendre des immobilisations non stratégiques procure des ressources internes.`,s:R`Vendre ce dont on n'a plus besoin pour financer ce qui compte.`},
{t:"Augmentation de capital en numéraire",x:R`Émission d'actions nouvelles contre de l'argent frais. Ressource stable, non remboursable, mais coûteuse (exigence des actionnaires) et diluante.`,s:R`On fait entrer de nouveaux actionnaires (ou les anciens remettent de l'argent). Pas de remboursement, mais il faut partager les bénéfices et le pouvoir.`},
{t:"Dilution",x:R`Dilution du bénéfice et du dividende par action (plus d'actions), du capital (part de chacun) et du contrôle (droits de vote).`,s:R`Une pizza coupée en plus de parts : chaque part est plus petite, et chacun pèse moins dans les décisions.`},
{t:"Droit préférentiel de souscription",x:R`Droit des anciens actionnaires de souscrire en priorité aux actions nouvelles, négociable. Valeur intrinsèque : $DPS=P-\dfrac{NP+nE}{N+n}$.`,s:R`Les actions nouvelles sont vendues moins cher, ce qui fait baisser le cours. Le DPS compense : l'ancien actionnaire peut l'utiliser ou le revendre.`,f:1},
{t:"Valeur spéculative du DPS",x:R`Part de la valeur du DPS au-delà de sa valeur intrinsèque, reflétant l'anticipation d'une hausse du cours.`,s:R`Si on pense que l'action va monter, le droit vaut un peu plus que son calcul théorique.`},
{t:"Capital-investissement",x:R`Apport de fonds propres par des fonds spécialisés dans des sociétés non cotées : capital-risque (création), capital-développement, capital-transmission (LBO), capital-retournement.`,s:R`Des fonds qui deviennent associés d'une entreprise non cotée, à chaque étape de sa vie, pour revendre plus tard avec une plus-value.`},
{t:"Emprunt indivis",x:R`Emprunt auprès d'un seul prêteur. Remboursement in fine, par amortissements constants ou par annuités constantes. Garanties (hypothèque, caution) et covenants (clauses à respecter, sous peine de remboursement anticipé).`,s:R`Le prêt classique de la banque. Elle demande des garanties et impose parfois des règles, comme ne pas trop s'endetter ailleurs.`},
{t:"Emprunt obligataire",x:R`Emprunt auprès de nombreux investisseurs, réservé aux entreprises d'une certaine taille, coût lié à la notation.`,s:R`Le chapitre 2 vu côté entreprise : elle emprunte à des milliers de prêteurs d'un coup.`},
{t:"OCA et OCEANE",x:R`OCA : obligation convertible en actions au choix du porteur. Pour l'émetteur : taux plus faible et possible augmentation de capital différée sans remboursement. OCEANE : conversion en actions nouvelles ou échange contre des actions existantes.`,s:R`Le prêteur peut, s'il le veut, devenir actionnaire. En échange de cette option, il accepte un taux plus bas.`},
{t:"ORA",x:R`Obligation remboursée obligatoirement en actions à l'échéance : quasi-fonds propres.`,s:R`Tu prêtes, mais à la fin tu reçois forcément des actions, pas de l'argent.`},
{t:"OBSA",x:R`Obligation assortie de bons qui permettent de souscrire des actions plus tard à un prix fixé. Les bons sont détachables et négociables.`,s:R`Une obligation avec un « bonus » : des tickets pour acheter des actions plus tard à prix fixé.`},
{t:"Modigliani-Miller sans impôt",x:R`Sur un marché parfait sans impôt, la valeur de l'entreprise ne dépend pas de sa structure financière ; le coût des capitaux propres augmente avec l'endettement, et le CMPC reste constant.`,s:R`Couper le gâteau autrement (dette ou capital) ne le rend pas plus gros.`},
{t:"Modigliani-Miller avec impôt",x:R`Les intérêts sont déductibles : la dette procure une économie d'impôt qui augmente la valeur de l'entreprise.`,s:R`L'État paie une partie de tes intérêts via la baisse d'impôt : l'endettement devient intéressant.`},
{t:"Théorie du compromis",x:R`On s'endette jusqu'au point où l'économie d'impôt est compensée par les coûts de faillite : il existe une structure optimale.`,s:R`La dette est utile, mais trop de dette fait peur à tout le monde. Il y a un juste milieu.`},
{t:"Financement hiérarchique",x:R`Les entreprises préfèrent l'autofinancement, puis la dette, et en dernier l'augmentation de capital, à cause de l'asymétrie d'information.`,s:R`D'abord son propre argent, ensuite la banque, et seulement en dernier recours de nouveaux actionnaires.`},
{t:"Théorie du signal",x:R`Les choix de financement envoient des signaux : l'endettement montre la confiance des dirigeants dans les flux futurs ; une augmentation de capital peut laisser penser que l'action est surévaluée.`,s:R`Si le patron s'endette, il est sûr de rembourser : bon signe. S'il vend des actions, il pense peut-être qu'elles sont trop chères.`},
{t:"Théorie de l'agence",x:R`Dirigeants et actionnaires ont des intérêts divergents. La dette discipline les dirigeants en réduisant la trésorerie disponible à gaspiller.`,s:R`Avec des dettes à rembourser, le dirigeant ne peut pas dépenser l'argent dans des projets de prestige.`}
],
flash:[["Autofinancement ?","CAF − dividendes."],["Les 3 dilutions ?","Bénéfice/dividende par action, capital, contrôle."],["Valeur du DPS ?",R`$P-\frac{NP+nE}{N+n}$`],["OCA ?","Convertible en actions au choix du porteur."],["ORA ?","Remboursée obligatoirement en actions."],["OBSA ?","Obligation + bons de souscription d'actions."],["M&M sans impôt ?","La structure financière ne change pas la valeur."],["M&M avec impôt ?","La dette crée de la valeur (économie d'IS)."],["Pecking order ?","Autofinancement, puis dette, puis capital."],["Covenant ?","Clause d'un prêt que l'emprunteur doit respecter."]],
qcm:[
{q:"CAF 800, dividendes 200. Autofinancement :",o:["1 000","600","800","200"],a:1,e:"800 − 200."},
{q:"10 000 actions à 50 €, émission de 2 500 actions à 40 €. Cours théorique après :",o:["48 €","45 €","50 €","42 €"],a:0,e:R`$(500\,000+100\,000)/12\,500=48$ €, DPS = 2 €.`},
{q:"Le DPS sert à :",o:["Augmenter le dividende","Protéger les anciens actionnaires de la dilution","Payer moins d'impôt","Rembourser la dette"],a:1,e:"Priorité de souscription négociable."},
{q:"Une ORA est remboursée :",o:["En numéraire","Au choix en actions","Obligatoirement en actions","Jamais"],a:2,e:"Quasi-fonds propres."},
{q:"Selon le financement hiérarchique, on préfère d'abord :",o:["L'augmentation de capital","La dette","L'autofinancement","Le crowdfunding"],a:2,e:"Puis dette, puis capital."},
{q:"Selon M&M avec impôt, s'endetter :",o:["Détruit de la valeur","Crée de la valeur","N'a pas d'effet","Augmente le CMPC"],a:1,e:"Économie d'IS sur les intérêts."},
{q:"La théorie de l'agence voit dans la dette :",o:["Un danger uniquement","Un outil de discipline des dirigeants","Un signal négatif","Une source gratuite"],a:1,e:"Moins de trésorerie à gaspiller."},
{q:"Pour l'émetteur, l'intérêt principal d'une OCA :",o:["Un taux plus faible","Aucun remboursement jamais","Pas de dilution","Une meilleure notation"],a:0,e:"Le porteur paie l'option de conversion par un taux plus bas."}
],
exos:[
{n:"Entraînement",t:"Augmentation de capital",e:R`Capital : 100 000 actions, cours 60 €. Émission de 25 000 actions à 50 €. Pose le cours théorique après l'opération et la valeur du DPS. Un actionnaire qui détenait 4 % et ne souscrit pas : que devient sa part ?`,c:R`Cours après $=\dfrac{100\,000\times60+25\,000\times50}{125\,000}=58$ €. DPS = 60 − 58 = 2 €.<br>Sa part tombe à $4\,000/125\,000=3{,}2\,\%$ : dilution du capital et du contrôle (compensée financièrement par la vente de ses DPS).`},
{n:"Type examen",t:"Justifier un choix par une théorie",e:R`Une entreprise rentable, avec beaucoup de trésorerie, finance un rachat par endettement plutôt que par augmentation de capital. Donne deux théories qui justifient ce choix.`,c:R`① <b>M&M avec impôt</b> / <b>compromis</b> : les intérêts réduisent l'impôt, la dette crée de la valeur tant que le risque de faillite reste faible. ② <b>Signal</b> : la dette montre la confiance des dirigeants ; une augmentation de capital aurait pu suggérer une action surévaluée. On peut aussi citer l'<b>agence</b> (discipliner l'usage de la trésorerie abondante) ou le <b>financement hiérarchique</b>.`}
],
mini:[{g:"Ressources internes et capital",items:[{n:"CAF et autofinancement",q:R`CAF 1 200, dividendes 300. Autofinancement ?`,r:R`900.`},{n:"Dilution",q:R`Bénéfice 1 M€, 100 000 actions puis 125 000. BNPA avant et après ?`,r:R`10 € puis 8 €.`},{n:"Droit préférentiel de souscription",q:R`Cours 30 €, cours théorique après émission 28 €. DPS ?`,r:R`2 €.`}]},
{g:"Dettes et hybrides",items:[{n:"Emprunt indivis",q:R`Cite les 3 modes de remboursement d'un emprunt indivis.`,r:R`In fine, amortissements constants, annuités constantes.`},{n:"OCA et OCEANE",q:R`Qui décide de la conversion d'une OCA ?`,r:R`Le porteur (l'obligataire).`},{n:"OBSA",q:R`Que donne le bon d'une OBSA ?`,r:R`Le droit de souscrire des actions plus tard à un prix fixé.`}]},
{g:"Les théories",items:[{n:"Modigliani-Miller sans impôt",q:R`Sans impôt, que devient le CMPC quand la dette augmente ?`,r:R`Il reste constant (le coût des CP monte et compense).`},{n:"Théorie du compromis",q:R`Qu'est-ce qui limite l'intérêt de la dette selon le compromis ?`,r:R`Les coûts de faillite.`},{n:"Théorie du signal",q:R`Une augmentation de capital peut envoyer quel signal ?`,r:R`Que les dirigeants jugent l'action surévaluée.`}]}]
};})();
