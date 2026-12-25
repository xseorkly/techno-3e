// Espace d'administration des formateurs : lecture complète des données (RLS : réservé aux administrateurs)
const ADM = 'c22-admin';
function admJeton() { try { return JSON.parse(sessionStorage.getItem(ADM)) } catch (e) { return null } }
function admSet(v) { try { v ? sessionStorage.setItem(ADM, JSON.stringify(v)) : sessionStorage.removeItem(ADM) } catch (e) { } }

async function api(path, opt = {}) {
  const t = admJeton();
  const h = Object.assign({ apikey: SB.key, 'Content-Type': 'application/json' }, t ? { Authorization: 'Bearer ' + t.access_token } : {}, opt.headers || {});
  let r; try { r = await fetch(SB.url + path, Object.assign({}, opt, { headers: h })) } catch (e) { throw new Error('Connexion au serveur impossible.') }
  const x = await r.text(); let d = null; try { d = x ? JSON.parse(x) : null } catch (e) { }
  if (r.status === 401) { admSet(null); throw new Error('Session expirée : reconnectez-vous.') }
  if (!r.ok) throw new Error((d && (d.msg || d.message || d.error_description)) || ('Erreur ' + r.status));
  return d;
}
const lire = t => api('/rest/v1/' + t);
const ERR_ADM = { email_invalide: 'Adresse électronique incorrecte.', mdp_court: 'Le mot de passe doit faire 12 caractères au moins.', pas_soi_meme: 'Vous ne pouvez pas retirer votre propre accès.', non_autorise: 'Action réservée aux formateurs.' };
const rpcAdm = async (fn, args) => { try { return await api('/rest/v1/rpc/' + fn, { method: 'POST', body: JSON.stringify(args || {}) }) } catch (e) { throw new Error(ERR_ADM[e.message] || e.message) } };
function mdpProvisoire() { const c = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'; const a = new Uint32Array(14); crypto.getRandomValues(a); return 'Cyb-' + [...a].map(x => c[x % c.length]).join('') }

function admConnexion(z) {
  z.innerHTML = `<form id="a-login" class="grille2" autocomplete="on"><div><label for="a-mail">Adresse électronique</label><input id="a-mail" type="email" required autocomplete="username"></div>
  <div><label for="a-mdp">Mot de passe</label><input id="a-mdp" type="password" required autocomplete="current-password"></div>
  <div><button class="btn" type="submit">Se connecter</button></div><p id="a-msg" class="msg" aria-live="polite"></p></form>`;
  document.getElementById('a-login').onsubmit = async ev => {
    ev.preventDefault(); const m = document.getElementById('a-msg'); m.textContent = 'Connexion…';
    try {
      const d = await api('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email: document.getElementById('a-mail').value, password: document.getElementById('a-mdp').value }) });
      admSet({ access_token: d.access_token, email: d.user && d.user.email }); adminInit();
    } catch (e) { m.textContent = /invalid/i.test(e.message) ? 'Adresse ou mot de passe incorrect.' : e.message }
  };
}

function admCsv(nom, lignes) {
  if (!lignes.length) return alert('Rien à exporter.');
  const cols = [...new Set(lignes.flatMap(o => Object.keys(o)))];
  const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const txt = '\ufeff' + [cols.map(q).join(';'), ...lignes.map(o => cols.map(c => q(o[c])).join(';'))].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' })); a.download = nom; a.click();
}

// Document imprimable (enregistrer en PDF depuis la fenêtre d'impression)
function admPdf(titre, corps) {
  const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; document.body.appendChild(f);
  const d = f.contentDocument;
  d.open(); d.write(`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${esc(titre)}</title><style>
  body{font:11pt/1.5 Arial,Helvetica,sans-serif;color:#111;margin:0}h1{font:400 22pt Georgia,serif;margin:0 0 4px}h2{font:400 16pt Georgia,serif;border-bottom:2px solid #0A7D66;padding-bottom:3px;margin:22px 0 8px;break-after:avoid}
  h3{font-size:12pt;margin:14px 0 4px;break-after:avoid}.meta{color:#555;font-size:9.5pt;margin:0 0 6px}dl{margin:0}dt{font-weight:700;margin-top:7px}dd{margin:2px 0 0 0;white-space:pre-wrap}
  .auteur{color:#0A7D66;font-size:8.5pt}table{border-collapse:collapse;width:100%;font-size:9.5pt;margin:6px 0}th,td{border:1px solid #bbb;padding:4px 6px;text-align:left;vertical-align:top}th{background:#eef5f2}
  .bloc{break-inside:avoid;border:1px solid #ddd;padding:8px 12px;margin:8px 0}.saut{break-before:page}.entete{border-bottom:3px solid #0F1E2E;padding-bottom:8px;margin-bottom:12px}
  @page{margin:16mm 14mm}</style></head><body><div class="entete"><h1>${esc(titre)}</h1><p class="meta">Formation cybersécurité des responsables informatiques · Réseau AEFE · document édité le ${new Date().toLocaleString('fr-FR')} · usage interne des formateurs</p></div>${corps}</body></html>`);
  d.close();
  setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 60000) }, 300);
}

