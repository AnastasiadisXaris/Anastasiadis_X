/* ==========================================================================
  Συγκατάθεση cookies και συναφών τεχνολογιών
  Κατηγορίες: Απαραίτητα (πάντα) · Προτιμήσεις (dark mode) ·
  Στατιστικά (Google Analytics)
  Τίποτα εκτός των απαραίτητων δεν φορτώνεται / γράφεται / διαβάζεται πριν από τη συγκατάθεση. Η επιλογή ισχύει 12 μήνες.

    ΟΤΑΝ ΠΡΟΣΤΕΘΕΙ ΝΕΑ ΚΑΤΗΓΟΡΙΑ Ή ΠΑΡΟΧΟΣ (π.χ. διαφημίσεις): αλλαγή το KEY
    (consent_v3 -> consent_v4) ώστε να ζητηθεί ξανά συγκατάθεση από όλους.
   ========================================================================== */
(function () {
  "use strict";

  var GA_ID = "G-FYX9B5NM4D";
  var KEY = "consent_v3";
  var OLD_KEYS = ["consent_v1", "consent_v2"];
  var MAX_AGE = 365 * 24 * 60 * 60 * 1000;   // 12 μήνες
  var PREF_KEY = "dark-mode";                 // κλειδί προτίμησης που γράφουν οι σελίδες

  var isEN = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;

  var TEXT = isEN ? {
    title: "Your privacy",
    body: "We use cookies and similar technologies. Strictly necessary ones (remembering your choice) always run. " +
          "With your consent we also use: display preferences (e.g. dark mode) and visit statistics (Google Analytics). " +
          "“Accept all” turns everything on, “Reject all” keeps only the necessary ones, and " +
          "“Settings” lets you choose by category. You can change your choice at any time.",
    cookiePolicy: "Cookie Policy",
    cookieUrl: "cookies-en.html",
    privacyPolicy: "Privacy Policy",
    privacyUrl: "privacy-en.html",
    acceptAll: "Accept all",
    rejectAll: "Reject all",
    settings: "Settings",
    save: "Save choices",
    saveNote: "“Save choices” stores the choices you made above; anything left unticked stays off.",
    necessary: "Strictly necessary",
    necessaryDesc: "Remembers your choices on this device for 12 months. Without it your choice could not be remembered. Always on.",
    prefs: "Preferences",
    prefsDesc: "Remembers display settings you choose, such as dark mode, for your next visit. If you decline, the theme applies only to the current page.",
    analytics: "Statistics (Google Analytics)",
    analyticsDesc: "Measures how many people visit and which pages they view, to improve the site. Uses cookies (_ga) lasting up to 2 years; data is processed by Google.",
    footerSettings: "Cookie settings"
  } : {
    title: "Η ιδιωτικότητά σας",
    body: "Χρησιμοποιούμε cookies και συναφείς τεχνολογίες. Τα απολύτως απαραίτητα (αποθήκευση της επιλογής σας) λειτουργούν πάντα. " +
          "Με τη συγκατάθεσή σας χρησιμοποιούμε επιπλέον: προτιμήσεις εμφάνισης (π.χ. σκούρο θέμα) και στατιστικά επισκεψιμότητας " +
          "(Google Analytics). Με «Αποδοχή όλων» ενεργοποιούνται όλα, με «Απόρριψη όλων» μόνο τα απαραίτητα, " +
          "και από τις «Ρυθμίσεις» επιλέγετε ανά κατηγορία. Μπορείτε να αλλάξετε την επιλογή σας οποιαδήποτε στιγμή.",
    cookiePolicy: "Πολιτική Cookies",
    cookieUrl: "cookies.html",
    privacyPolicy: "Πολιτική Απορρήτου",
    privacyUrl: "privacy.html",
    acceptAll: "Αποδοχή όλων",
    rejectAll: "Απόρριψη όλων",
    settings: "Ρυθμίσεις",
    save: "Αποθήκευση επιλογών",
    saveNote: "Η «Αποθήκευση επιλογών» αποθηκεύει όσα επιλέξατε παραπάνω· ό,τι μένει αποεπιλεγμένο παραμένει απενεργοποιημένο.",
    necessary: "Απολύτως απαραίτητα",
    necessaryDesc: "Θυμάται τις επιλογές σας σε αυτή τη συσκευή για 12 μήνες. Χωρίς αυτό δεν θα μπορούσε να θυμηθεί την επιλογή σας. Πάντα ενεργά.",
    prefs: "Προτιμήσεις",
    prefsDesc: "Θυμάται ρυθμίσεις εμφάνισης που επιλέγετε, όπως το σκούρο θέμα (dark mode), για την επόμενη επίσκεψή σας. Αν δεν τις αποδεχτείτε, το θέμα ισχύει μόνο για την τρέχουσα σελίδα.",
    analytics: "Στατιστικά (Google Analytics)",
    analyticsDesc: "Μετρά πόσοι επισκέπτονται το site και ποιες σελίδες βλέπουν, για τη βελτίωσή του. Χρησιμοποιεί cookies (_ga) διάρκειας έως 2 ετών· τα δεδομένα επεξεργάζεται η Google.",
    footerSettings: "Ρυθμίσεις cookies"
  };

  /* ---------- ακατέργαστη πρόσβαση στο localStorage (χωρίς τον έλεγχο παρακάτω) ---------- */

  var store = null, protoGet = null, protoSet = null, protoRemove = null;
  try {
    store = window.localStorage;
    protoGet = Storage.prototype.getItem;
    protoSet = Storage.prototype.setItem;
    protoRemove = Storage.prototype.removeItem;
  } catch (e) { /* αποθήκευση μη διαθέσιμη */ }

  function rawGet(k) { try { return protoGet.call(store, k); } catch (e) { return null; } }
  function rawSet(k, v) { try { protoSet.call(store, k, v); } catch (e) { /* ignore */ } }
  function rawRemove(k) { try { protoRemove.call(store, k); } catch (e) { /* ignore */ } }

  /* ---------- αποθήκευση της επιλογής ---------- */

  function read() {
    try {
      var v = JSON.parse(rawGet(KEY));
      if (v && typeof v.preferences === "boolean" && typeof v.analytics === "boolean" &&
          typeof v.ts === "number" && (Date.now() - v.ts) < MAX_AGE) return v;
    } catch (e) { /* ignore */ }
    return null;
  }

  function write(v) {
    rawSet(KEY, JSON.stringify({ preferences: v.preferences, analytics: v.analytics, ts: Date.now() }));
  }

  /* ---------- η προτίμηση dark-mode διαβάζεται/γράφεται ΜΟΝΟ με συγκατάθεση ---------- */

  function prefsAllowed() { var c = read(); return !!(c && c.preferences); }

  try {
    if (store && protoGet && protoSet) {
      Storage.prototype.getItem = function (k) {
        if (this === store && k === PREF_KEY && !prefsAllowed()) return null;
        return protoGet.apply(this, arguments);
      };
      Storage.prototype.setItem = function (k, v) {
        if (this === store && k === PREF_KEY && !prefsAllowed()) return;
        return protoSet.apply(this, arguments);
      };
    }
  } catch (e) { /* ignore */ }

  /* ---------- φόρτωση των προαιρετικών υπηρεσιών ---------- */

  var loaded = { analytics: false };

  function loadAnalytics() {
    if (loaded.analytics) return;
    loaded.analytics = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }

  function deleteAnalyticsCookies() {
    var host = location.hostname, parts = host.split(".");
    var domains = ["", host, "." + host];
    if (parts.length > 2) domains.push("." + parts.slice(-2).join("."));
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (/^_ga/.test(name) || name === "_gid" || name === "_gat") {
        domains.forEach(function (d) {
          document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
        });
      }
    });
  }

  function apply(c) {
    if (c.analytics) loadAnalytics();
  }

  /* ---------- banner ---------- */

  var css =
    "#cc-banner{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:780px;margin:0 auto;" +
    "background:#212529;color:#fff;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.35);padding:18px 20px;" +
    "max-height:calc(100vh - 24px);overflow-y:auto;" +
    "font:15px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif}" +
    "#cc-banner[hidden]{display:none}" +
    "#cc-banner h2{font-size:17px;margin:0 0 6px;color:#fff}" +
    "#cc-banner p{margin:0 0 12px;color:#e9ecef;font-size:14.5px}" +
    "#cc-banner a{color:#6edff6}" +
    "#cc-banner .cc-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}" +
    "#cc-banner button{font:inherit;cursor:pointer;border-radius:8px;padding:9px 16px;border:1px solid #fff}" +
    "#cc-banner .cc-btn{background:#fff;color:#212529;font-weight:600;min-width:140px}" +
    "#cc-banner .cc-btn:hover{background:#e9ecef}" +
    "#cc-banner .cc-link{background:none;color:#6edff6;border:none;text-decoration:underline;padding:9px 4px}" +
    "#cc-banner button:focus-visible,#cc-banner a:focus-visible,#cc-banner input:focus-visible{outline:3px solid #6edff6;outline-offset:2px}" +
    "#cc-banner .cc-panel{margin:4px 0 14px;border-top:1px solid #495057}" +
    "#cc-banner .cc-panel label{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #343a40;cursor:pointer}" +
    "#cc-banner .cc-panel input{margin-top:4px;width:18px;height:18px;flex:none}" +
    "#cc-banner .cc-panel small{display:block;color:#adb5bd;font-size:13px}" +
    "#cc-banner .cc-panel .cc-note{margin:10px 0 0;font-size:13px;color:#adb5bd}" +
    "#cc-footer-links{text-align:center;padding:10px 12px 18px;font-size:14px}" +
    "#cc-footer-links a{color:#adb5bd;margin:0 10px;text-decoration:underline}" +
    "#cc-footer-links a:hover{color:#fff}" +
    "#cc-fab{position:fixed;left:14px;bottom:12px;width:44px;height:44px;padding:0;border-radius:50%;" +
    "border:1px solid rgba(255,255,255,.35);background:#212529;cursor:pointer;display:grid;place-items:center;" +
    "z-index:2147482000;box-shadow:0 4px 14px rgba(0,0,0,.3);transition:background .15s,transform .15s}" +
    "#cc-fab[hidden]{display:none}" +
    "#cc-fab:hover{background:#0d6efd;transform:scale(1.06)}" +
    "#cc-fab:focus-visible{outline:3px solid #6edff6;outline-offset:2px}" +
    "@media print{#cc-fab{display:none}}" +
    "@media (max-width:520px){#cc-banner .cc-btn{flex:1 1 100%}}";

  var banner = null, spacer = null, fab = null;

  // Μόνιμο κουμπί (μπισκότο) κάτω αριστερά: ανοίγει τις ρυθμίσεις για να αλλάξει/ανακληθεί η επιλογή.
  var FAB_ICON = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/>' +
    '<path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/></svg>';

  function updateFab() {
    if (!fab) {
      fab = document.createElement("button");
      fab.type = "button";
      fab.id = "cc-fab";
      fab.title = TEXT.footerSettings;
      fab.setAttribute("aria-label", TEXT.footerSettings);
      fab.setAttribute("data-cc-open", "");
      fab.innerHTML = FAB_ICON;
      document.body.appendChild(fab);
    }
    var bannerOpen = !!(banner && !banner.hidden);
    fab.hidden = bannerOpen || !read();
    // αν υπάρχει σταθερή μπάρα στο κάτω μέρος (landing page, κινητό), ανεβαίνει από πάνω της
    var bar = document.querySelector(".sticky");
    var off = 12;
    if (bar && window.getComputedStyle(bar).display !== "none") off = bar.offsetHeight + 12;
    fab.style.bottom = off + "px";
  }

  // Τα στυλ μπαίνουν από την αρχή (όχι μόνο όταν χτίζεται το banner), ώστε οι σύνδεσμοι του footer
  // να φαίνονται σωστά και σε επισκέπτες που έχουν ήδη δώσει συγκατάθεση.
  function injectStyles() {
    if (document.getElementById("cc-styles")) return;
    var st = document.createElement("style");
    st.id = "cc-styles";
    st.textContent = css;
    document.head.appendChild(st);
  }

  // Το banner δεν πρέπει να κρύβει τα footer links: προσθέτουμε χώρο στο τέλος της σελίδας όσο είναι ορατό.
  function updateSpacer() {
    if (!spacer) {
      spacer = document.createElement("div");
      spacer.id = "cc-spacer";
      spacer.setAttribute("aria-hidden", "true");
      document.body.appendChild(spacer);
    }
    updateFab();
    var h = 0;
    if (banner && !banner.hidden) h = banner.offsetHeight + 16;
    else if (fab && !fab.hidden) h = 64;
    spacer.style.height = h + "px";
  }

  function row(id, title, desc, extra) {
    return "<label><input type=\"checkbox\"" + (id ? " id=\"" + id + "\"" : "") + (extra || "") + "><span><strong>" +
           title + "</strong><small>" + desc + "</small></span></label>";
  }

  function build() {
    if (banner) return banner;
    injectStyles();

    banner = document.createElement("div");
    banner.id = "cc-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-labelledby", "cc-title");
    banner.hidden = true;
    banner.innerHTML =
      '<h2 id="cc-title">' + TEXT.title + "</h2>" +
      "<p>" + TEXT.body + ' <a href="' + TEXT.cookieUrl + '">' + TEXT.cookiePolicy + "</a> · " +
        '<a href="' + TEXT.privacyUrl + '">' + TEXT.privacyPolicy + "</a>.</p>" +
      '<div class="cc-panel" hidden>' +
        row("", TEXT.necessary, TEXT.necessaryDesc, " checked disabled") +
        row("cc-prefs", TEXT.prefs, TEXT.prefsDesc) +
        row("cc-analytics", TEXT.analytics, TEXT.analyticsDesc) +
        '<p class="cc-note">' + TEXT.saveNote + "</p>" +
      "</div>" +
      '<div class="cc-actions">' +
        '<button type="button" class="cc-btn" data-cc="reject">' + TEXT.rejectAll + "</button>" +
        '<button type="button" class="cc-btn" data-cc="accept">' + TEXT.acceptAll + "</button>" +
        '<button type="button" class="cc-link" data-cc="settings">' + TEXT.settings + "</button>" +
        '<button type="button" class="cc-btn" data-cc="save" hidden>' + TEXT.save + "</button>" +
      "</div>";
    document.body.appendChild(banner);

    banner.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cc]");
      if (!b) return;
      var a = b.getAttribute("data-cc");
      if (a === "accept") decide({ preferences: true, analytics: true });
      else if (a === "reject") decide({ preferences: false, analytics: false });
      else if (a === "settings") { showPanel(true); updateSpacer(); }
      else if (a === "save") {
        decide({
          preferences: banner.querySelector("#cc-prefs").checked,
          analytics: banner.querySelector("#cc-analytics").checked
        });
      }
    });
    return banner;
  }

  function showPanel(openIt) {
    banner.querySelector(".cc-panel").hidden = !openIt;
    banner.querySelector('[data-cc="save"]').hidden = !openIt;
    banner.querySelector('[data-cc="settings"]').hidden = openIt;
    var cur = read();
    banner.querySelector("#cc-prefs").checked = !!(cur && cur.preferences);
    banner.querySelector("#cc-analytics").checked = !!(cur && cur.analytics);
  }

  function open(withPanel) {
    build();
    showPanel(!!withPanel);
    banner.hidden = false;
    updateSpacer();
    if (withPanel) banner.querySelector("#cc-prefs").focus();
  }

  function decide(choice) {
    var before = read();
    write(choice);
    if (banner) banner.hidden = true;
    updateSpacer();

    // Προτιμήσεις: αν αποδεχτεί, κρατάμε το τρέχον θέμα· αν αρνηθεί, σβήνουμε ό,τι είχε αποθηκευτεί.
    if (choice.preferences) {
      if (document.body && document.body.classList.contains("dark-mode")) rawSet(PREF_KEY, "enabled");
    } else {
      rawRemove(PREF_KEY);
    }

    // Ανάκληση υπηρεσίας που ήδη τρέχει: καθαρισμός cookies και επαναφόρτωση ώστε να σταματήσει.
    var withdrew = before && before.analytics && !choice.analytics;
    if (withdrew) {
      deleteAnalyticsCookies();
      location.reload();
      return;
    }
    apply(choice);
  }

  /* ---------- σύνδεσμοι footer (σε κάθε σελίδα) ---------- */

  function addFooterLinks() {
    if (document.getElementById("cc-footer-links")) return;
    var wrap = document.createElement("div");
    wrap.id = "cc-footer-links";
    wrap.innerHTML = '<a href="' + TEXT.privacyUrl + '">' + TEXT.privacyPolicy + "</a>" +
                     '<a href="' + TEXT.cookieUrl + '">' + TEXT.cookiePolicy + "</a>" +
                     '<a href="#" data-cc-open>' + TEXT.footerSettings + "</a>";
    var footer = document.querySelector("footer");
    if (footer) footer.appendChild(wrap); else document.body.appendChild(wrap);
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-cc-open]") : null;
    if (t) { e.preventDefault(); open(true); }
  });

  window.addEventListener("resize", function () { updateSpacer(); });

  /* ---------- εκκίνηση ---------- */

  function init() {
    OLD_KEYS.forEach(rawRemove);              // παλιά έκδοση της επιλογής -> ξαναρωτάμε
    injectStyles();
    addFooterLinks();
    var saved = read();
    if (saved) {
      apply(saved);
      updateSpacer();
    } else {
      // Καμία έγκυρη συγκατάθεση (πρώτη επίσκεψη ή έληξε): σβήνουμε ό,τι έμεινε από παλιότερη αποδοχή.
      rawRemove(KEY);
      rawRemove(PREF_KEY);
      deleteAnalyticsCookies();
      open(false);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
