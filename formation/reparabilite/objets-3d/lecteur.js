/* Lecteur 3D des quatre objets de l'atelier : l'objet, la panne, le bilan.
   Chaque objet a son fichier de contenu (lampe.js, ecouteurs.js, bouilloire.js, robot.js) et ses pièces (.json), relevées sur une maquette 3D simplifiée, sans marque. */
import * as T from './three.module.min.js';
const EN=0xE07A00,IN=0x2563EB,ROSE=0xD81B60,VERT=0x2E9E5B,ICI=new URL('.',import.meta.url);
const lire=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,cache={};
const charger=n=>cache[n]||(cache[n]=self.PIECES3D?Promise.resolve(self.PIECES3D[n]):fetch(new URL(n+'.json',ICI)).then(r=>{if(!r.ok)throw 0;return r.json()}));
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;if(t==='button')e.type='button';return e};
const doux=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)},svg=t=>document.createElementNS('http://www.w3.org/2000/svg',t);

const lireS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},garder=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let appui=false;addEventListener('pointerdown',()=>{appui=true},true);for(const n of ['pointerup','pointercancel'])addEventListener(n,()=>setTimeout(()=>{appui=false},60),true);
const simple=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-’']/g,' ');
const TITRES={lampe:'Lampe',ecouteurs:'Écouteurs',bouilloire:'Bouilloire',robot:'Robot'};

