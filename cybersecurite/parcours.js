// Formation cybersécurité · 25 établissements – 25 infrastructures – 25 stratégies
// Inscription par code de session, travail par tables de 3 ou 4 établissements,
// réponses enregistrées sur un serveur européen (Supabase, Paris) accessible aux seuls formateurs.

const SB = { url: 'https://fbhzshlpgthycgxkbqyp.supabase.co', key: 'sb_publishable_OcFp2CtsMRuPeBpzH7WGRQ_eNC8b6Dh' };
const CLE_SESSION = 'c22-session', CLE_TABLES = 'c22-tables';

const MESSAGES = {
  code_invalide: 'Code de session incorrect. Demandez-le au formateur.',
  session_fermee: 'La session de formation est terminée : les inscriptions sont fermées et les données ont été effacées.',
  champs_incomplets: 'Indiquez votre prénom, votre nom et votre établissement.',
  session_inconnue: 'Votre inscription n’est plus reconnue : inscrivez-vous à nouveau sur la page Présentation.',
  pas_membre: 'Vous ne faites pas partie de cette table : rejoignez-la d’abord.',
  nom_vide: 'Donnez un nom à votre table.',
  groupe_inconnu: 'Cette table n’existe plus.',
  trop_long: 'Texte trop long.'
};

async function rpc(fn, args) {
  let r;
  try {
    r = await fetch(SB.url + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: SB.key, 'Content-Type': 'application/json' }, body: JSON.stringify(args || {}) });
  } catch (e) { throw new Error('Connexion au serveur impossible. Vérifiez le réseau, puis réessayez.') }
  const t = await r.text(); let d = null;
  try { d = t ? JSON.parse(t) : null } catch (e) { }
  if (!r.ok) {
    const code = d && d.message;
    if (code === 'session_inconnue') sessionEffacer();
    throw new Error(MESSAGES[code] || code || ('Erreur du serveur (' + r.status + ')'));
  }
  return d;
}

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])) }
function lsGet(k, def) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def } catch (e) { return def } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } }
function session() { return lsGet(CLE_SESSION, null) }
function sessionEffacer() { try { localStorage.removeItem(CLE_SESSION); localStorage.removeItem(CLE_TABLES) } catch (e) { } }
function quitterOrdinateur() { sessionEffacer(); location.href = 'etablissements.html?depart=1' }
function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms) } }

// ---------- Bandeau d'identité (toutes les pages) ----------
function bandeauIdentite() {
  const z = document.getElementById('identite'); if (!z) return;
  const s = session();
  z.innerHTML = s
    ? `<span>Connecté : <b>${esc(s.prenom)} ${esc(s.nom)}</b> · ${esc(s.etablissement)}</span> <a href="carnet-formation.html">Ma feuille de route</a> <button type="button" class="lien" onclick="quitterOrdinateur()">Je quitte cet ordinateur</button>`
    : `<span><b>Vous n’êtes pas encore inscrit :</b> vous pouvez tout lire, mais pour écrire vos réponses, inscrivez-vous d’abord avec le code de session donné par le formateur.</span> <a class="btn petit" href="etablissements.html#inscription">Je m’inscris</a>`;
  z.classList.toggle('non-inscrit', !s);
}

// ---------- Champs verrouillés : message au clic ----------
function verrouCh(el, on) { el.disabled = on; if (on) el.setAttribute('data-verrou', ''); else el.removeAttribute('data-verrou') }
let toastT;
function toast(html) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t) }
  t.innerHTML = html; t.classList.add('vu'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('vu'), 6000);
}
document.addEventListener('click', e => {
  if (e.target.closest('#toast')) return;
  const x = e.clientX, y = e.clientY;
  const el = [...document.querySelectorAll('[data-verrou]')].find(f => { const r = f.getBoundingClientRect(); return r.width && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom });
  if (!el) return;
  if (!session()) return toast('Pour écrire, <b>inscrivez-vous d’abord</b> avec le code de session. <a href="etablissements.html#inscription">Je m’inscris →</a>');
  const sec = el.closest('.sequence');
  if (sec) { toast('Pour écrire, <b>rejoignez ou créez d’abord votre table</b> : c’est en haut de la séquence.'); const b = sec.querySelector('.table-bar'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'center' }) }
});

