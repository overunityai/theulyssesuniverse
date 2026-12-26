/* Asks before anything is measured. One file for both sites. The master is theartofwar/web/shared/consent.js.
   This copy (theulyssesuniverse.com) reads two attributes, because the two sites count into different Analytics properties:
   data-id="G-..." is the property, and data-about="/privacy#cookies" is where "What we store" goes.

   <script src="/shared/consent.js" defer></script>              asks, if nobody's answered yet
   <script src="/shared/consent.js" data-quiet defer></script>   never asks: it only looks at the answer (the pages with a game on them)

   - Nothing from Google is fetched until somebody says yes. "No" is one press, like "Yes".
   - The answer is a cookie, uu_consent=yes or no, for 180 days, on .theulyssesuniverse.com, so each site knows it.
   - Anything with data-consent-open on it opens the question again (it's in the footer).
   - UU.track('name', { ... }) sends an event after a yes, and does nothing otherwise.
   - A link with data-play="the-odyssey" data-from="home hero" sends play_pressed by itself.
   - A browser that sends the Global Privacy Control signal counts as a no, until its owner says yes here. */
(function () {
  'use strict';
  if (window.UU && window.UU.consent) return;
  var me = document.currentScript, attr = function (n, d) { return (me && me.getAttribute(n)) || d; };
  var ID = attr('data-id', 'G-4LNFMB3VDV'), ABOUT = attr('data-about', 'https://game.theulyssesuniverse.com/cookies'), NAME = 'uu_consent', DAYS = 180, quiet = !!(me && me.hasAttribute('data-quiet'));
  var home = /(^|\.)theulyssesuniverse\.com$/.test(location.hostname) ? '; Domain=.theulyssesuniverse.com' : '', loaded = false, box = null, back = null;

  function get() { var m = document.cookie.match(/(?:^|; )uu_consent=(yes|no)(?:;|$)/); return m ? m[1] : ''; }
  function put(name, value, age) { document.cookie = name + '=' + value + '; Path=/; Max-Age=' + age + '; SameSite=Lax' + home + (location.protocol === 'https:' ? '; Secure' : ''); }

  function load() {
    window['ga-disable-' + ID] = false;
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: DAYS * 86400 });
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);
  }
  function unload() {   // a change of mind: stop, and clear up
    window['ga-disable-' + ID] = true;
    document.cookie.split('; ').forEach(function (c) { var n = c.split('=')[0]; if (/^_ga/.test(n)) { put(n, '', 0); document.cookie = n + '=; Path=/; Max-Age=0'; } });
    try { localStorage.removeItem('odyssey.sid'); } catch (e) { /* a private window */ }
  }
  function answer(v) { put(NAME, v, DAYS * 86400); if (v === 'yes') load(); else unload(); shut(); tell(); }
  function tell() { var v = get(); if (v) document.querySelectorAll('[data-consent-now]').forEach(function (e) { e.textContent = v; }); }
  function shut() { if (box) { box.remove(); box = null; } if (back && back.focus) back.focus(); back = null; }

  function ask(from) {
    if (box) return; back = from || null;
    if (!document.getElementById('uu-consent-css')) {
      var st = document.createElement('style'); st.id = 'uu-consent-css';
      st.textContent = '#uu-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:100000;max-width:760px;margin:0 auto;padding:16px 20px;display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center;box-sizing:border-box;background:#14141c;color:#f4ecd8;border:1px solid rgba(226,189,88,.5);border-radius:4px;box-shadow:0 12px 50px rgba(0,0,0,.6);font:400 15px/1.5 Inter,system-ui,sans-serif;text-align:left}'
        + '#uu-consent p{flex:1 1 300px;margin:0;color:inherit;font:inherit}#uu-consent a{color:#e2bd58;text-decoration:underline}#uu-consent div{display:flex;gap:10px;flex:0 0 auto}'
        + '#uu-consent button{min-width:96px;min-height:44px;margin:0;padding:10px 18px;border:1px solid #e2bd58;border-radius:3px;background:#1f1f2a;color:#f4ecd8;font:600 16px/1.2 Rajdhani,system-ui,sans-serif;letter-spacing:.04em;text-transform:none;cursor:pointer}#uu-consent button:hover{background:#2d2d3b}#uu-consent button:focus-visible,#uu-consent a:focus-visible{outline:2px solid #fff;outline-offset:2px}'
        + '@media (max-width:480px){#uu-consent{left:8px;right:8px;bottom:8px;padding:12px 14px;font-size:14px}#uu-consent p{flex-basis:100%}#uu-consent div{width:100%}#uu-consent button{flex:1}}';
      document.head.appendChild(st);
    }
    var now = get();
    box = document.createElement('section'); box.id = 'uu-consent'; box.setAttribute('aria-label', 'Cookies');
    box.innerHTML = '<p>May we measure how the site and the games are used? It means cookies, and Google Analytics. Everything works the same if you say no.' + (now ? ' You said ' + now + ' last time.' : '') + ' <a href="' + ABOUT + '">What we store</a></p><div><button type="button" data-a="no">No</button><button type="button" data-a="yes">Yes</button></div>';
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) answer(b.getAttribute('data-a')); });
    box.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Escape') shut(); });   // a game's own keys mustn't hear these
    document.body.insertBefore(box, document.body.firstChild);
    if (from) box.querySelector('button').focus();
  }

  window.UU = window.UU || {};
  window.UU.consent = { get: get, set: answer, ask: ask };
  window.UU.track = function (name, props) { if (get() === 'yes' && window.gtag) window.gtag('event', name, props || {}); };

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null; if (!t) return;
    var o = t.closest('[data-consent-open]'); if (o) { e.preventDefault(); ask(o); return; }
    var p = t.closest('[data-play]'); if (p) window.UU.track('play_pressed', { game: p.getAttribute('data-play'), from: p.getAttribute('data-from') || location.pathname, transport_type: 'beacon' });
    else if (window.UU_GAME_META && t.closest('#startBtn')) window.UU.track('play_pressed', { game: window.UU_GAME_META.gameId, from: 'its own page' });
  }, true);

  function start() { tell(); if (get() === 'yes') load(); else if (!get() && !quiet && !navigator.globalPrivacyControl) ask(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
