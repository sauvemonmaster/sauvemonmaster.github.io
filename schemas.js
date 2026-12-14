/* Schémas visuels ajoutés sous les notions : SMM.schemas[chapitre][titre] */
(function(){
window.SMM=window.SMM||{};
const wrap=(h,cap)=>`<figure class="sch">${h}${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`;
/* frise : dates, flux {rang: montant}, to = rang de la date de calcul */
const frise=(dates,flux,to,cap,res)=>{const n=dates.length,x=i=>30+i*(300/(n-1));
  let s=`<svg viewBox="0 0 360 150" role="img" aria-label="Frise chronologique"><line x1="14" y1="90" x2="348" y2="90" stroke="currentColor" stroke-width="2"/><path d="M348 85l8 5-8 5z" fill="currentColor"/>`;
  Object.keys(flux).map(Number).filter(i=>i!==to).forEach(i=>{const a=x(i),b=x(to),h=Math.max(14,70-Math.abs(b-a)*.2),d=b>a?-1:1;
    s+=`<path d="M${a} 66Q${(a+b)/2} ${h-20} ${b} 66" fill="none" stroke="var(--red)" stroke-width="1.3" stroke-dasharray="4 3"/><path d="M${b} 68l${d*8} -5 ${-d*2} -6z" fill="var(--red)"/>`});
  dates.forEach((t,i)=>{s+=`<circle cx="${x(i)}" cy="90" r="${i===to?7:4}" fill="${i===to?'var(--red)':'currentColor'}"/><text x="${x(i)}" y="112" text-anchor="middle" font-size="13" fill="currentColor">${t}</text>`;
    if(flux[i])s+=`<text x="${x(i)}" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${flux[i]}</text>`});
  if(res)s+=`<text x="${x(to)}" y="138" text-anchor="${to===0?'start':to===n-1?'end':'middle'}" font-size="14" font-weight="700" fill="var(--red)">${res}</text>`;
  return wrap(s+'</svg>',cap)};
const chaine=(etapes,cap)=>wrap(`<div class="sflow">${etapes.map(e=>`<div class="sbox">${e}</div>`).join('<span class="sar">↓</span>')}</div>`,cap);
const grille=(cases,cap,haut,cote)=>wrap(`${haut?`<div class="saxe">${haut}</div>`:''}<div class="sgrid">${cases.map(c=>`<div class="sbox"><b>${c[0]}</b><br>${c[1]}</div>`).join('')}</div>${cote?`<div class="saxe">${cote}</div>`:''}`,cap);
/* courbes dans un repère 360×180 */
const graphe=(xl,yl,body,cap)=>wrap(`<svg viewBox="0 0 360 180" role="img" aria-label="${yl} selon ${xl}"><path d="M40 12V150H345" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="345" y="170" text-anchor="end" font-size="12" fill="currentColor">${xl}</text><text x="8" y="11" font-size="12" fill="currentColor">${yl}</text>${body}</svg>`,cap);
const courbe=(d,c)=>`<path d="${d}" fill="none" stroke="${c||'var(--red)'}" stroke-width="2.5"/>`;
const txt=(x,y,t,c)=>`<text x="${x}" y="${y}" font-size="12" fill="${c||'currentColor'}">${t}</text>`;

SMM.schemas={
'fin-1':{
 'Pourquoi actualiser':frise([0,1,2],{1:'500',2:'500'},0,'On ramène chaque 500 € à aujourd\'hui, puis on additionne.','V0 = 867,77 €'),
 'Valeur acquise d\'un capital (composé)':frise([0,1,2,'…','n'],{0:'C'},4,'La somme avance dans le temps : on multiplie par (1+t) à chaque période.','Vn = C × (1+t)ⁿ'),
 'Valeur acquise d\'une série de versements (1 à n)':frise([0,1,2,3,4],{1:'2 000',2:'2 000',3:'2 000',4:'2 000'},4,'4 versements de la date 1 à la date 4, à 5 %. Tous sont poussés vers la date 4.','V4 = 8 620,25 €'),
 'Le correctif quand le dernier versement est plus tôt':frise([0,1,2,3,4],{0:'2 000',1:'2 000',2:'2 000',3:'2 000'},4,'Versements de 0 à 3, calcul en 4 : il reste 1 période, donc × 1,05.','V4 = 9 051,26 €'),
 'Méthode en 2 comptages':frise([0,1,2,3,4,5,6,7,8],{2:'C',3:'C',4:'C',5:'C'},8,'① 4 versements → puissance 4 dans le crochet. ② De 5 à 8 : 3 périodes → × (1+t)³.','V8 ?'),
 'Valeur actuelle d\'un capital':frise([0,1,2,'…','n'],{4:'C'},0,'La somme recule dans le temps : on divise par (1+t) à chaque période.','V0 = C × (1+t)⁻ⁿ'),
 'Valeur actuelle d\'une série de versements':frise([0,1,2,3,4,5],{1:'3 000',2:'3 000',3:'3 000',4:'3 000',5:'3 000'},0,'5 versements de la date 1 à la date 5, à 6 %. Tous sont ramenés en 0.','V0 = 12 637,09 €'),
 'Rente perpétuelle constante':frise([0,1,2,3,'∞'],{1:'50',2:'50',3:'50',4:'50'},0,'Le même flux pour toujours : V0 = C / t = 50 / 5 %.','V0 = 1 000 €'),
 'Rente perpétuelle croissante':frise([0,1,2,3,'∞'],{1:'100',2:'102',3:'104',4:'…'},0,'Des flux qui grandissent de 2 % : V0 = C1 / (t − g) = 100 / (8 % − 2 %).','V0 = 1 666,67 €')
},
'fin-2':{
 'L\'obligation, un prêt découpé en morceaux':chaine(['<b>Entreprise</b> : besoin de 100 M€','100 000 obligations de 1 000 €','<b>Investisseurs</b> : ils prêtent, touchent un coupon, puis sont remboursés']),
 'Coupon couru':frise(['0 j','73 j','365 j'],{1:'8 €',2:'40 €'},1,'L\'acheteur paie au vendeur la part déjà gagnée : 40 × 73/365.'),
 'Valeur d\'une obligation':frise([0,1,2],{1:'50',2:'1 050'},0,'Année 2 : coupon 50 + remboursement 1 000. Actualisation à 4 %.','V = 1 018,86 €'),
 'Risque de taux':grille([['Taux ↑','Prix ↓'],['Taux ↓','Prix ↑']],'Le taux du marché et le prix d\'une obligation à taux fixe bougent en sens inverse.'),
 'Courbe des taux':graphe('durée','taux',courbe('M45 135Q120 55 340 35')+courbe('M45 90H340','currentColor')+courbe('M45 40Q120 120 340 135','#888')+txt(270,28,'normale','var(--red)')+txt(285,84,'plate')+txt(270,128,'inversée'),'Les trois formes à reconnaître.')
},
'fin-3':{
 'Medaf':graphe('bêta','rentabilité',courbe('M40 115L330 35')+'<circle cx="40" cy="115" r="4" fill="currentColor"/><circle cx="200" cy="71" r="5" fill="currentColor"/><path d="M200 71V150" stroke="currentColor" stroke-dasharray="4 3"/>'+txt(48,132,'taux sans risque')+txt(208,86,'marché (bêta = 1)'),'R = Rf + bêta × (Rm − Rf) : plus le bêta est élevé, plus on exige.'),
 'Risque spécifique':graphe('nombre de titres','risque',courbe('M50 25Q90 105 340 108')+'<path d="M40 115H345" stroke="currentColor" stroke-dasharray="4 3"/>'+txt(210,132,'risque de marché : reste')+txt(95,55,'risque spécifique : disparaît','var(--red)'),'Diversifier supprime le risque spécifique, pas le risque de marché.')
},
'fin-6':{
 'VAN':chaine(['Flux futurs de trésorerie','Actualisation au taux exigé','Somme actualisée − investissement initial','<b>VAN &gt; 0</b> : on accepte · <b>VAN &lt; 0</b> : on rejette']),
 'TIR et ses limites':graphe('taux','VAN',courbe('M50 30Q130 120 330 140')+'<path d="M40 100H345" stroke="currentColor" stroke-dasharray="4 3"/><circle cx="154" cy="100" r="5" fill="var(--red)"/>'+txt(162,92,'TIR : VAN = 0','var(--red)')+txt(48,125,'VAN &gt; 0')+txt(260,122,'VAN &lt; 0'),'Le projet est rentable si le TIR dépasse le taux exigé.')
},
'fin-9':{
 'Valeur terminale':frise([0,1,'…',5,6],{3:'VT5',4:'10 M€'},3,'Tous les flux à partir de l\'année 6 sont résumés en une valeur en 5 : 10 / (8 % − 2 %).','VT5 = 166,7 M€'),
 'Passer de la VGE à la VCP':chaine(['VGE : <b>120</b>','+ actifs hors exploitation : 10','− endettement financier net : 40','− intérêts minoritaires : 5','<b>VCP = 85</b>']),
 'Dividendes en deux phases':frise([0,1,2,3],{1:'2',2:'2,2',3:'2,4 + V3'},0,'Phase 1 : on actualise chaque dividende. Phase 2 : V3 = 35,31 résume la suite.','V0 = 31,97 €')
},
'cg-1':{
 'Triangle de la performance':chaine(['<b>Objectifs</b> ↔ <b>Résultats</b> : efficacité','<b>Moyens</b> ↔ <b>Résultats</b> : efficience','<b>Objectifs</b> ↔ <b>Moyens</b> : pertinence']),
 'Trois niveaux de contrôle':chaine(['<b>Planification stratégique</b> : long terme, direction','<b>Contrôle de gestion</b> : moyen terme, managers','<b>Contrôle opérationnel</b> : quotidien, exécution'])
},
'cg-3':{'Théorie de l\'agence':chaine(['<b>Principal</b> (actionnaire) : confie la gestion','<b>Agent</b> (dirigeant) : agit, sait plus de choses','Risque de conflit d\'intérêts → contrôle et incitations'])},
'cg-5':{
 'Chaîne de valeur (Porter)':chaine(['<b>Soutien</b> : infrastructure · RH · technologie · achats','<b>Principales</b> : logistique entrante → production → logistique sortante → vente → services','<b>Marge</b>']),
 '5 forces de Porter':wrap(`<div class="scross"><div class="sbox" style="grid-area:h">Nouveaux entrants</div><div class="sbox" style="grid-area:g">Fournisseurs</div><div class="sbox sc" style="grid-area:c"><b>Rivalité entre concurrents</b></div><div class="sbox" style="grid-area:d">Clients</div><div class="sbox" style="grid-area:b">Substituts</div></div>`,'Plus les forces sont fortes, moins le secteur est attractif.'),
 'Matrice BCG':grille([['⭐ Vedette','investir'],['❓ Dilemme','choisir'],['🐄 Vache à lait','rentabiliser'],['🐕 Poids mort','abandonner']],'Part de marché relative : forte à gauche, faible à droite.','Croissance du marché : forte en haut, faible en bas'),
 'Matrice d\'Ansoff':grille([['Pénétration','produit actuel, marché actuel'],['Développement produit','nouveau produit, marché actuel'],['Développement marché','produit actuel, nouveau marché'],['Diversification','nouveau produit, nouveau marché']])
},
'cg-6':{'Balanced scorecard':chaine(['<b>Apprentissage</b> : compétences','<b>Processus internes</b> : ce qu\'on doit réussir','<b>Clients</b> : satisfaction','<b>Finances</b> : rentabilité'],'Chaque axe entraîne le suivant.')},
'msi-6':{'Les 4 domaines du SAM':grille([['Stratégie d\'affaires','externe · métier'],['Stratégie TI','externe · technologie'],['Organisation et processus','interne · métier'],['Infrastructure et processus SI','interne · technologie']])},
'msi-9':{'Triangle qualité-coûts-délais':wrap('<svg viewBox="0 0 360 150" role="img" aria-label="Triangle qualité coûts délais"><path d="M180 28L290 120H70z" fill="none" stroke="var(--red)" stroke-width="2.5"/><g fill="currentColor" font-size="14" font-weight="700" text-anchor="middle"><text x="180" y="18">Qualité</text><text x="55" y="140">Coûts</text><text x="305" y="140">Délais</text></g></svg>','Changer un sommet a un effet sur les deux autres.')},
'msi-12':{'Cloud et modèles de service':chaine(['<b>SaaS</b> : on utilise le logiciel','<b>PaaS</b> : on développe sur une plateforme','<b>IaaS</b> : on loue serveurs, stockage, réseau'])},
'msi-13':{'Tacite et explicite':grille([['Socialisation','tacite → tacite'],['Externalisation','tacite → explicite'],['Internalisation','explicite → tacite'],['Combinaison','explicite → explicite']],'Modèle SECI (Nonaka et Takeuchi).')}
};
})();