// ---------- Page Présentation ----------
const FICHE = [
  ['Identité', [
    ['pays', 'Pays et ville', 'text'], ['statut', 'Statut', ['', 'Gestion directe', 'Conventionné', 'Partenaire', 'Autre']],
    ['niveaux', 'Niveaux accueillis', 'text', 'Par exemple : maternelle à terminale'], ['eleves', 'Nombre d’élèves', 'number'], ['personnels', 'Nombre de personnels', 'number'],
    ['profil', 'Votre établissement ressemble plutôt à…', ['', 'Horizon (grand, serveurs sur place)', 'Azur (petit, presque tout en ligne)', 'Entre les deux']]]],
  ['Parc informatique', [
    ['postes', 'Ordinateurs fixes', 'number'], ['portables', 'Ordinateurs portables', 'number'], ['tablettes', 'Tablettes (iPad, Android)', 'number'], ['chromebooks', 'Chromebook', 'number'],
    ['systemes', 'Systèmes utilisés', 'text', 'Windows 11, Windows 10, macOS, Linux…'], ['serveurs', 'Serveurs physiques sur place', 'number'], ['vm', 'Machines virtuelles', 'number'],
    ['imprimantes', 'Copieurs et imprimantes en réseau', 'number']]],
  ['Comptes et services', [
    ['comptes', 'Où sont gérés les comptes ?', ['', 'Active Directory sur place', 'Microsoft 365 (Entra ID)', 'Google Workspace', 'Mixte (sur place + en ligne)', 'Autre']],
    ['messagerie', 'Messagerie', ['', 'Microsoft 365', 'Google Workspace', 'Serveur local', 'Hébergeur local', 'Autre']],
    ['vie_scolaire', 'Logiciel de vie scolaire et ENT', 'text', 'Par exemple : Pronote, École directe, ENT…'],
    ['mfa', 'Double vérification (MFA)', ['', 'Aucune', 'Administrateurs seulement', 'Une partie des personnels', 'Tous les personnels']],
    ['gestion_parc', 'Gestion du parc', ['', 'Aucune', 'Tableur', 'GLPI', 'Intune ou équivalent', 'Outil du prestataire', 'Autre']],
    ['antivirus', 'Protection des postes', 'text', 'Defender, autre antivirus, EDR…']]],
  ['Réseau et sauvegarde', [
    ['internet', 'Connexion Internet', 'text', 'Débit, fournisseur, ligne de secours ?'], ['parefeu', 'Pare-feu', 'text', 'Box, modèle du marché, OPNsense…'],
    ['wifi', 'Wi-Fi', ['', 'Un seul réseau pour tous', 'Réseaux séparés (personnels, élèves, invités)', 'Connexion par compte personnel']],
    ['sauvegarde', 'Sauvegarde', 'text', 'Outil, lieu des copies, copie hors du site ?'],
    ['test_restauration', 'Dernier essai de restauration', ['', 'Jamais', 'Plus d’un an', 'Entre 3 mois et un an', 'Moins de 3 mois']]]],
  ['Organisation', [
    ['equipe', 'Équipe informatique', 'text', 'Nombre de personnes et temps de travail'], ['prestataire', 'Prestataire', 'text', 'Rôle, fréquence d’intervention'],
    ['budget', 'Budget informatique annuel', ['', 'Très faible', 'Faible', 'Moyen', 'Confortable']],
    ['contraintes', 'Contraintes principales (techniques, humaines, budgétaires, réglementaires)', 'area'],
    ['forces', 'Trois forces de l’établissement', 'area'], ['fragilites', 'Trois fragilités, en grandes lignes (aucun détail technique précis)', 'area'],
    ['attentes', 'Ce que vous attendez de ces deux jours', 'area']]]
];

