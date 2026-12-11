(function(){const R=String.raw;window.SMM=window.SMM||{};SMM.chap=SMM.chap||{};
SMM.chap["fin-12"]={
ue:"finance",titre:"Autres évaluations particulières",source:"Cours 2 · Partie 3 · chapitre 5",
but:"Évaluer des actifs que les méthodes classiques traitent mal : l'immobilier (comparaison, revenu, coût de remplacement) et les start-up (valeur future actualisée à un taux élevé).",
examen:"Peut apparaître en petite question du Dossier 3 : valeur d'un bien immobilier avec décote, ou valeur actuelle d'une start-up.",
fiche:[
{h:"L'immobilier : trois méthodes combinables",b:R`<table><tr><th>Méthode</th><th>Calcul</th></tr>
<tr><td>Comparaison</td><td>prix au m² de biens comparables × surface, puis décote éventuelle (taille, liquidité)</td></tr>
<tr><td>Revenu</td><td>loyers nets actualisés, ou loyer annuel / taux de rendement attendu</td></tr>
<tr><td>Coût de remplacement</td><td>valeur du terrain + coût de reconstruction à neuf − vétusté</td></tr></table>`},
{h:"Les start-up",b:R`<p>Pas de bénéfice, pas d'historique, beaucoup d'incertitude. On estime la valeur des capitaux propres <b>au moment où elle deviendra rentable</b> (multiple × bénéfice futur), puis on l'actualise à un <b>taux très élevé</b> (exigence du capital-risque, 25 % et plus).</p>
<p class="f">$VCP_0=\text{bénéfice futur}\times\text{multiple}\times(1+t)^{-n}$</p>`}
],
pieges:["Ne pas oublier la décote quand le bien est plus difficile à vendre que les comparables.","Pour une start-up, on actualise la valeur FUTURE au taux exigé, pas un bénéfice actuel inexistant."],
notions:[
{t:"Pourquoi des méthodes spécifiques",x:R`Les biens immobiliers et les start-up n'ont pas des flux réguliers ou des comparables classiques : il faut des méthodes adaptées.`,s:R`Un immeuble ou une start-up ne s'évaluent pas comme une PME qui fait des bénéfices réguliers.`},
{t:"Immobilier par comparaison",x:R`Inducteur : le prix au m². Valeur = prix au m² des comparables × surface du bien.`,s:R`Les appartements du quartier se vendent 6 000 €/m² : un 100 m² vaut environ 600 000 €.`,f:1},
{t:"Décote pour manque de liquidité",x:R`Si le bien est plus difficile à vendre que les comparables (taille, spécificité), on applique une décote : valeur × (1 − décote).`,s:R`Un immeuble énorme trouve moins d'acheteurs : on baisse le prix.`,f:1},
{t:"Immobilier par le revenu",x:R`Simplifiée : loyer annuel / taux de rendement attendu. Détaillée : loyers nets futurs et valeur de revente actualisés.`,s:R`Un immeuble vaut ce qu'il rapporte en loyers, comme une rente.`,f:1},
{t:"Immobilier par le coût de remplacement",x:R`Valeur du terrain + coût de reconstruction à neuf − vétusté.`,s:R`Combien coûterait-il de reconstruire la même chose aujourd'hui, en tenant compte de l'usure ?`},
{t:"Start-up",x:R`On estime la valeur des capitaux propres quand l'entreprise sera rentable (multiple × bénéfice), puis on l'actualise à un taux élevé.`,s:R`Elle ne gagne rien aujourd'hui : on imagine combien elle vaudra quand elle gagnera de l'argent, puis on la ramène à aujourd'hui avec un taux très exigeant, parce que c'est très risqué.`,f:1}
],
flash:[["Inducteur immobilier par comparaison ?","Le prix au m²."],["Coût de remplacement ?","Terrain + reconstruction à neuf − vétusté."],["Start-up : quel taux ?","Un taux très élevé (capital-risque)."]],
qcm:[{q:"Comparable 3,6 M€ pour 600 m², bien de 1 000 m², décote 20 %. Valeur :",o:["6 M€","4,8 M€","3,6 M€","7,2 M€"],a:1,e:R`$6\,000\times1\,000\times0{,}8$.`},{q:"Bénéfice futur 200 k€ dans 2 ans, multiple 4, taux 25 %. Valeur actuelle :",o:[R`$800\times1{,}25^{-2}$`,R`$200\times1{,}25^{-2}$`,R`$800\times1{,}25^{2}$`,"800"],a:0,e:"Valeur future 800 actualisée sur 2 ans (= 512 k€)."}],
exos:[{n:"Entraînement",t:"Valeur d'une start-up",e:R`Une start-up devrait dégager un bénéfice moyen de 300 k€ dans 3 ans. Multiple du résultat net des sociétés comparables : 5. Taux exigé par les investisseurs : 30 %. Pose la valeur actuelle des capitaux propres.`,c:R`Valeur future = 300 × 5 = 1 500 k€. Valeur actuelle $=1\,500\times1{,}3^{-3}$.`}],
mini:[{g:"Immobilier et start-up",items:[{n:"Immobilier par le revenu",q:R`Loyer net annuel 60 k€, rendement attendu 5 %. Valeur simplifiée ?`,r:R`1,2 M€.`},{n:"Décote pour manque de liquidité",q:R`Valeur avant décote 2 M€, décote 15 %. Valeur ?`,r:R`1,7 M€.`}]}]
};})();
