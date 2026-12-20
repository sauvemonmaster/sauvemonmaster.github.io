(function(){const R=String.raw;window.SMM=window.SMM||{};SMM.chap=SMM.chap||{};
SMM.chap["fin-11"]={
ue:"finance",titre:"Les approches patrimoniales et mixtes",source:"Cours 2 · Partie 3 · chapitre 4",
but:"Évaluer une entreprise par ce qu'elle possède (ANC puis ANCC), puis compléter avec le goodwill et la valeur de rendement (méthode indirecte des praticiens).",
examen:"Dossier 3. En 2026 : « posez le calcul de l'ANCC de la société S4 ». Il faut connaître les corrections et la fiscalité différée, au taux d'IS donné par l'énoncé (25 % en 2026).",
fiche:[
{h:"Deux approches : patrimoniale ou mixte ?",b:R`<table><tr><th></th><th>Méthode 1 : ANCC (patrimoniale)</th><th>Méthode 2 : méthode des praticiens (mixte)</th></tr>
<tr><td>Principe</td><td>la richesse accumulée, actifs et passifs à leur valeur actuelle</td><td>moyenne de l'ANCC et de la valeur de rendement</td></tr>
<tr><td>Limite</td><td>ignore les bénéfices futurs et les actifs immatériels</td><td>le goodwill est la moitié de l'écart $VR-ANCC$</td></tr></table>
<p><b>Exemple</b> (exercice du cours) : capitaux propres après répartition 5 000, frais d'établissement 60, terrain de 400 (valeur actuelle 700), subvention 120, IS 25 %. $ANCC=5\,000-60\times0{,}75+300\times0{,}75-120\times0{,}25$.<br>Méthode des praticiens : ANCC 2 000, bénéfice futur 240, coût des fonds propres 8 % ⇒ $VR=3\,000$, valeur $=(2\,000+3\,000)/2=2\,500$, goodwill 500.</p>`},
{h:"De l'ANC à l'ANCC",b:R`<p class="f">$ANC=\text{actif réel}-\text{dettes et provisions}=\text{capitaux propres après répartition}-\text{actifs fictifs}$</p>
<p>Actifs fictifs (sans valeur de revente) : frais d'établissement, charges à répartir, primes de remboursement des obligations…</p>
<p class="f">$ANCC\;(=ANR)=ANC\pm\text{plus ou moins-values sur actifs et passifs}\pm\text{fiscalité différée}$</p>
<table><tr><th>Correction</th><th>Effet fiscal (taux d'IS de l'énoncé)</th></tr>
<tr><td>Plus-value latente sur un actif</td><td>− IS latent à payer</td></tr>
<tr><td>Moins-value / actif fictif supprimé</td><td>+ économie d'IS</td></tr>
<tr><td>Subventions d'investissement, amortissements dérogatoires (passifs à reprendre)</td><td>− IS à payer sur la reprise</td></tr></table>`},
{h:"Goodwill et méthode des praticiens",b:R`<p>L'ANCC ignore l'immatériel non inscrit au bilan (clientèle, savoir-faire, marque créée). Le <b>goodwill</b> le mesure :</p>
<p class="f">$\text{Valeur des CP}=ANCC_{\text{hors fonds commercial}}+GW$</p>
<p><b>Valeur de rendement</b> : $VR=\dfrac{\text{bénéfice (ou dividende) futur}}{\text{coût des fonds propres}}$</p>
<p><b>Méthode indirecte des praticiens</b> : $\text{Valeur}=\dfrac{ANCC+VR}{2}$, d'où $GW=\dfrac{VR-ANCC}{2}$. On peut pondérer autrement (ex. 25 % ANCC, 75 % VR).</p>`}
],
pieges:["ANCC et ANR sont la même chose.","Retirer les actifs fictifs (avec l'économie d'IS correspondante).","Chaque plus-value latente porte un impôt latent : ne l'oublie pas.","Utilise le taux d'IS donné par l'énoncé (25 % en 2026), pas un ancien taux d'un tiers.","Ne compte pas deux fois le fonds commercial : ANCC hors fonds commercial + goodwill."],
notions:[
{t:"Principe de l'approche patrimoniale",x:R`On évalue l'entreprise par la richesse accumulée (son patrimoine) et non par ses flux futurs.`,s:R`On fait l'inventaire de tout ce que possède l'entreprise, moins ce qu'elle doit.`},
{t:"ANC",x:R`$ANC=\text{actif réel}-\text{dettes et provisions}$, ou $\text{capitaux propres après répartition}-\text{actifs fictifs}$. Simple mais en valeurs comptables historiques.`,s:R`Le bilan tel quel, sans ce qui n'a aucune valeur de revente.`,f:1},
{t:"Actifs fictifs",x:R`Postes de l'actif sans valeur de cession : frais d'établissement, charges à répartir, primes de remboursement des obligations. On les retire.`,s:R`Des lignes du bilan qu'on ne pourrait jamais vendre : on les enlève.`},
{t:"ANCC (ou ANR)",x:R`ANC corrigé : chaque actif et passif réévalué à sa valeur actuelle, avec la fiscalité différée correspondante.`,s:R`On remplace les valeurs « d'achat » par les valeurs d'aujourd'hui. Un terrain acheté 100 il y a 20 ans vaut peut-être 300.`,f:1},
{t:"Fiscalité différée",x:R`Une plus-value latente entraîne un impôt latent (en moins) ; une moins-value ou un actif fictif supprimé entraîne une économie d'impôt (en plus). Les passifs « destinés à être repris » (subventions, amortissements dérogatoires) sont des capitaux propres, diminués de l'IS futur.`,s:R`Si tu vendais tout au prix du jour, tu paierais de l'impôt sur les gains : on le déduit dès maintenant.`},
{t:"Limites de l'ANCC",x:R`Il ignore la capacité bénéficiaire future et les actifs immatériels non inscrits au bilan.`,s:R`Une start-up sans locaux mais avec de super clients vaudrait presque rien en ANCC : ce n'est pas réaliste.`},
{t:"Goodwill",x:R`Valeur des actifs immatériels non inscrits au bilan (clientèle, réputation, savoir-faire) : écart entre la valeur des capitaux propres et l'ANCC hors fonds commercial.`,s:R`Ce que vaut l'entreprise « en plus » de ses biens : ses clients fidèles, son nom.`},
{t:"Valeur de rendement",x:R`$VR=\dfrac{\text{bénéfice ou dividende futur}}{\text{coût des fonds propres}}$ : capitalisation de la rentabilité.`,s:R`La valeur tirée de ce que l'entreprise rapporte chaque année.`,f:1},
{t:"Méthode indirecte des praticiens",x:R`Valeur = moyenne de l'ANCC et de la VR : $\dfrac{ANCC+VR}{2}$. Le goodwill est la moitié de l'écart VR − ANCC. On peut changer les poids selon le profil de l'entreprise.`,s:R`On fait la moyenne entre ce que l'entreprise possède et ce qu'elle rapporte.`,f:1}
],
flash:[["ANC ?","Actif réel − dettes (ou CP après répartition − actifs fictifs)."],["ANCC = ?","ANR (actif net réévalué)."],["Plus-value latente : effet fiscal ?","Impôt latent en moins."],["Valeur de rendement ?","Bénéfice futur / coût des fonds propres."],["Méthode des praticiens ?","(ANCC + VR) / 2."],["Goodwill par les praticiens ?","(VR − ANCC) / 2."]],
qcm:[{q:"ANC 1 000, terrain sous-évalué de 200, IS 25 %. ANCC :",o:["1 200","1 150","1 050","1 000"],a:1,e:"1 000 + 200 − 50."},{q:"Frais d'établissement de 40 à l'actif, IS 25 %. Effet sur l'ANCC :",o:["−40","−30","+10","0"],a:1,e:"On retire 40, on récupère 10 d'économie d'IS."},{q:"ANCC 800, VR 1 200 (praticiens). Valeur :",o:["800","1 000","1 200","2 000"],a:1,e:"Moyenne."},{q:"L'ANCC néglige surtout :",o:["Les dettes","Les immatériels non inscrits au bilan","Les stocks","La trésorerie"],a:1,e:"D'où le goodwill."}],
exos:[{n:"Type examen",t:"Poser un ANCC (format 2026)",e:R`Capitaux propres après répartition : 5 000. Frais d'établissement : 60. Terrain : valeur comptable 400, valeur actuelle 700. Subvention d'investissement au passif : 120. IS 25 %. Pose l'ANCC.`,c:R`$ANCC=5\,000-60\times(1-0{,}25)+(700-400)\times(1-0{,}25)-120\times0{,}25$<br>La subvention est déjà dans les capitaux propres : on retire seulement l'IS qui sera payé sur sa reprise.`},{n:"Entraînement",t:"Méthode des praticiens",e:R`ANCC hors fonds commercial 2 000. Bénéfice futur 240, coût des fonds propres 8 %. Pose la valeur et le goodwill.`,c:R`$VR=240/0{,}08=3\,000$. Valeur $=(2\,000+3\,000)/2=2\,500$. Goodwill = 500.`}],
mini:[{g:"Corrections",items:[{n:"Fiscalité différée",q:R`Moins-value de 80 sur un stock, IS 25 %. Effet net sur l'ANCC ?`,r:R`−60.`},{n:"Actifs fictifs",q:R`Cite deux actifs fictifs.`,r:R`Frais d'établissement, charges à répartir (aussi : primes de remboursement des obligations).`},{n:"Valeur de rendement",q:R`Bénéfice 50, coût des fonds propres 10 %. VR ?`,r:R`500.`}]}]
};})();