function champFiche([k, l, t, aide]) {
  const id = 'f-' + k;
  let f;
  if (Array.isArray(t)) f = `<select id="${id}" data-f="${k}">${t.map(o => `<option>${esc(o)}</option>`).join('')}</select>`;
  else if (t === 'area') f = `<textarea id="${id}" data-f="${k}" rows="3"></textarea>`;
  else f = `<input id="${id}" data-f="${k}" type="${t}"${t === 'number' ? ' min="0"' : ''}${aide ? ` placeholder="${esc(aide)}"` : ''}>`;
  return `<div><label for="${id}">${esc(l)}</label>${f}</div>`;
}

async function pagePresentation() {
  const zi = document.getElementById('inscription-zone'); if (!zi) return;
  const s = session();
  const zf = document.getElementById('fiche-zone'), zp = document.getElementById('presents-zone');
  if (!s) {
    zf.innerHTML = '<p class="sub">La fiche d’identité s’affichera après votre inscription.</p>'; zp.innerHTML = '<p class="sub">La liste s’affichera après votre inscription.</p>';
    const depart = new URLSearchParams(location.search).get('depart') ? '<p class="ok">Vos informations ont été retirées de cet ordinateur. Elles restent enregistrées pour la formation.</p>' : '';
    zi.innerHTML = depart + `<form id="f-inscription" class="grille2" autocomplete="off">
      <div><label for="i-code">Code de session (donné par le formateur)</label><input id="i-code" required autocapitalize="characters"></div>
      <div><label for="i-etab">Établissement</label><input id="i-etab" list="i-etabs" required placeholder="Nom complet de l’établissement"><datalist id="i-etabs"></datalist></div>
      <div><label for="i-prenom">Prénom</label><input id="i-prenom" required></div>
      <div><label for="i-nom">Nom</label><input id="i-nom" required></div>
      <div><button class="btn" type="submit">Entrer dans la formation</button></div><p id="i-msg" class="msg" aria-live="polite"></p></form>
      <p class="sub">Si un collègue de votre établissement est déjà inscrit, choisissez le nom de l’établissement dans la liste qui apparaît après le code : vous partagerez la même fiche.</p>`;
    const code = document.getElementById('i-code');
    code.addEventListener('change', async () => {
      try { const l = await rpc('etablissements_liste', { p_code: code.value }); document.getElementById('i-etabs').innerHTML = (l || []).map(e => `<option value="${esc(e)}">`).join('') } catch (e) { }
    });
    document.getElementById('f-inscription').addEventListener('submit', async ev => {
      ev.preventDefault(); const m = document.getElementById('i-msg'); m.textContent = 'Inscription…';
      try {
        const r = await rpc('rejoindre', { p_code: code.value, p_prenom: document.getElementById('i-prenom').value, p_nom: document.getElementById('i-nom').value, p_etablissement: document.getElementById('i-etab').value });
        lsSet(CLE_SESSION, r); location.href = 'etablissements.html#fiche'; location.reload();
      } catch (e) { m.textContent = e.message }
    });
    return;
  }
  zi.innerHTML = `<p class="ok">Vous êtes inscrit : <b>${esc(s.prenom)} ${esc(s.nom)}</b> · ${esc(s.etablissement)}.</p><p><button type="button" class="btn" onclick="quitterOrdinateur()">Je quitte cet ordinateur</button></p><p class="sub">Sur un autre appareil, reprenez le même code, le même prénom, le même nom et le même établissement : vous retrouverez votre travail.</p>`;
  zf.innerHTML = '<p class="sub">Chargement de la fiche…</p>';
  try {
    const f = await rpc('fiche_lire', { p_jeton: s.jeton }); const d = f.donnees || {};
    zf.innerHTML = `<p>Fiche de <b>${esc(f.etablissement)}</b>. Si plusieurs personnes de l’établissement sont inscrites, elles remplissent la même fiche. Elle s’enregistre automatiquement.</p>` +
      FICHE.map(([titre, champs]) => `<fieldset><legend>${esc(titre)}</legend><div class="grille2">${champs.map(champFiche).join('')}</div></fieldset>`).join('') +
      `<p><button type="button" class="btn" id="f-enreg">Enregistrer la fiche</button> <span id="f-msg" class="msg" aria-live="polite"></span></p>`;
    zf.querySelectorAll('[data-f]').forEach(el => { if (d[el.dataset.f] != null) el.value = d[el.dataset.f] });
    const enreg = async () => {
      const o = {}; zf.querySelectorAll('[data-f]').forEach(el => { if (el.value !== '') o[el.dataset.f] = el.value });
      const m = document.getElementById('f-msg'); m.textContent = 'Enregistrement…';
      try { await rpc('fiche_ecrire', { p_jeton: s.jeton, p_donnees: o }); m.textContent = 'Fiche enregistrée.' } catch (e) { m.textContent = e.message }
    };
    document.getElementById('f-enreg').addEventListener('click', enreg);
    const auto = debounce(enreg, 1500);
    zf.querySelectorAll('[data-f]').forEach(el => el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', auto));
  } catch (e) { zf.innerHTML = `<p class="msg">${esc(e.message)}</p>` }
  try {
    const l = await rpc('participants_liste', { p_jeton: s.jeton }); const par = {};
    (l || []).forEach(p => { (par[p.etablissement] = par[p.etablissement] || []).push(p.prenom + ' ' + p.nom) });
    zp.innerHTML = `<p><b>${Object.keys(par).length}</b> établissement(s) et <b>${(l || []).length}</b> participant(s) inscrits.</p><ul class="presents">${Object.entries(par).map(([e, ps]) => `<li><b>${esc(e)}</b> — ${ps.map(esc).join(', ')}</li>`).join('')}</ul>`;
  } catch (e) { zp.innerHTML = `<p class="msg">${esc(e.message)}</p>` }
}

// ---------- Séquences : tables et réponses ----------
const ETAT = {}; // seq -> {groupe, enCours:Set}
function tablesMemo() { return lsGet(CLE_TABLES, {}) }
function tablesMemoSet(seq, id) { const m = tablesMemo(); if (id) m[seq] = id; else delete m[seq]; lsSet(CLE_TABLES, m) }
function verrouiller(sec, ok) { sec.querySelectorAll('[data-g]').forEach(el => verrouCh(el, !ok)); sec.classList.toggle('sans-table', !ok) }

async function barreTable(sec) {
  const seq = sec.dataset.seq, z = sec.querySelector('.table-bar'), s = session();
  if (!z) return;
  if (!s) { z.innerHTML = `<div class="bandeau-inscription"><p><b>Pour écrire dans cette séquence, inscrivez-vous d’abord</b> avec le code de session donné par le formateur. Vous retrouverez ensuite vos réponses sur toutes les pages.</p><a class="btn" href="etablissements.html#inscription">Je m’inscris</a></div>`; verrouiller(sec, false); return }
  z.innerHTML = '<p class="sub">Chargement des tables…</p>';
  let groupes;
  try { groupes = await rpc('groupes_sequence', { p_jeton: s.jeton, p_sequence: seq }) } catch (e) { z.innerHTML = `<p class="msg">${esc(e.message)}</p>`; return }
  const miens = (groupes || []).filter(g => g.membre);
  const g = miens.find(x => x.id === tablesMemo()[seq]) || miens[0];
  if (g) {
    tablesMemoSet(seq, g.id); ETAT[seq] = { groupe: g.id, enCours: new Set() };
    z.innerHTML = `<div class="table-ok"><p><b>Votre table : ${esc(g.nom)}</b> · ${g.membres.length} membre(s)</p><ul>${g.membres.map(m => `<li>${esc(m.prenom)} ${esc(m.nom)} · <i>${esc(m.etablissement)}</i></li>`).join('')}</ul>
      <p class="sub">Tout le monde à la table peut écrire ; les réponses des autres apparaissent toutes les quelques secondes. <button type="button" class="lien" data-act="changer">Changer de table</button> <span class="sync" aria-live="polite"></span></p></div>`;
    z.querySelector('[data-act=changer]').onclick = async () => { try { await rpc('groupe_quitter', { p_jeton: s.jeton, p_groupe: g.id }) } catch (e) { } tablesMemoSet(seq, null); delete ETAT[seq]; barreTable(sec) };
    verrouiller(sec, true); await chargerReponses(sec);
    return;
  }
  delete ETAT[seq]; verrouiller(sec, false);
  const autres = groupes || [];
  z.innerHTML = `<div class="table-choix"><p><b>Constituez votre table pour cette séquence</b> : 3 ou 4 établissements assis ensemble. Une personne crée la table et coche ses voisins ; les autres peuvent aussi la rejoindre.</p>
    ${autres.length ? `<p>Tables déjà créées pour cette séquence :</p><ul class="liste-tables">${autres.map(x => `<li><b>${esc(x.nom)}</b> — ${x.membres.map(m => esc(m.prenom + ' ' + m.nom + ' (' + m.etablissement + ')')).join(', ')} <button type="button" class="btn petit" data-rej="${x.id}">Rejoindre</button></li>`).join('')}</ul>` : ''}
    <details class="creer"${autres.length ? '' : ' open'}><summary>Créer une nouvelle table</summary><label>Nom de la table</label><input class="t-nom" placeholder="Par exemple : Table 3, ou Lisbonne">
    <p class="sub">Cochez les personnes assises avec vous :</p><input class="t-filtre" placeholder="Rechercher un nom ou un établissement" aria-label="Rechercher un participant"><div class="t-liste">Chargement…</div>
    <p><button type="button" class="btn" data-act="creer">Créer la table</button> <span class="msg" aria-live="polite"></span></p></details></div>`;
  z.querySelectorAll('[data-rej]').forEach(b => b.onclick = async () => { try { await rpc('groupe_rejoindre', { p_jeton: s.jeton, p_groupe: b.dataset.rej }); tablesMemoSet(seq, b.dataset.rej); barreTable(sec) } catch (e) { msgSec(z, e.message) } });
  try {
    const l = await rpc('participants_liste', { p_jeton: s.jeton });
    const tl = z.querySelector('.t-liste');
    tl.innerHTML = (l || []).filter(p => p.id !== s.id).map(p => `<label class="coche" data-txt="${esc((p.prenom + ' ' + p.nom + ' ' + p.etablissement).toLowerCase())}"><input type="checkbox" value="${p.id}"> ${esc(p.prenom)} ${esc(p.nom)} · <i>${esc(p.etablissement)}</i></label>`).join('') || '<p class="sub">Personne d’autre n’est encore inscrit.</p>';
    z.querySelector('.t-filtre').addEventListener('input', e => { const q = e.target.value.toLowerCase(); tl.querySelectorAll('.coche').forEach(c => c.style.display = c.dataset.txt.includes(q) ? '' : 'none') });
  } catch (e) { }
  z.querySelector('[data-act=creer]').onclick = async () => {
    const ids = [...z.querySelectorAll('.t-liste input:checked')].map(i => i.value);
    try { const r = await rpc('groupe_creer', { p_jeton: s.jeton, p_sequence: seq, p_nom: z.querySelector('.t-nom').value, p_membres: ids }); tablesMemoSet(seq, r.id); barreTable(sec) }
    catch (e) { msgSec(z, e.message) }
  };
}
function msgSec(z, t) { const m = z.querySelector('.msg'); if (m) m.textContent = t; else alert(t) }

async function chargerReponses(sec) {
  const seq = sec.dataset.seq, st = ETAT[seq], s = session(); if (!st || !s) return;
  let d;
  try { d = await rpc('reponses_lire', { p_jeton: s.jeton, p_groupe: st.groupe }) } catch (e) { const y = sec.querySelector('.sync'); if (y) y.textContent = e.message; return }
  const rep = d.reponses || {};
  sec.querySelectorAll('[data-g]').forEach(el => {
    if (document.activeElement === el || st.enCours.has(el.dataset.g)) return;
    const v = rep[el.dataset.g]; if (v != null && el.value !== v) el.value = v;
  });
  const noms = {}; (d.groupe.membres || []).forEach(m => noms[m.id] = m.prenom + ' ' + m.nom + ' (' + m.etablissement + ')');
  sec.querySelectorAll('.autres-st').forEach(z => {
    const par = {}; (d.perso || []).forEach(p => { if (p.participant !== s.id && p.valeur) (par[p.participant] = par[p.participant] || []).push(p) });
    const lab = k => { const el = sec.querySelector(`[data-p="${k}"]`); return el ? (el.dataset.lab || k) : k };
    z.innerHTML = Object.keys(par).length ? Object.entries(par).map(([pid, ps]) => `<div class="st-autre"><b>${esc(noms[pid] || 'Membre de la table')}</b>${ps.map(p => `<p><i>${esc(lab(p.cle))} :</i> ${esc(p.valeur)}</p>`).join('')}</div>`).join('') : '<p class="sub">Les stratégies des autres membres de la table apparaîtront ici.</p>';
  });
  sec.querySelectorAll('.matrice').forEach(calculMatrice);
}

function lierChampsGroupe(sec) {
  const seq = sec.dataset.seq;
  sec.querySelectorAll('[data-g]').forEach(el => {
    const envoyer = debounce(async () => {
      const st = ETAT[seq], s = session(); if (!st || !s) return;
      const y = sec.querySelector('.sync');
      try { await rpc('reponse_ecrire', { p_jeton: s.jeton, p_groupe: st.groupe, p_cle: el.dataset.g, p_valeur: el.value }); if (y) y.textContent = 'Enregistré.' }
      catch (e) { if (y) y.textContent = e.message }
      st.enCours.delete(el.dataset.g);
    }, 700);
    el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => {
      const st = ETAT[seq]; if (st) st.enCours.add(el.dataset.g);
      const y = sec.querySelector('.sync'); if (y) y.textContent = 'Enregistrement…';
      if (el.closest('.matrice')) calculMatrice(el.closest('.matrice'));
      envoyer();
    });
  });
}

