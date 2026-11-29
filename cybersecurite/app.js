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
  let el=target;
  while(el){if(el.tagName==='DETAILS')el.open=true;el=el.parentElement;}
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
