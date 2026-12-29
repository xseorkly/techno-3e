/* Archive réservée au formateur : demande un code propre au formateur (différent de celui des stagiaires) avant d'afficher la page.
   Le code n'est gardé que jusqu'à la fermeture de l'onglet. */
(function () {
  var CLE = "archive_formateur_ok", H = "05eeec6c3819db5dc6de9834187f5e0e8acafbad7c961030164c8fb1b19a7e7a";
  try { if (sessionStorage.getItem(CLE) === "1") return; } catch (e) {}
  var cache = document.createElement("style");
  cache.textContent = "body>*:not(#verrou){display:none!important}#verrou{max-width:420px;margin:14vh auto;padding:28px;background:#fff;color:#14262b;border:1px solid #cfdcdc;border-radius:14px;font:17px/1.5 'Source Sans 3',system-ui,sans-serif}#verrou h1{font-size:28px;margin:0 0 8px;color:#14262b}#verrou input{width:100%;font:inherit;padding:10px;border:1px solid #9db2b3;border-radius:9px;margin:6px 0 12px;box-sizing:border-box}#verrou button{font:inherit;font-weight:700;padding:10px 18px;border:0;border-radius:10px;background:#0e6e6b;color:#fff;cursor:pointer}#verrou p{margin:0 0 12px}";
  document.head.appendChild(cache);
  addEventListener("DOMContentLoaded", function () {
    var f = document.createElement("form"); f.id = "verrou";
    f.innerHTML = '<h1>Page du formateur</h1><p>Version de 2 heures, archivée.</p><label for="vc">Code du formateur</label><input id="vc" type="password" autocomplete="off"><button>Ouvrir</button><p id="ve" role="alert" hidden style="margin-top:12px;color:#94103f">Ce code n’est pas le bon.</p>';
    document.body.prepend(f); document.getElementById("vc").focus();
    f.addEventListener("submit", async function (e) {
      e.preventDefault();
      var d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(document.getElementById("vc").value.trim()));
      var x = Array.from(new Uint8Array(d), function (b) { return b.toString(16).padStart(2, "0"); }).join("");
      if (x !== H) { document.getElementById("ve").hidden = false; return; }
      try { sessionStorage.setItem(CLE, "1"); } catch (e) {}
      f.remove(); cache.remove();
    });
  });
})();