export function monter(hote,nom,C,mode){
  const OBJ=C.obj,BL=C.blocs,BIL=C.bilan,tot=Object.keys(OBJ).length;
  const deQui={};for(const k in OBJ)for(const p of OBJ[k].p)deQui[p]=k;
  const chaineDe={};for(const [c,,l] of C.chaines)for(const k of l)chaineDe[k]=c;
  const classe=o=>chaineDe[OBJ[o].b[0]];
  /* réponses des stagiaires : gardées dans le navigateur, et envoyées avec le reste de la page */
  const CLE='rep3d_'+nom+'_',cas=mode!=='bilan',cases={};let range=cas?lireS(CLE+'range',{}):{},marques=cas?lireS(CLE+'marques',{}):{};
  hote.classList.add('e3');if(C.haut)hote.classList.add('haut');hote.innerHTML='';
  const vue=el('div','vue'),cv=el('canvas'),tr=svg('svg'),info=el('p','info3'),dit=el('div','dit'),outils=el('div','outils'),barre=el('div','onglets');
  tr.setAttribute('class','traits');tr.setAttribute('aria-hidden','true');cv.setAttribute('aria-hidden','true');info.hidden=true;dit.setAttribute('aria-live','polite');vue.append(cv,tr,info);
  let onglet=mode==='bilan'?'bilan':'objet',sel=null,piece=null,iv=0,ouvert=true,casse=null,test=null,etape=0,horloge=mode==='bilan'?0:-1,finie=false;
  if(mode!=='bilan'){for(const [k,n] of [['objet','1. L’objet'],['panne','2. La panne']]){const b=el('button','',n);b.dataset.o=k;b.onclick=()=>{onglet=k;sel=casse=test=null;change(0);ouvert=true;horloge=-1;maj()};barre.append(b)}hote.append(barre)}
  hote.append(vue,dit,outils);
  const blocs={};
  for(const [c,n,l] of C.chaines){const d=el('div','ch '+c+' n'+l.length,`<p>${n}</p>`);if(l.length){const r=el('div','rang');l.forEach((k,i)=>{if(i&&c!=='hs')r.append(el('i','','→'));const num=`<span data-n="${l.length>1&&c!=='hs'?i+1+'. ':''}">${BL[k].n}</span>`,b=el('div','bloc',cas?`<button type="button" class="t">${num}</button>`:num+'<small></small>');blocs[k]=b;
    if(cas){const t=el('textarea','case');t.rows=1;t.placeholder='À remplir';t.setAttribute('aria-label',`${TITRES[nom]} · ${c==='hs'?'Hors chaîne':n} · ${BL[k].n}`);t.value=lireS(CLE+k,'');cases[k]=t;b.append(t,el('em','m'));
      t.addEventListener('input',()=>{sel=null;garder(CLE+k,t.value);tailler(t);b.classList.toggle('plein',!!t.value.trim())});t.addEventListener('change',()=>reconnaitre(k));
      b.append(el('small','lu'));t.addEventListener('focus',()=>{if(!appui)ouvrirCase(k)});b.addEventListener('click',e=>{if(onglet==='panne'){clicBloc(k);return}const nu=e.target===t;if(!nu&&!Object.keys(range).some(o=>OBJ[o].b.includes(k)))t.focus({preventScroll:true});
      /* on attend la fin du clic avant de déplacer quoi que ce soit, puis on remet le curseur dans la case */
      setTimeout(()=>{if(!nu||(sel&&!range[sel]))clicBloc(k);else ouvrirCase(k);curseur(k)})})}
    r.append(b)});d.append(r)}hote.append(d)}
  hote.append(el('div','pied','<span>Objet simplifié, sans marque. Faites glisser pour tourner.</span>'+(self.PIECES3D||/objets-3d\//.test(location.pathname)?'':`<a href="${new URL('index.html',ICI)}#${nom}" target="_blank" rel="noopener">Afficher seul, pour projeter</a>`)+(C.maquette?`<a href="${C.maquette}" target="_blank" rel="noopener">Maquette Claude 3D Builds ↗</a>`:'')));
  /* champ relevé par l'envoi au formateur : ce qui est jugé suspect ou hors de cause */
  const bilanMarques=el('textarea');bilanMarques.hidden=true;if(cas){bilanMarques.setAttribute('aria-label',TITRES[nom]+' · La panne, bloc par bloc');hote.append(bilanMarques)}
  /* aide placée juste sous la chaîne : message, puis composants à choisir pour la case ouverte */
  let ouverte=null;
  /* pendant un clic, rien ne bouge ; ensuite, la case touchée reste à la même place à l'écran */
  const fixe=(k,f)=>{const y=blocs[k].getBoundingClientRect().top;f();const d=blocs[k].getBoundingClientRect().top-y;if(Math.abs(d)>1)scrollBy({top:d,behavior:'instant'})};
  const apresAppui=f=>appui?setTimeout(()=>apresAppui(f),40):f();
  const ouvrirCase=k=>{if(onglet!=='objet')return;fixe(k,()=>{ouverte=k;aider()});montrerAide()};
  const curseur=k=>{const t=cases[k];if(document.activeElement===t)t.setSelectionRange(t.selectionStart,t.selectionEnd)};
  const aide=el('div','aide');aide.hidden=true;
  function aider(msg){aide.hidden=!ouverte||onglet!=='objet';if(aide.hidden)return;const zone=blocs[ouverte].closest('.ch');if(aide.parentNode!==zone)zone.append(aide);
    const l=Object.keys(OBJ).filter(o=>!range[o]);for(const k in blocs)blocs[k].classList.toggle('active',k===ouverte);
    aide.innerHTML=(msg||`<p><b>${BL[ouverte].n} :</b> écrivez dans la case${l.length?', ou choisissez un composant':''}.</p>`).replace(/ ([?!:;»%])/g,'\u00a0$1').replace(/« /g,'«\u00a0')+(l.length?`<p class="choix">${l.map(o=>`<button type="button" data-c="${o}">${OBJ[o].n}</button>`).join('')}</p>`:'')}
  aide.addEventListener('mousedown',e=>{if(e.target.closest('[data-c]'))e.preventDefault()});
  aide.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b&&ouverte)ranger(b.dataset.c,ouverte)});
  function ranger(o,k){let m;if(OBJ[o].b.includes(k)){placer(o);sel=null;m=`<p><b>Oui. ${OBJ[o].n} : ${OBJ[o].b.map(x=>BL[x].n.toLowerCase()).join(' et ')}.</b> ${OBJ[o].d}</p>`+suite()}else{sel=o;m=`<p><b>${OBJ[o].n} : pas dans « ${BL[k].n} ».</b> ${OBJ[o].i}</p>`}fixe(k,()=>{ouverte=k;maj(m);aider(m)});montrerAide()}
  const montrerAide=()=>setTimeout(()=>{const a=aide.getBoundingClientRect(),z=ouverte&&blocs[ouverte].getBoundingClientRect();if(a.height&&z)scrollBy({top:Math.max(0,Math.min(a.bottom+12-innerHeight,z.top-12)),behavior:'instant'})},80);
  const tailler=t=>{t.style.height='auto';if(t.scrollHeight)t.style.height=t.scrollHeight+2+'px'};
  const ecrire=(k,v)=>{cases[k].value=v;garder(CLE+k,v)};
  function placer(o,sauf){range[o]=1;garder(CLE+'range',range);for(const k of OBJ[o].b){if(k===sauf)continue;const v=cases[k].value.trim();if(!simple(v).includes(simple(OBJ[o].n)))ecrire(k,v?v+', '+OBJ[o].n[0].toLowerCase()+OBJ[o].n.slice(1):OBJ[o].n)}}
  /* ce qui est écrit à la main compte aussi */
  function reconnaitre(k){const v=simple(cases[k].value);let ok=[],non=null;for(const o in OBJ){if(range[o])continue;if(!OBJ[o].n.split(/ et |, /).some(m=>v.includes(simple(m).replace(/s$/,''))))continue;if(OBJ[o].b.includes(k)){placer(o,k);ok.push(o)}else non=non||o}
    const m=ok.length?ok.map(o=>`<p><b>Oui. ${OBJ[o].n}.</b> ${OBJ[o].d}</p>`).join('')+suite():non?`<p><b>${OBJ[non].n} : à revoir dans « ${BL[k].n} ».</b> ${OBJ[non].i}</p>`:'';
    if(m){if(ok.length)sel=null;apresAppui(()=>{const a=document.activeElement&&document.activeElement.closest('.bloc'),v=Object.keys(blocs).find(x=>blocs[x]===a)||k;fixe(v,()=>{maj(m);if(ouverte===k)aider(m)})})}}
  function marquer(k,m){if(marques[k]===m)delete marques[k];else marques[k]=m;garder(CLE+'marques',marques);maj()}
  dit.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b&&casse)marquer(casse,b.dataset.m)});
  /* ---- textes et boutons ---- */
  const dire=h=>{h=h.replace(/ ([?!:;»%])/g,'\u00a0$1').replace(/« /g,'«\u00a0');if(dit.innerHTML!==h)dit.innerHTML=h};
  const nbR=()=>Object.keys(range).length,V=()=>C.vues[iv];
  function change(i){if(i!==iv){iv=i;az=V().az;elv=V().elv;cadre=null}}
  function bouton(t,f,c,x){const b=el('button',c||'',t);b.onclick=f;if(x)x(b);outils.append(b)}
  function maj(msg){
    hote.dataset.o=onglet;hote.dataset.n=nom;barre.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o===onglet));outils.innerHTML='';
    if(onglet==='objet'){
      bouton(ouvert?'Refermer':'Ouvrir',()=>{ouvert=!ouvert;maj()},ouvert?'':'p');
      C.vues.forEach((v,i)=>{if(i!==iv)bouton(v.nom,()=>{change(i);ouvert=true;sel=V().elem||null;piece=null;maj()})});
      if(nbR()||Object.values(cases).some(t=>t.value.trim()))bouton('Recommencer',()=>{range={};garder(CLE+'range',range);for(const k in cases)ecrire(k,'');sel=ouverte=null;maj()});
      if(msg)dire(msg);
      else if(sel)dire((V().detail&&piece?`<p><b>${V().detail[piece][0]}.</b> ${V().detail[piece][1]}</p>`:'')+`<p><b>${OBJ[sel].n}.</b> `+(range[sel]?OBJ[sel].d:'Dans quel bloc fonctionnel rangez-vous cet élément ? Touchez sa case, plus bas.')+'</p>');
      else dire(nbR()===tot?`<p><b>Tout est rangé.</b> ${C.fin}</p>`:`<p><b>Rangez les ${tot} éléments dans leurs blocs fonctionnels.</b> Cliquez dans une case : écrivez, ou choisissez un composant. ${nbR()?nbR()+' sur '+tot+'.':C.but}</p>`);
    }else if(onglet==='panne'){
      bouton('▶ Voir la panne',()=>{horloge=0;finie=false;casse=test=null;ouvert=false;maj()},'p');
      C.tests.forEach((t,i)=>bouton(t.n,()=>{test=i;tt=0;casse=null;horloge=-1;ouvert=false;maj()},'',b=>b.setAttribute('aria-pressed',test===i)));
      if(test!=null)dire(`<p>${C.tests[test].r}</p><p>${C.tests[test].q}</p>`);
      else if(casse)dire(`<p><b>Si le bloc « ${BL[casse].n} » lâche :</b> ${BL[casse].e}</p><p>Est-ce ce que l’on observe ici ?</p><p class="marq">${['Suspect','Hors de cause'].map(m=>`<button type="button" data-m="${m}" aria-pressed="${marques[casse]===m}">${m}</button>`).join('')}</p>`);
      else if(horloge<0)dire('<p><b>Et si ce bloc lâchait, que verrait-on ?</b> Touchez un bloc fonctionnel et comparez avec la panne. Choisissez ensuite votre premier test.</p>');
      else dire(C.panne.debut);
    }else{
      const p=BIL[etape];ouvert=p.o;change(p.vue||0);
      bouton('← Avant',()=>{etape--;horloge=0;maj()},'',b=>b.disabled=!etape);bouton(etape<BIL.length-1?'Suite →':'Revoir depuis le début',()=>{etape=(etape+1)%BIL.length;horloge=0;maj()},'p');dire(`<p>${p.t}</p>`);
    }
    const bi=onglet==='bilan'?BIL[etape]:null;
    for(const k in blocs){const b=blocs[k];
      if(bi)b.querySelector('small').textContent=Object.keys(OBJ).filter(o=>OBJ[o].b.includes(k)).map(o=>OBJ[o].n).map((n,i)=>i&&!/^(LED|USB)/.test(n)?n[0].toLowerCase()+n.slice(1):n).join(', ').replace(/icrocontr/g,'icro\u00adcontr');
      else{const t=cases[k],m=marques[k]||'';t.hidden=onglet==='panne';tailler(t);b.querySelector('.lu').textContent=onglet==='panne'?t.value:'';b.classList.toggle('plein',!!t.value.trim());const e=b.querySelector('.m');e.textContent=onglet==='panne'?m:'';e.className='m'+(m==='Suspect'?' s':'')}
      b.classList.toggle('ici',!!bi&&bi.b.includes(k));b.classList.toggle('casse',casse===k||!!(bi&&bi.hs===k))}
    if(cas)aider();
    if(cas)bilanMarques.value=['Suspect','Hors de cause'].map(m=>[m,Object.keys(BL).filter(k=>marques[k]===m).map(k=>BL[k].n)]).filter(x=>x[1].length).map(x=>x[0]+' : '+x[1].join(', ')).join('\n');
    for(const k in noms){const o=noms[k].o;noms[k].b.className='nom'+((onglet!=='objet'||range[o])&&!noms[k].det?' '+classe(o):'')+(sel===o&&(!noms[k].det||piece===k)?' sel':'')}
    sale=true;
  }
  function choisir(o,p){if(onglet!=='objet')return;sel=o;piece=p||null;maj()}
  function clicBloc(k){
    if(onglet==='panne'){casse=k;test=null;horloge=-1;ouvert=true;change(0);maj();return}
    if(onglet!=='objet')return;
    if(sel&&!range[sel]){ranger(sel,k);const t=cases[k];t.focus({preventScroll:true});t.setSelectionRange(t.value.length,t.value.length);return}
    const d=Object.keys(range).filter(o=>OBJ[o].b.includes(k));sel=null;const m=d.map(o=>`<p><b>${OBJ[o].n}.</b> ${OBJ[o].d}</p>`).join('');fixe(k,()=>{ouverte=k;maj(m);aider(m)});if(!m)cases[k].focus({preventScroll:true});montrerAide()
  }
  function suite(){const reste=Object.keys(OBJ).filter(x=>!range[x]);return reste.length?`<p>${nbR()} sur ${tot}.${reste.length===1?' Il reste : '+OBJ[reste[0]].n[0].toLowerCase()+OBJ[reste[0]].n.slice(1)+'.':''}</p>`:`<p><b>Tout est rangé.</b> ${C.fin}</p>`}
  /* ---- étiquettes ---- */
  const noms={};
  function etiq(id,t,o,det,v){const b=el('button','nom',t);b.onclick=()=>choisir(o,det?id:null);b.hidden=true;const l=svg('line');l.setAttribute('stroke','#7C9092');l.setAttribute('stroke-width','1.2');tr.append(l);vue.append(b);noms[id]={b,l,o,det,v}}
  C.vues.forEach((v,i)=>{if(v.detail)for(const k in v.detail)etiq(k,v.detail[k][0],v.elem,true,i);else for(const k in OBJ)if(!OBJ[k].vue||OBJ[k].vue===i)etiq(k,OBJ[k].n,k,false,i)});
  function montre(id){const n=noms[id];if(n.v!==iv||scenePropre)return false;const bi=onglet==='bilan'?BIL[etape]:null;if(bi&&bi.noms)return bi.noms.includes(id);if(ouv<.55)return false;if(onglet==='panne')return !!casse&&BL[casse].o.includes(id);return true}
  /* ---- 3D ---- */
  let rendu,scene,cam,ouv=0,sale=true,L=0,H=0,vis=false,az=C.vues[0].az,elv=C.vues[0].elv,flux=[],tps=0,avant=0,cadre=null,scenePropre=null,coupe={},son={};
  const P={},grp=new T.Group(),faits={},v3=new T.Vector3(),q=new T.Color();
  const pos=id=>v3.copy(P[id].c).applyQuaternion(P[id].o.quaternion).add(P[id].o.position);
  /* ce que les scènes de chaque objet peuvent faire, à chaque image */
  const X={T,P,grp,calme,EN,IN,ROSE,VERT,doux,get t(){return tps},get h(){return horloge},get ouv(){return ouv},get test(){return test},get tt(){return tt},get onglet(){return onglet},get casse(){return casse},pos:id=>pos(id).clone(),
    info(t){info.hidden=!t;if(t&&info.textContent!==t)info.textContent=t},
    teinte(id,c,k=1){P[id].mat.color.lerp(q.set(c),k)},lueur(id,c,k=1){P[id].mat.emissive.set(c);P[id].mat.emissiveIntensity=k},
    voile(id,o=.33){const m=P[id].mat;m.transparent=true;m.opacity=o;m.depthWrite=false},cache(id){P[id].o.visible=false},
    decale(id,x,y,z){P[id].d.set(x,y,z)},tourne(id,pt,axe,a){P[id].r=[pt,axe,a]},
    creer(k,f){const o=faits[k]||(faits[k]=f(T),scene.add(faits[k]),faits[k]);o.visible=true;return o},
    flux(c,oui,jusqua){son[c]=oui;if(jusqua!=null)coupe[c]=jusqua},cadre(b){scenePropre=b}};
  async function demarrer(){
    try{rendu=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){vue.style.height='auto';vue.innerHTML='<p style="padding:14px;margin:0">Cet appareil ne peut pas afficher la 3D. Les blocs fonctionnels ci-dessous restent utilisables.</p>';return}
    X.info('Chargement…');let d;try{d=await charger(nom)}catch(e){X.info('Les pièces 3D ne se chargent pas. Rechargez la page.');return}X.info('');
    rendu.setPixelRatio(Math.min(devicePixelRatio,2));rendu.setClearColor(0xE9F0F0);
    scene=new T.Scene();scene.add(new T.HemisphereLight(0xffffff,0xA9B8BA,2));const l=new T.DirectionalLight(0xffffff,2.1),l2=new T.DirectionalLight(0xffffff,.7);l2.position.set(-60,40,-50);
    cam=new T.OrthographicCamera(-1,1,1,-1,1,8000);l.position.set(-40,60,80);cam.add(l);scene.add(cam,l2,grp);
    for(const p of d.pieces){const g=new T.BufferGeometry(),a=lire(p.p,Uint16Array),n=lire(p.n,Int8Array),f=new Float32Array(a.length/4*3),m=new Float32Array(f.length);
      for(let i=0,j=0;i<a.length;i+=4,j+=3)for(let k=0;k<3;k++){f[j+k]=a[i+k]*p.s+p.lo[k];m[j+k]=n[i+k]/127}
      g.setAttribute('position',new T.BufferAttribute(f,3));g.setAttribute('normal',new T.BufferAttribute(m,3));g.setIndex(new T.BufferAttribute(lire(p.i,Uint16Array),1));g.computeBoundingBox();
      const met=C.metal&&C.metal.test(p.id),mat=new T.MeshStandardMaterial({color:p.c,roughness:met?.35:.6,metalness:met?.3:0,side:T.DoubleSide}),o=new T.Mesh(g,mat);o.userData.id=p.id;grp.add(o);
      const e=[...((C.eclate&&C.eclate[p.id])||p.e)];if(C.telx&&vue.clientWidth<640)e[0]*=C.telx;const bb=g.boundingBox;P[p.id]={o,mat,bb,base:new T.Color(p.c),g:p.g,e:new T.Vector3(...e).multiplyScalar(C.k||1),c:bb.getCenter(new T.Vector3()),d:new T.Vector3(),r:null}}
    flux=C.flux.map(f=>{const b=[];for(let i=0;i<(f.n||16);i++){const o=new T.Mesh(new T.SphereGeometry(C.bille||.95,14,10),new T.MeshBasicMaterial({color:f.c==='inf'?IN:EN,depthTest:false,transparent:true}));o.renderOrder=5;o.visible=false;grp.add(o);b.push(o)}return{...f,b}});
    ouv=0;maj();boucler()}
  const dansVue=p=>!V().grp||V().grp.includes(p.g);
  function preparer(){
    const bi=onglet==='bilan'?BIL[etape]:null,vise=onglet==='objet'&&sel?(V().detail?(piece?[piece]:[]):OBJ[sel].p):casse?BL[casse].o.flatMap(o=>OBJ[o].p):[];
    scenePropre=null;grp.position.set(0,0,0);grp.rotation.set(0,0,0);coupe={};son={};info.hidden=true;for(const k in faits)faits[k].visible=false;
    for(const id in P){const p=P[id],o=deQui[id];p.o.visible=dansVue(p);p.d.set(0,0,0);p.r=null;p.mat.color.copy(p.base);p.mat.emissive.set(0);p.mat.emissiveIntensity=1;p.mat.opacity=1;p.mat.transparent=false;p.mat.depthWrite=true;
      if(onglet==='objet'&&range[o]&&!V().detail&&classe(o)!=='hs')p.mat.color.lerp(q.set(classe(o)==='in'?IN:EN),.62);
      if(vise.includes(id)){if(casse)p.mat.color.set(ROSE);else p.mat.emissive.set(0x1c5f5c)}
      if(bi&&bi.rose&&bi.rose.includes(id))p.mat.color.set(ROSE)}
    if(C.toujours)C.toujours(X);
    if(casse&&ouv>.8){for(const f of flux)son[f.c]=true;for(const c of BL[casse].coupe||[])son[c]=false}
    if(bi){for(const c of bi.flux||[])son[c]=true;if(bi.fait)bi.fait(X)}
    if(onglet==='panne'&&test!=null&&C.tests[test].fait)C.tests[test].fait(X);
    if(onglet==='panne'&&horloge>=0){C.panne.fait(X);if(horloge>C.panne.duree&&!finie){finie=true;dire(C.panne.finale)}}
    for(const id in P){const p=P[id];p.o.quaternion.identity();p.o.position.set(0,0,0);if(p.r){const c=new T.Vector3(...p.r[0]);p.o.quaternion.setFromAxisAngle(new T.Vector3(...p.r[1]).normalize(),p.r[2]);p.o.position.copy(c).sub(c.clone().applyQuaternion(p.o.quaternion))}p.o.position.addScaledVector(p.e,ouv).add(p.d)}
  }
  /* cadrage calculé sur les pièces visibles, avec la place des étiquettes */
  const base=new T.Object3D(),R=new T.Vector3(),U=new T.Vector3(),D=new T.Vector3();
  function orienter(o,a,e,couche){const d=new T.Vector3(Math.sin(a)*Math.cos(e),-Math.cos(a)*Math.cos(e),Math.sin(e));o.position.copy(d);o.up.set(0,0,1);const m=new T.Matrix4().lookAt(d,new T.Vector3(),o.up);o.quaternion.setFromRotationMatrix(m);if(couche)o.rotateZ(-Math.PI/2*couche);return d}
  function cadrer(dt){
    const v=V(),tel=L<640,k=doux(ouv*1.4),couche=tel&&v.couche?k:0,sp=scenePropre;
    orienter(base,sp&&sp.az!=null?sp.az:v.az,sp&&sp.elv!=null?sp.elv:v.elv,sp?0:couche);R.set(1,0,0).applyQuaternion(base.quaternion);U.set(0,1,0).applyQuaternion(base.quaternion);D.set(0,0,1).applyQuaternion(base.quaternion);
    const m=[1e9,-1e9,1e9,-1e9,1e9,-1e9],met=(x,y,z)=>{v3.set(x,y,z);[R,U,D].forEach((a,i)=>{const s=v3.dot(a);m[2*i]=Math.min(m[2*i],s);m[2*i+1]=Math.max(m[2*i+1],s)})};
    if(sp)for(let i=0;i<8;i++)met(sp.min[0]+(i&1?sp.max[0]-sp.min[0]:0),sp.min[1]+(i&2?sp.max[1]-sp.min[1]:0),sp.min[2]+(i&4?sp.max[2]-sp.min[2]:0));
    else for(const id in P){const p=P[id];if(!dansVue(p))continue;for(let i=0;i<8;i++){const c=new T.Vector3(i&1?p.bb.max.x:p.bb.min.x,i&2?p.bb.max.y:p.bb.min.y,i&4?p.bb.max.z:p.bb.min.z).applyQuaternion(p.o.quaternion).add(p.o.position).sub(p.d);met(c.x,c.y,c.z)}}
    const cote=(tel?v.tel:v.pc)==='cote',lab=sp?0:k,g=!lab?16:cote?(tel?8:16+130*lab):12,dr=!lab?16:cote?(tel?8+118*lab:16+130*lab):12,ha=!lab?28:cote?14:14+58*lab,bas=ha,iw=L-g-dr,ih=H-ha-bas;
    const e=Math.max((m[1]-m[0])/iw,(m[3]-m[2])/ih),n=[(m[0]+m[1])/2,(m[2]+m[3])/2,(m[4]+m[5])/2,e,(g+iw/2-L/2),(H/2-(ha+ih/2))];
    /* en changeant de vue ou d'orientation, on repart directement au bon endroit */
    const C0=new T.Vector3().addScaledVector(R,n[0]).addScaledVector(U,n[1]).addScaledVector(D,n[2]),cle=iv+'|'+!!sp+'|'+L+'x'+H;
    if(!cadre||cadre.cle!==cle||calme)cadre={cle,c:C0,e,ox:n[4],oy:n[5]};else{const s=Math.min(1,dt*9);cadre.c.lerp(C0,s);cadre.e+=(e-cadre.e)*s;cadre.ox+=(n[4]-cadre.ox)*s;cadre.oy+=(n[5]-cadre.oy)*s}
    const d=orienter(cam,sp&&sp.az!=null?sp.az:az,sp&&sp.elv!=null?sp.elv:elv,sp?0:couche);cam.position.copy(cadre.c).addScaledVector(d,3000);
    cam.left=(-L/2-cadre.ox)*cadre.e;cam.right=(L/2-cadre.ox)*cadre.e;cam.top=(H/2-cadre.oy)*cadre.e;cam.bottom=(-H/2-cadre.oy)*cadre.e;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
  const ecran=p=>{p.project(cam);return[(p.x+1)/2*L,(1-p.y)/2*H]};
  function etiqueter(){
    const tel=L<640,v=V(),cote=(tel?v.tel:v.pc)==='cote',l=[];
    for(const k in noms){const n=noms[k],ok=montre(k);n.b.hidden=!ok;n.l.style.display=ok?'':'none';if(!ok)continue;
      const o=OBJ[n.o],bi=onglet==='bilan'?BIL[etape]:null,id=n.det?k:(bi&&bi.sur&&bi.sur[k])||o.sur||o.p[0],p=pos(id).clone(),haut=n.det?!!v.detail[k][2]:!!o.haut;
      if(!cote&&!n.det&&ouv>.5)p.z+=(haut?.36:-.36)*(P[id].bb.max.z-P[id].bb.min.z);
      const [x,y]=ecran(p);l.push({n,x,y,haut,dx:n.det?0:o.dx,w:n.b.offsetWidth,h:n.b.offsetHeight})}
    if(cote){const mi=l.length?[...l].sort((a,b)=>a.x-b.x)[l.length>>1].x:0,cols=tel?[[],l]:[l.filter(e=>e.x<mi),l.filter(e=>e.x>=mi)];
      cols.forEach((c,i)=>{if(!c.length)return;c.sort((a,b)=>a.y-b.y);const s=c.reduce((a,e)=>a+e.h,0),g=Math.min(12,Math.max(2,(H-16-s)/c.length));let y=8;c.forEach(e=>{e.t=Math.max(y,e.y-e.h/2);y=e.t+e.h+g});let bas=H-8;for(let j=c.length-1;j>=0;j--){c[j].t=Math.min(c[j].t,bas-c[j].h);bas=c[j].t-g}c.forEach(e=>{e.g=i?L-e.w-8:8;e.lx=i?e.g:e.g+e.w;e.ly=e.t+e.h/2})})}
    else{l.sort((a,b)=>(a.dx>30)-(b.dx>30)||a.x-b.x);const rg=[[],[],[],[],[],[]],h=l[0]?l[0].h:26,ys=[8,16+h,H-8-h,H-16-2*h,24+2*h,H-24-3*h];
      l.forEach(e=>{const ordre=e.haut?[0,1,4,2,3,5]:[2,3,5,4,1,0],dx=tel?0:e.dx||0;let g=Math.min(L-e.w-8,Math.max(8,dx?(dx>0?e.x+dx:e.x-e.w+4):e.x-e.w/2)),r=ordre.find(r=>rg[r].every(z=>g>z[1]+8||g+e.w<z[0]-8));if(r==null){r=ordre[0];g=Math.min(L-e.w-8,Math.max(8,...rg[r].map(z=>z[1]+8)))}
        rg[r].push([g,g+e.w]);e.g=g;e.t=ys[r];e.lx=Math.min(g+e.w-6,Math.max(g+6,e.x));e.ly=e.t<e.y?e.t+e.h:e.t})}
    for(const e of l){e.n.b.style.transform=`translate(${e.g.toFixed(1)}px,${e.t.toFixed(1)}px)`;[['x1',e.x],['y1',e.y],['x2',e.lx],['y2',e.ly]].forEach(a=>e.n.l.setAttribute(a[0],a[1]))}}
  /* énergie et information : des billes suivent la chaîne et s'arrêtent au bloc en panne */
  function couler(){for(const f of flux){const oui=son[f.c]&&dansVue(P[f.s[0]])&&ouv>.8&&!scenePropre;if(!oui){f.b.forEach(o=>o.visible=false);continue}
      const pts=f.s.map(s=>pos(s).clone()),cu=[0];for(let i=1;i<pts.length;i++)cu.push(cu[i-1]+pts[i].distanceTo(pts[i-1]));const lg=cu[cu.length-1];
      let fin=lg,ia=casse?f.s.findIndex(s=>OBJ[deQui[s]].b.includes(casse)):-1;if(coupe[f.id||f.c]!=null)ia=f.s.indexOf(coupe[f.id||f.c]);if(ia>=0)fin=Math.max(cu[ia],lg*.04);
      f.b.forEach((o,i)=>{const s=((i/f.b.length+(calme?0:tps*(f.v||.13)))%1)*lg;o.visible=s<=fin;if(!o.visible)return;let j=1;while(j<cu.length-1&&cu[j]<s)j++;o.position.lerpVectors(pts[j-1],pts[j],(s-cu[j-1])/(cu[j]-cu[j-1]||1));o.position.z+=(f.c==='inf'?1.7:-1.7)*(C.bille||.95)})}}
  function boucler(t=0){
    if(!vis){avant=0;return}
    const dt=avant?Math.min(.05,(t-avant)/1000):0;avant=t;const but=+ouvert,bouge=Math.abs(but-ouv)>.002;
    ouv=!bouge||calme?but:ouv+(but-ouv)*Math.min(1,dt*4.2);
    const anime=onglet!=='objet';if(anime){tps+=dt;tt+=dt;if(horloge>=0)horloge+=dt}
    if(cv.clientWidth!==L||cv.clientHeight!==H){L=cv.clientWidth;H=cv.clientHeight;if(L)rendu.setSize(L,H,false);sale=true}
    if(sale)reste=40;
    if(L&&(bouge||sale||anime||reste>0)){sale=false;reste--;preparer();cadrer(dt||.016);couler();rendu.render(scene,cam);etiqueter()}
    requestAnimationFrame(boucler)}
  let reste=0,tt=0;
  /* tourner, et toucher une pièce */
  let tire=null;const ray=new T.Raycaster();
  vue.addEventListener('pointerdown',e=>{if(!e.target.closest('.nom'))tire=[e.clientX,e.clientY,az,elv,0]});
  vue.addEventListener('pointermove',e=>{if(!tire)return;const dx=e.clientX-tire[0],dy=e.clientY-tire[1];if(Math.hypot(dx,dy)>6&&!tire[4]){tire[4]=1;try{vue.setPointerCapture(e.pointerId)}catch(_){}}if(tire[4]){const c=L<640&&V().couche&&ouv>.5;az=c?tire[2]:tire[2]-dx*.008;elv=Math.max(-.6,Math.min(1.3,tire[3]+(c?-dx:dy)*.008));sale=true}});
  vue.addEventListener('pointercancel',()=>tire=null);
  vue.addEventListener('pointerup',e=>{const c=tire;tire=null;if(!c||c[4]||onglet!=='objet'||!cam)return;const r=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/L*2-1,1-(e.clientY-r.top)/H*2),cam);
    const h=ray.intersectObjects(Object.values(P).filter(p=>p.o.visible).map(p=>p.o))[0];if(!h)return;if(!ouvert){ouvert=true;maj();return}const id=h.object.userData.id;if(V().detail)choisir(V().elem,id);else if(deQui[id])choisir(deQui[id])});
  maj();
  new IntersectionObserver(l=>{const v=l[l.length-1].isIntersecting;if(v&&!vis){vis=true;for(const k in cases)tailler(cases[k]);if(!cam){if(!rendu)demarrer()}else boucler()}else if(!v)vis=false},{rootMargin:'150px'}).observe(vue);
}
/* <div data-objet3d="ecouteurs" data-mode="cas"></div> */
const FICHES=self.FICHES3D||{lampe:()=>import('./lampe.js'),ecouteurs:()=>import('./ecouteurs.js'),bouilloire:()=>import('./bouilloire.js'),robot:()=>import('./robot.js')};
export const poser=r=>r.querySelectorAll('[data-objet3d]').forEach(h=>FICHES[h.dataset.objet3d]().then(m=>monter(h,h.dataset.objet3d,m.default,h.dataset.mode)));
poser(document);
