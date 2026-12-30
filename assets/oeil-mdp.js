/* Petit œil « afficher / masquer » sur tous les champs de mot de passe.
   Il suffit de charger ce fichier dans une page : chaque <input type="password">
   reçoit son bouton, y compris ceux ajoutés plus tard par la page.
   Le mot de passe est de nouveau masqué dès qu'il est validé. */
(function(){
  "use strict";
  if(window.__oeilMdp) return;
  window.__oeilMdp = true;

  var TRAIT = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">';
  var OEIL  = TRAIT + '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/></svg>';
  var BARRE = TRAIT + '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/><path d="M4 20 20 4"/></svg>';

  var css = document.createElement("style");
  css.textContent =
    ".oeil-cadre{position:relative;display:inline-flex;align-items:center;max-width:100%;box-sizing:border-box}" +
    ".oeil-cadre>input{padding-right:42px!important;max-width:100%}" +
    ".oeil-cadre>input::-ms-reveal{display:none}" +
    ".oeil-cadre>button.oeil-btn{all:unset!important;position:absolute!important;right:3px!important;top:50%!important;transform:translateY(-50%)!important;" +
      "width:36px!important;height:34px!important;display:flex!important;align-items:center!important;justify-content:center!important;" +
      "box-sizing:border-box!important;cursor:pointer!important;border-radius:7px!important;opacity:.72!important;color:inherit!important;-webkit-tap-highlight-color:transparent}" +
    ".oeil-cadre>button.oeil-btn:hover,.oeil-cadre>button.oeil-btn[aria-pressed=true]{opacity:1!important}" +
    ".oeil-cadre>button.oeil-btn:focus-visible{outline:2px solid currentColor!important;outline-offset:-2px!important;opacity:1!important}" +
    ".saisie[hidden]{display:none!important}" + /* la zone de saisie disparaît vraiment une fois la correction ouverte */
    "@media print{.oeil-cadre>button.oeil-btn{display:none!important}}";
  document.head.appendChild(css);

  /* Changer le type du champ peut lui faire perdre un style écrit pour
     input[type=password] : on fige seulement ce qui aurait changé. */
  var STYLES = ["font-family","font-size","font-weight","line-height","letter-spacing","color","background-color",
    "border-top","border-right","border-bottom","border-left","border-radius","padding-top","padding-bottom","padding-left",
    "margin-top","margin-bottom","width","min-width","height","box-shadow"];
  function releve(i){ var c = getComputedStyle(i); return STYLES.map(function(p){ return c.getPropertyValue(p); }); }

  function equiper(champ){
    if(champ.dataset.oeil) return;
    champ.dataset.oeil = "1";

    var c = getComputedStyle(champ), parent = champ.parentElement, focus = document.activeElement === champ;
    var enFlex = /flex/.test(getComputedStyle(parent).display);
    var large = champ.offsetWidth;
    var dispo = parent.clientWidth - parseFloat(getComputedStyle(parent).paddingLeft) - parseFloat(getComputedStyle(parent).paddingRight);
    var pleine = /%$/.test(c.width) || (!enFlex && large > 0 && Math.abs(large - dispo) < 2);

    var cadre = document.createElement("span");
    cadre.className = "oeil-cadre";
    cadre.style.margin = c.margin;
    cadre.style.color = c.color;
    if(pleine) cadre.style.width = "100%";
    if(enFlex && parseFloat(c.flexGrow) > 0){
      cadre.style.flex = c.flex; cadre.style.minWidth = c.minWidth;
      champ.style.width = "100%";
    }
    champ.style.margin = "0";
    parent.insertBefore(cadre, champ);
    cadre.appendChild(champ);
    if(pleine){ champ.style.width = "100%"; champ.style.boxSizing = "border-box"; }

    var btn = document.createElement("button"), figes = [];
    btn.type = "button";
    btn.className = "oeil-btn";
    cadre.appendChild(btn);

    function montrer(oui){
      var visible = champ.type === "text";
      if(oui !== visible){
        if(oui){
          var avant = releve(champ);
          champ.type = "text";
          releve(champ).forEach(function(v, k){
            if(v !== avant[k]){ figes.push([STYLES[k], champ.style.getPropertyValue(STYLES[k])]); champ.style.setProperty(STYLES[k], avant[k]); }
          });
        }else{
          champ.type = "password";
          figes.forEach(function(f){ champ.style.setProperty(f[0], f[1]); });
          figes = [];
        }
      }
      btn.innerHTML = oui ? BARRE : OEIL;
      btn.setAttribute("aria-pressed", oui ? "true" : "false");
      btn.setAttribute("aria-label", oui ? "Masquer le mot de passe" : "Afficher le mot de passe");
      btn.title = oui ? "Masquer" : "Afficher";
    }
    montrer(false);

    btn.addEventListener("mousedown", function(e){ e.preventDefault(); }); /* garde le curseur dans le champ */
    btn.addEventListener("click", function(e){
      e.preventDefault(); e.stopPropagation();
      montrer(champ.type === "password");
    });

    /* validation : Entrée, envoi du formulaire ou bouton voisin → on masque */
    function masquer(){ if(champ.type === "text") montrer(false); }
    champ.addEventListener("keydown", function(e){ if(e.key === "Enter") masquer(); });
    if(champ.form) champ.form.addEventListener("submit", masquer, true);
    else parent.addEventListener("click", function(e){
      var b = e.target.closest && e.target.closest("button");
      if(b && b !== btn) masquer();
    }, true);

    if(focus) champ.focus();
  }

  function chercher(racine){
    if(racine.matches && racine.matches('input[type="password"]')) equiper(racine);
    if(racine.querySelectorAll) Array.prototype.forEach.call(racine.querySelectorAll('input[type="password"]'), equiper);
  }
  function demarrer(){
    chercher(document);
    new MutationObserver(function(liste){
      liste.forEach(function(m){ Array.prototype.forEach.call(m.addedNodes, function(n){ if(n.nodeType === 1) chercher(n); }); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
})();
