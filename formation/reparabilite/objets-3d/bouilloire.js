/* La bouilloire électrique : contenu de l'objet, de la panne et du bilan */
const appui=(X,k)=>X.tourne('interrupteur',[96,0,52],[0,1,0],.16*k);
const allume=(X,oui)=>{if(oui){X.teinte('voyant','#FFB020');X.lueur('voyant','#FF9500',.9)}};
const chauffe=(X,k)=>{X.teinte('resistance','#FF4A12',k);X.lueur('resistance','#FF3A00',.75*k)};
export default {
 maquette:'https://claude.ai/artifact/H9gERa5sAgKTtaivj1gDSD',
 haut:true,k:.78,bille:4.2,metal:/cuve|platine|connecteur|contacts/,
 but:'Une seule chaîne ici : l’information se limite au voyant.',fin:'Si le voyant est allumé, quels blocs fonctionnels marchent forcément ?',
 vues:[{nom:'La bouilloire',az:-.42,elv:.3,pc:'cote',tel:'cote'}],
 obj:{
 cordon:{n:'Cordon et socle',p:['cordon','socle'],sur:'socle',b:['alimenter'],d:'Ils amènent l’énergie électrique de la prise du mur.',i:'Par où l’énergie entre-t-elle dans l’appareil ?'},
 connecteur:{n:'Connecteur',p:['connecteur','contacts_socle'],b:['alimenter'],d:'Il passe l’énergie du socle à la bouilloire, et permet de la soulever.',i:'Il ne sert que lorsque la bouilloire est posée sur son socle.'},
 interrupteur:{n:'Interrupteur',p:['interrupteur'],b:['distribuer'],d:'Il laisse passer l’énergie, ou la coupe.',i:'Vous appuyez dessus : que devient l’énergie ?'},
 fusible:{n:'Fusible thermique',p:['fusible'],b:['proteger'],d:'Il laisse passer l’énergie tant que la température reste normale. Trop chaud, il coupe.',i:'Il ne chauffe pas l’eau. À quoi peut servir une pièce sensible à la chaleur ?'},
 resistance:{n:'Résistance',p:['resistance','platine'],b:['convertir'],d:'Elle convertit l’énergie électrique en chaleur.',i:'Elle reçoit de l’électricité. Que produit-elle ?'},
 voyant:{n:'Voyant',p:['voyant'],b:['communiquer'],d:'Il est branché aux bornes de la résistance. Il informe l’usager : la résistance est sous tension.',i:'Sans lui, l’eau chaufferait quand même. Alors, à quoi sert-il ?'},
 cuve:{n:'Cuve et couvercle',p:['cuve','couvercle'],b:['contenir'],d:'Ils contiennent l’eau et gardent la chaleur.',i:'Aucun courant n’y passe. Que se passerait-il sans eux ?'},
 poignee:{n:'Poignée et fond',p:['poignee','fond'],sur:'poignee',b:['contenir'],d:'Ils protègent l’usager de la chaleur et du courant électrique.',i:'On les touche sans se brûler. Pourquoi ?'}},
 chaines:[['en','Chaîne d’énergie',['alimenter','distribuer','proteger','convertir']],['in','Information',['communiquer']],['hs','Hors de la chaîne',['contenir']]],
 blocs:{alimenter:{n:'Alimenter',e:'Aucune énergie n’arrive. Le voyant reste éteint et rien ne chauffe.',o:['cordon','connecteur']},
  distribuer:{n:'Distribuer',e:'L’interrupteur ne ferme plus le circuit. Le voyant reste éteint et rien ne chauffe.',o:['interrupteur']},
  proteger:{n:'Protéger',e:'Le circuit est coupé. Le voyant reste éteint et rien ne chauffe.',o:['fusible']},
  convertir:{n:'Convertir',e:'Le voyant s’allume, mais l’eau reste froide.',o:['resistance']},
  communiquer:{n:'Communiquer',e:'L’eau chauffe, mais le voyant reste éteint.',o:['voyant']},
  contenir:{n:'Contenir, isoler',e:'La bouilloire fuit, ou la poignée devient brûlante.',o:['cuve','poignee']}},
 flux:[{c:'en',s:['cordon','contacts_socle','connecteur','interrupteur','fusible','resistance'],n:20}],
 toujours(X){if(X.onglet!=='objet')X.teinte('voyant','#6E5A38',.8);if(X.casse){allume(X,X.casse==='convertir');if(X.casse==='communiquer')chauffe(X,.8)}},
 panne:{debut:'<p>La veille, la bouilloire a été mise en marche sans eau. Aujourd’hui, on la remplit et on appuie.</p>',duree:7,
  finale:'<p><b>Le voyant ne s’allume pas et rien ne chauffe.</b> La prise du mur fonctionne : on l’a testée avec un autre appareil.</p><p>Quels blocs fonctionnels sont suspects ? Touchez un bloc pour voir ce que donnerait sa panne.</p>',
  fait(X){const h=X.h;if(h<3.4){appui(X,X.doux((h-.4)*3));const o=h>.8;allume(X,o);if(o)X.lueur('cuve','#FF3A00',.16*X.doux((h-.8)/2));X.info('La veille : en marche, sans eau')}else{appui(X,X.doux((h-4.6)*3));X.info(h<4.8?'Aujourd’hui : avec de l’eau':'Interrupteur fermé : rien')}}},
 tests:[{n:'Attendre qu’elle refroidisse et réessayer',r:'<b>Résultat :</b> toujours rien, ni voyant ni chaleur.',q:'Que vient-on d’éliminer, et que reste-t-il à vérifier ?'},
  {n:'Mesurer à l’ohmmètre sur le connecteur, débranchée',r:'<b>Résultat :</b> interrupteur fermé, aucune continuité.',q:'La coupure est-elle dans le socle, ou dans la bouilloire ?',fait(X){appui(X,1)}},
  {n:'Ouvrir le fond et la remettre sous tension',r:'<b>Stop.</b> Danger de mort : ce circuit est relié au 230 V. En classe, l’appareil est hors d’usage et son cordon est coupé.',q:'Quelle mesure donnerait la même information, sans courant ?'}],
 bilan:[
 {t:'<b>La chaîne d’énergie.</b> L’énergie arrive par le socle, l’interrupteur la laisse passer, le fusible thermique aussi. La résistance la convertit en chaleur.',b:['alimenter','distribuer','proteger','convertir'],o:1,flux:['en'],fait(X){chauffe(X,.9)}},
 {t:'<b>L’information.</b> Le voyant est branché aux bornes de la résistance. Il s’allume quand elle est sous tension : il renseigne donc sur tout ce qui est avant elle.',b:['communiquer'],o:1,flux:['en'],fait(X){chauffe(X,.9);allume(X,true)}},
 {t:'<b>La panne.</b> Le fusible thermique est coupé : l’énergie s’arrête là. Le voyant et la résistance s’éteignent ensemble. La résistance, elle, est intacte.',b:[],hs:'proteger',o:1,flux:['en'],rose:['fusible'],fait(X){X.flux('en',true,'fusible')}},
 {t:'<b>Une pièce faite pour lâcher.</b> Sans eau, la résistance chauffe trop. Le fusible est là pour couper avant l’incendie. Ce qui s’arrête n’est donc pas forcément ce qui a causé la panne.',b:['proteger'],o:1,flux:['en'],fait(X){const u=X.calme?1:X.h%7/7,c=u>.55;chauffe(X,c?Math.max(0,1-(u-.55)*3):.4+u);allume(X,!c);if(c){X.teinte('fusible',X.ROSE);X.flux('en',true,'fusible')}X.info(c?'Trop chaud : le fusible coupe':'En marche, sans eau')}},
 {t:'<b>Réparer ou jeter ?</b> Une petite pièce arrête tout l’appareil. Une personne qualifiée peut la remplacer par une pièce identique, sans jamais la court-circuiter. Peut-on l’acheter, l’atteindre, la changer ? Sinon, qui a décidé que l’objet serait jeté ?',b:['proteger'],o:1,fait(X){const u=X.calme?1:X.h%8/8,z=u<.2||u>.8?0:u<.5?(u-.2)/.3:(.8-u)/.3;X.decale('fusible',-70*X.doux(z),-50*X.doux(z),0);X.teinte('fusible',u>=.5?X.VERT:X.ROSE)}}]
};
