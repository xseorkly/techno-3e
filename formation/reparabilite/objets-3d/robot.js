/* Le robot de la classe : contenu de l'objet, de la panne et du bilan. Son avant est vers -Y, sa gauche vers +X. */
const LG=820;
/* trajet : sens = 0 tout droit, 1 vers sa gauche, -1 vers sa droite ; u = avancement de 0 à 1 */
function trajet(sens,u){let x=0,y=LG/2,c=0;const n=120;for(let i=0;i<n*u;i++){c=sens*.74*Math.pow(i/n,1.4);x+=Math.sin(c)*LG/n;y-=Math.cos(c)*LG/n}return{x,y,c}}
function sol(X,carrelage){X.creer(carrelage?'carrelage':'table',T=>{const g=new T.Group(),m=new T.Mesh(new T.BoxGeometry(700,1060,6),new T.MeshStandardMaterial({color:carrelage?'#F7F4EC':'#D8B98D',roughness:.9}));m.position.z=-4;g.add(m);
  if(carrelage)for(let i=-3;i<=3;i++){const a=new T.Mesh(new T.BoxGeometry(5,1060,1),new T.MeshBasicMaterial({color:'#B9B4A6'}));a.position.set(i*100,0,-.6);g.add(a)}
  if(carrelage)for(let i=-5;i<=5;i++){const a=new T.Mesh(new T.BoxGeometry(700,5,1),new T.MeshBasicMaterial({color:'#B9B4A6'}));a.position.set(0,i*100,-.6);g.add(a)}return g});
 X.creer('ligne',T=>{const g=new T.Group();for(let i=0;i<18;i++){const a=new T.Mesh(new T.BoxGeometry(8,30,1),new T.MeshBasicMaterial({color:'#14262B'}));a.position.set(0,LG/2-i*52,.4);g.add(a)}return g})}
function rouler(X,carrelage,sens,u){
 sol(X,carrelage);const p=trajet(sens,u),d=u*LG/30;X.grp.rotation.z=p.c;X.grp.position.set(p.x-(-30*Math.sin(p.c)),p.y-30*Math.cos(p.c),0);
 for(const c of['g','d'])for(const k of['roue_','pneu_'])X.tourne(k+c,[c==='g'?50.5:-50.5,30,30],[1,0,0],d*(1+(sens&&c===(sens>0?'g':'d')?.35:0)));
 const t=X.creer('trace',T=>{const g=new T.Group();for(let i=0;i<60;i++){const a=new T.Mesh(new T.CylinderGeometry(9,9,1.5,16),new T.MeshBasicMaterial({color:X.ROSE}));a.rotation.x=Math.PI/2;g.add(a)}return g});
 t.children.forEach((a,i)=>{const v=(i+1)/60;a.visible=v<=u;if(a.visible){const q=trajet(sens,v);a.position.set(q.x,q.y,1)}});
 X.cadre({min:[-330,-500,0],max:[330,500,70],az:Math.PI-.12,elv:.72})}
