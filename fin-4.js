(function(){const R=String.raw;window.SMM=window.SMM||{};SMM.chap=SMM.chap||{};
SMM.chap["fin-4"]={
ue:"finance",titre:"La valeur et l'information",source:"Cours 1 · chapitre 4",
but:"Comprendre si le cours de Bourse reflète la « vraie » valeur d'une action : ce que dit l'efficience des marchés, et ce que la finance comportementale lui oppose.",
examen:"Surtout des questions de réflexion courtes dans le Dossier 1 : que déduire d'un cours qui ne réagit pas à une annonce ? quelle forme d'efficience ? quel biais ? Sert aussi pour le QCU.",
fiche:[
{h:"Le principe",b:R`<p>Un marché est <b>efficient</b> si le cours reflète à tout moment toute l'information disponible : il est alors égal à la valeur de l'action, et personne ne peut gagner durablement plus que le marché.</p>
<table><tr><th>Pour estimer la valeur</th><th>On s'appuie sur</th></tr>
<tr><td>Analyse fondamentale</td><td>les flux futurs de l'entreprise (résultats, dividendes, stratégie)</td></tr>
<tr><td>Analyse des cours (technique, graphique)</td><td>l'historique des cours : on suppose que le passé se répète</td></tr></table>`},
{h:"L'arbitrage, moteur de l'efficience",b:R`<p>Si un même actif a deux prix, on achète le moins cher et on revend le plus cher, sans risque. Ces opérations font converger les prix : c'est la <b>loi du prix unique</b>. Sur un marché efficient, les cours s'ajustent instantanément à toute nouvelle information.</p>`},
{h:"Les trois formes d'efficience (E. Fama, 1965)",b:R`<table><tr><th>Forme</th><th>Le cours intègre…</th><th>Conséquence</th></tr>
<tr><td>Faible</td><td>tous les cours passés</td><td>l'analyse technique ne permet pas de battre le marché</td></tr>
<tr><td>Semi-forte</td><td>+ toute l'information publique (comptes, annonces)</td><td>l'analyse fondamentale de l'information publiée n'apporte plus d'avantage</td></tr>
<tr><td>Forte</td><td>+ l'information privée (initiés)</td><td>même un initié ne pourrait pas gagner plus : peu réaliste, et le délit d'initié est interdit</td></tr></table>`},
{h:"Finance comportementale, anomalies et bulles",b:R`<p>Les investisseurs ne sont pas toujours rationnels : leurs <b>biais</b> (excès de confiance, mimétisme, aversion aux pertes, ancrage) peuvent écarter durablement les cours de la valeur.</p>
<p><b>Anomalie boursière</b> : rentabilité anormale répétée que l'efficience n'explique pas (effet janvier, effet taille…). <b>Bulle spéculative</b> : hausse des cours déconnectée de la valeur, entretenue par l'espoir de revendre plus cher, jusqu'à l'éclatement (bulle Internet de 2000).</p>`}
],
pieges:["Efficient ne veut pas dire « sans erreur » : les écarts existent mais sont imprévisibles et vite corrigés.","Les trois formes s'emboîtent : la forte inclut la semi-forte, qui inclut la faible.","Un cours qui ne réagit pas à une annonce : soit marché pas efficient, soit information déjà anticipée. Donne les deux.","Anomalie (rentabilité anormale répétée) ≠ bulle (cours déconnecté de la valeur)."],
notions:[
{t:"Marché efficient",x:R`Un marché est efficient si le cours reflète à tout moment toute l'information disponible : il est égal à la valeur de l'action.`,
 s:R`Dès qu'une info sort, le prix s'ajuste. Personne ne peut acheter « une bonne affaire » cachée, puisque tout est déjà dans le prix.`},
{t:"À quoi sert un marché efficient",x:R`Il oriente l'épargne vers les entreprises qui créent le plus de valeur, car les prix envoient les bons signaux.`,
 s:R`Si les prix sont justes, l'argent va vers les entreprises qui le méritent.`},
{t:"Analyse fondamentale",x:R`Elle estime la valeur à partir des flux futurs de l'entreprise (résultats, dividendes, perspectives) et la compare au cours.`,
 s:R`On étudie l'entreprise elle-même : est-ce qu'elle va gagner de l'argent ? Si oui, l'action vaut cher.`},
{t:"Analyse des cours (technique, graphique)",x:R`Elle cherche dans l'historique des cours des tendances et des figures qui se répéteraient (supports, résistances, tendances).`,
 s:R`On ne regarde pas l'entreprise, seulement la courbe du cours, en pariant que le passé se répète.`},
{t:"Arbitrage et loi du prix unique",x:R`Acheter un actif là où il est moins cher et le revendre là où il est plus cher, sans risque. Ces opérations font converger les prix : deux actifs identiques ont le même prix.`,
 s:R`Si une même action vaut 10 € à Paris et 10,20 € à Francfort, tout le monde achète à Paris et vend à Francfort jusqu'à ce que l'écart disparaisse.`},
{t:"Ajustement des cours",x:R`Sur un marché efficient, le cours s'ajuste instantanément et correctement à toute information nouvelle.`,
 s:R`Bonne nouvelle annoncée à 9 h : le cours monte à 9 h, pas le lendemain.`},
{t:"Forme faible",x:R`Le cours intègre toute l'information contenue dans les cours passés. L'analyse technique ne permet donc pas de battre le marché. C'est le niveau minimum d'efficience.`,
 s:R`Regarder la courbe d'hier ne t'aide pas à deviner celle de demain.`},
{t:"Forme semi-forte",x:R`Le cours intègre aussi toute l'information publique (comptes, communiqués, presse). Elle exige une information rapide et accessible à tous.`,
 s:R`Dès que les résultats sont publiés, le prix en tient compte. Lire le communiqué après tout le monde ne te donne aucune avance.`},
{t:"Forme forte",x:R`Le cours intègre même l'information privée. En théorie, un initié ne pourrait pas en profiter. En pratique, l'information privilégiée existe et son usage est un délit : la forme forte est peu compatible avec la réalité.`,
 s:R`Même un dirigeant qui connaît un secret ne pourrait pas gagner plus. Dans la vraie vie, c'est faux, c'est pour ça que le délit d'initié est puni.`},
{t:"Finance comportementale",x:R`Elle part du constat que les investisseurs ne sont pas toujours rationnels : leurs biais psychologiques peuvent rendre les titres durablement sur ou sous-évalués.`,
 s:R`Les investisseurs sont des humains : ils ont peur, s'emballent, se copient. Les prix peuvent donc être faux longtemps.`},
{t:"Biais comportementaux",x:R`Excès de confiance, mimétisme (comportement moutonnier), aversion aux pertes, ancrage sur un prix de référence.`,
 s:R`« Je suis plus fort que les autres », « tout le monde achète donc j'achète », « je ne vends pas à perte », « elle valait 100, elle va y revenir ».`},
{t:"Anomalies boursières",x:R`Rentabilités anormales qui se répètent et que l'efficience n'explique pas : effet janvier, effet week-end, effet taille…`,
 s:R`Des « bizarreries » qui reviennent régulièrement, comme des actions qui montent plus souvent en janvier.`},
{t:"Bulle spéculative",x:R`Hausse des cours déconnectée de la valeur fondamentale, entretenue par l'espoir de revendre plus cher. Quand elle éclate, les cours chutent brutalement. Exemple : la bulle Internet (2000).`,
 s:R`Tout le monde achète parce que ça monte, pas parce que l'entreprise vaut ce prix. Un jour, plus personne n'achète et tout s'effondre.`}
],
flash:[["Marché efficient ?","Le cours reflète toute l'information disponible."],["Forme faible ?","Le cours intègre les cours passés."],["Forme semi-forte ?","+ toute l'information publique."],["Forme forte ?","+ l'information privée."],["Qui a défini les 3 formes ?","E. Fama (1965)."],["Loi du prix unique ?","Deux actifs identiques ont le même prix (grâce à l'arbitrage)."],["Analyse fondamentale ?","Valeur à partir des flux futurs de l'entreprise."],["Analyse technique ?","Prévoir à partir de l'historique des cours."],["Bulle spéculative ?","Cours déconnecté de la valeur, jusqu'à l'éclatement."],["Cite deux biais comportementaux.","Excès de confiance, mimétisme (aussi : aversion aux pertes, ancrage)."]],
qcm:[
{q:"Si le marché est efficient au sens faible, l'analyse technique :",o:["Permet de battre le marché","Ne permet pas de battre le marché","Est obligatoire","Remplace l'analyse fondamentale"],a:1,e:"Les cours passés sont déjà intégrés."},
{q:"La forme d'efficience la moins réaliste est :",o:["Faible","Semi-forte","Forte","Aucune"],a:2,e:"L'information privilégiée existe ; son usage est un délit."},
{q:"Le cours ne bouge pas à l'annonce d'une dégradation de note. On peut dire :",o:["Le marché n'est pas efficient, forcément","L'information était peut-être déjà anticipée, ou le marché n'est pas efficient","Le marché est forcément efficient","La note est fausse"],a:1,e:"Deux hypothèses à donner."},
{q:"Ce qui rapproche les prix d'un même actif sur deux marchés :",o:["La spéculation","L'arbitrage","La notation","Le flottant"],a:1,e:"Loi du prix unique."},
{q:"L'effet janvier est :",o:["Une bulle","Une anomalie boursière","Un biais","Une forme d'efficience"],a:1,e:"Rentabilité anormale répétée."},
{q:"« Tout le monde achète, donc j'achète » illustre :",o:["L'ancrage","Le mimétisme","L'aversion aux pertes","L'arbitrage"],a:1,e:"Comportement moutonnier."},
{q:"La bulle Internet a éclaté vers :",o:["1987","2000","2008","2020"],a:1,e:"Exemple du cours."},
{q:"La forme semi-forte intègre :",o:["Seulement les cours passés","Les cours passés et l'information publique","L'information privée","Les rumeurs uniquement"],a:1,e:"Les formes s'emboîtent."}
],
exos:[
{n:"Entraînement",t:"Quelle forme d'efficience ?",e:R`Pour chaque situation, indique la forme d'efficience remise en cause : (a) un logiciel gagne durablement en repérant des figures sur les graphiques ; (b) des investisseurs gagnent en achetant juste après la publication de bons résultats ; (c) un dirigeant gagne en achetant avant d'annoncer un rachat.`,
 c:R`(a) Forme faible. (b) Forme semi-forte. (c) Forme forte.`},
{n:"Type examen",t:"Une annonce sans effet",e:R`L'agence S&P dégrade la note d'une entreprise de AA− à BB. Le cours de ses obligations ne bouge presque pas. Que peux-tu en déduire sur l'efficience du marché ?`,
 c:R`Deux hypothèses : ① le marché n'est pas efficient, le cours n'intègre pas une information pourtant publique ; ② l'information était déjà connue ou anticipée par les analystes, elle était « déjà dans les cours » : le marché est alors efficient.`},
{n:"Type examen",t:"Bulle ou pas ?",e:R`Une société sans bénéfice voit son cours multiplié par 6 en un an. Les acheteurs déclarent miser sur une revente rapide. Explique en quoi cela ressemble à une bulle et quel courant l'explique le mieux.`,
 c:R`Le cours n'est plus relié à la valeur fondamentale (aucun flux futur ne justifie ce prix) et les achats reposent sur l'espoir de revendre plus cher : c'est la définition d'une bulle. La <b>finance comportementale</b> l'explique (mimétisme, excès de confiance), là où l'efficience ne le peut pas.`}
],
mini:[{g:"Efficience",items:[
{n:"Marché efficient",q:R`Sur un marché efficient, peut-on gagner durablement plus que le marché ?`,r:R`Non.`},
{n:"Arbitrage et loi du prix unique",q:R`Même obligation à 99 % sur un marché, 99,4 % sur un autre. Que font les arbitragistes ?`,r:R`Ils achètent à 99 % et revendent à 99,4 %, ce qui rapproche les prix.`},
{n:"Forme faible",q:R`Quel outil devient inutile si l'efficience faible est vérifiée ?`,r:R`L'analyse technique (graphique).`},
{n:"Forme forte",q:R`Pourquoi la forme forte est-elle peu réaliste ?`,r:R`Parce que l'information privilégiée existe et procure un avantage ; c'est pour ça que son usage est un délit.`}]},
{g:"Comportements et anomalies",items:[
{n:"Biais comportementaux",q:R`Un investisseur refuse de vendre une action en perte en espérant revenir à son prix d'achat. Quels biais ?`,r:R`Aversion aux pertes et ancrage.`},
{n:"Anomalies boursières",q:R`Anomalie ou bulle : les petites capitalisations rapportent en moyenne plus chaque année ?`,r:R`Anomalie (effet taille).`},
{n:"Bulle spéculative",q:R`Que se passe-t-il quand une bulle éclate ?`,r:R`Les cours chutent brutalement vers (ou sous) la valeur fondamentale.`}]}]
};})();
