/* OfferteOpMaat: Meta-pixel + cookiemelding. Pixel laadt pas na "Akkoord". */
(function () {
  var PIXEL = "1198507152860354", KEY = "oom_cookies";
  var aan = false, gestart = false;
  function lees() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function zet(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function eid(p) { return p + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8); }

  function laadPixel() {
    if (aan) return; aan = true;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", PIXEL);
    fbq("track", "PageView");
    var pad = (location.pathname.replace(/\/+$/, "") || "/");
    if (pad !== "/bedankt" && pad !== "/privacy") fbq("track", "ViewContent", { content_name: pad });
  }

  /* Formulier geopend of begonnen met invullen: 1x per pagina */
  window.oomStart = function () {
    if (gestart) return; gestart = true;
    if (aan && window.fbq) fbq("track", "InitiateCheckout", {}, { eventID: eid("start") });
  };
  /* Formulier verstuurd */
  window.oomLead = function (d) {
    var id = eid("lead");
    try { sessionStorage.setItem("oom_lead_id", id); } catch (e) {}
    if (aan && window.fbq) fbq("track", "Lead", { content_name: (location.pathname.replace(/\/+$/, "") || "/") }, { eventID: id });
    return id;
  };
  document.addEventListener("focusin", function (e) {
    var t = e.target; if (t && t.form && t.form.querySelector('[name="email"]')) window.oomStart();
  });

  function balk() {
    var css = document.createElement("style");
    css.textContent = ".oom-ck{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:560px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;padding:14px 16px;border-radius:16px;background:oklch(0.21 0.026 265);border:1px solid oklch(0.34 0.03 265);box-shadow:0 20px 50px -20px #000;color:#eef0f6;font:14px/1.45 Archivo,system-ui,sans-serif}" +
      ".oom-ck p{flex:1 1 240px;margin:0;color:oklch(0.82 0.015 260)}.oom-ck a{color:#fff}" +
      ".oom-ck .k{display:flex;gap:8px;flex:0 0 auto}.oom-ck button{min-height:40px;padding:0 16px;border-radius:999px;font:600 14px Archivo,system-ui,sans-serif;cursor:pointer;border:1px solid oklch(0.40 0.03 265);background:transparent;color:#fff}" +
      ".oom-ck button.ja{background:oklch(0.62 0.19 255);border-color:oklch(0.62 0.19 255)}";
    document.head.appendChild(css);
    var d = document.createElement("div"); d.className = "oom-ck"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Cookies");
    d.innerHTML = '<p>We gebruiken cookies van Meta om te meten welke advertenties werken. <a href="/privacy/">Meer info</a></p><div class="k"><button type="button" class="nee">Alleen noodzakelijk</button><button type="button" class="ja">Akkoord</button></div>';
    d.querySelector(".ja").onclick = function () { zet("ja"); d.remove(); laadPixel(); };
    d.querySelector(".nee").onclick = function () { zet("nee"); d.remove(); };
    document.body.appendChild(d);
  }

  var keuze = lees();
  if (keuze === "ja") laadPixel();
  else if (keuze !== "nee") { if (document.body) balk(); else document.addEventListener("DOMContentLoaded", balk); }
})();
