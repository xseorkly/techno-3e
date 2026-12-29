/* Le stylo tourne : contenu des diapositives et accès à la base.
   Ancienne version (six questions), utilisée seulement par six-questions.html. */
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
  function typo(h){return h.replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/-(elle|il|ce|t|on)(?=[ ,?\u00a0-])/g,'\u2011$1').replace(/(\d) (secondes|joueurs|tables)/g,'$1\u00a0$2');}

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
  function gorge(perce){
    return svg('460 170',perce?'Capuchon percé : l’air passe':'Capuchon plein : l’air est bloqué',
      '<path d="M20 40 H440 M20 124 H440" stroke="'+GRI+'" stroke-width="8"/>'+(perce?'<path d="M178 46 H270 Q290 46 290 60 V74 M178 118 H270 Q290 118 290 104 V90 M178 46 V118" /><path d="M178 46 H270 Q290 46 290 60 V74 H178 Z M178 90 H290 V104 Q290 118 270 118 H178 Z" fill="'+JAU+'"/>':'<path d="M178 46 H270 Q290 46 290 60 V104 Q290 118 270 118 H178 Z" fill="'+JAU+'"/>')
      +(perce?'<path d="M50 82 H400 M382 68 L400 82 L382 96" stroke="'+SAR+'" stroke-width="7"/>':'<path d="M50 82 H140 M122 68 L140 82 L122 96" stroke="'+MAG+'" stroke-width="7"/><path d="M330 62 L370 102 M370 62 L330 102" stroke="'+MAG+'" stroke-width="7"/>')
      +mot(230,156,perce?'l’air passe':'l’air est bloqué',perce?SAR:MAG,22));
  }
  function moule(k){
    var s='';
    if(k===1)s='<path d="M60 24 H260 V66 H230 V58 H90 V66 H60 Z" fill="'+GRI+'"/><path d="M60 116 H260 V74 H230 V82 H90 V74 H60 Z" fill="'+GRI+'"/><path d="M30 34 V56 M22 48 L30 58 L38 48 M30 106 V84 M22 92 L30 82 L38 92"/>';
    if(k===2)s='<path d="M60 24 H260 V70 H230 V58 H90 V70 H60 Z" fill="'+GRI+'"/><path d="M60 116 H260 V70 H230 V82 H90 V70 H60 Z" fill="'+GRI+'"/><rect x="90" y="58" width="140" height="24" fill="'+JAU+'"/><path d="M160 4 V56 M150 44 L160 56 L170 44" stroke="'+MAG+'" stroke-width="7"/>';
    if(k===3)s='<rect x="60" y="52" width="200" height="36" rx="4" fill="'+JAU+'"/><path d="M60 70 H260" stroke="'+SAR+'" stroke-width="4"/><circle cx="160" cy="56" r="7" fill="'+MAG+'" stroke="'+MAG+'"/>'+mot(160,34,'le point',MAG,20)+mot(160,118,'la ligne',SAR,20);
    return svg('320 140',['','Les deux moitiés du moule se ferment','Le plastique fondu entre dans le moule','La pièce sortie du moule porte un point et une ligne'][k],s);
  }
  function panne(k){
    var s='';
    if(k===1)s='<rect x="24" y="48" width="230" height="30" rx="6" fill="#fff"/><rect x="26" y="50" width="26" height="26" fill="'+MAG+'" stroke="none"/><path d="M24 50 L4 63 L24 76"/>'+mot(150,112,'presque vide',MAG,20);
    if(k===2)s='<path d="M150 20 L96 74 L82 92 L100 78 L154 24"/><circle cx="82" cy="92" r="9" fill="'+MAG+'"/><path d="M100 112 c10 -18 20 14 30 0 s20 14 30 0 s20 14 30 0 s20 14 30 0"/>'+mot(44,72,'la bille',MAG,20);
    if(k===3)s='<rect x="14" y="44" width="250" height="38" rx="6" fill="#fff"/><circle cx="140" cy="63" r="9" fill="'+ENC+'"/><path d="M140 8 V44 M130 34 L140 46 L150 34" stroke="'+SAR+'"/>'+mot(172,30,'l’air',SAR,20)+mot(140,112,'le petit trou',ENC,20);
    return svg('280 126',['','Cartouche presque vide','La bille au bout de la pointe','Le petit trou sur le corps du stylo'][k],s);
  }
  function autour(){
    return svg('1070 330','Un stylo qui écrit, avec la main, le papier, la table, la gravité et l’air',
      '<rect x="250" y="252" width="500" height="22" fill="'+GRI+'"/><path d="M330 250 L650 250 L620 232 H360 Z" fill="#fff"/><path d="M400 241 c8 -9 14 5 22 0 s14 5 22 0 s14 5 22 0"/>'
      +'<path d="M468 240 L486 208 L600 58 L622 74 L508 226 Z" fill="'+JAU+'"/><path d="M468 240 L486 208 L508 226 Z" fill="'+ENC+'"/><circle cx="566" cy="124" r="6" fill="'+ENC+'"/>'
      +'<path d="M330 120 H520 M504 108 L522 120 L504 132" stroke="'+MAG+'" stroke-width="6"/>'+mot(316,112,'1. La main',MAG,30,'end')+mot(316,142,'tient et appuie',ENC,23,'end')
      +'<path d="M690 124 H586 M602 112 L584 124 L602 136" stroke="'+SAR+'" stroke-width="6"/>'+mot(704,112,'5. L’air, souvent oublié',SAR,30,'start')+mot(704,142,'entre par le petit trou',ENC,23,'start')+mot(704,170,'et laisse l’encre descendre',ENC,23,'start')
      +mot(236,214,'2. Le papier',ENC,30,'end')+mot(236,242,'reçoit l’encre',ENC,23,'end')+'<path d="M248 220 L344 240" stroke-width="3"/>'
      +mot(236,288,'3. La table',ENC,30,'end')+mot(236,316,'soutient le papier',ENC,23,'end')
      +'<path d="M680 40 V84 M668 72 L680 86 L692 72" stroke-width="6"/>'+mot(704,46,'4. La gravité',ENC,30,'start')+mot(704,74,'tire l’encre vers le bas',ENC,23,'start'));
  }
  function pieces(metal){
    var a=metal?.22:1,b=metal?1:.22;
    return svg('460 110',metal?'La pointe et la bille du stylo':'Le corps, la cartouche et le capuchon du stylo',
      '<g opacity="'+a+'"><rect x="110" y="34" width="250" height="42" rx="6" fill="'+JAU+'"/><rect x="126" y="48" width="220" height="14" rx="4" fill="'+MAG+'"/><path d="M372 32 H430 Q446 32 446 55 Q446 78 430 78 H372 Z" fill="'+JAU+'"/></g><g opacity="'+b+'"><path d="M110 40 L44 50 V60 L110 70 Z" fill="'+GRI+'"/><circle cx="34" cy="55" r="11" fill="'+ENC+'"/></g>');
  }

  /* ---------- Contenu ---------- */
  var T={1:['teal','#0E6E6B','Thème 1 : les usages et les interactions des objets'],2:['mag','#C2185B','Thème 2 : la structure et le fonctionnement des objets'],3:['yel','#FFC72C','Thème 3 : la conception et la réalisation d’objets']};
  var DESSINS={"01": "<svg viewBox=\"56 16 250 112\" aria-hidden=\"true\"><g stroke=\"#14262B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"110\" y=\"56\" width=\"140\" height=\"40\" rx=\"20\" fill=\"#fff\"/><rect x=\"104\" y=\"60\" width=\"22\" height=\"32\" rx=\"5\" fill=\"#F5D68A\"/><circle cx=\"222\" cy=\"76\" r=\"7\" fill=\"#14262B\"/><path d=\"M222 50 q-10 -7 0 -14 q10 -7 0 -14\" fill=\"none\"/><path d=\"M216 26 l6 -6 l6 6\" fill=\"none\"/><path d=\"M200 112 q8 8 16 0 q8 -8 16 0\" fill=\"none\"/></g></svg>", "04": "<svg viewBox=\"56 16 250 112\" aria-hidden=\"true\"><g stroke=\"#14262B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M177 72 L100 72 M177 72 L140 114 M177 72 L214 114 M177 72 L254 72 M177 72 L177 30\" fill=\"none\"/><rect x=\"142\" y=\"62\" width=\"62\" height=\"20\" rx=\"4\" fill=\"#fff\"/><path d=\"M204 62 l18 10 l-18 10\" fill=\"#fff\"/><circle cx=\"100\" cy=\"72\" r=\"12\" fill=\"#F5D68A\"/><circle cx=\"140\" cy=\"114\" r=\"12\" fill=\"#fff\"/><circle cx=\"214\" cy=\"114\" r=\"12\" fill=\"#F5D68A\"/><circle cx=\"254\" cy=\"72\" r=\"12\" fill=\"#fff\"/><circle cx=\"177\" cy=\"30\" r=\"12\" fill=\"#F5D68A\"/></g></svg>", "07": "<svg viewBox=\"56 16 250 112\" aria-hidden=\"true\"><g stroke=\"#14262B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M88 96 l22 -30 v30 l22 -30 v30 l22 -30 v30 l22 -30 v30 l22 -30 v30 l22 -30 v30 l22 -30 v30 z\" fill=\"#fff\"/><rect x=\"88\" y=\"96\" width=\"154\" height=\"16\" rx=\"2\" fill=\"#F5D68A\"/><path d=\"M276 44 v34 M268 70 l8 8 l8 -8\" fill=\"none\"/><path d=\"M262 100 a14 14 0 1 0 14 -14\" fill=\"none\"/><path d=\"M270 80 l6 6 l-6 6\" fill=\"none\"/></g></svg>", "09": "<svg viewBox=\"56 16 250 112\" aria-hidden=\"true\"><g stroke=\"#14262B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"72\" y=\"62\" width=\"30\" height=\"28\" rx=\"6\" fill=\"#F5D68A\"/><polygon points=\"96,64 166,64 158,76 168,88 96,88\" fill=\"#fff\" transform=\"rotate(-6 130 76)\"/><polygon points=\"186,70 254,70 282,82 254,94 194,94 184,82\" fill=\"#fff\" transform=\"rotate(5 230 82)\"/><path d=\"M174 46 l4 -10 M182 50 l10 -6 M168 112 l-4 10 M178 108 l8 8\" fill=\"none\"/></g></svg>", "11": "<svg viewBox=\"56 16 250 112\" aria-hidden=\"true\"><g stroke=\"#14262B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"72\" y=\"62\" width=\"180\" height=\"24\" rx=\"5\" fill=\"#fff\"/><path d=\"M252 62 l26 12 l-26 12\" fill=\"#fff\"/><circle cx=\"200\" cy=\"72\" r=\"32\" fill=\"#fff\" fill-opacity=\"0.85\"/><line x1=\"172\" y1=\"74\" x2=\"228\" y2=\"74\" stroke-dasharray=\"5 5\"/><circle cx=\"198\" cy=\"66\" r=\"5\" fill=\"#F5D68A\"/><line x1=\"223\" y1=\"95\" x2=\"250\" y2=\"122\" stroke-width=\"9\"/></g></svg>", "14": "<svg viewBox=\"56 16 250 112\" aria-hidden=\"true\"><g stroke=\"#14262B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M147.3 40.3 A42 42 0 0 1 206.7 40.3\"/><path d=\"M198 34 l9 6 l-5 10\"/><path d=\"M217.6 59.1 A42 42 0 0 1 187.9 110.6\"/><path d=\"M198 114 l-10 -3 l3 -10\"/><path d=\"M166.1 110.6 A42 42 0 0 1 136.4 59.1\"/><path d=\"M130 66 l6 -8 l9 6\"/><rect x=\"152\" y=\"64\" width=\"44\" height=\"14\" rx=\"3\" fill=\"#F5D68A\"/><path d=\"M196 64 l12 7 l-12 7\" fill=\"#fff\"/></g></svg>"};
  var DEFIS=[null,
    {carte:'07',t:2,n:5,court:'Le bouton du stylo',
     geste:'Prenez le stylo rétractable. Appuyez plusieurs fois sur le bouton.',
     q:'On appuie toujours dans le même sens. Pourquoi la pointe sort-elle, puis rentre-t-elle ?',
     but:'ce qui bouge à l’intérieur, et ce qui retient la pointe quand elle est sortie',
     r:'Une petite pièce tourne d’un cran à chaque clic.',
     schema:function(){return cartes([[coupe(true),'1er clic : la pointe sort','La pièce jaune tourne d’un cran et s’accroche. Elle retient la pointe dehors.'],[coupe(false),'2e clic : la pointe rentre','La pièce tourne encore d’un cran et se décroche. Le ressort repousse la pointe vers l’intérieur.']]);},
     rep:'Associer des solutions techniques à une ou des fonctions techniques',
     clair:'Dire quelle pièce fait quoi. Ici, la pièce jaune retient la pointe et le ressort la fait rentrer.',
     cl:'Avant de démonter le stylo, comment leur faire imaginer ce qu’il y a dedans ?',
     aide:'En mécanique, la pièce jaune s’appelle une came rotative.'},
    {carte:'09',t:2,n:3,court:'Le stylo en panne',
     geste:'Observez le Bic : la pointe, la cartouche d’encre et le corps.',
     q:'Un stylo à bille n’écrit plus. Pourquoi ?',
     but:'trois causes possibles, et comment vérifier chacune',
     r:'Trois causes possibles, trois vérifications.',
     schema:function(){return cartes([[panne(1),'Il n’y a plus d’encre','On regarde le niveau dans la cartouche.'],[panne(2),'La bille est bloquée','On gribouille sur une feuille : la bille doit rouler.'],[panne(3),'Le petit trou est bouché','L’air n’entre plus, l’encre ne descend plus. On débouche le trou et on réessaie.']]);},
     rep:'Formuler des hypothèses expliquant le dysfonctionnement d’un objet technique',
     clair:'Proposer des causes possibles à une panne, avant de démonter ou de réparer.',
     cl:'Quelle cause vérifieraient-ils en premier, et comment leur faire justifier cet ordre ?',
     aide:'On vérifie une seule cause à la fois, en commençant par la plus facile à voir.'},
    {carte:'01',t:1,n:4,court:'Le trou du capuchon',
     geste:'Prenez le capuchon du Bic. Regardez le bout : il est percé.',
     q:'Pourquoi le fabricant a-t-il percé le bout du capuchon ?',
     but:'la raison, en complétant la phrase « Le capuchon doit… »',
     r:'Pour laisser passer l’air si quelqu’un avale le capuchon.',
     schema:function(){return cartes([[gorge(false),'Sans trou','Le capuchon coincé dans la gorge empêche de respirer.'],[gorge(true),'Avec un trou','Un peu d’air continue de passer, le temps d’être secouru.']]);},
     rep:'Repérer et expliquer les contraintes, exigences prises en compte pour répondre aux attentes des utilisateurs',
     clair:'Expliquer à quelle obligation répond un détail de l’objet. Ici : « Le capuchon doit laisser passer l’air. »',
     cl:'Comment leur faire trouver le rôle du trou sans leur donner la réponse ?',
     aide:'La norme de sécurité ISO 11540 encadre les capuchons de stylo.'},
    {carte:'04',t:1,n:5,court:'Ce qui agit sur le stylo',
     geste:'Écrivez une phrase avec le Bic. Observez tout ce qui touche le stylo ou agit sur lui.',
     q:'Qu’est-ce qui agit sur le stylo quand on écrit ?',
     but:'cinq éléments extérieurs au stylo, dont un que l’on oublie souvent',
     r:'Cinq éléments agissent sur le stylo.',
     schema:function(){return '<div class="large">'+autour()+'</div>';},
     rep:'Faire la liste des interacteurs extérieurs d’un objet ou système technique',
     clair:'Lister tout ce qui agit sur l’objet : personnes, autres objets, environnement. Le programme appelle cela les « interacteurs extérieurs ».',
     cl:'Quel élément oublieraient-ils, et comment le leur faire découvrir ?',
     aide:'D’autres réponses sont recevables : la poche, la règle, la température…'},
    {carte:'11',t:2,n:4,court:'Les traces de fabrication',
     geste:'Regardez de près le corps en plastique du stylo. Cherchez un petit point et une fine ligne.',
     q:'Comment cette pièce en plastique a-t-elle été fabriquée ?',
     but:'le procédé de fabrication, et ce que prouvent le point et la ligne',
     r:'On a injecté du plastique fondu dans un moule.',
     schema:function(){return cartes([[moule(1),'On ferme le moule','Il est fait de deux moitiés.'],[moule(2),'On injecte le plastique','Il est fondu et remplit tout le moule.'],[moule(3),'On sort la pièce','Le point : là où le plastique est entré. La ligne : là où les deux moitiés se touchaient.']]);},
     rep:'Mettre en relation la forme d’une pièce avec le procédé de réalisation',
     clair:'Retrouver comment une pièce a été fabriquée en observant sa forme. Ici : le moulage par injection.',
     cl:'Quels autres objets de votre salle montrent le même point et la même ligne ?',
     aide:'Noms techniques : le point d’injection et le plan de joint.'},
    {carte:'14',t:3,n:3,court:'Un stylo en un seul plastique',
     geste:'Regardez en quoi est faite chaque pièce du Bic.',
     q:'Peut-on fabriquer ce stylo avec un seul plastique, pour le recycler sans le démonter ?',
     but:'les pièces qui posent problème, et ce que l’on perdrait',
     r:'Presque : la pointe et la bille posent problème.',
     schema:function(){return cartes([[pieces(false),'Corps, cartouche, capuchon : possible','Un même plastique peut convenir. On risque de perdre la transparence du corps.'],[pieces(true),'Pointe et bille : difficile','Elles sont en métal. En plastique, elles s’useraient vite et le trait serait moins net.']]);},
     rep:'Choisir un matériau constitutif d’un objet et/ou d’un système technique',
     clair:'Choisir une matière en expliquant ce que l’on gagne et ce que l’on perd. Ici : un recyclage plus simple, mais un stylo qui dure moins longtemps.',
     cl:'Quel mini-projet pourriez-vous leur proposer à partir de cette question ?',
     aide:'On accepte toute réponse qui oppose un gain (recyclage) et une perte (durée de vie, confort, netteté).'},
    {t:0,court:'À vous',q:'Quel objet simple de votre salle, et quelle question poser à vos élèves ?',geste:'Mettez-vous d’accord à votre table.',but:'un objet, une question, et la classe visée (5e, 4e ou 3e)',aide:'Chaque table présente sa proposition en une phrase.'}
  ];

  /* ---------- Diapositives ---------- */
  function regle(t,l){return '<h2 class="big m3">'+t+'</h2><dl class="regle">'+l.map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>';}).join('')+'</dl>';}
  function nbj(e,t){var p=(e.presences||[]).filter(function(x){return x.t===t;})[0];return p?p.j:0;}
  function rep(e,d){return (e.reponses||[]).filter(function(x){return x.d===d;});}

  function scenes(local){
    var S=[];function a(o){S.push(o);}
    a({phase:'accueil',defi:0,c:'ink',nom:'Connexion',h:function(e){
      if(local)return '<h2 class="big m2">Installez-vous par quatre.</h2><p class="sub">Sur chaque table : <em>un Bic avec son capuchon</em> et <em>un stylo rétractable</em>.</p>';
      var g='';for(var i=1;i<=e.tables;i++){var p=(e.presences||[]).filter(function(x){return x.t===i;})[0];g+='<span class="'+(p?'ok':'')+'"><b>Table '+i+'</b>'+(p?p.j+' joueurs':'en attente')+'</span>';}
      return regle('Un ordinateur par table',[['1. Ouvrez','le site de formation, puis « Le stylo tourne ».'],['2. Cliquez','sur « Rejoindre ma table » et choisissez le numéro de votre table.'],['3. Répartissez','les numéros : joueur 1, joueur 2, joueur 3, joueur 4. Gardez le vôtre.']])+'<div class="tables">'+g+'</div>';}});
    a({phase:'presentation',defi:0,c:'ink',nom:'Présentations',d:60,h:function(){return '<h2 class="big m2">Présentez-vous à votre table.</h2><p class="sub">Votre prénom, votre établissement, et <em>l’objet qui vous a donné envie d’enseigner la technologie</em>.</p><p class="sub">15 secondes par personne.</p>';}});
    a({phase:'regle',defi:0,c:'ink',nom:'La règle',h:function(){return regle('Six questions sur un stylo, en trois étapes',local?
      [['1. Chercher','Votre table cherche la réponse, stylo en main. 60 secondes.'],['2. Discuter','Une table tirée au sort donne sa réponse. On en parle tous ensemble.'],['3. Situer','Cette question se travaille en 5e, en 4e ou en 3e ? Chacun lève 5, 4 ou 3 doigts.']]:
      [['1. Chercher','Votre table écrit une réponse sur l’ordinateur. 60 secondes.'],['2. Discuter','Le site tire une table au sort. On lit sa réponse et on en parle tous ensemble.'],['3. Situer','Cette question se travaille en 5e, en 4e ou en 3e ? Chaque joueur donne son avis.']]);}});
    for(var k=1;k<=6;k++)(function(k){
      var d=DEFIS[k],c=T[d.t][0],n='Question '+k+' sur 6 · ';
      a({phase:'chercher',defi:k,c:c,nom:n+'Chercher',d:60,h:function(){return '<div class="defi"><div><p class="sub">'+d.geste+'</p><h2 class="big m3">'+d.q+'</h2><p class="trouver">'+(local?'À trouver':'À écrire')+' : '+d.but+'.</p></div><div class="dessin">'+(DESSINS[d.carte]||'')+'</div></div>';}});
      a({phase:'discuter',defi:k,c:c,nom:n+'Discuter',h:function(e){
        var t=e.tirages&&e.tirages[k];
        if(local)return '<p class="sub">'+d.q+'</p><h2 class="big">Table '+t+', votre réponse ?</h2>';
        var x=rep(e,k).filter(function(y){return y.t===t&&!y.m;})[0];
        if(!x)return '<p class="sub">'+d.q+'</p><h2 class="big m2">Quelle table veut proposer sa réponse ?</h2>';
        return '<p class="sub">'+d.q+'</p><div class="citation"><b>Table '+t+'</b><p>'+esc(x.x)+'</p></div><p class="sub">Vous êtes d’accord ? Que faut-il préciser ?</p>';}});
      a({phase:'reponse',defi:k,c:c,nom:n+'La réponse',h:function(){return '<h2 class="big m3">'+d.r+'</h2>'+d.schema();}});
      a({phase:'situer',defi:k,c:'ink',nom:n+'Situer',d:30,h:function(){return '<p class="sub">Dans quelle classe apprend-on à faire cela ?</p><h2 class="big m3">'+d.clair.split(/(?<=[.»]) (?=Ici|Le programme)/)[0]+'</h2><p class="mini">Texte du programme : « '+d.rep+' »</p>'+(local?'<p class="choix"><span>5e<small>5 doigts</small></span><span>4e<small>4 doigts</small></span><span>3e<small>3 doigts</small></span></p>':'<p class="choix c"><span class="c5">5e</span><span class="c4">4e</span><span class="c3">3e</span></p><p class="sub">Chaque joueur clique sur son choix, sur l’ordinateur de sa table.</p>');}});
      if(!local)a({phase:'votes',defi:k,c:'ink',nom:n+'Vos avis',h:function(e){
        var v={},m=1;(e.votes||[]).forEach(function(x){if(x[0]===k){v[x[1]+'-'+x[2]]=x[3];m=Math.max(m,x[2]);}});
        (e.presences||[]).forEach(function(p){m=Math.max(m,p.j);});
        var h='<h2 class="big m3">5e, 4e ou 3e : vos avis</h2><table class="votes"><thead><tr><td></td>';for(var j=1;j<=m;j++)h+='<th scope="col">Joueur '+j+'</th>';h+='</tr></thead><tbody>';
        for(var t=1;t<=e.tables;t++){h+='<tr><th scope="row">Table '+t+'</th>';for(j=1;j<=m;j++){var x=v[t+'-'+j];h+='<td>'+(x?'<span class="c'+x+'">'+x+'e</span>':(j<=nbj(e,t)?'<span class="vide">–</span>':''))+'</td>';}h+='</tr>';}
        return h+'</tbody></table>';}});
      a({phase:'programme',defi:k,c:c,nom:n+'Au programme',h:function(){return '<div class="gprog"><h2 class="big">'+d.n+'e</h2><dl><dt>Ce que l’on apprend</dt><dd>'+d.clair+'</dd><dt>Texte du programme</dt><dd>« '+d.rep+' »</dd><dt>Partie du programme</dt><dd>'+T[d.t][2]+'</dd></dl></div><p class="classe"><b>Et vos élèves ?</b> '+d.cl+'</p>';}});
    })(k);
    a({phase:'bilan',defi:0,c:'ink',nom:'Bilan',h:function(){return '<h2 class="big m3">Avec un simple stylo, on travaille les trois thèmes et les trois classes.</h2><div class="recap">'+DEFIS.slice(1,7).map(function(d){return '<div style="--k:'+T[d.t][1]+(d.t===3?';--f:#14262B':'')+'"><b>'+d.n+'e</b><span>'+d.court+'<br><small>'+T[d.t][2]+'</small></span></div>';}).join('')+'</div>';}});
    a({phase:'chercher',defi:7,c:'ink',nom:'À vous',d:90,h:function(){var d=DEFIS[7];return '<h2 class="big m2">À vous : quel objet, quelle question ?</h2><p class="sub">Choisissez un objet simple de votre salle et une question à poser à vos élèves.</p><p class="trouver">'+(local?'À préparer':'À écrire')+' : '+d.but+'.</p>';}});
    a({phase:'commun',defi:0,c:'ink',nom:'Mise en commun',h:function(e){
      var l=rep(e,7).filter(function(x){return !x.m;});
      if(local||!l.length)return '<h2 class="big m2">Une phrase par table.</h2><p class="sub">Notre objet, notre question, la classe visée.</p>';
      return '<h2 class="big m3">Vos idées pour la classe</h2><div class="idees">'+l.map(function(x){return '<div><b>Table '+x.t+'</b>'+esc(x.x)+'</div>';}).join('')+'</div>';}});
    return S;
  }
  return {api:api,code:code,esc:esc,typo:typo,DEFIS:DEFIS,scenes:scenes};
})();
