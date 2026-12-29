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
  /* Cinq questions, les mêmes pour toutes les tables : les cinq moments d'une séance.
     scene : la situation en classe · q : la question aux professeurs · pistes : pour les aider · but : ce qu'ils écrivent
     mot : le mot de la didactique · oral : ce que dit le formateur à chaque étape */
  var DEFIS=[null,
    {c:'mag',court:'Transmettre',
     scene:[['Où en est-on ?','Vos élèves ont vu l’animation du stylo. Ils savent dire : « La pièce jaune tourne. »'],['Le problème','Ils ne savent pas expliquer pourquoi. Voir ne suffit pas pour comprendre.'],['Votre rôle','Leur faire comprendre que la pente des dents provoque la rotation.']],
     q:'Comment allez-vous faire comprendre cette rotation à vos élèves ?',
     pistes:['Que vont-ils manipuler ?','Que vont-ils dessiner ou écrire ?','Que dites-vous, et à quel moment ?'],
     but:'les étapes de votre démarche, dans l’ordre',
     ex:'« 1. Ils tournent la pédale à la main. 2. Ils dessinent le chemin de la chaîne. 3. J’explique. »',
     comp:'Dans votre démarche, à quel moment l’élève doit-il expliquer lui-même ?',
     r:'Trois façons de transmettre la même idée',
     schema:function(){return bulles([['« Regardez l’animation, je vous explique. »','L’élève écoute','C’est rapide. Mais il peut répéter votre phrase sans l’avoir comprise.'],['« Démontez le stylo et trouvez la pente. »','L’élève observe','Il voit les dents. Mais elles sont minuscules, et le lien avec la rotation reste difficile.'],['« Faites glisser deux équerres. Retrouvez cette pente dans le stylo. »','L’élève fait le lien','Il sent le mouvement avec ses mains, puis il l’explique avec ses mots.']]);},
     mot:'La transposition didactique',
     def:'Transformer le savoir de l’expert en un savoir que l’élève peut apprendre.',
     avec:'L’expert dit : « liaison hélicoïdale ». L’élève dit : « Ça glisse sur une pente, donc ça tourne. » C’est plus simple, et cela reste juste.',
     bilan:'Simplifier, oui. Déformer, non.',
     oral:{scene:'Imaginez votre classe. Vous avez montré l’animation, les élèves ont trouvé cela joli. Vous demandez : « Pourquoi ça tourne ? » Silence. Ils ont vu, mais ils n’ont pas compris. C’est à vous de jouer.',
      travail:'La question est la suivante : comment allez-vous faire comprendre cette rotation ? Je ne vous demande pas d’expliquer le stylo. Je vous demande de décrire votre démarche : ce que font les élèves, dans quel ordre, et à quel moment vous parlez.',
      relance:['« Vous expliquez dès le début. Que reste-t-il à faire à l’élève ? »','« Comment saurez-vous qu’il a compris, et pas seulement retenu votre phrase ? »'],
      attendu:['Montrer une animation, démonter le stylo, agrandir le mécanisme en carton, faire un dessin.','Souvent, le professeur explique trop tôt.'],
      cor:'Ces trois façons sont utiles, aucune n’est interdite. La différence, c’est ce que fait l’élève : il écoute, il observe, ou il fait lui-même le lien.',
      mot:'Vous venez de faire de la transposition didactique. Le mot est savant, l’idée est simple : on part de ce que sait l’expert, et on le transforme pour que l’élève puisse l’apprendre, sans dire quelque chose de faux.'}},
    {c:'yel',court:'L’erreur',
     scene:[['Où en est-on ?','La séance commence. Chaque groupe essaie le stylo en panne.'],['Vos élèves disent','« C’est le ressort qui est cassé ! »'],['Pourquoi est-ce faux ?','Quand on lâche, la pointe rentre. C’est le ressort qui la ramène, donc il fonctionne.']],
     q:'Comment réagissez-vous pour qu’ils découvrent eux-mêmes leur erreur ?',
     pistes:['Que leur demandez-vous d’observer ?','Quelle question leur posez-vous ?','Que gardez-vous pour plus tard ?'],
     but:'ce que vous dites aux élèves, mot pour mot',
     ex:'Un élève dit : « Le vélo n’avance plus, c’est le pneu. » Le professeur : « Quand tu pédales, est-ce que la roue tourne ? »',
     comp:'Après votre intervention, l’élève sait-il quoi observer sur le stylo ?',
     r:'Trois réactions face à la même erreur',
     schema:function(){return bulles([['« Non, ce n’est pas le ressort. »','Vous donnez la réponse','L’élève vous croit. Il n’a rien vérifié.'],['« Vous êtes sûrs ? »','L’élève devine','Il change d’avis, mais il ne sait pas pourquoi.'],['« Quand on lâche le bouton, qu’est-ce qui fait rentrer la pointe ? »','L’élève vérifie','C’est le ressort. Il fonctionne donc : la panne est ailleurs.']]);},
     mot:'La conception initiale',
     def:'Ce que l’élève pense déjà avant la leçon, que ce soit juste ou faux.',
     avec:'« C’est toujours le ressort qui casse. » Si l’élève ne vérifie pas cette idée lui-même, elle peut revenir à la prochaine panne.',
     bilan:'L’erreur n’est pas à effacer : elle vous dit d’où part l’élève.',
     oral:{scene:'Les élèves ont le stylo en panne dans les mains. Au bout de dix secondes, ils ont trouvé : c’est le ressort ! Ils sont sûrs d’eux. Sauf que c’est faux, puisque la pointe rentre toute seule.',
      travail:'Que faites-vous à ce moment précis ? Vous pouvez dire non, mais que comprendront-ils ? Écrivez exactement ce que vous dites aux élèves.',
      relance:['« Votre phrase contient-elle déjà la réponse ? »','« Que doit regarder l’élève après vous avoir entendu ? »'],
      attendu:['« Vous êtes sûrs ? », « Démontez pour voir », « À quoi sert le ressort ? »','La question la plus utile fait observer ce qui marche encore.'],
      cor:'Avec la première phrase, vous avez raison, mais l’élève n’a rien appris. Avec la troisième, il trouve seul que le ressort fonctionne. Vous ne lui avez pas donné la réponse, vous lui avez dit où regarder.',
      mot:'En didactique, on appelle cela une conception initiale. Vos élèves n’arrivent jamais la tête vide. Si on ignore ce qu’ils pensent, ils gardent leur idée et apprennent la nôtre à côté.'}},
    {c:'teal',court:'L’activité',
     scene:[['Où en est-on ?','Les élèves savent que le ressort fonctionne. Il reste à trouver la vraie panne.'],['Le matériel','Par groupe : le stylo en panne, un stylo identique qui marche, une loupe, une feuille.'],['Le risque','Un groupe peut être très occupé à démonter, sans rien apprendre.']],
     q:'Quelle activité leur confiez-vous, et quelle compétence développe-t-elle ?',
     pistes:['Que font-ils, étape par étape ?','Que décident-ils eux-mêmes ?','Que sauront-ils faire de nouveau à la fin ?'],
     but:'l’activité, puis la compétence (un verbe)',
     ex:'« Ils comptent les tours de roue pour un tour de pédale. Compétence : mesurer. »',
     comp:'Dans votre activité, qui choisit la méthode : vous ou l’élève ?',
     r:'Le même stylo, trois compétences différentes',
     schema:function(){return bulles([['« Dessinez l’intérieur du stylo. Expliquez le rôle de chaque pièce. »','Décrire un fonctionnement','L’élève observe, dessine et explique.'],['« Trouvez la pièce qui ne fait plus son travail. Prouvez\u2011le. »','Identifier une panne','L’élève propose des causes, puis les teste.'],['« La pièce n’est plus vendue. Fabriquez\u2011en une nouvelle. »','Concevoir et réaliser','L’élève mesure, modélise, fabrique, puis essaie.']]);},
     mot:'La tâche et la compétence',
     def:'La tâche, c’est ce que l’élève fait aujourd’hui. La compétence, c’est ce qu’il saura refaire dans une autre situation.',
     avec:'Démonter le stylo est une tâche. Chercher une panne avec méthode est une compétence.',
     bilan:'Choisissez d’abord la compétence. L’activité vient ensuite.',
     oral:{scene:'Le ressort est hors de cause. Vos élèves ont maintenant deux stylos : un en panne, un qui marche. Ils ont très envie de tout démonter. Attention : un élève qui démonte est un élève occupé. Est-ce un élève qui apprend ?',
      travail:'Décrivez l’activité que vous leur donnez. Puis ajoutez la compétence travaillée, avec un verbe : décrire, comparer, tester, fabriquer. Si vous ne trouvez pas le verbe, c’est l’activité qu’il faut revoir.',
      relance:['« Si je retire votre fiche, que sait faire l’élève tout seul ? »','« À quel moment prend-il une décision ? »'],
      attendu:['Comparer les deux stylos, échanger une pièce à la fois, dessiner l’intérieur.','Certaines tables écrivent « comprendre ». Demandez : « Que fait l’élève pour montrer qu’il a compris ? »'],
      cor:'Regardez : c’est le même stylo, la même panne. Mais selon la consigne, l’élève n’apprend pas du tout la même chose. Ce n’est pas l’objet qui fait la compétence, c’est ce que vous demandez.',
      mot:'On confond souvent la tâche et la compétence. La tâche se termine quand la séance se termine. La compétence, l’élève l’emporte avec lui.'}},
    {c:'mag',court:'La trace écrite',
     scene:[['Où en est-on ?','La panne est trouvée : la pièce jaune est usée. Il reste cinq minutes.'],['Vos élèves','Ils sont contents. Pour eux, la séance parlait d’un stylo.'],['Votre rôle','Leur faire écrire ce qu’ils doivent garder pour la suite.']],
     q:'Quelle trace écrite construisez-vous avec vos élèves ?',
     pistes:['Que doivent-ils retenir pour chercher une autre panne ?','Quels mots techniques gardez-vous ?','Qui propose la phrase : vous, ou les élèves ?'],
     but:'la trace écrite du cahier, en une ou deux phrases',
     ex:'« Sur un vélo, chaque pièce transmet le mouvement à la suivante, du pédalier à la roue. »',
     comp:'Demain, une lampe de poche est en panne. Votre trace écrite aide-t-elle l’élève ?',
     r:'Deux traces écrites, deux apprentissages',
     schema:function(){return bulles([['« La pièce jaune du stylo était usée. »','Elle raconte la séance','C’est vrai. Mais devant une lampe en panne, l’élève ne peut pas s’en servir.'],['« Dans un objet, chaque pièce a un rôle. En cas de panne, je cherche quelle pièce ne fait plus son travail. »','Elle garde le savoir','L’élève peut s’en servir pour une lampe, un vélo ou un robot.']]);},
     mot:'L’institutionnalisation',
     def:'Le moment où le professeur dit clairement : voici ce que nous avons appris, et ce qu’il faut retenir.',
     avec:'Sans ce moment, les élèves risquent de retenir l’histoire du stylo, et pas la méthode pour chercher une panne.',
     bilan:'Le stylo est un exemple. La trace écrite garde ce qui servira ailleurs.',
     oral:{scene:'Les élèves ont réussi, la sonnerie approche. C’est le moment le plus fragile de la séance. Si vous demandez à un élève ce qu’il a appris aujourd’hui, il répondra : « On a réparé un stylo. » Est-ce vraiment ce que vous vouliez ?',
      travail:'Écrivez la trace écrite, celle qui sera dans le cahier. Une ou deux phrases, avec les mots de vos élèves. Pensez à ce qu’ils en feront dans trois semaines.',
      relance:['« Remplacez le mot stylo par le mot lampe. Votre phrase marche-t-elle encore ? »','« Un élève absent comprendrait-il cette phrase ? »'],
      attendu:['Des phrases sur le stylo, le ressort, la pièce jaune.','Des phrases plus générales : le rôle des pièces, la méthode pour chercher une panne.'],
      cor:'La première phrase est vraie, elle peut servir d’exemple. Mais elle s’arrête au stylo. La deuxième, l’élève pourra la réutiliser avec n’importe quel objet.',
      mot:'Ce moment a un nom : l’institutionnalisation. Vous transformez ce que la classe a vécu en un savoir officiel. C’est court, cinq minutes, mais sans lui la séance reste une bonne histoire.'}},
    {c:'teal',court:'La preuve',
     scene:[['Où en est-on ?','Le groupe a changé la pièce. Le stylo marche. La séance est finie.'],['Le doute','Dans un groupe de quatre, un seul élève a peut-être tout compris.'],['Votre rôle','Savoir où en est chaque élève, pour préparer la séance suivante.']],
     q:'Comment vérifiez-vous que chaque élève a compris ?',
     pistes:['Que demandez-vous à chacun, seul ?','Le même stylo, ou un autre objet ?','À quoi voyez-vous que la réponse est réussie ?'],
     but:'la consigne donnée à chaque élève, mot pour mot',
     ex:'« Seul : dessine le vélo, puis explique pourquoi la roue tourne quand on pédale. »',
     comp:'Un élève qui n’a rien compris peut-il quand même réussir votre consigne ?',
     r:'Un stylo réparé ne prouve pas que chacun a compris',
     schema:function(){return bulles([['« Bravo, le stylo marche ! »','Le stylo est réparé','Un seul élève a peut-être tout fait.'],['« Vous avez compris ? »','Tout le monde dit oui','Un élève peut répondre oui sans avoir compris.'],['« Seul, dessine le stylo et explique pourquoi la pointe ne restait pas dehors. »','Chacun montre ce qu’il sait','Vous voyez qui a compris, et ce qu’il faut reprendre.']]);},
     mot:'L’évaluation formative',
     def:'Vérifier ce que chaque élève a compris, pour décider de la suite.',
     avec:'Cinq élèves accusent encore le ressort ? La séance suivante commence par là.',
     bilan:'Elle ne sert pas à mettre une note. Elle sert à aider au bon moment.',
     oral:{scene:'Le stylo marche, tout le monde applaudit. Mais dans chaque groupe, qui a vraiment trouvé ? Peut-être un élève sur quatre. Les trois autres ont regardé.',
      travail:'Il vous reste trois minutes de cours. Quelle consigne donnez-vous à chaque élève, seul, pour savoir s’il a compris ? Écrivez-la mot pour mot, comme au tableau.',
      relance:['« Peut-on réussir votre consigne en copiant sur le voisin ? »','« Que faites-vous si dix élèves se trompent ? »'],
      attendu:['Un dessin légendé, deux phrases, une autre panne à expliquer, une question orale.','Un questionnaire à cocher est rapide, mais on peut deviner.'],
      cor:'Un objet réparé, c’est la réussite du groupe. Ce n’est pas la preuve que chacun a appris. Pour le savoir, il faut une trace de chaque élève, même très courte.',
      mot:'C’est l’évaluation formative : elle ne juge pas l’élève, elle vous aide à décider. Que reprendre demain, et avec qui ? Nous y passerons du temps pendant cette formation.'}}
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
  function retenir(t,x){return '<p class="retenir"><b>'+t+'</b>'+x+'</p>';}

  /* defi, phase : enregistrés dans la base. q : question affichée. pas : avancement. m : durée conseillée (min).
     dire : texte à dire · faire : ce que fait le formateur · relance : pour aider les tables · attendu : réponses possibles */
  function scenes(local){
    var S=[];function a(o){S.push(o);}
    function visibles(e,d){return (e.reponses||[]).filter(function(x){return x.d===d&&!x.m;}).sort(function(x,y){return x.t-y.t;});}
    function question(k){
      var d=DEFIS[k],n='Question '+k+' · ',o=d.oral;
      a({phase:'scene',defi:k,q:k,pas:k,c:d.c,nom:n+'La scène en classe',m:.5,dire:o.scene,faire:'Laissez la diapositive affichée pendant que vous racontez la scène.',
        h:function(){return '<p class="sub"><em>Question '+k+' : '+d.court.toLowerCase()+'</em></p>'+regle('Imaginez la scène dans votre classe',d.scene);}});
      a({phase:'chercher',defi:k,q:k,pas:k,c:d.c,nom:n+'Travail de groupe',d:180,m:3,dire:o.travail+' Vous avez trois minutes, et une seule réponse par table.',faire:'Passez de table en table. Le bouton « + 30 s » donne un peu de temps.',relance:o.relance,attendu:o.attendu,
        h:function(){return '<h2 class="big m3">'+d.q+'</h2><div class="pistes"><b>Pour vous aider</b><ul>'+d.pistes.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></div><div class="ecrire"><b>'+(local?'À préparer à votre table':'À écrire sur l’ordinateur de votre table')+'</b>'+d.but.charAt(0).toUpperCase()+d.but.slice(1)+'</div>';}});
      a({phase:'commun',defi:k,q:k,pas:k,c:d.c,nom:n+'Mise en commun',m:1.5,dire:'Regardons vos réponses. Table 1, expliquez-nous votre choix. Qui a fait autrement ? … Une question pour tout le monde : '+d.comp.charAt(0).toLowerCase()+d.comp.slice(1),faire:'Donnez la parole à deux tables qui ont répondu différemment. Ne donnez pas encore votre avis.',attendu:o.attendu,
        h:function(e){var l=visibles(e,k);return '<h2 class="big m4">'+d.q+'</h2>'+(l.length?idees(l):'<p class="sub">Les réponses des tables s’affichent ici. Aucune table n’a encore écrit.</p>')+retenir('À toute la salle',d.comp);}});
      a({phase:'reponse',defi:k,q:k,pas:k,c:d.c,nom:n+'Correction',m:1,dire:o.cor,faire:'Reliez chaque colonne à une réponse donnée par une table.',
        h:function(){return '<h2 class="big m3">'+d.r+'</h2>'+d.schema();}});
      a({phase:'reponse',defi:k,q:k,pas:k,c:d.c,nom:n+'Bilan',m:.5,dire:o.mot,faire:'Lisez la dernière phrase, puis passez à la suite.',
        h:function(){return '<p class="sub"><em>Le mot de la didactique</em></p><h2 class="big m3">'+d.mot+'</h2><dl class="regle"><div><dt>Cela veut dire</dt><dd>'+d.def+'</dd></div><div><dt>Avec le stylo</dt><dd>'+d.avec+'</dd></div></dl>'+retenir('À retenir',d.bilan);}});
    }

    /* 1. Entrer dans l'atelier */
    a({phase:'accueil',defi:0,pas:0,c:'ink',nom:'Connexion',m:2,
      dire:'Bonjour à tous. Il faut un ordinateur par table. Ouvrez le site de formation, cliquez sur « Vous savez. Et vos élèves ? », puis sur « Rejoindre ma table ». Choisissez le numéro posé devant vous.',faire:'Attendez que toutes les tables soient vertes. Vérifiez que chaque table a un stylo qui se démonte.',
      h:function(e){
        if(local)return '<h2 class="big m2">Installez-vous par quatre.</h2><p class="sub">Sur chaque table : <em>un stylo rétractable</em>.</p>';
        var g='';for(var i=1;i<=e.tables;i++){var p=(e.presences||[]).some(function(x){return x.t===i;});g+='<span class="'+(p?'ok':'')+'"><b>Table '+i+'</b>'+(p?'connectée':'en attente')+'</span>';}
        return regle('Un ordinateur par table',[['1. Ouvrez','le site de formation, puis « Vous savez. Et vos élèves ? ».'],['2. Cliquez','sur « Rejoindre ma table », puis sur le numéro de votre table.']])+'<div class="tables">'+g+'</div>';}});
    a({phase:'objectif',defi:0,pas:0,c:'ink',nom:'L’objectif',m:1,
      dire:'Nous allons partir d’un objet que tout le monde connaît : un stylo. Mais le stylo n’est pas le sujet. Le sujet, c’est votre métier : comment transmettre à un élève quelque chose que vous, vous savez déjà ? En quarante-cinq minutes, vous allez construire les cinq moments d’une séance.',faire:'Dites-le avec vos mots. Ne détaillez pas encore les questions.',
      h:function(){return regle('L’objectif : passer de « je sais » à « mes élèves ont compris »',[['Le support','Un stylo rétractable. Vous allez d’abord comprendre comment il marche.'],['Votre travail','Cinq questions de professeur, à travailler en groupe.'],['À la fin','Vous aurez construit une séance, et les questions qui guideront la formation.']]);}});

    /* 2. Comprendre le stylo */
    a({phase:'devinette',defi:0,pas:0,c:'ink',nom:'Comprendre · Qu’est-ce qui retient la pointe ?',d:60,m:1,
      dire:'Prenez le stylo. Appuyez : la pointe sort, et elle reste dehors. Votre doigt n’appuie plus. Alors, qu’est-ce qui la retient ? Une minute à votre table. On n’écrit rien, on discute.',faire:'Écoutez deux ou trois réponses, sans corriger.',attendu:['« Le ressort » : fréquent, et faux. Le ressort pousse la pointe vers l’intérieur. Gardez cette réponse pour la question 2.','« Une pièce qui bloque », « un cran » : bonne piste.'],
      h:function(){return '<p class="sub"><em>À votre table, stylo en main. On discute, on n’écrit pas.</em></p><h2 class="big m2">Vous lâchez le bouton. Qu’est-ce qui retient la pointe dehors ?</h2>';}});
    a({phase:'stylo',defi:0,pas:0,c:'ink plein',nom:'Comprendre · Le stylo vu de l’intérieur',m:2,
      dire:'Voici ce qui se passe à l’intérieur. En haut, le stylo entier. En bas, le mécanisme de près. Suivez la pièce jaune : elle avance, elle tourne, elle s’accroche. C’est elle qui retient la pointe, pas le ressort.',faire:'L’animation tourne toute seule. Laissez passer deux clics complets. Sur la fenêtre de projection, « Appuyer » relance le mouvement.',
      h:function(){return '<h2 class="big m4">Suivez la pièce jaune : c’est elle qui retient la pointe</h2><iframe class="stylo3d" src="stylo-3d/index.html" title="Animation du stylo vu de l’intérieur"></iframe>';}});
    a({phase:'devinette',defi:0,pas:0,c:'ink',nom:'Comprendre · Pourquoi tourne-t-elle ?',d:60,m:1,
      dire:'Votre doigt pousse tout droit. Il ne tourne pas. Pourtant, la pièce jaune tourne. D’où vient cette rotation ? Encore une minute, toujours à l’oral.',faire:'Si une table bloque, dites : « Regardez la forme des dents. »',attendu:['« Le ressort est enroulé, donc il fait tourner » : faux, il pousse tout droit.','« Les dents sont en biais » : c’est la bonne idée.'],
      h:function(){return '<p class="sub"><em>À votre table. On discute, on n’écrit pas.</em></p><h2 class="big m2">Le doigt pousse tout droit. Pourquoi la pièce jaune tourne-t-elle ?</h2>';}});
    a({phase:'reponse',defi:0,pas:0,c:'ink plein',nom:'Comprendre · La réponse en images',m:1,
      dire:'Image 1 : la pièce jaune est coincée dans des rainures, elle ne peut qu’avancer. Image 2 : elle sort des rainures, elle devient libre. Image 3 : le ressort la serre contre les dents du bouton. Ces dents sont en pente : elle glisse, donc elle tourne. Regardez le petit repère noir.',faire:'Montrez le repère noir du doigt sur chaque image.',
      h:function(){return '<h2 class="big m3">La réponse, en trois images</h2><div class="etapes3d">'+etape(1,'1. Elle est coincée','Les rainures grises l’empêchent de tourner. Le bouton vert la pousse : elle avance tout droit.')+etape(2,'2. Elle est libérée','Poussée plus loin, elle sort des rainures. Elle peut maintenant tourner.')+etape(3,'3. Elle tourne','Le ressort la serre contre le bouton. Les dents sont en pente : elle glisse, donc elle tourne.')+'</div>';}});
    a({phase:'reponse',defi:0,pas:0,c:'ink',nom:'Comprendre · L’expérience des équerres',m:1,
      dire:'Pour le sentir avec les mains, prenez deux équerres en carton. J’appuie sur celle du haut, vers le bas. Celle du bas part sur le côté. Maintenant, imaginez cette pente enroulée autour d’un tube : partir sur le côté, c’est tourner.',faire:'Faites vraiment l’expérience devant la salle, avec deux équerres en carton.',
      h:function(){return '<h2 class="big m3">Pourquoi une pente fait-elle tourner ?</h2>'+cartes([[equerre(1),'1. Deux équerres','Elles sont posées pente contre pente sur la table.'],[equerre(2),'2. On appuie','La main pousse vers le bas. L’équerre du bas part sur le côté.'],[equerre(3),'3. On enroule la pente','Autour d’un tube, partir sur le côté, c’est faire le tour : la pièce tourne.']])+retenir('À retenir','Une pente transforme une poussée tout droit en rotation.');}});
    a({phase:'reponse',defi:0,pas:0,c:'ink',nom:'Comprendre · Les liaisons (facultatif)',m:1,
      dire:'Pour les technologues : la même pièce change de liaison mécanique pendant le clic. Dans les rainures, c’est une glissière. Une fois sortie, un pivot glissant. Dent contre dent, une hélicoïdale.',faire:'Facultatif. Passez cette diapositive si le temps manque. Le contact entre les dents représenté par une hélicoïdale est une simplification.',
      h:function(){return '<h2 class="big m3">La même pièce change de liaison mécanique</h2>'+cartes([[liaison(1),'Dans les rainures : glissière','Entre la pièce jaune et le corps. Elle avance, elle ne tourne pas.'],[liaison(2),'Hors des rainures : pivot glissant','Entre la pièce jaune et le corps. Elle avance et elle peut tourner.'],[liaison(3),'Dent contre dent : hélicoïdale','Entre la pièce jaune et le bouton. Glisser et tourner vont ensemble.']])+retenir('Pour les professeurs','Un seul clic, trois liaisons. C’est ce changement qui fait marcher le stylo.');}});
    a({phase:'reponse',defi:0,pas:0,c:'ink',nom:'Comprendre · Le schéma cinématique (facultatif)',m:1,
      dire:'Et voici le schéma cinématique complet. En bas, le corps, qui ne bouge pas. À droite, le bouton que l’on pousse. Au milieu, la pièce jaune. À gauche, la cartouche et la pointe.',faire:'Facultatif. Ce schéma prépare la question 1 : c’est le savoir de l’expert, pas celui de l’élève.',
      h:function(){return '<h2 class="big m3">Le schéma cinématique du stylo</h2><div class="large">'+cinematique()+'</div>';}});

    /* 3. Passer du savoir à l'enseignement */
    a({phase:'bascule',defi:0,pas:0,c:'ink',nom:'Du stylo à la classe',m:1,
      dire:'Maintenant, vous savez comment marche ce stylo. Votre élève, lui, ne le sait pas. Tout votre métier est dans ce passage. Nous allons préparer ensemble une séance, en cinq moments. À chaque moment, une question pour vous, professeurs.',faire:'Lisez les cinq moments. Annoncez le fonctionnement : trois minutes en groupe, une réponse par table, puis on compare.',
      h:function(){return '<h2 class="big m3">Vous savez. Vos élèves, pas encore.</h2><div class="moments">'+DEFIS.slice(1).map(function(d,i){return '<div class="mi-'+d.c+'"><b>'+(i+1)+'. '+d.court+'</b><span>'+d.q+'</span></div>';}).join('')+'</div>'+retenir('À chaque question','Vous discutez, puis votre table écrit une seule réponse sur son ordinateur.');}});
    question(1);
    a({phase:'situation',defi:0,pas:1,c:'ink',nom:'La situation-problème',m:1,
      dire:'Vos élèves ont compris le mécanisme. Il leur faut maintenant une vraie raison de s’en servir. La voici : un stylo de la classe est en panne. On appuie, la pointe sort. On lâche, elle rentre aussitôt. Impossible d’écrire. C’est ce problème que vos élèves vont résoudre pendant toute la séance.',faire:'Faites remarquer que la pointe sort bien, mais qu’elle ne reste pas dehors. Les quatre questions suivantes partent de cette panne.',
      h:function(){return '<p class="sub"><em>La situation-problème que vous donnez à vos élèves</em></p><h2 class="big m2">Un stylo de la classe est en panne.</h2><p class="sub">On appuie : la pointe sort. On lâche : elle rentre aussitôt.</p><p class="trouver">D’où vient la panne, et peut-on réparer ce stylo ?</p>';}});
    [2,3,4,5].forEach(question);
    a({phase:'bilan',defi:0,pas:6,c:'ink',nom:'Bilan · Votre séance',m:1,
      dire:'Regardez ce que vous venez de faire. Avec un stylo, vous avez construit une séance complète : vous avez rendu un savoir accessible, travaillé une erreur, choisi une compétence, fixé une trace écrite et vérifié ce que chacun a compris. Ces cinq gestes marchent avec n’importe quel objet.',faire:'Demandez : « Lequel de ces cinq moments manque le plus souvent dans nos séances ? » Prenez deux ou trois réponses.',
      h:function(){return '<h2 class="big m3">Vous venez de construire une séance</h2><div class="moments">'+DEFIS.slice(1).map(function(d,i){return '<div class="mi-'+d.c+'"><b>'+(i+1)+'. '+d.mot+'</b><span>'+d.bilan+'</span></div>';}).join('')+'</div>'+retenir('À toute la salle','Lequel de ces cinq moments manque le plus souvent dans vos séances ?');}});
    a({phase:'bilan',defi:0,pas:6,c:'ink',nom:'Bilan · Les questions de la formation',m:1.5,
      dire:'Le stylo, c’était pour ouvrir. Voici les vraies questions de cette formation. Chacune a son atelier. À votre table, choisissez celle qui vous intéresse le plus : gardez-la en tête, nous y reviendrons à la fin.',faire:'Laissez une minute aux tables. Notez les questions choisies, pour y revenir au bilan de la formation.',
      h:function(){return '<h2 class="big m3">Les questions que nous allons nous poser ensemble</h2><div class="parcours">'+FORMATION.map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>';}).join('')+'</div><p class="sub">À votre table : <em>laquelle vous intéresse le plus ?</em></p>';}});
    return S;
  }
  return {api:api,code:code,esc:esc,typo:typo,DEFIS:DEFIS,scenes:scenes};
})();
