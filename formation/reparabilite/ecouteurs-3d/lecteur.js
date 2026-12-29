/* Écouteurs sans fil en 3D : l'objet, la panne, le bilan. Pièces relevées sur la maquette 3D (objet simplifié, sans marque). */
import * as T from './three.module.min.js';
const ICI=new URL('.',import.meta.url),EN=0xE07A00,IN=0x2563EB,ROSE=0xD81B60;
/* Ce que l'on range : une étiquette, ses pièces, le ou les blocs fonctionnels où elle va, ce qu'elle fait */
const OBJ={
 contacts:{n:'Contacts',p:['contacts'],b:['recharger'],d:'Ils touchent ceux du boîtier : l’énergie entre par là.',i:'Ils ne servent que lorsque l’écouteur est posé dans son boîtier.'},
 batterie:{n:'Batterie',p:['batterie'],b:['stocker'],d:'Elle garde l’énergie électrique pour l’utiliser loin du boîtier.',i:'Sans elle, l’écouteur ne marcherait que branché.'},
 carte:{n:'Circuit imprimé',p:['carte'],b:['distribuer'],d:'Ses pistes amènent l’énergie de la batterie aux composants qui en ont besoin.',i:'Regardez ce qu’il relie : la batterie d’un côté, les autres composants de l’autre.'},
 puce:{n:'Puce',p:['puce'],b:['traiter'],d:'Elle transforme les données reçues en signal pour le haut-parleur.',i:'Elle calcule. Que fait-elle des données reçues ?'},
 antenne:{n:'Antenne',p:['antenne'],b:['acquerir'],d:'Elle capte la musique envoyée par le téléphone en Bluetooth.',i:'Vous écoutez de la musique : par où entre-t-elle dans l’écouteur ?'},
 micro:{n:'Microphone',p:['micro'],b:['acquerir'],d:'Il capte votre voix pendant un appel.',i:'Pendant un appel, que fait-il de votre voix ?'},
 hp:{n:'Haut-parleur',p:['aimant','bobine','membrane'],b:['convertir','communiquer'],d:'Il est dans les deux chaînes. Il convertit l’énergie électrique en mouvement, donc en son. Et ce son est l’information que l’on entend.',i:'Il reçoit de l’électricité. Que produit-il ?'},
 coques:{n:'Coques collées',p:['coque_avant','coque_arriere','joint_de_colle'],b:['proteger'],d:'Elles tiennent tout en place et protègent de la sueur, de la poussière et des chocs. Elles sont collées.',i:'Aucune énergie, aucune information ne les traverse. À quoi servent-elles ?'},
 embout:{n:'Embout et grille',p:['embout','grille'],b:['proteger'],d:'L’embout s’adapte à l’oreille. La grille arrête la poussière.',i:'Il est en silicone et touche l’oreille. Aucun courant n’y passe.'},
 boitier:{n:'Boîtier de charge',p:['coque_boitier','couvercle','berceau','batterie_boitier','carte_boitier','contacts_ressort','voyant','prise_usb'],b:['recharger'],d:'Vu de l’écouteur, le boîtier entier est un seul bloc fonctionnel. Ouvrez-le : il a sa propre chaîne d’énergie.',i:'Que se passe-t-il quand on pose l’écouteur dedans ?'}};
