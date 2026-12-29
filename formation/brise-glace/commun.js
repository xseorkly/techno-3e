/* Vous savez. Et vos élèves ? : contenu des diapositives et accès à la base.
   Utilisé par projection.html, admin.html et table.html. */
var BG=(function(){
  /* ---------- Base de données ---------- */
  var URL_BASE='https://kbfhlghoqhcdeuhdopru.supabase.co/rest/v1/rpc/';
  var CLE='sb_publishable_2B12nvdahj8HcBPaB93wHQ_wWrZpFLm'; /* clé publique, sans danger : les réponses sont protégées par le code d'administration */
  function api(f,a){
    var stop=new AbortController(),t=setTimeout(function(){stop.abort();},8000);
    return fetch(URL_BASE+f,{method:'POST',signal:stop.signal,headers:{'Content-Type':'application/json',apikey:CLE},body:JSON.stringify(a||{})}).then(function(r){
      return r.text().then(function(x){var j=x?JSON.parse(x):null;if(!r.ok){var e=new Error(j&&j.message||'erreur');e.code=/code_incorrect/.test(e.message)?'code':'serveur';throw e;}return j;});
    }).finally(function(){clearTimeout(t);});
  }
  var MEM='brise_glace_code';
  function code(v){try{if(v===null)localStorage.removeItem(MEM);else if(v!==undefined)localStorage.setItem(MEM,v);return localStorage.getItem(MEM)||'';}catch(e){return v||'';}}

  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  /* Espaces insécables devant la ponctuation, tirets insécables */
  function typo(h){return h.replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/-(elle|il|ce|t|on|vous)(?=[ ,?\u00a0-])/g,'\u2011$1').replace(/(\d) (secondes|tables)/g,'$1\u00a0$2');}

  /* ---------- Schémas ---------- */
  var ENC='#14262B',MAG='#C2185B',JAU='#FFC72C',SAR='#0E6E6B',GRI='#9FB0B2';
  function svg(vb,titre,dedans){return '<svg viewBox="0 0 '+vb+'" role="img" aria-label="'+esc(titre)+'"><g fill="none" stroke="'+ENC+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">'+dedans+'</g></svg>';}
  function mot(x,y,t,c,taille,ancre){return '<text x="'+x+'" y="'+y+'" fill="'+(c||ENC)+'" stroke="none" font-family="Archivo,Arial,sans-serif" font-weight="700" font-size="'+(taille||19)+'" text-anchor="'+(ancre||'middle')+'">'+t+'</text>';}
  function cartes(l){return '<div class="cols" style="--n:'+l.length+'">'+l.map(function(c){return '<figure>'+c[0]+'<figcaption><b>'+c[1]+'</b>'+c[2]+'</figcaption></figure>';}).join('')+'</div>';}

  function coupe(sorti){
    var d=sorti?0:46,x0=122,x1=212+d,z='M'+x0+' 60',n=8;for(var i=1;i<n;i++)z+=' L'+(x0+(x1-x0)*i/n).toFixed(1)+' '+(i%2?44:76);z+=' L'+x1+' 60';
    return svg('560 150',sorti?'Pointe sortie : la pièce est accrochée et le ressort est serré':'Pointe rentrée : la pièce est décrochée et le ressort est détendu',
      '<path d="M'+(22+d)+' 60 L'+(58+d)+' 53 H'+(212+d)+' V67 H'+(58+d)+' Z" fill="'+ENC+'"/><path d="M66 44 L112 26 H470 V94 H112 L66 76"/><path d="'+z+'" stroke="'+MAG+'" stroke-width="5"/>'
      +'<rect x="'+(212+d)+'" y="42" width="12" height="36" fill="'+ENC+'"/><path d="M'+(224+d)+' 60 H'+(330+d)+'" stroke-width="10"/><path d="M'+(330+d)+' 38 H'+(362+d)+' l12 7 l-12 7 l12 8 l-12 8 l12 7 l-12 7 H'+(330+d)+' Z" fill="'+JAU+'"/>'
      +'<path d="M388 28 V42 M388 92 V78" stroke-width="12" stroke="'+(sorti?SAR:GRI)+'"/><path d="M'+(388+d)+' 60 H500" stroke-width="10"/><rect x="'+(484+d*.6)+'" y="42" width="40" height="36" rx="8" fill="#fff"/>'
      +mot(168,126,'ressort '+(sorti?'serré':'détendu'),MAG)+mot(sorti?372:398,126,'pièce '+(sorti?'accrochée':'décrochée')));
  }
  /* ---------- Contenu ---------- */
  function bulles(l){return '<div class="cols" style="--n:'+l.length+'">'+l.map(function(c){return '<figure><blockquote>'+c[0]+'</blockquote><figcaption><b>'+c[1]+'</b>'+c[2]+'</figcaption></figure>';}).join('')+'</div>';}
  /* Vraies images de la maquette 3D, avec une flèche */
  function etape(k,t,p){
    var f=k<3?'<path d="M880 220 H806 M826 200 L804 220 L826 240"/>':'<path d="M86 168 C52 188 52 246 84 270 M58 266 L88 273 L90 242"/>';
    return '<div><svg viewBox="0 92 900 256" role="img" aria-label="'+esc(t)+'"><image href="stylo-3d/etape'+k+'.png" width="900" height="440"/><g fill="none" stroke="'+(k<3?'#fff':MAG)+'" stroke-width="13" stroke-linecap="round" stroke-linejoin="round">'+f+'</g></svg><p><b>'+t+'</b>'+p+'</p></div>';
  }
  function equerre(k){
    if(k===3)return svg('310 170','La pente enroulée autour d’un tube','<path d="M100 36 V128 Q155 156 210 128 V36" fill="'+SAR+'"/><path d="M100 100 C135 116 180 98 210 62 V128 Q155 156 100 128 Z" fill="'+JAU+'"/><ellipse cx="155" cy="36" rx="55" ry="15" fill="#fff"/><path d="M70 118 C76 170 232 172 240 122 M224 138 L241 118 L254 140" stroke="'+MAG+'" stroke-width="7"/>');
    var a=k===1?0:36,b=k===1?-26:-5;
    return svg('310 170',k===1?'Deux équerres posées pente contre pente':'L’équerre du bas part sur le côté','<path d="M20 154 H296" stroke="'+GRI+'" stroke-width="7"/><path d="M'+(70+a)+' 148 H'+(190+a)+' V78 Z" fill="'+JAU+'"/><path d="M115 '+(146+b)+' L235 '+(76+b)+' H115 Z" fill="'+SAR+'"/>'
      +(k===1?'<path d="M150 6 V36 M138 24 L150 38 L162 24" stroke="'+MAG+'" stroke-width="7"/>':'<path d="M150 10 V56 M138 44 L150 58 L162 44" stroke="'+MAG+'" stroke-width="7"/><path d="M244 124 H284 M272 112 L286 124 L272 136" stroke="'+MAG+'" stroke-width="7"/>'));
  }
  /* Symboles plans des liaisons : vue de côté à gauche, vue de bout à droite. Corps en vert, pièce jaune en orange. */
  function liaison(k){
    var P='#D98E00',v='stroke="'+SAR+'" stroke-width="6"',o='stroke="'+P+'" stroke-width="6"';
    return svg('310 150',['','Symbole de la liaison glissière','Symbole de la liaison pivot glissant','Symbole de la liaison hélicoïdale'][k],
      '<path d="M12 70 H178" '+o+'/><rect x="42" y="42" width="106" height="56" '+v+'/>'
      +(k===3?'<path d="M66 96 C84 96 82 44 95 44 S106 96 124 96" '+o+'/>':'')
      +(k===1?'<rect x="216" y="42" width="56" height="56" '+v+'/><path d="M220 46 L268 94 M268 46 L220 94" '+o+'/>':'<circle cx="244" cy="70" r="29" '+v+'/>')
      +(k===2?'<circle cx="244" cy="70" r="6" fill="'+P+'" '+o+'/>':'')+(k===3?'<path d="M244 55 A15 15 0 1 1 229 70" '+o+'/>':'')
      +mot(95,132,'vue de côté',ENC,17)+mot(244,132,'vue de bout',ENC,17));
  }
  /* Schéma cinématique plan, pointe rentrée. 0 corps, 1 bouton, 2 pièce jaune, 3 cartouche et pointe */
  function cinematique(){
    var J='#D98E00',B='#2C4C9C',V=SAR,y=120;
    function c(d,k,w){return '<path d="'+d+'" stroke="'+k+'" stroke-width="'+(w||6)+'"/>';}
    function b(x,l,k){return '<rect x="'+x+'" y="'+(y-26)+'" width="'+l+'" height="52" stroke="'+k+'" stroke-width="6"/>';}
    function bati(x){return c('M'+x+' '+(y+26)+' V222',ENC);}
    var h='';for(var x=60;x<1030;x+=26)h+='M'+x+' 222 l-14 16 ';
    var z='M344 72',n=8;for(var i=1;i<n;i++)z+=' L'+(344+66*i/n).toFixed(0)+' '+(i%2?58:86);z+=' L410 72';
    return svg('1070 330','Schéma cinématique du stylo rétractable',
      c('M40 222 H1036',ENC)+c(h,ENC,3)
      +c('M66 '+y+' H410 V178 H474 V'+(y+26),B)+'<path d="M66 '+(y-13)+' L34 '+y+' L66 '+(y+13)+' Z" fill="'+B+'" stroke="'+B+'"/>'+c('M410 '+y+' V72',B)
      +b(210,96,ENC)+bati(258)+c('M306 94 H344 V72',ENC)+c(z,MAG,5)
      +b(444,60,B)+c('M430 '+y+' H730',J)+c('M430 '+(y-15)+' V'+(y+15)+' M518 '+(y-15)+' V'+(y+15),J)
      +b(556,84,ENC)+bati(598)
      +b(672,84,V)+c('M684 '+(y+24)+' C700 '+(y+24)+' 698 '+(y-22)+' 712 '+(y-22)+' S726 '+(y+24)+' 744 '+(y+24),J,5)
      +c('M756 '+y+' H980 M980 '+(y-24)+' V'+(y+24),V)+b(820,96,ENC)+bati(868)
      +c('M1052 '+y+' H1000 M1016 '+(y-14)+' L1000 '+y+' L1016 '+(y+14),MAG)
      +mot(258,66,'pivot glissant',ENC,20)+mot(377,40,'ressort',MAG,20)+mot(474,72,'pivot',ENC,20)+mot(598,72,'glissière *',ENC,20)+mot(714,40,'hélicoïdale',ENC,20)+mot(868,72,'glissière',ENC,20)
      +mot(130,104,'3',B,26)+mot(538,108,'2',J,26)+mot(788,108,'1',V,26)+mot(1010,212,'0',ENC,26)
      +mot(40,284,'0 : corps, cône, rainures',ENC,21,'start')+mot(370,284,'1 : bouton',V,21,'start')+mot(550,284,'2 : pièce jaune',J,21,'start')+mot(780,284,'3 : cartouche et pointe',B,21,'start')
      +mot(40,318,'* Pointe rentrée. Quand on appuie à fond, cette glissière devient un pivot glissant : la pièce jaune peut tourner.',ENC,18,'start'));
  }
  /* Toutes les tables répondent aux cinq mêmes questions. */
  var DEFIS=[null,
    {c:'ink',court:'La rotation',lab:'À observer',
     obj:'Expliquer comment une poussée toute droite devient une rotation.',
     sit:'Le doigt pousse le bouton tout droit. Pourtant, à chaque clic, la pièce jaune tourne.',
     q:'On pousse tout droit. Pourquoi la pièce jaune tourne-t-elle ?',
     ex:'« Le pied pousse la pédale vers le bas. La manivelle transforme cette poussée en rotation. »',
     but:'« Elle tourne parce que… »',
     comp:'Cette question, la poseriez-vous telle quelle à vos élèves ?',
     r:'Que se passe-t-il quand on appuie ?',cor:'Les dents sont en biais. Sortie des rainures, la pièce jaune glisse sur la pente, donc elle tourne.',
     schema:function(){return '<div class="etapes3d">'+etape(1,'1. Elle est coincée','Le bouton vert pousse la pièce jaune. Les rainures grises l’empêchent de tourner : elle avance tout droit.')+etape(2,'2. Elle sort des rainures','Poussée plus loin, elle n’est plus coincée. Elle peut maintenant tourner.')+etape(3,'3. Elle tourne','Le ressort la serre contre le bouton. Leurs dents sont en biais : elle glisse, et le repère noir descend.')+'</div>';},
     r2:'Pourquoi glisser sur une pente fait-il tourner ?',
     schema2:function(){return cartes([[equerre(1),'1. Prenez deux équerres','Posez-les pente contre pente sur la table.'],[equerre(2),'2. Appuyez sur celle du haut','Vous poussez vers le bas. Celle du bas part sur le côté.'],[equerre(3),'3. Enroulez la pente sur un tube','Sur un tube, partir sur le côté, c’est faire le tour : la pièce tourne.']]);},
     r3:'La même pièce change de liaison mécanique',
     schema3:function(){return cartes([[liaison(1),'Dans les rainures : glissière','Entre la pièce jaune et le corps. Elle avance, elle ne tourne pas.'],[liaison(2),'Hors des rainures : pivot glissant','Entre la pièce jaune et le corps. Elle avance et elle peut tourner.'],[liaison(3),'Dent contre dent : hélicoïdale','Entre la pièce jaune et le bouton. Glisser et tourner vont ensemble.']]);},
     schema4:cinematique,
     bilan3:'Un seul clic, trois liaisons. C’est ce changement qui fait marcher le stylo.',
     bilan:'On pousse tout droit. La pente change le sens du mouvement : la pièce jaune tourne.',
     aide:'Elle tourne un peu pendant l’appui, puis finit de tourner contre le bord des rainures quand on lâche. Le contact entre les dents est représenté par une hélicoïdale : c’est une simplification.'},
    {c:'mag',court:'La connaissance',
     obj:'Choisir ce que vos élèves doivent retenir.',
     sit:'La panne est trouvée. Avant de ranger, chaque élève note une phrase dans son cahier.',
     q:'Quelle phrase vos élèves doivent-ils retenir ?',
     ex:'« La chaîne entraîne la roue. Si elle casse, le vélo n’avance plus. »',
     but:'la phrase à retenir, avec des mots d’élève',
     comp:'Demain, une lampe de poche est en panne. Cette phrase aide-t-elle encore l’élève ?',
     r:'Partir du stylo, pour une idée qui sert ailleurs.',
     schema:function(){return bulles([['« Dans ce stylo, la pièce jaune est usée. »','Elle règle la panne du stylo','C’est juste. Mais devant une lampe en panne, l’élève ne peut pas s’en servir.'],['« Chaque pièce a un rôle. En cas de panne, je cherche quel rôle n’est plus rempli. »','Elle sert aussi ailleurs','Devant une lampe en panne, l’élève sait quoi chercher.']]);},
     bilan:'La connaissance, c’est ce qui reste quand on enlève le stylo.',
     aide:'La première phrase est utile comme exemple. Relance : « Et sans le stylo, que reste-t-il ? »'},
    {c:'teal',court:'La compétence',
     obj:'Choisir ce que vos élèves vont apprendre à faire.',
     sit:'Chaque groupe a le stylo en panne, un stylo identique qui marche et des outils.',
     q:'Que font vos élèves avec ces stylos, et quelle compétence travaillent-ils ?',
     ex:'Ils comptent les tours de roue pour un tour de pédale. Compétence : mesurer.',
     but:'ce que font les élèves, puis la compétence (un verbe)',
     comp:'Dans cette activité, que fait l’élève lui-même ?',
     r:'Le même stylo en panne, trois compétences possibles.',
     schema:function(){return bulles([['« Dessinez l’intérieur du stylo. Expliquez le rôle de chaque pièce. »','Décrire le fonctionnement','L’élève observe, dessine et explique.'],['« Trouvez la pièce qui ne fait plus son travail. Prouvez‑le. »','Identifier une panne','L’élève propose des causes, puis les teste.'],['« La pièce n’est plus vendue. Fabriquez‑en une nouvelle. »','Concevoir et réaliser','L’élève mesure, modélise, fabrique, puis essaie.']]);},
     bilan:'Choisissez d’abord la compétence. Elle décide de ce que l’élève fait avec le stylo.',
     aide:'Compétences du programme : « Décrire et caractériser l’organisation interne d’un objet », « Identifier un dysfonctionnement d’un objet technique et y remédier », « Imaginer, concevoir et réaliser une ou des solutions ».'},
    {c:'yel',court:'L’erreur',
     obj:'Faire chercher vos élèves, sans leur donner la réponse.',
     sit:'Vos élèves essaient le stylo en panne et disent : « C’est le ressort qui est cassé. » C’est faux.',
     q:'Ils accusent le ressort, à tort. Quelle question leur posez-vous ?',
     ex:'Un élève dit : « Le vélo n’avance plus, c’est le pneu. » Question : « Quand tu pédales, est-ce que la roue tourne ? »',
     but:'votre question, mot pour mot',
     comp:'Après cette question, l’élève sait-il quoi observer sur le stylo ?',
     r:'Une question qui envoie l’élève vérifier sur le stylo.',
     schema:function(){return bulles([['« Non, ce n’est pas le ressort. »','Vous donnez la réponse','L’élève vous croit. Il n’a rien vérifié.'],['« Vous êtes sûrs ? »','L’élève devine','Il change d’avis, mais il ne sait pas pourquoi.'],['« Quand on lâche le bouton, qu’est-ce qui fait rentrer la pointe ? »','L’élève vérifie','C’est le ressort. Il marche donc : la panne est ailleurs.']]);},
     bilan:'L’élève apprend quand il compare ce qu’il pensait avec ce qu’il observe.',
     aide:'La pointe rentre dès qu’on lâche : le ressort fait bien son travail. C’est la pièce jaune, ou l’endroit où elle s’accroche, qui ne retient plus la pointe.'},
    {c:'mag',court:'La preuve',
     obj:'Savoir si chaque élève a compris, et pas seulement son groupe.',
     sit:'Le groupe a changé la pièce. Le stylo marche. Les élèves sont contents.',
     q:'Comment savez-vous que chaque élève a compris ?',
     ex:'Chaque élève explique par écrit pourquoi le vélo n’avançait plus.',
     but:'ce que vous demandez à chaque élève',
     comp:'Un élève qui n’a rien compris peut-il quand même réussir ce que vous demandez ?',
     r:'Un stylo réparé ne prouve pas que chacun a compris.',
     schema:function(){return bulles([['« Bravo, le stylo marche ! »','Le stylo est réparé','Un seul élève a peut-être tout fait.'],['« Vous avez compris ? »','Tout le monde dit oui','Un élève peut répondre oui sans avoir compris.'],['« Seul, dessine le stylo et explique pourquoi la pointe ne restait pas dehors. »','Chacun montre ce qu’il sait','Vous voyez qui a compris, et ce qu’il faut reprendre.']]);},
     bilan:'Pour savoir ce qu’un élève a compris, il faut lui demander de l’expliquer seul.',
     aide:'C’est la question centrale de la formation : « Ils ont fini. Ont-ils appris ? » Annoncez que l’on y reviendra.'}
  ];
  var FORMATION=[
    ['Qu’est-ce qui change entre la 5e, la 4e et la 3e ?','Atelier d’ouverture'],
    ['Quand la difficulté aide-t-elle à apprendre ?','Trois ateliers, une question'],
    ['Que faut-il montrer, que faut-il laisser chercher ?','Enseignement explicite, démarche implicite'],
    ['Ils ont fini. Ont-ils appris ?','Expertiser une séquence'],
    ['Quand évaluer, et pour quoi faire ?','Évaluer pour faire apprendre'],
    ['Quand ils réparent, qu’apprennent-ils ?','Réparer, est-ce apprendre ?'],
    ['Que demande le DNB 2027 à nos élèves ?','Évaluer aux exigences du DNB 2027'],
    ['Que doit faire l’élève lui-même, sans l’IA ?','L’IA en technologie']
  ];

  /* ---------- Diapositives ---------- */
  function regle(t,l){return '<h2 class="big m3">'+t+'</h2><dl class="regle">'+l.map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>';}).join('')+'</dl>';}
  function idees(l){return '<div class="idees'+(l.length<3?' peu':'')+'">'+l.map(function(x){return '<div><b>Table '+x.t+'</b>'+esc(x.x)+'</div>';}).join('')+'</div>';}

  /* defi, phase : enregistrés dans la base. q : question affichée. pas : avancement. m : durée conseillée. */
  function scenes(local){
    var S=[];function a(o){S.push(o);}
    function visibles(e,d){return (e.reponses||[]).filter(function(x){return x.d===d&&!x.m;}).sort(function(x,y){return x.t-y.t;});}
    function question(k){
      var d=DEFIS[k],n='Question '+k+' · ';
      a({phase:'chercher',defi:k,q:k,pas:k,c:d.c,nom:n+'Travail de groupe',note:'Passez de table en table. Demandez : « Pourquoi ce choix ? » Le bouton + 30 s donne un peu de temps.',d:180,m:3,h:function(){return regle(d.q,[['L’objectif',d.obj],[d.lab||'En classe',d.sit],[local?'À trouver':'À écrire',d.but.charAt(0).toUpperCase()+d.but.slice(1)]]);}});
      a({phase:'commun',defi:k,q:k,pas:k,c:d.c,nom:n+'Mise en commun',note:'Donnez d’abord la parole à une table. Posez ensuite à toute la salle la question affichée en bas.',m:2,h:function(e){
        var l=visibles(e,k);
        return '<h2 class="big m4">'+d.q+'</h2>'+(l.length?idees(l):'<p class="sub">Chaque table donne sa réponse.</p>')+'<p class="retenir"><b>À toute la salle</b>'+d.comp+'</p>';}});
      a({phase:'reponse',defi:k,q:k,pas:k,c:d.c+(d.schema2?' plein':''),nom:n+(d.schema2?'Correction':'Correction et bilan'),note:'Reliez la correction à deux réponses des tables, puis lisez le bilan.',m:1,h:function(){return d.schema2?'<h2 class="big m3">'+d.r+'</h2>'+d.schema():'<h2 class="big m3">'+d.r+'</h2>'+d.schema()+'<p class="retenir"><b>Bilan</b>'+d.bilan+'</p>';}});
      if(d.schema2)a({phase:'reponse',defi:k,q:k,pas:k,c:d.c,nom:n+'Bilan',note:'Faites l’expérience devant la salle avec deux équerres en carton.',m:1,h:function(){return '<h2 class="big m3">'+d.r2+'</h2>'+d.schema2()+'<p class="retenir"><b>Bilan</b>'+d.bilan+'</p>';}});
      if(d.schema3)a({phase:'reponse',defi:k,q:k,pas:k,c:d.c,nom:n+'Les liaisons mécaniques',note:'Facultatif, pour les professeurs. Avec les élèves, parlez de translation et de rotation.',m:1,h:function(){return '<h2 class="big m3">'+d.r3+'</h2>'+d.schema3()+'<p class="retenir"><b>Pour les professeurs</b>'+d.bilan3+'</p>';}});
      if(d.schema4)a({phase:'reponse',defi:k,q:k,pas:k,c:d.c,nom:n+'Schéma cinématique',note:'Facultatif, pour les professeurs. Passez cette diapositive si le temps manque.',m:1,h:function(){return '<h2 class="big m3">Le schéma cinématique du stylo</h2><div class="large">'+d.schema4()+'</div>';}});
    }
    a({phase:'accueil',defi:0,pas:0,c:'ink',nom:'Connexion',note:'Vérifiez que toutes les tables sont connectées avant de continuer.',m:2,h:function(e){
      if(local)return '<h2 class="big m2">Installez-vous par quatre.</h2><p class="sub">Sur chaque table : <em>un stylo rétractable</em>.</p>';
      var g='';for(var i=1;i<=e.tables;i++){var p=(e.presences||[]).some(function(x){return x.t===i;});g+='<span class="'+(p?'ok':'')+'"><b>Table '+i+'</b>'+(p?'connectée':'en attente')+'</span>';}
      return regle('Un ordinateur par table',[['1. Ouvrez','le site de formation, puis « Vous savez. Et vos élèves ? ».'],['2. Cliquez','sur « Rejoindre ma table », puis sur le numéro de votre table.']])+'<div class="tables">'+g+'</div>';}});
    a({phase:'objectif',defi:0,pas:0,c:'ink',nom:'L’objectif',note:'Dites le but en une phrase. Les ateliers viendront au bilan.',m:1,h:function(){return regle('Notre objectif : réfléchir ensemble à la façon dont vos élèves apprennent',[['Pourquoi ?','Savoir une chose ne suffit pas pour la faire apprendre.'],['Comment ?','Avec un simple stylo et cinq questions, travaillées en groupe.'],['À la fin','Nous aurons les questions qui vont nous guider pendant toute la formation.']]);}});
    a({phase:'devinette',defi:0,pas:0,c:'ink',nom:'À votre table',note:'À l’oral, rien à écrire. Écoutez deux ou trois réponses sans corriger. Si une table répond « le ressort », gardez-la pour la question 4.',d:60,m:1,h:function(){return '<p class="sub"><em>À votre table, stylo en main</em></p><h2 class="big m2">Qu’est-ce qui retient la pointe dehors quand on lâche le bouton ?</h2><p class="sub">Et pourquoi rentre-t-elle quand on appuie encore ?</p>';}});
    a({phase:'stylo',defi:0,pas:0,c:'ink plein',nom:'Le stylo vu de l’intérieur',note:'L’animation tourne en boucle. Demandez : « À quel moment la pièce jaune tourne-t-elle ? » Ne donnez pas encore la raison.',m:2,h:function(){return '<h2 class="big m4">Regardez bien la pièce jaune : que fait-elle ?</h2><iframe class="stylo3d" src="stylo-3d/index.html" title="Animation du stylo vu de l’intérieur"></iframe>';}});
    question(1);
    a({phase:'stylo',defi:0,pas:1,c:'ink',nom:'Ce qu’il faut savoir',note:'Résumé rapide : la pièce jaune retient la pointe, le ressort la ramène.',m:1,h:function(){return cartes([[coupe(true),'1er clic : la pointe sort','La pièce jaune tourne un peu et s’accroche. Elle retient la pointe dehors.'],[coupe(false),'2e clic : la pointe rentre','La pièce jaune tourne encore et se décroche. Le ressort ramène la pointe.']])+'<h2 class="big m3">Maintenant, vous le savez. <em>Comment le faire comprendre à vos élèves ?</em></h2>';}});
    a({phase:'situation',defi:0,pas:1,c:'ink',nom:'La situation-problème',note:'Lisez la situation. Faites remarquer que la pointe sort bien, mais qu’elle ne reste pas dehors.',m:1,h:function(){return '<p class="sub"><em>La situation-problème posée à vos élèves</em></p><h2 class="big m2">Un stylo de la classe est en panne.</h2><p class="sub">On appuie : la pointe sort. On lâche : elle rentre aussitôt. Impossible d’écrire.</p><p class="trouver">D’où vient la panne, et peut-on réparer ce stylo ?</p>';}});
    a({phase:'activite',defi:0,pas:1,c:'ink',nom:'Votre travail',note:'Changement de rôle : les collègues ne cherchent plus la panne, ils préparent la séance.',m:1,h:function(){return regle('Vous préparez cette séance pour vos élèves',[['Le but','Vos élèves comprennent comment fonctionne le stylo pour trouver la panne.'],['La classe','Des groupes d’élèves, pendant une heure.'],['Le matériel','Par groupe : le stylo en panne, un stylo identique qui marche, des outils.'],['Votre travail','Quatre questions, les mêmes pour toutes les tables. Une réponse commune par table.']]);}});
    [2,3,4,5].forEach(question);
    a({phase:'bilan',defi:0,pas:6,c:'ink',nom:'Bilan',note:'Reliez ces questions à ce que les tables viennent de dire. Laissez chaque table choisir celle qui l’intéresse le plus.',m:2,h:function(){return '<h2 class="big m3">Les questions que nous allons nous poser ensemble</h2><div class="parcours">'+FORMATION.map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>';}).join('')+'</div><p class="sub">À votre table : <em>laquelle vous intéresse le plus ?</em></p>';}});
    return S;
  }
  return {api:api,code:code,esc:esc,typo:typo,DEFIS:DEFIS,scenes:scenes};
})();