const n = v => +v || 0;
function compte(arr) { const c = {}; arr.filter(Boolean).forEach(v => c[v] = (c[v] || 0) + 1); return Object.entries(c).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${esc(k)} : <b>${v}</b>`).join(' · ') || '—' }
const LAB = k => { for (const m of Object.values(SEQUENCES)) { if (m.champs[k]) return m.champs[k]; if (m.perso[k]) return m.perso[k] } return (typeof LIBELLES_PERSO !== 'undefined' && LIBELLES_PERSO[k]) || k };
const quand = d => d ? new Date(d).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
const txt = v => esc(v || '').replace(/\n/g, '<br>');

async function adminInit() {
  const z = document.getElementById('admin-zone'); if (!z) return;
  const t = admJeton(); if (!t) return admConnexion(z);
  z.innerHTML = '<p class="sub">Chargement des données…</p>';
  let P, F, G, GM, R, PE, RG, FO;
  try { [P, F, G, GM, R, PE, RG, FO] = await Promise.all(['participants?select=*&order=etablissement,nom', 'fiches?select=*&order=etablissement', 'groupes?select=*&order=sequence,cree_le', 'groupe_membres?select=*', 'reponses?select=*', 'perso?select=*', 'reglages?select=*'].map(lire).concat([rpcAdm('admin_formateurs')])) }
  catch (e) { z.innerHTML = `<p class="msg">${esc(e.message)}</p>`; if (!admJeton()) setTimeout(adminInit, 1200); return }
  const pid = {}; P.forEach(p => pid[p.id] = p);
  const nomP = id => pid[id] ? `${pid[id].prenom} ${pid[id].nom} (${pid[id].etablissement})` : 'participant supprimé';
  const code = (RG.find(r => r.cle === 'code_session') || {}).valeur || '';
  const fd = F.map(f => f.donnees || {});
  const sum = k => fd.reduce((a, d) => a + n(d[k]), 0);
  const champs = FICHE.flatMap(([, c]) => c);
  const membres = gid => GM.filter(x => x.groupe_id === gid).map(x => nomP(x.participant_id));
  const repG = gid => { const o = {}; R.filter(r => r.groupe_id === gid).forEach(r => o[r.cle] = r); return o };

  // --- morceaux de documents réutilisés à l'écran et en PDF ---
  const htmlFiche = f => { const d = f.donnees || {}; const ins = P.filter(p => p.etab_cle === f.etab_cle).map(p => p.prenom + ' ' + p.nom).join(', '); return `<div class="bloc"><h3>${esc(f.etablissement)}</h3><p class="meta">Inscrits : ${esc(ins || '—')}</p><dl>${champs.filter(([k]) => d[k]).map(([k, l]) => `<dt>${esc(l)}</dt><dd>${txt(d[k])}</dd>`).join('') || '<dd>Fiche non remplie.</dd>'}</dl></div>` };
  const htmlTable = (seq, m, g) => {
    const rep = repG(g.id);
    const comp = (m.solutions || []).map((s, i) => { const v = m.criteres.map((c, j) => n(rep[`${seq}.mx.${i}.${j}`] && rep[`${seq}.mx.${i}.${j}`].valeur)); return v.some(Boolean) ? `<tr><td>${esc(s)}</td>${v.map(x => `<td>${x || ''}</td>`).join('')}<td><b>${v.reduce((a, b) => a + b, 0)}</b></td></tr>` : '' }).join('');
    return `<div class="bloc"><h3>Table « ${esc(g.nom)} »</h3><p class="meta">${membres(g.id).map(esc).join(' ; ')}</p><dl>${Object.entries(m.champs).filter(([k]) => rep[k] && rep[k].valeur).map(([k, l]) => `<dt>${esc(l)}</dt><dd>${txt(rep[k].valeur)}<br><span class="auteur">Dernière modification : ${esc(nomP(rep[k].maj_par))} · ${quand(rep[k].maj_le)}</span></dd>`).join('') || '<dd>Aucune réponse.</dd>'}</dl>${comp ? `<table><tr><th>Solution</th>${m.criteres.map(c => `<th>${esc(c)}</th>`).join('')}<th>Total</th></tr>${comp}</table>` : ''}
      ${membres(g.id).length ? '' : ''}${(() => { const ids = GM.filter(x => x.groupe_id === g.id).map(x => x.participant_id); const st = PE.filter(x => ids.includes(x.participant_id) && x.cle.startsWith(seq + '.') && x.valeur); return st.length ? '<h3>Stratégies individuelles des membres</h3><dl>' + ids.map(i => { const l = st.filter(x => x.participant_id === i); return l.length ? `<dt>${esc(nomP(i))}</dt><dd>${l.map(x => `<i>${esc(LAB(x.cle))} :</i> ${txt(x.valeur)}`).join('<br>')}</dd>` : '' }).join('') + '</dl>' : '' })()}</div>`;
  };
  const htmlVue = (seq, m) => {
    const gs = G.filter(g => g.sequence === seq); if (!gs.length) return '<p class="meta">Aucune table.</p>';
    let h = Object.entries(m.champs).map(([k, l]) => { const lignes = gs.map(g => { const r = repG(g.id)[k]; return r && r.valeur ? `<tr><td><b>${esc(g.nom)}</b></td><td>${txt(r.valeur)}</td></tr>` : '' }).join(''); return lignes ? `<h3>${esc(l)}</h3><table>${lignes}</table>` : '' }).join('');
    const moy = (m.solutions || []).map((s, i) => { const vals = m.criteres.map((c, j) => { const v = gs.map(g => n((repG(g.id)[`${seq}.mx.${i}.${j}`] || {}).valeur)).filter(Boolean); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0 }); return vals.some(Boolean) ? `<tr><td>${esc(s)}</td>${vals.map(v => `<td>${v ? v.toFixed(1) : ''}</td>`).join('')}<td><b>${vals.reduce((a, b) => a + b, 0).toFixed(1)}</b></td></tr>` : '' }).join('');
    if (moy) h += `<h3>Comparaison des solutions : moyenne des tables (de 1 à 3)</h3><table><tr><th>Solution</th>${m.criteres.map(c => `<th>${esc(c)}</th>`).join('')}<th>Total</th></tr>${moy}</table>`;
    return h || '<p class="meta">Pas encore de réponse.</p>';
  };
  const htmlPerso = p => { const ps = PE.filter(x => x.participant_id === p.id && x.valeur).sort((a, b) => a.cle.localeCompare(b.cle)); return `<div class="bloc"><h3>${esc(nomP(p.id))}</h3><dl>${ps.map(x => `<dt>${esc(LAB(x.cle))}</dt><dd>${txt(x.valeur)} <span class="auteur">· ${quand(x.maj_le)}</span></dd>`).join('') || '<dd>Aucune réponse.</dd>'}</dl></div>` };
  const docSeq = (seq, m) => `<h2>${esc(m.titre)}</h2><p class="meta">${esc(m.jour)} · ${esc(m.production)}</p><h3>Vue d’ensemble, question par question</h3>${htmlVue(seq, m)}<h2>Le détail table par table</h2>${G.filter(g => g.sequence === seq).map(g => htmlTable(seq, m, g)).join('') || '<p class="meta">Aucune table.</p>'}`;

  const nav = `<nav class="etapes-nav admin-nav" style="--n:7"><a href="#a-bord"><b>1</b><span>Tableau de bord</span></a><a href="#a-fiches"><b>2</b><span>Fiches</span></a><a href="#a-part"><b>3</b><span>Participants</span></a><a href="#a-tables"><b>4</b><span>Séquences et tables</span></a><a href="#a-perso"><b>5</b><span>Feuilles de route</span></a><a href="#a-pdf"><b>6</b><span>Exports et PDF</span></a><a href="#a-regl"><b>7</b><span>Formateurs, réglages, effacement</span></a></nav>`;
  let h = `<p class="ok">Connecté : <b>${esc(((FO || []).find(f => f.email === (t.email || '').toLowerCase()) || {}).nom || t.email || '')}</b> · <button class="lien" type="button" id="a-out">Se déconnecter</button> · <button class="lien" type="button" id="a-maj">Actualiser</button> · <a href="#a-formateurs">Gérer les formateurs</a></p>` +
    (code ? '' : '<div class="bandeau-inscription"><p><b>Session fermée :</b> aucun stagiaire ne peut s’inscrire. Pour une nouvelle formation, choisissez un nouveau code dans les réglages.</p></div>') + nav;
  // 1. Tableau de bord
  h += `<section class="synth" id="a-bord"><h2>Tableau de bord</h2><div class="kpis">
    <div><b>${P.length}</b><span>participants</span></div><div><b>${F.length}</b><span>établissements</span></div><div><b>${G.length}</b><span>tables créées</span></div>
    <div><b>${sum('eleves')}</b><span>élèves</span></div><div><b>${sum('postes') + sum('portables')}</b><span>ordinateurs</span></div><div><b>${sum('tablettes') + sum('chromebooks')}</b><span>tablettes et Chromebook</span></div><div><b>${sum('serveurs')}</b><span>serveurs physiques</span></div></div>
    <dl class="dl2"><dt>Profils</dt><dd>${compte(fd.map(d => d.profil))}</dd><dt>Comptes</dt><dd>${compte(fd.map(d => d.comptes))}</dd><dt>Double vérification</dt><dd>${compte(fd.map(d => d.mfa))}</dd>
    <dt>Wi-Fi</dt><dd>${compte(fd.map(d => d.wifi))}</dd><dt>Gestion du parc</dt><dd>${compte(fd.map(d => d.gestion_parc))}</dd><dt>Dernier essai de restauration</dt><dd>${compte(fd.map(d => d.test_restauration))}</dd><dt>Budget</dt><dd>${compte(fd.map(d => d.budget))}</dd>
    <dt>Auto-positionnement (moyenne sur 4)</dt><dd>${(() => { const moy = p => { const v = PE.filter(x => x.cle.startsWith('auto.' + p + '.') && n(x.valeur)); return v.length ? (v.reduce((a, x) => a + n(x.valeur), 0) / v.length).toFixed(2) : '—' }; return `avant : <b>${moy('avant')}</b> · après : <b>${moy('apres')}</b> · à trois mois : <b>${moy('m3')}</b>` })()}</dd></dl></section>`;
  // 2. Fiches
  const cols = ['pays', 'profil', 'eleves', 'postes', 'portables', 'tablettes', 'serveurs', 'comptes', 'mfa', 'test_restauration'];
  h += `<section class="synth" id="a-fiches"><h2>Fiches d’identité des établissements</h2><p><button class="btn" type="button" id="x-fiches">Tableur (CSV)</button> <button class="btn secondaire" type="button" id="p-fiches">Toutes les fiches en PDF</button></p><div class="tablewrap"><table class="admin-t"><thead><tr><th>Établissement</th>${cols.map(k => `<th>${esc((champs.find(c => c[0] === k) || [k, k])[1])}</th>`).join('')}<th>Inscrits</th></tr></thead><tbody>` +
    F.map(f => { const d = f.donnees || {}; return `<tr><th scope="row"><details><summary>${esc(f.etablissement)}</summary><dl class="dl2">${champs.filter(([k]) => d[k]).map(([k, l]) => `<dt>${esc(l)}</dt><dd>${esc(d[k])}</dd>`).join('')}</dl></details></th>${cols.map(k => `<td>${esc(d[k] || '')}</td>`).join('')}<td>${P.filter(p => p.etab_cle === f.etab_cle).length}</td></tr>` }).join('') + '</tbody></table></div></section>';
  // 3. Participants
  h += `<section class="synth" id="a-part"><h2>Participants</h2><p><button class="btn" type="button" id="x-part">Tableur (CSV)</button></p><div class="tablewrap"><table class="admin-t"><thead><tr><th>Nom</th><th>Prénom</th><th>Établissement</th><th>Inscription</th><th>Tables</th><th></th></tr></thead><tbody>` +
    P.map(p => `<tr><td>${esc(p.nom)}</td><td>${esc(p.prenom)}</td><td>${esc(p.etablissement)}</td><td>${quand(p.cree_le)}</td><td>${GM.filter(m => m.participant_id === p.id).map(m => { const g = G.find(x => x.id === m.groupe_id); return g ? esc(g.sequence + ' · ' + g.nom) : '' }).join(', ')}</td><td><button class="lien" type="button" data-supp-p="${p.id}">Supprimer</button></td></tr>`).join('') + '</tbody></table></div></section>';
  // 4. Séquences et tables
  h += `<section class="synth" id="a-tables"><h2>Séquences et tables</h2><p>Pour chaque séquence : une <b>vue d’ensemble</b> qui rassemble, question par question, les réponses de toutes les tables (et la moyenne des comparaisons), puis le <b>détail</b> de chaque table avec ses membres. Sous chaque réponse figure la dernière personne qui l’a modifiée.</p><p><button class="btn" type="button" id="x-rep">Toutes les réponses des tables (CSV)</button></p>`;
  Object.entries(SEQUENCES).forEach(([seq, m]) => {
    const gs = G.filter(g => g.sequence === seq);
    h += `<details class="focus-pli adm-seq"><summary>${esc(m.titre)} · ${gs.length} table(s)</summary><p><button class="btn secondaire petit" type="button" data-pdf-seq="${seq}">Cette séquence en PDF</button></p><div class="adm-doc">${docSeq(seq, m)}</div>` +
      (gs.length ? `<p class="sub">Supprimer une table : ${gs.map(g => `<button class="lien" type="button" data-supp-g="${g.id}">${esc(g.nom)}</button>`).join(' · ')}</p>` : '') + '</details>';
  });
  h += '</section>';
  // 5. Feuilles de route
  h += `<section class="synth" id="a-perso"><h2>Stratégies et feuilles de route individuelles</h2><p><button class="btn" type="button" id="x-perso">Tableur (CSV)</button> <button class="btn secondaire" type="button" id="p-perso">Toutes les feuilles de route en PDF</button></p>` +
    P.map(p => { const k = PE.filter(x => x.participant_id === p.id && x.valeur).length; return `<details class="focus-pli"><summary>${esc(nomP(p.id))} · ${k} réponse(s)</summary><p><button class="btn secondaire petit" type="button" data-pdf-p="${p.id}">En PDF</button></p><div class="adm-doc">${htmlPerso(p)}</div></details>` }).join('') + '</section>';
  // 6. Exports
  h += `<section class="synth" id="a-pdf"><h2>Exports et PDF</h2><p>Le PDF s’obtient par la fenêtre d’impression : choisissez « Enregistrer au format PDF ». Le tableur (CSV) s’ouvre dans Excel ou LibreOffice Calc pour trier, filtrer et faire des graphiques.</p>
    <p><button class="btn" type="button" id="p-tout">Dossier complet de la formation (PDF)</button> <button class="btn secondaire" type="button" id="x-tout">Toutes les données (4 fichiers CSV)</button></p>
    <p class="sub">Le dossier complet contient le tableau de bord, les fiches des établissements, chaque séquence (vue d’ensemble et détail des tables) et toutes les feuilles de route.</p></section>`;
  // 7. Réglages et effacement
  h += `<section class="synth" id="a-regl"><h2>Formateurs, réglages et effacement</h2>
    <div class="grille2"><div><label for="r-code">Code de session${code ? '' : ' (session fermée)'}</label><input id="r-code" value="${esc(code)}" placeholder="Nouveau code, par exemple ROME2028"><p><button class="btn" type="button" id="r-code-ok">Enregistrer le code</button> <span class="msg" id="r-code-msg"></span></p></div>
    <div><label for="r-mdp">Nouveau mot de passe administrateur (12 caractères au moins)</label><input id="r-mdp" type="password" autocomplete="new-password"><p><button class="btn" type="button" id="r-mdp-ok">Changer le mot de passe</button> <span class="msg" id="r-mdp-msg"></span></p></div></div>
    <div class="formateurs-zone" id="a-formateurs"><h3>Formateurs ayant accès à l’administration</h3>
    <div class="tablewrap"><table class="admin-t"><thead><tr><th>Nom</th><th>Adresse de connexion</th><th>Dernière connexion</th><th></th></tr></thead><tbody>${(FO || []).map(f => `<tr><td>${esc(f.nom || '')}</td><td>${esc(f.email)}</td><td>${f.derniere_connexion ? quand(f.derniere_connexion) : 'jamais connecté'}</td><td>${f.email === (t.email || '').toLowerCase() ? '<span class="sub">vous</span>' : `<button class="lien" type="button" data-mdp-f="${esc(f.email)}">nouveau mot de passe</button> · <button class="lien" type="button" data-retirer-f="${esc(f.email)}">retirer l’accès</button>`}</td></tr>`).join('')}</tbody></table></div>
    <h4>Ajouter un formateur</h4><div class="grille2"><div><label for="f-nom-n">Prénom et nom</label><input id="f-nom-n" placeholder="Par exemple : David PICOULEAU"></div><div><label for="f-mail-n">Adresse électronique (servira d’identifiant)</label><input id="f-mail-n" type="email" placeholder="prenom.nom@aefe.fr"></div>
    <div><label for="f-mdp-n">Mot de passe provisoire (12 caractères au moins)</label><input id="f-mdp-n" autocomplete="off"><button class="lien" type="button" id="f-gen">Générer un mot de passe</button></div><div><p style="margin-top:34px"><button class="btn" type="button" id="f-ajout">Ajouter ce formateur</button></p></div></div>
    <p class="msg" id="f-msg" aria-live="polite"></p>
    <p class="sub">Transmettez l’adresse et le mot de passe provisoire au formateur par un canal sûr (de vive voix, ou en deux messages séparés). À sa première connexion, il le remplace par son propre mot de passe dans cette section, avec « Changer le mot de passe ». Tous les formateurs ont les mêmes droits, y compris l’effacement.</p></div>
    <div class="zone-danger"><h3>Fin de formation : tout effacer</h3><p>Ce bouton supprime <b>définitivement</b>, sur le serveur :</p><ul><li>les noms, prénoms et établissements des ${P.length} participant(s) ;</li><li>les ${F.length} fiche(s) d’identité des établissements ;</li><li>les ${G.length} table(s) et leurs ${R.length} réponse(s) ;</li><li>les ${PE.length} réponse(s) individuelles (stratégies, feuilles de route, auto-positionnement, avis) ;</li><li>et il <b>ferme la session</b> : le code ne fonctionne plus, plus personne ne peut s’inscrire.</li></ul>
    <p>Votre compte administrateur est conservé, pour une prochaine formation. <b>Exportez d’abord</b> ce dont vous avez besoin (PDF ou tableur) : rien ne pourra être récupéré.</p>
    <p><button class="btn danger" type="button" id="r-purge">Tout effacer et fermer la session</button> <span class="msg" id="r-purge-msg" aria-live="polite"></span></p></div></section>`;
  z.innerHTML = h;
  const $ = id => document.getElementById(id);
  $('a-out').onclick = () => { admSet(null); adminInit() }; $('a-maj').onclick = adminInit;
  const lignesFiches = () => F.map(f => Object.assign({ etablissement: f.etablissement }, Object.fromEntries(champs.map(([k, l]) => [l, (f.donnees || {})[k] || '']))));
  const lignesPart = () => P.map(p => ({ nom: p.nom, prenom: p.prenom, etablissement: p.etablissement, inscription: p.cree_le }));
  const lignesRep = () => R.map(r => { const g = G.find(x => x.id === r.groupe_id) || {}; return { sequence: g.sequence, table: g.nom, membres: membres(r.groupe_id).join(' ; '), question: LAB(r.cle), cle: r.cle, reponse: r.valeur, modifie_par: nomP(r.maj_par), modifie_le: r.maj_le } });
  const lignesPerso = () => PE.map(x => ({ participant: nomP(x.participant_id), question: LAB(x.cle), cle: x.cle, reponse: x.valeur, modifie_le: x.maj_le }));
  $('x-fiches').onclick = () => admCsv('fiches-etablissements.csv', lignesFiches());
  $('x-part').onclick = () => admCsv('participants.csv', lignesPart());
  $('x-rep').onclick = () => admCsv('reponses-tables.csv', lignesRep());
  $('x-perso').onclick = () => admCsv('reponses-individuelles.csv', lignesPerso());
  $('x-tout').onclick = () => { admCsv('fiches-etablissements.csv', lignesFiches()); setTimeout(() => admCsv('participants.csv', lignesPart()), 400); setTimeout(() => admCsv('reponses-tables.csv', lignesRep()), 800); setTimeout(() => admCsv('reponses-individuelles.csv', lignesPerso()), 1200) };
  $('p-fiches').onclick = () => admPdf('Fiches d’identité des établissements', F.map(htmlFiche).join(''));
  $('p-perso').onclick = () => admPdf('Stratégies et feuilles de route individuelles', P.map(htmlPerso).join(''));
  z.querySelectorAll('[data-pdf-seq]').forEach(b => b.onclick = () => { const m = SEQUENCES[b.dataset.pdfSeq]; admPdf(m.titre, docSeq(b.dataset.pdfSeq, m)) });
  z.querySelectorAll('[data-pdf-p]').forEach(b => b.onclick = () => { const p = pid[b.dataset.pdfP]; admPdf('Feuille de route · ' + p.prenom + ' ' + p.nom, htmlPerso(p)) });
  $('p-tout').onclick = () => admPdf('Dossier complet de la formation', `<h2>Tableau de bord</h2><table><tr>${[[P.length, 'participants'], [F.length, 'établissements'], [G.length, 'tables'], [sum('eleves'), 'élèves'], [sum('postes') + sum('portables'), 'ordinateurs'], [sum('tablettes') + sum('chromebooks'), 'tablettes et Chromebook'], [sum('serveurs'), 'serveurs']].map(([v, l]) => `<td><b>${v}</b><br>${l}</td>`).join('')}</tr></table>${$('a-bord').querySelector('dl').outerHTML}` +
    `<h2 class="saut">Fiches des établissements</h2>${F.map(htmlFiche).join('')}` + Object.entries(SEQUENCES).map(([s, m]) => `<div class="saut">${docSeq(s, m)}</div>`).join('') + `<h2 class="saut">Feuilles de route individuelles</h2>${P.map(htmlPerso).join('')}`);
  $('r-code-ok').onclick = async () => { const v = $('r-code').value.trim(); if (!v) return; try { await api('/rest/v1/reglages?cle=eq.code_session', { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ valeur: v }) }); $('r-code-msg').textContent = 'Code enregistré : la session est ouverte.'; if (!code) setTimeout(adminInit, 800) } catch (e) { $('r-code-msg').textContent = e.message } };
  $('r-mdp-ok').onclick = async () => { const v = $('r-mdp').value; if (v.length < 12) return $('r-mdp-msg').textContent = '12 caractères au moins.'; try { await api('/auth/v1/user', { method: 'PUT', body: JSON.stringify({ password: v }) }); $('r-mdp-msg').textContent = 'Mot de passe changé.'; $('r-mdp').value = '' } catch (e) { $('r-mdp-msg').textContent = e.message } };
  $('r-purge').onclick = async () => {
    if (!confirm('Tout effacer et fermer la session ? Participants, fiches, tables et réponses seront supprimés définitivement. Avez-vous exporté ce dont vous avez besoin ?')) return;
    if ((prompt('Pour confirmer, tapez SUPPRIMER en majuscules') || '').trim() !== 'SUPPRIMER') { $('r-purge-msg').textContent = 'Effacement annulé.'; return }
    try {
      const r = await api('/rest/v1/rpc/admin_purger', { method: 'POST', body: JSON.stringify({ p_fermer: true }) });
      await adminInit();
      const zz = document.getElementById('admin-zone'); const p = document.createElement('p'); p.className = 'ok';
      p.innerHTML = `<b>Effacement terminé.</b> ${r ? `${r.participants} participant(s), ${r.reponses_tables} réponse(s) de tables et ${r.reponses_individuelles} réponse(s) individuelles supprimés.` : ''} La session est fermée.`;
      zz.prepend(p);
    } catch (e) { $('r-purge-msg').textContent = e.message }
  };
  $('f-gen').onclick = () => { $('f-mdp-n').value = mdpProvisoire() };
  $('f-ajout').onclick = async () => {
    const e = $('f-mail-n').value.trim(), nm = $('f-nom-n').value.trim(), m = $('f-mdp-n').value;
    try { await rpcAdm('admin_ajouter_formateur', { p_email: e, p_nom: nm, p_mdp: m }); await adminInit(); const x = document.getElementById('f-msg'); x.className = 'ok'; x.innerHTML = `Accès créé pour <b>${esc(nm || e)}</b>. Identifiant : <b>${esc(e.toLowerCase())}</b> · mot de passe provisoire : <b>${esc(m)}</b> (notez-le maintenant, il ne sera plus affiché).`; document.getElementById('a-formateurs').scrollIntoView({ block: 'center' }) }
    catch (er) { $('f-msg').textContent = er.message }
  };
  z.querySelectorAll('[data-mdp-f]').forEach(b => b.onclick = async () => {
    const m = mdpProvisoire(); if (!confirm('Donner un nouveau mot de passe provisoire à ' + b.dataset.mdpF + ' ?')) return;
    try { await rpcAdm('admin_ajouter_formateur', { p_email: b.dataset.mdpF, p_nom: '', p_mdp: m }); $('f-msg').className = 'ok'; $('f-msg').innerHTML = `Nouveau mot de passe provisoire pour <b>${esc(b.dataset.mdpF)}</b> : <b>${esc(m)}</b> (notez-le maintenant).` } catch (er) { $('f-msg').textContent = er.message }
  });
  z.querySelectorAll('[data-retirer-f]').forEach(b => b.onclick = async () => {
    if (!confirm('Retirer l’accès de ' + b.dataset.retirerF + ' ? Son compte sera supprimé.')) return;
    try { await rpcAdm('admin_retirer_formateur', { p_email: b.dataset.retirerF }); adminInit() } catch (er) { $('f-msg').textContent = er.message }
  });
  z.querySelectorAll('[data-supp-p]').forEach(b => b.onclick = async () => { if (!confirm('Supprimer ce participant et ses réponses individuelles ?')) return; try { await api('/rest/v1/participants?id=eq.' + b.dataset.suppP, { method: 'DELETE' }); adminInit() } catch (e) { alert(e.message) } });
  z.querySelectorAll('[data-supp-g]').forEach(b => b.onclick = async () => { if (!confirm('Supprimer la table « ' + b.textContent + ' » et ses réponses ?')) return; try { await api('/rest/v1/groupes?id=eq.' + b.dataset.suppG, { method: 'DELETE' }); adminInit() } catch (e) { alert(e.message) } });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', adminInit); else adminInit();