const BOI={prise_usb:['Prise USB-C','Elle reçoit l’énergie du chargeur.'],batterie_boitier:['Batterie du boîtier','Elle stocke de quoi recharger les écouteurs plusieurs fois.'],carte_boitier:['Carte du boîtier','Elle distribue l’énergie et surveille la charge.'],contacts_ressort:['Contacts','Ils transmettent l’énergie à l’écouteur.'],voyant:['Voyant','Il communique : « charge terminée ». Il ne dit pas combien d’énergie la batterie peut encore garder.'],berceau:['Berceau','Il place les contacts de l’écouteur face à ceux du boîtier.'],coque_boitier:['Coque','Elle protège et tient tout en place.'],couvercle:['Couvercle','Il protège les écouteurs rangés.']};
const CH=[['en','Chaîne d’énergie',['recharger','stocker','distribuer','convertir']],['in','Chaîne d’information',['acquerir','traiter','communiquer']],['hs','Hors des deux chaînes',['proteger']]];
const B={recharger:['Recharger','L’écouteur ne se recharge plus, ou mal. Il s’éteint trop tôt, ou ne s’allume plus.',['contacts']],
 stocker:['Stocker','Tout marche, mais de moins en moins longtemps après une charge complète.',['batterie']],
 distribuer:['Distribuer','L’écouteur ne s’allume plus, ou il se coupe n’importe quand, même juste après la charge.',['carte']],
 convertir:['Convertir','L’écouteur est connecté, mais on n’entend rien, ou le son grésille.',['hp']],
 acquerir:['Acquérir','Le téléphone ne trouve pas l’écouteur, ou le son se coupe dès que l’on s’éloigne.',['antenne','micro']],
 traiter:['Traiter','La connexion échoue, ou le son est haché.',['puce']],
 communiquer:['Communiquer','La musique défile sur le téléphone, mais l’écouteur reste muet.',['hp']],
 proteger:['Protéger, assembler','La sueur ou la poussière entre. Des pannes irrégulières peuvent suivre.',['coques','embout']]};
const TESTS=[['Nettoyer les contacts et essayer un autre boîtier','<b>Résultat :</b> après une charge complète, toujours vingt minutes.'],['Reconnecter l’écouteur au téléphone','<b>Résultat :</b> connexion immédiate et bon son. Toujours vingt minutes.'],['Ouvrir l’écouteur pour regarder','<b>Stop.</b> La coque est collée : on l’abîmerait. Et en classe, on n’ouvre jamais un objet qui contient une batterie au lithium.']];
const BIL=[
 {t:'<b>La chaîne d’énergie.</b> L’énergie entre par les contacts, elle est stockée dans la batterie, distribuée par le circuit, puis convertie en son.',b:['recharger','stocker','distribuer','convertir'],o:1,en:1},
 {t:'<b>La chaîne d’information.</b> La musique arrive par l’antenne, la puce la traite, le haut-parleur la fait entendre.',b:['acquerir','traiter','communiquer'],o:1,inf:1},
 {t:'<b>La panne.</b> La batterie usée ne garde plus que vingt minutes d’énergie sur cinq heures : quinze fois moins. Quand elle est vide, la chaîne d’information s’arrête aussi : sans énergie, la puce ne traite plus rien.',b:['stocker'],o:1,en:1,inf:1,panne:1},
 {t:'<b>Le démontage.</b> Pour atteindre la batterie, il faut passer ce joint de colle. L’ouvrir abîme la coque : la panne est trouvée, mais pas réparable.',b:['proteger'],o:0,joint:1},
 {t:'<b>Et si on le concevait autrement ?</b> Avec une coque vissée ou clipsée, on changerait la batterie. Que perdrait-on : l’étanchéité, la petite taille, le prix ? Alors, obsolescence programmée ou choix technique ? Quelles preuves faudrait-il ?',b:['stocker','proteger'],o:.62,neuve:1}];
let donnees;const charger=()=>donnees||(donnees=fetch(new URL('pieces.json',ICI)).then(r=>{if(!r.ok)throw 0;return r.json()}));
const lire=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;if(t==='button')e.type='button';return e};
const doux=k=>k*k*(3-2*k);