async function lierChampsPerso() {
  const els = document.querySelectorAll('[data-p]'); if (!els.length) return;
  const s = session();
  if (!s) { els.forEach(el => verrouCh(el, true)); return }
  let perso = {};
  try { perso = await rpc('perso_lire', { p_jeton: s.jeton }) || {} } catch (e) { }
  els.forEach(el => {
    if (perso[el.dataset.p] != null) el.value = perso[el.dataset.p];
    const envoyer = debounce(async () => {
      const box = el.closest('.etape, section'); const m = box && box.querySelector('.sync-p');
      try { await rpc('perso_ecrire', { p_jeton: s.jeton, p_cle: el.dataset.p, p_valeur: el.value }); if (m) m.textContent = 'Enregistré.' } catch (e) { if (m) m.textContent = e.message }
    }, 700);
    el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', envoyer);
  });
}

function calculMatrice(t) {
  let best = -1, bi = null;
  const poids = [...t.querySelectorAll('tr:first-child select')].map(s => s.value === '' ? 1 : +s.value);
  t.querySelectorAll('tr[data-i]').forEach(tr => {
    let s = 0, n = 0;
    tr.querySelectorAll('td select').forEach((sel, j) => { const v = +sel.value || 0; if (v) { s += v * (poids[j] ?? 1); n++ } });
    const c = tr.querySelector('.score'); c.textContent = n ? s : '–'; tr.classList.remove('meilleur');
    if (n && s > best) { best = s; bi = tr }
  });
  if (bi) bi.classList.add('meilleur');
}