const avance=(h,d)=>Math.max(0,Math.min(1,(h-.3)/d));
const tournent=(X,g=1)=>{for(const c of['g','d'])for(const k of['roue_','pneu_'])X.tourne(k+c,[c==='g'?50.5:-50.5,30,30],[1,0,0],X.t*2.2*(c==='g'?g:1))};
const compense=(X,h)=>{if(h<4.6){rouler(X,true,0,avance(h,3.6));X.info('Couloir : tout droit')}else{rouler(X,false,-1,avance(h-4.6,3.6));X.info('Table : il dévie à droite')}};
export default {
 maquette:'https://claude.ai/artifact/TG4oZ73dLDpBi9jxdNjVHr',
 haut:true,k:.86,telx:.56,bille:3.4,metal:/moteur|yeux|roulette/,
 but:'Vous reconstruisez ainsi les deux chaînes.',fin:'Les deux moteurs reçoivent la même consigne. Qu’est-ce qui peut quand même différer entre la gauche et la droite ?',
 vues:[{nom:'Le robot',az:-.5,elv:.42,pc:'cote',tel:'cote'}],
 obj:{
 batterie:{n:'Batterie',p:['batterie','batterie_support'],b:['alimenter'],d:'Elle fournit l’énergie électrique à tout le robot.',i:'Sans elle, plus rien ne s’allume ni ne bouge.'},
 commande:{n:'Carte de commande',haut:1,p:['carte_commande','commande_c','entretoises_1'],b:['distribuer'],d:'Elle distribue l’énergie de la batterie aux deux moteurs, selon la consigne reçue.',i:'Le microcontrôleur ne peut pas alimenter les moteurs lui-même. Qui leur envoie l’énergie ?'},
 micro:{n:'Microcontrôleur',haut:1,p:['microcontroleur','micro_c','entretoises_2'],b:['traiter','communiquer'],d:'Il traite les mesures avec le programme, puis communique la consigne à la carte de commande.',i:'C’est lui qui contient le programme. Que fait-il des mesures ?'},
 capteurs:{n:'Capteurs',p:['capteur_distance','yeux','capteurs_ligne'],b:['acquerir'],d:'Ils mesurent la distance devant le robot et repèrent une ligne au sol.',i:'Comment le robot sait-il ce qu’il y a devant lui ?'},
 moteurs:{n:'Moteurs',p:['moteur_g','moteur_d'],b:['convertir'],d:'Ils convertissent l’énergie électrique en mouvement de rotation.',i:'Ils reçoivent de l’électricité. Que produisent-ils ?'},
 reducteurs:{n:'Réducteurs',haut:1,p:['reducteur_d','reducteur_g'],b:['transmettre'],d:'Leurs engrenages transmettent la rotation, moins vite mais avec plus de force.',i:'Le mouvement existe déjà. Que font ces engrenages entre le moteur et la roue ?'},
 roues:{n:'Roues et pneus',p:['pneu_g','pneu_d','roue_g','roue_d'],b:['transmettre'],d:'Ils transmettent le mouvement au sol. Il faut pour cela que le pneu adhère.',i:'Le moteur tourne. Qu’est-ce qui fait avancer le robot sur le sol ?'},
 chassis:{n:'Châssis et capot',haut:1,p:['capot','chassis'],b:['porter'],d:'Ils portent les composants et les protègent.',i:'Aucune énergie, aucune information n’y passe. À quoi servent-ils ?'},
 roulette:{n:'Roulette',p:['roulette'],b:['porter'],d:'Elle soutient l’avant du robot et roule dans tous les sens.',i:'Aucun moteur ne l’entraîne. À quoi sert-elle ?'}},
 chaines:[['en','Chaîne d’énergie',['alimenter','distribuer','convertir','transmettre']],['in','Chaîne d’information',['acquerir','traiter','communiquer']],['hs','Hors des deux chaînes',['porter']]],
 blocs:{alimenter:{n:'Alimenter',e:'Les deux côtés ralentissent ensemble, ou le robot s’arrête.',o:['batterie'],coupe:['inf']},
  distribuer:{n:'Distribuer',e:'Un moteur reçoit moins d’énergie, ou plus rien. Le défaut est le même sur tous les sols.',o:['commande']},
  convertir:{n:'Convertir',e:'Un côté tourne moins vite, ou plus du tout. Le défaut est le même sur tous les sols.',o:['moteurs']},
  transmettre:{n:'Transmettre',e:'Une roue frotte, patine ou glisse. L’effet peut changer avec le sol.',o:['reducteurs','roues']},
  acquerir:{n:'Acquérir',e:'Le robot ne voit plus les obstacles, ou perd la ligne.',o:['capteurs']},
  traiter:{n:'Traiter',e:'Le programme calcule une mauvaise consigne, la même sur tous les sols.',o:['micro']},
  communiquer:{n:'Communiquer',e:'La consigne n’arrive plus à la carte de commande : le robot ne réagit pas.',o:['micro'],coupe:['en']},
  porter:{n:'Porter, protéger',e:'Une pièce se desserre. Le robot penche ou frotte.',o:['chassis','roulette']}},
 flux:[{c:'en',id:'g',s:['batterie','carte_commande','moteur_g','reducteur_g','roue_g','pneu_g'],n:12},{c:'en',id:'d',s:['batterie','carte_commande','moteur_d','reducteur_d','roue_d','pneu_d'],n:12},{c:'inf',s:['capteur_distance','microcontroleur','carte_commande'],n:10}],
 panne:{debut:'<p>Même robot, même programme. On l’essaie sur deux sols.</p>',duree:9.4,
  finale:'<p><b>Droit sur la table du labo, il dévie à gauche sur le carrelage du couloir,</b> et de plus en plus au fil de la séance.</p><p>Qu’est-ce qui change entre les deux essais ? Touchez un bloc pour voir ce que donnerait sa panne.</p>',
  fait(X){if(X.h<4.6){rouler(X,false,0,avance(X.h,3.6));X.info('Table du labo')}else{rouler(X,true,1,avance(X.h-4.6,3.6));X.info('Couloir, sur le carrelage')}}},
 tests:[{n:'Échanger les deux roues et relancer',r:'<b>Résultat :</b> dans le couloir, il dévie maintenant à droite.',q:'La cause a-t-elle suivi la roue, ou est-elle restée sur le châssis ?',fait(X){rouler(X,true,-1,avance(X.tt,3.6));X.info('Couloir, roues échangées')}},
  {n:'Mettre une batterie bien chargée',r:'<b>Résultat :</b> il roule plus vite, et dévie toujours à gauche.',q:'Quel bloc fonctionnel ce résultat met-il hors de cause ?',fait(X){rouler(X,true,1,avance(X.tt,2.4));X.info('Couloir, batterie chargée')}},
  {n:'Ajouter 10 % de vitesse au moteur gauche',r:'<b>Résultat :</b> il va droit dans le couloir. Ramené sur la table, il dévie à droite.',q:'A-t-on trouvé la cause, ou corrigé un effet ?',fait(X){compense(X,X.tt)}}],
 bilan:[
 {t:'<b>La chaîne d’énergie.</b> La batterie alimente, la carte de commande distribue aux deux moteurs. Ils convertissent l’énergie en mouvement, que les réducteurs, les roues et les pneus transmettent au sol.',b:['alimenter','distribuer','convertir','transmettre'],o:1,flux:['en'],fait(X){tournent(X)}},
 {t:'<b>La chaîne d’information.</b> Les capteurs mesurent, le microcontrôleur traite avec le programme, puis il communique la consigne à la carte de commande. Ici, la consigne est la même des deux côtés.',b:['acquerir','traiter','communiquer'],o:1,flux:['inf']},
 {t:'<b>La panne.</b> Le pneu gauche, lisse et poussiéreux, glisse sur le carrelage. La consigne est juste, l’énergie arrive à la roue, mais elle passe mal au sol. Le défaut n’est pas dans le programme.',b:[],hs:'transmettre',rose:['pneu_g'],o:1,flux:['en','inf'],fait(X){tournent(X,1.5)}},
 {t:'<b>Et si l’on corrigeait le programme ?</b> Avec 10 % de plus à gauche, il va droit dans le couloir. Sur la table, il dévie à droite. On a compensé un effet sans traiter la cause.',b:['traiter','transmettre'],o:0,fait(X){compense(X,X.calme?8.5:X.h%10)}},
 {t:'<b>Une pièce d’usure.</b> Un pneu s’use, c’est normal. On le nettoie, ou on le change sans outil. Où finit l’usure normale, où commence l’obsolescence programmée ? Une pièce qui s’use doit-elle toujours pouvoir se changer ?',b:['transmettre'],o:1,fait(X){const u=X.calme?1:X.h%8/8,z=u<.2||u>.8?0:u<.5?(u-.2)/.3:(.8-u)/.3;X.decale('pneu_g',35*X.doux(z),0,0);X.teinte('pneu_g',u>=.5?X.VERT:X.ROSE)}}]
};
