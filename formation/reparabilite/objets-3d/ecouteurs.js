/* Les écouteurs sans fil : contenu de l'objet, de la panne et du bilan */
const ondes=(X,oui)=>{for(let i=0;i<3;i++){const o=X.creer('onde'+i,T=>{const m=new T.Mesh(new T.TorusGeometry(1,.07,8,48),new T.MeshBasicMaterial({color:X.IN,transparent:true}));m.rotation.y=Math.PI/2-.21;return m}),u=(X.t*.8+i/3)%1,e=X.P.embout,s=3+u*7;o.visible=oui;o.position.set(e.c.x+e.e.x*X.ouv+6+u*13,e.c.y,e.c.z+e.e.z*X.ouv+1+u*2.8);o.scale.set(s,s,s);o.material.opacity=.85*(1-u)}};
export default {
 maquette:'https://claude.ai/artifact/893VhZdUaQp5sPXhpx9CtK',
 metal:/aimant|batterie$|contacts|prise|grille/,
 but:'Vous reconstruisez ainsi les deux chaînes.',fin:'Quel composant est dans les deux chaînes ? Que devient la chaîne d’information quand la batterie est vide ?',
 vues:[{nom:'Revenir à l’écouteur',grp:['ecouteur'],az:-.55,elv:.28,pc:'bandes',tel:'cote',couche:true},
  {nom:'Voir le boîtier de charge',grp:['boitier'],az:-.55,elv:.28,pc:'cote',tel:'bandes',elem:'boitier',detail:{
   prise_usb:['Prise USB-C','Elle reçoit l’énergie du chargeur.'],batterie_boitier:['Batterie du boîtier','Elle stocke de quoi recharger les écouteurs plusieurs fois.',1],carte_boitier:['Carte du boîtier','Elle distribue l’énergie et surveille la charge.'],contacts_ressort:['Contacts','Ils transmettent l’énergie à l’écouteur.'],voyant:['Voyant','Il communique : « charge terminée ». Il ne dit pas combien d’énergie la batterie peut encore garder.'],berceau:['Berceau','Il place les contacts de l’écouteur face à ceux du boîtier.',1],coque_boitier:['Coque','Elle protège et tient tout en place.'],couvercle:['Couvercle','Il protège les écouteurs rangés.',1]}}],
 obj:{
 contacts:{n:'Contacts',p:['contacts'],b:['recharger'],dx:22,d:'Ils touchent ceux du boîtier : l’énergie entre par là.',i:'Ils ne servent que lorsque l’écouteur est posé dans son boîtier.'},
 batterie:{n:'Batterie',p:['batterie'],b:['stocker'],haut:1,d:'Elle garde l’énergie électrique pour l’utiliser loin du boîtier.',i:'Sans elle, l’écouteur ne marcherait que branché.'},
 carte:{n:'Circuit imprimé',p:['carte'],b:['distribuer'],dx:-1,d:'Ses pistes amènent l’énergie de la batterie aux composants qui en ont besoin.',i:'Regardez ce qu’il relie : la batterie d’un côté, les autres composants de l’autre.'},
 puce:{n:'Puce',p:['puce'],b:['traiter'],d:'Elle transforme les données reçues en signal pour le haut-parleur.',i:'Elle calcule. Que fait-elle des données reçues ?'},
 antenne:{n:'Antenne',p:['antenne'],b:['acquerir'],haut:1,d:'Elle capte la musique envoyée par le téléphone en Bluetooth.',i:'Vous écoutez de la musique : par où entre-t-elle dans l’écouteur ?'},
 micro:{n:'Microphone',p:['micro'],b:['acquerir'],dx:31,d:'Il capte votre voix pendant un appel.',i:'Pendant un appel, que fait-il de votre voix ?'},
 hp:{n:'Haut-parleur',p:['aimant','bobine','membrane'],sur:'bobine',b:['convertir','communiquer'],haut:1,d:'Il est dans les deux chaînes. Il convertit l’énergie électrique en mouvement, donc en son. Et ce son est l’information que l’on entend.',i:'Il reçoit de l’électricité. Que produit-il ?'},
 coques:{n:'Coques collées',p:['coque_avant','coque_arriere','joint_de_colle'],sur:'coque_arriere',b:['proteger'],haut:1,d:'Elles tiennent tout en place et protègent de la sueur, de la poussière et des chocs. Elles sont collées.',i:'Aucune énergie, aucune information ne les traverse. À quoi servent-elles ?'},
 embout:{n:'Embout et grille',p:['embout','grille'],b:['proteger'],haut:1,d:'L’embout s’adapte à l’oreille. La grille arrête la poussière.',i:'Il est en silicone et touche l’oreille. Aucun courant n’y passe.'},
 boitier:{n:'Boîtier de charge',vue:1,p:['coque_boitier','couvercle','berceau','batterie_boitier','carte_boitier','contacts_ressort','voyant','prise_usb'],b:['recharger'],d:'Vu de l’écouteur, le boîtier entier est un seul bloc fonctionnel. Ouvrez-le : il a sa propre chaîne d’énergie.',i:'Que se passe-t-il quand on pose l’écouteur dedans ?'}},
 chaines:[['en','Chaîne d’énergie',['recharger','stocker','distribuer','convertir']],['in','Chaîne d’information',['acquerir','traiter','communiquer']],['hs','Hors des deux chaînes',['proteger']]],
 /* e : ce que l'on verrait si ce bloc lâchait ; o : éléments montrés ; coupe : chaînes arrêtées */
 blocs:{recharger:{n:'Recharger',e:'L’écouteur ne se recharge plus, ou mal. Il s’éteint trop tôt, ou ne s’allume plus.',o:['contacts'],coupe:['inf']},
  stocker:{n:'Stocker',e:'Tout marche, mais de moins en moins longtemps après une charge complète.',o:['batterie'],coupe:['inf']},
  distribuer:{n:'Distribuer',e:'L’écouteur ne s’allume plus, ou il se coupe n’importe quand, même juste après la charge.',o:['carte'],coupe:['inf']},
  convertir:{n:'Convertir',e:'L’écouteur est connecté, mais on n’entend rien, ou le son grésille.',o:['hp']},
  acquerir:{n:'Acquérir',e:'Le téléphone ne trouve pas l’écouteur, ou le son se coupe dès que l’on s’éloigne.',o:['antenne','micro']},
  traiter:{n:'Traiter',e:'La connexion échoue, ou le son est haché.',o:['puce']},
  communiquer:{n:'Communiquer',e:'La musique défile sur le téléphone, mais l’écouteur reste muet.',o:['hp']},
  proteger:{n:'Protéger, assembler',e:'La sueur ou la poussière entre. Des pannes irrégulières peuvent suivre.',o:['coques','embout']}},
 flux:[{c:'en',s:['contacts','batterie','carte','bobine','membrane']},{c:'inf',s:['antenne','puce','carte','bobine','membrane']}],
 toujours(X){X.tourne('couvercle',[45,23.9,14],[1,0,0],100*Math.PI/180*(1-Math.min(1,X.ouv*1.6)))},
 panne:{debut:'<p>L’écouteur vient d’être rechargé, le voyant du boîtier est vert. La musique démarre.</p>',duree:6,
  finale:'<p><b>Vingt minutes au lieu de cinq heures.</b> Le son et la connexion étaient bons jusqu’à la fin.</p><p>Quels blocs fonctionnels sont hors de cause ? Touchez un bloc pour voir ce que donnerait sa panne.</p>',
  fait(X){const m=Math.min(20,X.h*3.4);ondes(X,m<20);X.info(m<20?Math.floor(m)+' min':'20 min : il s’éteint')}},
 tests:[{n:'Nettoyer les contacts et essayer un autre boîtier',r:'<b>Résultat :</b> après une charge complète, toujours vingt minutes.',q:'Quels blocs fonctionnels ce résultat met-il hors de cause ?'},
  {n:'Reconnecter l’écouteur au téléphone',r:'<b>Résultat :</b> connexion immédiate et bon son. Toujours vingt minutes.',q:'Quels blocs fonctionnels ce résultat met-il hors de cause ?'},
  {n:'Ouvrir l’écouteur pour regarder',r:'<b>Stop.</b> La coque est collée : on l’abîmerait. Et en classe, on n’ouvre jamais un objet qui contient une batterie au lithium.',q:'Quel test, plus simple et sans risque, feriez-vous avant ?'}],
 bilan:[
 {t:'<b>La chaîne d’énergie.</b> L’énergie entre par les contacts, elle est stockée dans la batterie, distribuée par le circuit, puis convertie en son.',b:['recharger','stocker','distribuer','convertir'],o:1,flux:['en']},
 {t:'<b>La chaîne d’information.</b> La musique arrive par l’antenne, la puce la traite, le haut-parleur la fait entendre.',b:['acquerir','traiter','communiquer'],o:1,flux:['inf'],fait(X){ondes(X,true)}},
 {t:'<b>La panne.</b> La batterie usée ne garde plus que vingt minutes d’énergie sur cinq heures : quinze fois moins. Quand elle est vide, la chaîne d’information s’arrête aussi : sans énergie, la puce ne traite plus rien.',b:[],hs:'stocker',rose:['batterie'],o:1,fait(X){const m=Math.min(20,X.h%9*4),k=m<20;X.flux('en',k);X.flux('inf',k);ondes(X,k);X.info(k?Math.floor(m)+' min':'20 min : arrêt')}},
 {t:'<b>Le démontage.</b> Pour atteindre la batterie, il faut passer ce joint de colle. L’ouvrir abîme la coque : la panne est trouvée, mais pas réparable.',b:['proteger'],o:0,noms:['coques'],sur:{coques:'joint_de_colle'},rose:['joint_de_colle'],fait(X){X.teinte('batterie',X.ROSE,.5);['coque_avant','coque_arriere','embout'].forEach(i=>X.voile(i))}},
 {t:'<b>Et si on le concevait autrement ?</b> Avec une coque vissée ou clipsée, on changerait la batterie. Que perdrait-on : l’étanchéité, la petite taille, le prix ? Alors, obsolescence programmée ou choix technique ? Quelles preuves faudrait-il ?',b:['stocker','proteger'],o:.62,fait(X){const u=X.calme?1:X.h%8/8,z=u<.2||u>.8?0:u<.5?(u-.2)/.3:(.8-u)/.3;X.decale('batterie',0,-26*X.doux(z),0);X.teinte('batterie',u>=.5?X.VERT:X.ROSE)}}]
};