function initSequences() {
  const secs = document.querySelectorAll('.sequence[data-seq]'); if (!secs.length) return;
  secs.forEach(sec => { verrouiller(sec, false); lierChampsGroupe(sec); barreTable(sec); sec.querySelectorAll('.matrice').forEach(calculMatrice) });
  setInterval(() => { if (document.hidden) return; secs.forEach(sec => { if (ETAT[sec.dataset.seq]) chargerReponses(sec) }) }, 8000);
}

// ---------- Feuille de route (synthèse) ----------
async function pageSynthese() {
  const z = document.getElementById('synthese-zone'); if (!z) return;
  const s = session();
  if (!s) { z.innerHTML = '<p>Inscrivez-vous d’abord sur la page <a href="etablissements.html#inscription">Présentation</a> : votre document se remplira au fil des séquences.</p>'; return }
  z.innerHTML = '<p class="sub">Chargement…</p>';
  let d; try { d = await rpc('synthese', { p_jeton: s.jeton }) } catch (e) { z.innerHTML = `<p class="msg">${esc(e.message)}</p>`; return }
  const S = typeof SEQUENCES !== 'undefined' ? SEQUENCES : {};
  const p = d.perso || {}, f = (d.fiche && d.fiche.donnees) || {};
  const vide = '<span class="vide">—</span>', txt = v => v ? esc(v).replace(/\n/g, '<br>') : vide;
  let h = `<section class="synth" id="synth-portrait"><h2>${esc(d.moi.prenom)} ${esc(d.moi.nom)} · ${esc(d.moi.etablissement)}</h2><h3>Fiche d’identité de l’établissement</h3><dl class="dl2">` +
    (FICHE.flatMap(([, ch]) => ch).filter(([k]) => f[k]).map(([k, l]) => `<dt>${esc(l)}</dt><dd>${txt(f[k])}</dd>`).join('') || `<dt>Fiche</dt><dd>${vide}</dd>`) + `</dl><p class="sub no-print"><a href="etablissements.html#fiche">Compléter la fiche</a></p></section>`;
  const parSeq = {}; (d.groupes || []).forEach(x => (parSeq[x.groupe.sequence] = parSeq[x.groupe.sequence] || []).push(x));
  Object.entries(S).forEach(([seq, m]) => {
    const gs = parSeq[seq] || [];
    h += `<section class="synth${seq === 'FR' ? ' feuille' : ''}" id="synth-${seq}"><h2>${esc(m.titre)}</h2><p class="sub">${esc(m.jour)} · ${esc(m.production)}</p>`;
    gs.forEach(x => {
      const r = x.reponses || {};
      h += `<h3>Travail de la table « ${esc(x.groupe.nom)} »</h3><p class="sub">${x.groupe.membres.map(mm => esc(mm.prenom + ' ' + mm.nom + ' · ' + mm.etablissement)).join(' ; ')}</p><dl class="dl2">` +
        Object.entries(m.champs || {}).filter(([k]) => r[k]).map(([k, l]) => `<dt>${esc(l)}</dt><dd>${txt(r[k])}</dd>`).join('') + '</dl>';
      const comp = (m.solutions || []).map((sol, i) => { const vals = (m.criteres || []).map((c, j) => +r[`${seq}.mx.${i}.${j}`] || 0); const tot = vals.reduce((a, b) => a + b, 0); return vals.some(Boolean) ? `<li>${esc(sol)} : ${tot} point${tot > 1 ? 's' : ''} (sans pondération)</li>` : '' }).join('');
      if (comp) h += `<p><i>Comparaison des solutions :</i></p><ul>${comp}</ul>`;
    });
    if (!gs.length && seq !== 'FR') h += '<p class="vide">Pas encore de table pour cette séquence.</p>';
    h += `<h3>${seq === 'FR' ? 'Ma feuille de route' : 'Ma stratégie pour mon établissement'}</h3><dl class="dl2">${Object.entries(m.perso || {}).map(([k, l]) => `<dt>${esc(l)}</dt><dd>${txt(p[k])}</dd>`).join('')}</dl></section>`;
  });
  const L = typeof LIBELLES_PERSO !== 'undefined' ? LIBELLES_PERSO : {};
  const ex = Object.keys(L).filter(k => p[k]);
  if (ex.length) h += `<section class="synth" id="synth-bilans"><h2>Auto-positionnement et bilans</h2><p class="sub">Notes de 1 (pas du tout) à 4 (tout à fait).</p><dl class="dl2">${ex.map(k => `<dt>${esc(L[k])}</dt><dd>${txt(p[k])}</dd>`).join('')}</dl></section>`;
  z.innerHTML = h;
  const info = document.getElementById('synthese-info'); if (info) info.textContent = 'Document mis à jour à ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) + '.';
}

