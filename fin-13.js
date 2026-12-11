(function(){const R=String.raw;window.SMM=window.SMM||{};SMM.chap=SMM.chap||{};
SMM.chap["fin-13"]={
ue:"finance",titre:"Synthèse et comparaison des méthodes",source:"Cours 2 · Partie 3 · chapitre 6",
but:"Comparer les méthodes d'évaluation, connaître leurs limites, et passer de la valeur au prix grâce aux primes et décotes.",
examen:"Questions de réflexion du Dossier 3 : quelle méthode pour quelle société, quelle limite, quelle prime ou décote appliquer.",
fiche:[
{h:"Primes et décotes",b:R`<table><tr><th>Ajustement</th><th>Quand</th></tr>
<tr><td>Prime de contrôle</td><td>l'acheteur prend le contrôle et espère des synergies : il paie plus</td></tr>
<tr><td>Décote d'illiquidité</td><td>titres difficiles à revendre (non coté, minoritaire, faible flottant)</td></tr>
<tr><td>Décote de holding</td><td>une holding vaut moins que la somme de ses participations (frais, fiscalité, absence de contrôle direct)</td></tr></table>`},
{h:"Quelle méthode, pour quoi",b:R`<table><tr><th>Méthode</th><th>Adaptée à</th><th>Limites</th></tr>
<tr><td>FTDE</td><td>sociétés avec un plan d'affaires fiable</td><td>prévisions incertaines, poids énorme de la valeur terminale, sensibilité au taux</td></tr>
<tr><td>Dividendes</td><td>sociétés matures qui distribuent</td><td>dépend de la politique de distribution ; Medaf discutable</td></tr>
<tr><td>Comparables</td><td>secteurs avec beaucoup de sociétés cotées</td><td>vrais comparables rares, dépend de l'humeur du marché</td></tr>
<tr><td>ANCC</td><td>holdings, sociétés patrimoniales, liquidation</td><td>ignore la rentabilité future et l'immatériel</td></tr>
<tr><td>Mixte (praticiens)</td><td>PME rentables avec patrimoine</td><td>pondérations arbitraires</td></tr></table>
<p>Aucune méthode ne suffit : on croise plusieurs approches (évaluation <b>multicritère</b>) pour obtenir une <b>fourchette</b>, base de la négociation.</p>`}
],
pieges:["Le prix final peut s'écarter de la valeur : primes et décotes l'expliquent.","Ne jamais conclure sur une seule méthode : toujours une fourchette."],
notions:[
{t:"Prime de contrôle",x:R`Supplément payé pour obtenir le contrôle d'une société, justifié par les synergies et le pouvoir de décision.`,s:R`Acheter la majorité permet de décider : ça vaut plus cher qu'une petite part.`},
{t:"Décote d'illiquidité",x:R`Réduction de valeur de titres difficiles à revendre.`,s:R`Moins c'est facile à revendre, moins on paie.`},
{t:"Décote de holding",x:R`La valeur d'une holding est souvent inférieure à la somme de ses participations : frais de structure, fiscalité, investisseurs qui préfèrent détenir directement.`,s:R`Un panier vaut moins que la somme de ce qu'il contient, parce qu'il faut payer le panier.`},
{t:"Limites des flux",x:R`Prévisions incertaines, valeur terminale qui pèse souvent plus de la moitié de la valeur, forte sensibilité au taux d'actualisation et au taux de croissance.`,s:R`Un petit changement de taux et la valeur bouge énormément.`},
{t:"Limites des comparables",x:R`Il est difficile de trouver de vrais comparables, et la valeur dépend de l'humeur du marché au moment de l'évaluation.`,s:R`Si toute la Bourse est euphorique, la cible paraît chère aussi.`},
{t:"Limites de l'ANCC",x:R`Il ignore la capacité bénéficiaire et les actifs immatériels ; les approches mixtes atténuent ce défaut.`,s:R`Il voit ce que l'entreprise possède, pas ce qu'elle sait faire.`},
{t:"Approche multicritère",x:R`On combine plusieurs méthodes pour obtenir une fourchette de valeurs, qui sert de base à la négociation.`,s:R`On croise plusieurs avis pour avoir une idée plus solide.`}
],
flash:[["Prime de contrôle ?","Supplément payé pour prendre le contrôle."],["Décote de holding ?","Holding < somme de ses participations."],["Méthode adaptée à une holding ?","ANCC (patrimoniale)."],["Principale limite des FTDE ?","Prévisions incertaines, poids de la valeur terminale."]],
qcm:[{q:"Méthode la plus adaptée à une holding patrimoniale :",o:["FTDE","ANCC","PER","Gordon"],a:1,e:"Sa valeur, c'est son patrimoine."},{q:"Un acheteur paie 20 % au-dessus de la valeur pour obtenir 51 % du capital :",o:["Décote d'illiquidité","Prime de contrôle","Décote de holding","Goodwill négatif"],a:1,e:"Il paie le pouvoir de décider et les synergies attendues."},{q:"La valeur terminale dans un DCF :",o:["Est négligeable","Pèse souvent très lourd","Est toujours nulle","Remplace la VGE"],a:1,e:"D'où la sensibilité aux hypothèses."}],
exos:[{n:"Type examen",t:"Choisir les méthodes",e:R`Pour chaque société, propose une méthode adaptée et justifie : (a) une holding qui détient des immeubles ; (b) une start-up sans bénéfice ; (c) un groupe coté mature qui distribue régulièrement.`,c:R`(a) <b>ANCC</b> : sa valeur repose sur ses actifs ; éventuellement une décote de holding.<br>(b) <b>Valeur future actualisée</b> à un taux élevé (méthode start-up) ou comparables de levées de fonds.<br>(c) <b>Dividendes actualisés</b> (Gordon-Shapiro), croisés avec les <b>FTDE</b> et le <b>PER</b> des comparables.`}],
mini:[{g:"Ajustements et choix",items:[{n:"Décote d'illiquidité",q:R`Participation minoritaire dans une société non cotée : prime ou décote ?`,r:R`Décote (illiquidité, absence de contrôle).`},{n:"Approche multicritère",q:R`Pourquoi croiser plusieurs méthodes ?`,r:R`Chacune a des limites ; on obtient une fourchette plus fiable pour négocier.`}]}]
};})();