export function monter(hote,mode){
  hote.classList.add('e3');hote.innerHTML='';
  const vue=el('div','vue'),cv=el('canvas'),tr=document.createElementNS('http://www.w3.org/2000/svg','svg'),info=el('p','info3'),dit=el('div','dit'),outils=el('div','outils');
  tr.setAttribute('class','traits');tr.setAttribute('aria-hidden','true');cv.setAttribute('aria-hidden','true');info.hidden=true;dit.setAttribute('aria-live','polite');vue.append(cv,tr,info);
  let onglet=mode==='bilan'?'bilan':'objet',sel=null,boite=false,ouvert=true,casse=null,etape=0,range={},test=null;
  const barre=el('div','onglets');
  if(mode!=='bilan'){for(const [k,n] of [['objet','1. L’objet'],['panne','2. La panne']]){const b=el('button','',n);b.dataset.o=k;b.onclick=()=>{onglet=k;sel=null;casse=null;test=null;boite=false;ouvert=true;horloge=-1;maj()};barre.append(b)}hote.append(barre)}
  hote.append(vue,dit,outils);
  const blocs={};
  for(const [c,n,l] of CH){const d=el('div','ch '+c,`<p>${n}</p>`),r=el('div','rang');l.forEach((k,i)=>{if(i)r.append(el('i','','→'));const b=el('button','bloc',`<span data-n="${l.length>1?i+1+'. ':''}">${B[k][0]}</span><small></small>`);b.onclick=()=>clicBloc(k);blocs[k]=b;r.append(b)});d.append(r);hote.append(d)}
  hote.append(el('div','pied','<span>Objet simplifié, sans marque. Faites glisser pour tourner.</span>'+(/ecouteurs-3d\//.test(location.pathname)?'':`<a href="${new URL('index.html',ICI)}" target="_blank" rel="noopener">Afficher seul, pour projeter</a>`)));
  /* ---- textes et boutons ---- */
  const dire=h=>{h=h.replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');if(dit.innerHTML!==h)dit.innerHTML=h};
  const fiche=()=>(boite&&pboi?`<p><b>${BOI[pboi][0]}.</b> ${BOI[pboi][1]}</p>`:'');
  const nbR=()=>Object.keys(range).length,tot=Object.keys(OBJ).length;
  function bouton(t,f,c,x){const b=el('button',c||'',t);b.onclick=f;if(x)x(b);outils.append(b);return b}
  function maj(msg){
    hote.dataset.o=onglet;
    barre.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o===onglet));
    outils.innerHTML='';
    if(onglet==='objet'){
      bouton(ouvert?'Refermer':'Ouvrir',()=>{ouvert=!ouvert;maj()},ouvert?'':'p');
      bouton(boite?'Revenir à l’écouteur':'Voir le boîtier de charge',()=>{boite=!boite;ouvert=true;sel=boite?'boitier':null;pboi=null;maj()});
      if(nbR())bouton('Recommencer',()=>{range={};sel=null;maj()});
      if(msg)dire(msg);
      else if(sel)dire(fiche()+`<p><b>${OBJ[sel].n}.</b> `+(range[sel]?OBJ[sel].d:'Dans quel bloc fonctionnel rangez-vous cet élément ? Touchez ce bloc.')+'</p>');
      else dire(nbR()===tot?'<p><b>Tout est rangé.</b> Lisez les deux chaînes : quel composant est dans les deux ? Que devient la chaîne d’information quand la batterie est vide ?</p>':`<p><b>Rangez les ${tot} éléments dans leurs blocs fonctionnels.</b> Touchez un composant, puis son bloc. ${nbR()?nbR()+' sur '+tot+'.':'Vous reconstruisez ainsi les deux chaînes.'}</p>`);
    }else if(onglet==='panne'){
      bouton('▶ Voir la panne',()=>{horloge=0;casse=null;test=null;ouvert=false;maj()},'p');
      TESTS.forEach((t,i)=>bouton(t[0],()=>{test=i;casse=null;horloge=-1;ouvert=false;maj()},'',b=>b.setAttribute('aria-pressed',test===i)));
      if(test!=null)dire(`<p>${TESTS[test][1]}</p>`+(test<2?'<p>Quels blocs fonctionnels ce résultat met-il hors de cause ?</p>':'<p>Quel test, plus simple et sans risque, feriez-vous avant ?</p>'));
      else if(casse)dire(`<p><b>Si le bloc « ${B[casse][0]} » lâche :</b> ${B[casse][1]}</p><p>Est-ce ce que l’on observe ici ? Notez ce bloc comme suspect, ou hors de cause.</p>`);
      else if(horloge<0)dire('<p><b>Et si ce bloc lâchait, que verrait-on ?</b> Touchez un bloc fonctionnel et comparez avec la panne. Choisissez ensuite votre premier test.</p>');
      else dire('<p>L’écouteur vient d’être rechargé, le voyant du boîtier est vert. La musique démarre.</p>');
    }else{
      const p=BIL[etape];ouvert=p.o;bouton('← Avant',()=>{etape--;horloge=0;maj()},'',b=>b.disabled=!etape);bouton(etape<BIL.length-1?'Suite →':'Revoir depuis le début',()=>{etape=(etape+1)%BIL.length;horloge=0;maj()},'p');
      dire(`<p>${p.t}</p>`);
    }
    for(const k in blocs){const b=blocs[k],dedans=Object.keys(OBJ).filter(o=>OBJ[o].b.includes(k)&&(onglet==='bilan'||range[o])),s=b.querySelector('small');
      s.textContent=dedans.map(o=>OBJ[o].n).join(', ').replace(/, (Micro|Boît|Emb)/g,(m,a)=>', '+a.toLowerCase())||(onglet==='objet'?'?':'');b.classList.toggle('plein',onglet==='objet'&&dedans.length>0);
      b.classList.toggle('ici',onglet==='bilan'&&BIL[etape].b.includes(k)&&!BIL[etape].panne);b.classList.toggle('casse',casse===k||(onglet==='bilan'&&!!BIL[etape].panne&&k==='stocker'));
      if(onglet==='bilan'){b.tabIndex=-1;b.style.pointerEvents='none'}else b.setAttribute('aria-pressed',false)}
    vue.dataset.boite=boite;nomsVus();sale=true;
  }
  let pboi=null,horloge=onglet==='bilan'?0:-1;
  function choisir(o,piece){if(onglet!=='objet')return;sel=o;pboi=boite?piece:null;maj()}
  function clicBloc(k){
    if(onglet==='panne'){casse=k;test=null;horloge=-1;ouvert=true;maj();return}
    if(onglet!=='objet')return;
    if(!sel||range[sel]){const d=Object.keys(range).filter(o=>OBJ[o].b.includes(k));sel=null;maj(d.length?d.map(o=>`<p><b>${OBJ[o].n}.</b> ${OBJ[o].d}</p>`).join(''):'<p>Touchez d’abord un composant, puis son bloc fonctionnel.</p>');return}
    const o=sel;if(!OBJ[o].b.includes(k)){maj(`<p><b>${OBJ[o].n} : pas dans « ${B[k][0]} ».</b> ${OBJ[o].i}</p>`);return}
    range[o]=1;maj(`<p><b>Oui. ${OBJ[o].n} : ${OBJ[o].b.map(x=>B[x][0].toLowerCase()).join(' et ')}.</b> ${OBJ[o].d}</p>`+(nbR()===tot?'<p><b>Tout est rangé.</b> Que devient la chaîne d’information quand la batterie est vide ?</p>':`<p>${nbR()} sur ${tot}.${nbR()===tot-1&&!range.boitier?' Il reste le boîtier de charge.':''}</p>`))
  }
  /* ---- étiquettes ---- */
  const noms={};
  function ajoute(id,t,f){const b=el('button','nom',t);b.onclick=f;b.hidden=true;vue.append(b);const l=document.createElementNS(tr.namespaceURI,'line');l.setAttribute('stroke','#7C9092');l.setAttribute('stroke-width','1.2');tr.append(l);noms[id]={b,l}}
  for(const k in OBJ)if(k!=='boitier')ajoute(k,OBJ[k].n,()=>choisir(k));for(const k in BOI)ajoute(k,BOI[k][0],()=>choisir('boitier',k));
  function montre(id){if(!boite!==!(id in BOI))return false;if(ouv<.55)return onglet==='bilan'&&BIL[etape].joint&&id==='coques';if(onglet==='panne')return !!casse&&B[casse][2].includes(id);if(onglet==='bilan')return id!=='micro'&&id!=='embout';return true}
  function nomsVus(){for(const k in noms){const o=k in BOI?'boitier':k,b=noms[k].b;b.className='nom'+((onglet!=='objet'||range[o])&&!(k in BOI)?(OBJ[o].b.includes('proteger')?' hs':/^(antenne|puce|micro)$/.test(o)?' in':' en'):'')+(sel===o&&(!boite||pboi===k)?' sel':'')}}
  /* ---- 3D ---- */
  let rendu,scene,cam,P={},ouv=0,bo=0,sale=true,L=0,H=0,vis=false,az=-.55,elv=.28,flux=[],ondes=[],niveau=1;
  const grp=new T.Group(),v3=new T.Vector3(),q0=new T.Vector3();
  function pos(id,k){const p=P[id];return v3.copy(p.c).addScaledVector(p.e,k).add(p.d)}
  async function demarrer(){
    try{rendu=new T.WebGLRenderer({canvas:cv,antialias:true});}catch(e){vue.style.height='auto';vue.innerHTML='<p style="padding:14px;margin:0">Cet appareil ne peut pas afficher la 3D. Les blocs fonctionnels ci-dessous restent utilisables.</p>';return}
    info.hidden=false;info.textContent='Chargement…';let d;try{d=await charger()}catch(e){info.textContent='Les pièces 3D ne se chargent pas. Rechargez la page.';return}info.hidden=true;
    rendu.setPixelRatio(Math.min(devicePixelRatio,2));rendu.setClearColor(0xE9F0F0);
    scene=new T.Scene();scene.add(new T.HemisphereLight(0xffffff,0xA9B8BA,2));const l=new T.DirectionalLight(0xffffff,2.1);const l2=new T.DirectionalLight(0xffffff,.7);l2.position.set(-60,40,-50);
    cam=new T.OrthographicCamera(-1,1,1,-1,1,900);cam.up.set(0,0,1);l.position.set(-40,60,80);cam.add(l);scene.add(cam,l2,grp);
    for(const p of d.pieces){const g=new T.BufferGeometry(),a=lire(p.p,Uint16Array),n=lire(p.n,Int8Array),f=new Float32Array(a.length/4*3),m=new Float32Array(f.length);
      for(let i=0,j=0;i<a.length;i+=4,j+=3)for(let k=0;k<3;k++){f[j+k]=a[i+k]*p.s+p.lo[k];m[j+k]=n[i+k]/127}
      g.setAttribute('position',new T.BufferAttribute(f,3));g.setAttribute('normal',new T.BufferAttribute(m,3));g.setIndex(new T.BufferAttribute(lire(p.i,Uint16Array),1));g.computeBoundingBox();
      const met=/aimant|batterie$|contacts|prise|grille/.test(p.id),mat=new T.MeshStandardMaterial({color:p.c,roughness:met?.35:.6,metalness:met?.3:0,side:T.DoubleSide}),o=new T.Mesh(g,mat);o.userData.id=p.id;grp.add(o);
      P[p.id]={o,mat,base:new T.Color(p.c),g:p.g,e:new T.Vector3(...p.e),c:g.boundingBox.getCenter(new T.Vector3()),d:new T.Vector3()}}
    const bil=(c,n,r)=>{const t=[];for(let i=0;i<n;i++){const o=new T.Mesh(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:c,depthTest:false,transparent:true}));o.renderOrder=5;o.visible=false;grp.add(o);t.push(o)}return t};
    flux=[{c:'en',s:['contacts','batterie','carte','bobine','membrane'],b:bil(EN,16,.95)},{c:'inf',s:['antenne','puce','carte','bobine','membrane'],b:bil(IN,16,.95)}];
    for(let i=0;i<3;i++){const o=new T.Mesh(new T.TorusGeometry(1,.07,8,48),new T.MeshBasicMaterial({color:IN,transparent:true}));o.rotation.y=Math.PI/2-.21;o.visible=false;grp.add(o);ondes.push(o)}
    ouv=0;maj();boucler()}
  function teinter(){
    const vise=sel&&onglet==='objet'?(boite?(pboi?[pboi]:[]):OBJ[sel].p):casse?B[casse][2].flatMap(o=>OBJ[o].p):null,bi=onglet==='bilan'?BIL[etape]:null;
    for(const id in P){const p=P[id];p.mat.color.copy(p.base);p.mat.emissive.set(0);p.mat.opacity=1;p.mat.transparent=false;p.mat.depthWrite=true;
      const o=Object.keys(OBJ).find(k=>OBJ[k].p.includes(id));
      if(onglet==='objet'&&range[o]&&!boite&&!OBJ[o].b.includes('proteger'))p.mat.color.lerp(q.set(/^(antenne|puce|micro)$/.test(o)?IN:EN),.62);
      if(vise&&vise.includes(id)){if(casse)p.mat.color.set(ROSE);else p.mat.emissive.set(0x1c5f5c)}
      if(bi&&bi.panne&&id==='batterie')p.mat.color.set(ROSE);
      if(bi&&bi.neuve&&id==='batterie')p.mat.color.set(neuve?0x2E9E5B:ROSE);
      if(bi&&bi.joint){if(id==='joint_de_colle')p.mat.color.set(ROSE);else if(id==='batterie')p.mat.color.set(0xE88BAE);if(/^coque_(avant|arr)|embout/.test(id)){p.mat.transparent=true;p.mat.opacity=.33;p.mat.depthWrite=false}}}}
  const q=new T.Color();
  function poser(){
    const vert=L<640,b=boite;
    for(const id in P){const p=P[id];p.o.visible=(p.g==='boitier')===b;p.d.set(0,0,0);if(onglet==='bilan'&&BIL[etape].neuve&&id==='batterie'){const u=calme?1:horloge%8/8,z=u<.2||u>.8?0:u<.5?(u-.2)/.3:(.8-u)/.3;p.d.set(0,-26*doux(z),0);neuve=u>=.5};
      p.o.quaternion.identity();p.o.position.copy(p.e).multiplyScalar(ouv).add(p.d);
      if(id==='couvercle'){const a=T.MathUtils.degToRad(100)*(1-Math.min(1,ouv*1.6)),ax=new T.Vector3(1,0,0),c=new T.Vector3(45,23.9,14);p.o.quaternion.setFromAxisAngle(ax,a);p.o.position.copy(c).sub(c.clone().applyQuaternion(p.o.quaternion)).addScaledVector(p.e,ouv)}}
    /* cadrage : l'axe de l'écouteur est horizontal sur grand écran, vertical sur téléphone */
    const cx=b?45:-42-6*(1-ouv),cy=b?4+6*ouv:0,cz=b?14+17*ouv:14+4*ouv,dir=new T.Vector3(Math.sin(az)*Math.cos(elv),-Math.cos(az)*Math.cos(elv),Math.sin(elv));
    cam.position.set(cx,cy,cz).addScaledVector(dir,300);cam.up.set(0,0,1);cam.lookAt(cx,cy,cz);if(vert&&!b)cam.rotateZ(Math.PI/2*(-1)*doux(Math.min(1,ouv*1.4)));
    const lg=b?88:34+82*ouv,ht=b?46+52*ouv:36+(vert?18:26)*ouv,R=L/H;let w;
    if(vert&&!b){const k=Math.min(1,ouv*1.4);w=Math.max(T.MathUtils.lerp(40,ht*1.75,k),T.MathUtils.lerp(38,lg,k)*R)}else w=Math.max(lg*(b&&vert?1.12:1.04),ht*R*1.22);
    cam.left=-w/2;cam.right=w/2;cam.top=w/R/2;cam.bottom=-w/R/2;if(vert&&!b&&ouv>.3){const s=w*.23*Math.min(1,(ouv-.3)*3);cam.left+=s;cam.right+=s}cam.updateProjectionMatrix();cam.updateMatrixWorld()}
  const ecran=(p)=>{p.project(cam);return [(p.x+1)/2*L,(1-p.y)/2*H]};
  function etiqueter(){
    const vert=L<640,l=[];
    for(const k in noms){const n=noms[k],ok=montre(k);n.b.hidden=!ok;n.l.style.display=ok?'':'none';if(!ok)continue;
      const ids=k in BOI?[k]:k==='hp'?['bobine']:k==='coques'?[onglet==='bilan'&&BIL[etape].joint?'joint_de_colle':'coque_arriere']:k==='embout'?['embout']:OBJ[k].p;
      const haut=k in BOI?/couvercle|berceau|batterie/.test(k):/^(coques|antenne|batterie|hp|embout)$/.test(k);let p=pos(ids[0],ouv).clone();if(!vert&&!boite&&ouv>.5){const bb=P[ids[0]].o.geometry.boundingBox;p.z+=(haut?.36:-.36)*(bb.max.z-bb.min.z)}if(k==='couvercle')p.set(45,33,36).addScaledVector(P.couvercle.e,ouv);const [x,y]=ecran(p);l.push({n,k,x,y,haut,w:n.b.offsetWidth,h:n.b.offsetHeight})}
    if(vert&&!boite){l.sort((a,b)=>a.y-b.y);let y=8;const g=Math.min(12,Math.max(3,(H-16-l.length*l[0]?.h||0)/Math.max(1,l.length)));l.forEach(e=>{e.t=Math.max(y,e.y-e.h/2);y=e.t+e.h+g});let bas=H-8;for(let i=l.length-1;i>=0;i--){l[i].t=Math.min(l[i].t,bas-l[i].h);bas=l[i].t-g}l.forEach(e=>{e.g=L-e.w-8;e.lx=e.g;e.ly=e.t+e.h/2})}
    else{l.sort((a,b)=>(a.k==='micro')-(b.k==='micro')||a.x-b.x);const rg=[[],[],[],[],[],[]],hh=l[0]?.h||26,ys=[8,16+hh,H-8-hh,H-16-2*hh,24+2*hh,H-24-3*hh];
      l.forEach((e,i)=>{const ordre=e.haut?[0,1,4,2,3,5]:[2,3,5,4,1,0];let g=Math.min(L-e.w-8,Math.max(8,boite||ouv<.5?e.x-e.w/2:e.k==='carte'?e.x-e.w+4:/^(contacts|micro)$/.test(e.k)?e.x+22:e.x-e.w/2)),r=ordre.find(r=>rg[r].every(z=>g>z[1]+8||g+e.w<z[0]-8));if(r==null){r=ordre[0];const f=Math.max(8,...rg[r].map(z=>z[1]+8));g=Math.min(L-e.w-8,f)}rg[r].push([g,g+e.w]);e.g=g;e.t=ys[r];e.lx=Math.min(g+e.w-6,Math.max(g+6,e.x));e.ly=e.t<e.y?e.t+e.h:e.t})}
    for(const e of l){e.n.b.style.transform=`translate(${e.g.toFixed(1)}px,${e.t.toFixed(1)}px)`;e.n.l.setAttribute('x1',e.x);e.n.l.setAttribute('y1',e.y);e.n.l.setAttribute('x2',e.lx);e.n.l.setAttribute('y2',e.ly)}}
  /* énergie et information : des billes suivent la chaîne, et s'arrêtent au bloc en panne */
  function couler(){
    const bi=onglet==='bilan'?BIL[etape]:null;let son=false,act={en:0,inf:0};
    info.hidden=true;
    if(bi&&bi.panne){const c=horloge%9,mn=Math.min(20,c*4);niveau=1-mn/20;act.en=act.inf=mn<20?1:0;info.hidden=false;info.textContent=mn<20?`${Math.floor(mn)} min`:'20 min : arrêt'}
    else if(bi){act.en=bi.en||0;act.inf=bi.inf||0}
    else if(onglet==='panne'&&horloge>=0){const mn=Math.min(20,horloge*3.4);son=mn<20;info.hidden=false;info.textContent=mn<20?`${Math.floor(mn)} min`:'20 min : il s’éteint';if(mn>=20&&!fini){fini=true;dire('<p><b>Vingt minutes au lieu de cinq heures.</b> Le son et la connexion étaient bons jusqu’à la fin.</p><p>Quels blocs fonctionnels sont hors de cause ? Touchez un bloc pour voir ce que donnerait sa panne.</p>')}if(horloge<.1)fini=false}
    else if(onglet==='panne'&&casse&&ouv>.8){act.en=act.inf=1}
    const ordre={en:['recharger','stocker','distribuer','convertir'],inf:['acquerir','traiter','-','communiquer']};
    for(const f of flux){const pts=f.s.map(s=>pos(s,ouv).clone()),cb=new T.CatmullRomCurve3(pts,false,'centripetal');let fin=1;
      if(casse){const i=ordre[f.c].indexOf(casse);if(i>=0)fin=Math.max(.04,i/4);else if(f.c==='inf'&&/recharger|stocker|distribuer/.test(casse))fin=0}
      f.b.forEach((o,i)=>{const u=((i/f.b.length)+(calme?0:tps*.13))%1;o.visible=!!act[f.c]&&!boite&&ouv>.8&&u<=fin;if(o.visible){o.position.copy(cb.getPointAt(u));o.position.z+=f.c==='inf'?1.6:-1.6}})}
    if(bi&&bi.inf&&!bi.panne)son=true;if(bi&&bi.panne)son=act.inf>0;
    const e=pos('embout',ouv);ondes.forEach((o,i)=>{const u=((tps*.8+i/3)%1);o.visible=son&&!boite;o.position.set(e.x+6+u*13,e.y,e.z+1+u*2.8);const s=3+u*7;o.scale.set(s,s,s);o.material.opacity=.85*(1-u)})}
  let neuve=false,tps=0,avant=0,fini=false;
  function boucler(t=0){
    if(!vis){avant=0;return}
    const dt=avant?Math.min(.05,(t-avant)/1000):0;avant=t;const but=+ouvert,bouge=Math.abs(but-ouv)>.002;
    if(bouge)ouv=calme?but:ouv+(but-ouv)*Math.min(1,dt*4.2);else ouv=but;
    const anime=onglet!=='objet';if(anime){tps+=dt;if(horloge>=0)horloge+=dt}
    if(cv.clientWidth!==L||cv.clientHeight!==H){L=cv.clientWidth;H=cv.clientHeight;if(L)rendu.setSize(L,H,false);sale=true}
    if(L&&(bouge||sale||anime)){sale=false;teinter();poser();couler();rendu.render(scene,cam);etiqueter()}
    requestAnimationFrame(boucler)}
  /* tourner, et toucher une pièce */
  let tire=null;const ray=new T.Raycaster();
  vue.addEventListener('pointerdown',e=>{if(e.target.closest('.nom'))return;tire=[e.clientX,e.clientY,az,elv,0]});
  vue.addEventListener('pointermove',e=>{if(!tire)return;const dx=e.clientX-tire[0],dy=e.clientY-tire[1];if(Math.hypot(dx,dy)>6&&!tire[4]){tire[4]=1;try{vue.setPointerCapture(e.pointerId)}catch(_){}}if(tire[4]){const v=L<640&&!boite&&ouv>.5;az=v?tire[2]:tire[2]-dx*.008;elv=Math.max(-.6,Math.min(1.3,tire[3]+(v?-dx:dy)*.008));sale=true}});
  vue.addEventListener('pointercancel',()=>tire=null);
  vue.addEventListener('pointerup',e=>{const c=tire;tire=null;if(!c||c[4]||onglet!=='objet'||!rendu)return;const r=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/L*2-1,1-(e.clientY-r.top)/H*2),cam);
    const h=ray.intersectObjects(Object.values(P).filter(p=>p.o.visible).map(p=>p.o))[0];if(h){const id=h.object.userData.id;if(!ouvert&&!boite){ouvert=true;maj();return}choisir(boite?'boitier':Object.keys(OBJ).find(k=>OBJ[k].p.includes(id)),id)}});
  maj();
  new IntersectionObserver(l=>{const v=l[l.length-1].isIntersecting;if(v&&!vis){vis=true;if(!scene){if(!rendu)demarrer()}else boucler()}else if(!v)vis=false},{rootMargin:'150px'}).observe(vue);
  hote._e3={get P(){return P},get ouv(){return ouv},reponses:OBJ,blocs};
}
document.querySelectorAll('[data-ecouteurs3d]').forEach(h=>monter(h,h.dataset.ecouteurs3d));