// ---------- Étapes en onglets ----------
function initOnglets() {
  document.querySelectorAll('.sequence').forEach(sec => {
    const et = [...sec.querySelectorAll(':scope > .etape')]; if (et.length < 2) return;
    let nav = sec.querySelector(':scope > .etapes-nav');
    if (!nav) { nav = document.createElement('nav'); nav.className = 'etapes-nav'; nav.setAttribute('aria-label', 'Étapes'); nav.innerHTML = et.map((e, i) => `<a href="#${e.id}"><b>${i + 1}</b><span>${esc(e.querySelector('.etape-t').textContent.replace(/^\d+\s*/, ''))}</span></a>`).join(''); et[0].before(nav) }
    sec.classList.add('onglets'); nav.style.setProperty('--n', et.length);
    const liens = [...nav.querySelectorAll('a')];
    const suiv = document.querySelector('.pager .next');
    et.forEach((e, i) => {
      const pied = document.createElement('div'); pied.className = 'etape-pied no-print';
      const pv = i > 0 ? `<a class="btn secondaire" href="#${et[i - 1].id}">← Étape ${i}</a>` : '<span></span>';
      const nx = i < et.length - 1 ? `<a class="btn" href="#${et[i + 1].id}">Étape suivante : ${esc(liens[i + 1].querySelector('span').textContent)} →</a>` : (suiv ? `<a class="btn" href="${suiv.getAttribute('href')}">Terminé · ${esc(suiv.querySelector('b').textContent)} →</a>` : '');
      pied.innerHTML = pv + nx; e.appendChild(pied);
    });
    const montrer = (i, defiler) => {
      et.forEach((e, j) => e.classList.toggle('actif', j === i));
      liens.forEach((a, j) => { a.classList.toggle('actif', j === i); a.classList.toggle('fait', j < i); if (j === i) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current') });
      if (defiler) nav.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    sec.addEventListener('click', ev => {
      const a = ev.target.closest('a[href^="#"]'); if (!a) return;
      const i = et.findIndex(e => '#' + e.id === a.getAttribute('href')); if (i < 0) return;
      ev.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); montrer(i, true);
    });
    const depuisHash = () => { const i = et.findIndex(e => '#' + e.id === location.hash); if (i >= 0) montrer(i, true) };
    window.addEventListener('hashchange', depuisHash);
    const i0 = et.findIndex(e => '#' + e.id === location.hash); montrer(i0 >= 0 ? i0 : 0, false);
  });
}

function initParcours() { initOnglets(); bandeauIdentite(); pagePresentation(); initSequences(); lierChampsPerso(); pageSynthese() }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initParcours); else initParcours();
