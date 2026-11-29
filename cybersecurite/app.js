function download(name,content,type='text/plain'){const u=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)}function csv(rows){return '\uFEFF'+rows.map(r=>r.map(v=>{v=String(v??'');if(/^[=+@-]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'}).join(';')).join('\r\n')}async function copyText(id){const e=document.getElementById(id);try{await navigator.clipboard.writeText(e.value??e.textContent)}catch{const t=document.createElement('textarea');t.value=e.value??e.textContent;document.body.append(t);t.select();document.execCommand('copy');t.remove()}}
function exportPractice(button){
  const area=button.closest('[data-practice]');
  if(!area)return;
  const title=area.dataset.practice;
  const fields=Array.from(area.querySelectorAll('textarea[data-question]'));
  const protect=v=>/^[\s\u0000-\u001f]*[=+@-]/.test(v)||/^[\t\r\n]/.test(v)?"'"+v:v;
  download('retour-experience-'+title+'.csv',csv([['Atelier','Moment','Question','Réponse'],...fields.map((e,i)=>[title,i<3?'Avant':'Après',e.dataset.question,protect(e.value)])]),'text/csv;charset=utf-8');
}
function openTargetDetails(){
  if(!location.hash)return;
  let id;
  try{id=decodeURIComponent(location.hash.slice(1))}catch{return}
  const target=document.getElementById(id);
  if(!target)return;
  // Les identifiants historiques restent sur leurs éléments d'origine.
  const own=Array.from(target.children).find(el=>el.matches('details.cyber-fold'));
  if(own)own.open=true;
  let el=target;
  while(el){if(el.tagName==='DETAILS')el.open=true;el=el.parentElement;}
  return target;
}
window.addEventListener('hashchange',openTargetDetails);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',openTargetDetails);else openTargetDetails();

function toggleNav(force){const open=typeof force==='boolean'?force:!document.body.classList.contains('nav-open');document.body.classList.toggle('nav-open',open);const b=document.querySelector('.menu-btn');if(b)b.setAttribute('aria-expanded',open?'true':'false')}
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleNav(false)});
document.addEventListener('click',e=>{const a=e.target.closest('aside a');if(a)toggleNav(false)});

function annoterSigles(){
  if(typeof GLOSSAIRE==='undefined'||document.body.classList.contains('page-glossaire'))return;
  const main=document.querySelector('main');if(!main)return;
  const termes=[...GLOSSAIRE].sort((a,b)=>b[0].length-a[0].length);
  const vus=new Set();const lettre='A-Za-zÀ-ÖØ-öø-ÿ0-9';
  const exclus='H1,H2,PRE,CODE,A,BUTTON,TEXTAREA,SCRIPT,STYLE,ABBR,LABEL,SUMMARY,SELECT,OPTION,TH';
  const regs=termes.map(t=>{const e=t[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const ci=t[0]===t[0].toLowerCase();return [t,new RegExp('(^|[^'+lettre+'])('+e+')(?=$|[^'+lettre+'])',ci?'i':'')]});
  const walker=document.createTreeWalker(main,NodeFilter.SHOW_TEXT,{acceptNode(n){if(!n.nodeValue.trim())return NodeFilter.FILTER_REJECT;let p=n.parentElement;while(p&&p!==main){if(p.matches(exclus.split(',').map(x=>x.toLowerCase()).join(','))||p.classList.contains('hero')||p.classList.contains('tile'))return NodeFilter.FILTER_REJECT;p=p.parentElement}return NodeFilter.FILTER_ACCEPT}});
  const noeuds=[];while(walker.nextNode())noeuds.push(walker.currentNode);
  for(const n of noeuds){let node=n;
    for(const [t,re] of regs){const cle=t[0].toLowerCase();if(vus.has(cle)||!node.parentNode)continue;
      const m=re.exec(node.nodeValue);if(!m)continue;vus.add(cle);
      const debut=m.index+m[1].length,fin=debut+m[2].length;
      const ab=document.createElement('abbr');ab.className='gl';ab.tabIndex=0;ab.textContent=m[2];
      ab.dataset.def=(t[1]&&t[1]!==t[0]?t[1]+' — ':'')+t[2];ab.setAttribute('aria-label',m[2]+' : '+ab.dataset.def);
      const apres=node.splitText(debut);apres.splitText(fin-debut);apres.parentNode.replaceChild(ab,apres);
      node=ab.nextSibling&&ab.nextSibling.nodeType===3?ab.nextSibling:null;if(!node)break;
    }}
}
document.addEventListener('DOMContentLoaded',annoterSigles);

// Lecture progressive : les contenus et champs existants sont déplacés, jamais recréés.
function initAccordeonsCyber(){
  const main=document.querySelector('main');
  if(!main||main.dataset.cyberAccordeons)return;
  const page=location.pathname.split('/').pop()||'index.html';
  const modulePages=['juridique.html','audit.html','proteger.html'];
  const resourcePages=['laboratoires.html','logiciels.html','cas-petit-etablissement.html','guide-recette.html','ressources.html','dossier-ingenierie.html','recette-technique.html'];
  if(page!=='index.html'&&!modulePages.includes(page)&&!resourcePages.includes(page))return;
  main.dataset.cyberAccordeons='1';
  function fold(host,heading,kind,open=false){
    if(!heading||heading.parentElement!==host)return null;
    const d=document.createElement('details');d.className='cyber-fold cyber-fold--'+kind;d.open=open;
    const summary=document.createElement('summary');
    const body=document.createElement('div');body.className='cyber-fold-body';
    host.insertBefore(d,heading);d.append(summary,body);
    summary.append(heading);
    // Garder les noeuds et leurs écouteurs (formulaires, scripts, exports et liens).
    while(d.nextSibling)body.append(d.nextSibling);
    host.classList.add('cyber-fold-host','cyber-fold-host--'+kind);
    return d;
  }
  function controls(label,scope,getPanels){
    const bar=document.createElement('div');bar.className='cyber-fold-controls no-print';
    const caption=document.createElement('span');caption.className='cyber-fold-label';caption.textContent=label;bar.append(caption);
    for(const [text,open] of [['Tout déplier',true],['Tout replier',false]]){
      const b=document.createElement('button');b.type='button';b.textContent=text;
      b.addEventListener('click',()=>getPanels(scope).forEach(d=>{d.open=open}));bar.append(b);
    }
    return bar;
  }
  const visiblePanels=scope=>Array.from(scope.querySelectorAll('details')).filter(d=>!d.closest('[hidden],.practice'));
  const directHeading=el=>Array.from(el.children).find(n=>n.matches('h2'));
  const sections=Array.from(main.querySelectorAll('section.card')).filter(el=>el.parentElement===main);
  if(modulePages.includes(page)){
    const modules=sections.filter(s=>/^(?:m(?:[1-9]|10)|pays)$/.test(s.id));
    modules.forEach((s,i)=>{
      const steps=Array.from(s.querySelectorAll('.etape')).filter(e=>/-e[1-7]$/.test(e.id));
      for(const step of steps){
        const h=Array.from(step.children).find(n=>n.matches('h3.etape-t'));
        fold(step,h,'step',step.id.endsWith('-e1'));
      }
      const h=directHeading(s);
      // La production reste lisible même lorsque l'atelier est replié.
      const atelier=typeof ATELIERS!=='undefined'?ATELIERS[s.id]:null;
      const module=fold(s,h,'module',i===0);
      if(module){
        if(atelier){
          const p=document.createElement('p');p.className='cyber-fold-production';
          p.textContent='Production : '+atelier.production;
          module.querySelector('summary').append(p);
        }
        const body=module.querySelector('.cyber-fold-body');
        const first=steps[0];
        if(first)body.insertBefore(controls('Les 7 étapes de cet atelier',s,scope=>Array.from(scope.querySelectorAll('details.cyber-fold--step'))),first);
      }
    });
    // Les rappels, démonstrations et l'atelier pays restent accessibles par leur titre.
    for(const s of sections.filter(s=>!modules.includes(s)))fold(s,directHeading(s),'section',false);
  }else if(page==='index.html'){
    // Garder la couverture, le diaporama, le programme et le lancement immédiatement visibles.
    for(const s of sections){
      const h=directHeading(s);
      if(!h||s.id==='commencer'||s.querySelectorAll('h2').length>1)continue;
      fold(s,h,'section',s.id==='public');
    }
  }else{
    for(const s of sections){
      const h=directHeading(s);
      // Les filtres du catalogue et le simulateur de budget sont des outils de travail.
      if(!h||page==='logiciels.html'&&['catalogue','budget'].includes(s.id))continue;
      fold(s,h,'section',false);
    }
    if(page==='logiciels.html'){
      main.querySelectorAll('article.tool-entry').forEach(el=>fold(el,directHeading(el),'tool',false));
    }
  }
  if(!main.querySelector('details.cyber-fold'))return;
  const bar=controls('Lecture à la carte · cliquez sur un titre pour ouvrir ou fermer',main,visiblePanels);
  const hero=main.querySelector(':scope > .hero');
  if(hero)hero.after(bar);else main.prepend(bar);
  const followHash=()=>{
    const target=openTargetDetails();
    if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
  };
  followHash();
  // Un deuxième clic sur le même lien doit aussi rouvrir le panneau.
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if(!a)return;
    const u=new URL(a.href,location.href);
    if(u.origin===location.origin&&u.pathname===location.pathname&&u.hash&&u.hash===location.hash){
      requestAnimationFrame(followHash);
    }
  });
  window.addEventListener('hashchange',followHash);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initAccordeonsCyber);
else initAccordeonsCyber();

// Une impression ou un PDF contient les ressources même si elles étaient repliées.
let cyberPrintState=null;
window.addEventListener('beforeprint',()=>{
  if(cyberPrintState)return;
  cyberPrintState=Array.from(document.querySelectorAll('main details')).map(d=>[d,d.open]);
  cyberPrintState.forEach(([d])=>{if(!d.closest('.practice'))d.open=true});
});
window.addEventListener('afterprint',()=>{
  if(!cyberPrintState)return;
  cyberPrintState.forEach(([d,open])=>{d.open=open});cyberPrintState=null;
});
