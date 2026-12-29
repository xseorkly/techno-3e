/* La lampe LED de bureau et son bloc secteur : contenu de l'objet, de la panne et du bilan */
const BLOC=['bloc_bas','bloc_haut','broches','transformateur','carte_bloc','carte_bloc_c'];
const eclaire=(X,k)=>{X.lueur('diffuseur','#FFDF7A',.95*k);X.lueur('leds','#FFC21A',.9*k);
 if(X.ouv<.05&&k>.02){const c=X.creer('faisceau',T=>{const m=new T.Mesh(new T.CylinderGeometry(43,82,150,48,1,true),new T.MeshBasicMaterial({color:'#FFD65C',transparent:true,opacity:.4,depthWrite:false,side:T.DoubleSide}));m.rotation.x=Math.PI/2;m.position.set(-65,-14,77);return m});c.material.opacity=.42*k}};
/* clignotement lent et doux, pour ne gêner personne */
const vacille=X=>X.calme?.4:.55+.45*Math.sin(X.t*6)*Math.cos(X.t*2.3);
const D=22;
export default {
 maquette:'https://claude.ai/artifact/Cq3ZYvikidFGz6cKv2cyYM',
 haut:true,bille:3,metal:/radiateur|bras|broches/,
 eclate:{bloc_bas:[D,0,0],bloc_haut:[D,0,88],broches:[D,-26,0],transformateur:[D,0,54],carte_bloc:[D,0,28],carte_bloc_c:[D,0,28],cable:[D,0,0],fiche:[13,0,0]},
 but:'Une seule chaîne ici : la chaîne d’énergie.',fin:'Où passe l’énergie qui ne devient pas de la lumière ?',
 vues:[{nom:'La lampe',az:-.38,elv:.2,pc:'cote',tel:'cote'}],
 obj:{
 bloc:{n:'Bloc secteur',p:BLOC,sur:'bloc_haut',b:['alimenter'],d:'Il transforme la tension de la prise, 230 V, en une basse tension adaptée à la lampe.',i:'Il est entre la prise du mur et la lampe. Qu’apporte-t-il ?'},
 cable:{n:'Câble et fiche',p:['cable','fiche'],sur:'fiche',b:['alimenter'],d:'Ils amènent l’énergie du bloc secteur jusqu’à la lampe.',i:'Si on débranche la fiche, qu’est-ce que la lampe ne reçoit plus ?'},
 interrupteur:{n:'Interrupteur',p:['interrupteur'],b:['distribuer'],d:'Il laisse passer l’énergie, ou la coupe.',i:'Vous appuyez dessus : que devient l’énergie ?'},
 circuit:{n:'Circuit de commande',p:['circuit','circuit_c'],b:['convertir'],d:'Il adapte le courant à ce que les LED supportent. Avec elles, il forme le bloc qui convertit.',i:'Il prépare le courant pour les LED. De quel bloc fait-il partie avec elles ?'},
 led:{n:'LED',p:['plaque_led','leds'],b:['convertir'],d:'Elles convertissent l’énergie électrique en lumière. Une partie devient de la chaleur.',i:'Elles reçoivent de l’électricité. Que produisent-elles ?'},
 radiateur:{n:'Radiateur',p:['radiateur'],b:['refroidir'],d:'Il évacue la chaleur des LED.',i:'Il est en métal, plein d’ailettes, et touche les LED. À quoi sert cette forme ?'},
 diffuseur:{n:'Diffuseur',p:['diffuseur'],b:['proteger'],d:'Il répartit la lumière et protège les LED.',i:'Aucun courant n’y passe. Que verrait-on sans lui ?'},
 corps:{n:'Tête, bras et pied',p:['coque_tete','bras','pied'],b:['proteger'],d:'Ils tiennent la lampe en place et protègent ce qu’elle contient.',i:'Sans eux, la lampe éclairerait encore. À quoi servent-ils ?'}},
 chaines:[['en','Chaîne d’énergie',['alimenter','distribuer','convertir']],['hs','Pas de chaîne d’information : cette lampe ne capte et ne traite rien.',[]],['hs','Hors de la chaîne',['refroidir','proteger']]],
 blocs:{alimenter:{n:'Alimenter',e:'La lampe reste éteinte, faiblit ou clignote.',o:['bloc','cable']},
  distribuer:{n:'Distribuer',e:'La lampe ne s’allume pas, ou sa lumière change quand on touche l’interrupteur.',o:['interrupteur']},
  convertir:{n:'Convertir',e:'Les LED restent éteintes. Ou elles clignotent si leur circuit chauffe trop.',o:['circuit','led']},
  refroidir:{n:'Refroidir',e:'Tout va bien à froid. Puis les LED chauffent trop : elles clignotent ou s’abîment.',o:['radiateur']},
  proteger:{n:'Protéger, soutenir',e:'La lampe tient mal, ou sa lumière éblouit.',o:['diffuseur','corps']}},
 flux:[{c:'en',s:['broches','transformateur','carte_bloc','cable','fiche','interrupteur','bras','circuit','plaque_led'],n:24}],
 toujours(X){if(X.casse&&/refroidir|proteger/.test(X.casse))eclaire(X,1)},
 panne:{debut:'<p>La lampe est froide. On l’allume, tout va bien. On attend.</p>',duree:7.5,
  finale:'<p><b>Elle s’allume normalement, puis clignote au bout de dix minutes environ.</b></p><p>Qu’est-ce qui change en dix minutes ? Touchez un bloc pour voir ce que donnerait sa panne.</p>',
  fait(X){const m=Math.min(14,X.h*2.1);eclaire(X,X.h<.4?0:m<10?1:vacille(X));X.info(m<10?Math.floor(m)+' min':Math.floor(m)+' min : elle clignote')}},
 tests:[{n:'Brancher un autre bloc secteur, de même tension',r:'<b>Résultat :</b> après vingt minutes, plus aucun clignotement.',q:'Quels blocs fonctionnels ce résultat met-il hors de cause ?',fait(X){eclaire(X,1);X.info('20 min')}},
  {n:'Bouger le câble et la fiche, lampe froide',r:'<b>Résultat :</b> la lumière ne varie pas.',q:'Quelle hypothèse vient de perdre du poids ?',fait(X){eclaire(X,1)}},
  {n:'Ouvrir le bloc secteur pour regarder',r:'<b>Stop.</b> Danger : il est relié au 230 V, et il peut garder une charge même débranché. On ne l’ouvre jamais.',q:'Quel test donnerait la même information, sans l’ouvrir ?'}],
 bilan:[
 {t:'<b>La chaîne d’énergie.</b> Le bloc secteur alimente, l’interrupteur distribue, le circuit de commande et les LED convertissent l’électricité en lumière.',b:['alimenter','distribuer','convertir'],o:1,flux:['en'],fait(X){eclaire(X,1)}},
 {t:'<b>Et la chaleur ?</b> Une partie de l’énergie ne devient pas de la lumière, mais de la chaleur. Le radiateur l’évacue. C’est un indice : une panne qui vient avec le temps a souvent un lien avec la chaleur.',b:['refroidir'],o:1,flux:['en'],fait(X){eclaire(X,1);X.teinte('radiateur','#E2552B',.55+.2*Math.sin(X.t*1.5))}},
 {t:'<b>La panne.</b> À froid, le bloc secteur tient. Après dix minutes, il a chauffé et sa tension faiblit : l’énergie n’arrive plus régulièrement. Tout le reste de la lampe est bon.',b:[],hs:'alimenter',o:1,fait(X){const m=X.calme?12:X.h%9*2.2,c=m>=10;eclaire(X,c?vacille(X):1);BLOC.forEach(i=>X.teinte(i,X.ROSE,Math.min(1,m/10)));X.flux('en',!c||Math.sin(X.t*2.3)>-.2,c&&Math.sin(X.t*6)<0?'carte_bloc':null);X.info(c?Math.floor(m)+' min : il faiblit à chaud':Math.floor(m)+' min')}},
 {t:'<b>La preuve.</b> Avec un autre bloc secteur (même tension, même polarité, intensité au moins égale), le clignotement disparaît. Un seul échange met toute la lampe hors de cause, à condition d’avoir écrit avant ce que l’on attend.',b:['alimenter'],o:0,noms:['bloc'],fait(X){eclaire(X,1);BLOC.forEach(i=>X.teinte(i,X.VERT,.75));X.info('20 min : aucun clignotement')}},
 {t:'<b>Réparer ou jeter ?</b> Le bloc secteur lâche, la lampe est encore bonne. Ici, il se remplace sans outil : c’est un choix de conception. Et s’il avait été enfermé dans le pied, qui aurait décidé de jeter la lampe ?',b:['alimenter'],o:0,noms:['bloc'],fait(X){const u=X.calme?1:X.h%8/8,z=u<.2||u>.8?0:u<.5?(u-.2)/.3:(.8-u)/.3;[...BLOC,'cable','fiche'].forEach(i=>{X.decale(i,70*X.doux(z),0,0);X.teinte(i,u>=.5?X.VERT:X.ROSE,.75)});eclaire(X,z===0&&u>=.5?1:0)}}]
};
