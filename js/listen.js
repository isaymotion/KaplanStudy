/* Read aloud for study guides and high-yield pages. This file only turns Kaplan's content into plain text;
   the player itself is the shared one at https://isaymotion.github.io/isabella-voice/voice.js (same for every app).
   Kaplan's Isabella clips live in their own repo, isabella-voice-kaplan.
   After changing guide or high-yield wording, re-record that section with the isabella-voice repo's tools (extract_kaplan.py, then make_audio.py).
   Until then the app reads the changed section with the device voice, so listeners never hear old text.
   If voice.js did not load (first visit offline), js/app.js uses its older built-in reader instead. */
(function () {
  'use strict';
  var KS = window.KS, A = KS && KS._app;
  if (!A) return;
  var BOX = { pearl: 'Clinical pearl', exam: 'Exam tip', caution: 'Watch for' };
  var UNIT = { mg: 'milligram', mcg: 'microgram', 'µg': 'microgram', ng: 'nanogram', pg: 'picogram', g: 'gram', kg: 'kilogram', lb: 'pound', oz: 'ounce', mL: 'milliliter', dL: 'deciliter', nL: 'nanoliter', 'µL': 'microliter', L: 'liter', cc: 'cubic centimeter',
    mEq: 'milliequivalent', mmol: 'millimole', mIU: 'milli-international unit', mCi: 'millicurie', mC: 'millicoulomb', mA: 'milliamp', mV: 'millivolt', 'µV': 'microvolt', mM: 'millimolar', cM: 'centimorgan', kcal: 'kilocalorie', mm: 'millimeter', cm: 'centimeter', ft: 'foot',
    'mm³': 'cubic millimeter', 'm²': 'square meter', m2: 'square meter', s: 'second', sec: 'second', ms: 'millisecond', min: 'minute', h: 'hour', hr: 'hour', wk: 'week', mo: 'month', yr: 'year', d: 'day', day: 'day', week: 'week', month: 'month', year: 'year', hour: 'hour', night: 'night', cup: 'cup' };
  var UNITS = Object.keys(UNIT).sort(function (x, y) { return y.length - x.length; }).join('|');
  var NUM_UNIT = new RegExp('(\\d)( ?)(' + UNITS + ')(?![A-Za-z³²\\d])', 'g'), PER = new RegExp('([A-Za-z\\d])/(100 |24 |5 |70 )?(' + UNITS + ')(?![A-Za-z³²\\d])', 'g');
  function many(u) { return u === 'foot' ? 'feet' : /molar$/.test(u) ? u : u + 's'; }
  /* How Kaplan's shorthand is said aloud: units, fractions, Greek letters, paired terms. voice.js does the rest (ranges, percent, arrows). */
  function plain(s) {
    return A.plain(s).replace(/μ/g, 'µ').replace(/\b(0\d{3})[-–](\d{3})[-–](\d{4})\b/g, function (m, x, y, z) { return [x, y, z].map(function (n) { return n.split('').join(' '); }).join(', '); }).replace(/\b(988|1553)\b/g, function (m) { return m.split('').join(' '); })
      .replace(/\((\d{4})–\)/g, '(born $1)').replace(/\b(Tables?|Figures?) (\d+)[–-](\d+)\b(?!:)/g, '$1 $2 point $3').replace(/(HLA-[A-Z])(\d+):(\d+)/g, '$1 $2 $3').replace(/\b(\d{1,2}):00\b/g, '$1').replace(/\b(\d{1,2}):(\d\d)(?= ?(?:AM|PM|a\.m|p\.m))/g, '$1 $2').replace(/(\d):(?=\d)/g, '$1 to ').replace(/\bGABA-?([AB])\b/g, 'GABA type $1').replace(/\bC-L\b/g, 'C L')
     .replace(/\b(DSM|DISC)-IV\b/g, '$1-4').replace(/\b(DSM|IGF)-I\b/g, '$1-1').replace(/\bLouis XIV\b/g, 'Louis the 14th').replace(/\bEdward I\b/g, 'Edward the 1st').replace(/^VII\. /, '7. ').replace(/^VI\. /, '6. ')
      .replace(/\b(Schedule|Personality|[Ee]vents|Sciences|Neurochemistry|Neurogenetics|Tarasoff|War|stages) (I|IV|V)(?=[\s.,:;)]|$)/g, function (m, w, n) { return w + ' ' + { I: 1, IV: 4, V: 5 }[n]; })
     .replace(/\band\/or\b/g, 'and or').replace(/\bME\/CFS\b/g, 'M E C F S').replace(/\bE\.g\.,?/g, 'For example,').replace(/\bI\.e\.,?/g, 'That is,').replace(/\bs\/s\b/g, 'short short').replace(/½–(?=\d)/g, '½ to ').replace(/\bq(\d+)h\b/g, 'every $1 hours').replace(/mm Hg/g, 'millimeters of mercury').replace(/(D2)–(?=5-HT)/g, '$1, ')
      .replace(/\b(hours?|days?|weeks?|months?|years?|\d0s|\d+(?:st|nd|rd|th)|mild|moderate|Mild|Moderate|January|February|March|April|May|June|July|August|September|October|November|December|Infancy)–(?=[A-Za-z\d])/g, '$1 to ')
      .replace(/(\d{4})–(?=[A-Z])/g, '$1 to ').replace(/(\d)–(?=adult)/g, '$1 to ').replace(/([A-Za-zÀ-ž])–(?=[A-Za-zÀ-ž\d])/g, '$1-')
      .replace(/(^|[\s(])−(?=\d)/g, '$1minus ').replace(/(\d)½/g, '$1 and a half').replace(/½/g, 'half').replace(/⅓/g, 'a third').replace(/⅔/g, 'two thirds').replace(/(\d)\^-(\d)/g, '$1 to the minus $2').replace(/10⁶/g, '10 to the 6th')
      .replace(/⁷Li/g, 'lithium 7').replace(/(\d)\s*°C/g, '$1 degrees Celsius').replace(/\[3H\]/g, 'tritiated ').replace(/\[([^\]]*)\]/g, '($1)').replace(/_{2,}/g, ' blank').replace(/US\$/g, '$')
      .replace(/Na\+\/K\+/g, 'sodium potassium').replace(/Na\+/g, 'sodium').replace(/K\+/g, 'potassium').replace(/\bCl ions/g, 'chloride ions').replace(/MZ > DZ/g, 'MZ higher than DZ').replace(/([a-z]) > (?=[a-z])/g, '$1 more than ')
      .replace(/(^|[\s(])\+(?=\d)/g, '$1plus ').replace(/(\d)\+(?!\d)/g, '$1 or more').replace(/\b1\/200\b/g, '1 in 200').replace(/~\s*/g, 'about ').replace(/embryopathy ≈ /g, 'embryopathy resembles ').replace(/\s*≈\s*/g, ' is about ').replace(/(\d)\s*×(?=[\s.,;)]|$)/g, '$1 times').replace(/\s*×\s*/g, ' times ').replace(/\s*÷\s*/g, ' divided by ')
      .replace(/Aβ(?=\d)/g, 'A beta ').replace(/β\/A4/g, 'beta A 4').replace(/Θ/g, 'theta').replace(/ApoE ε(?=\d)/g, 'APOE').replace(/ε/g, 'epsilon ').replace(/λ/g, 'lambda').replace(/Δ/g, 'delta ').replace(/D′/g, 'D prime').replace(/(\d)′/g, '$1 prime').replace(/ & /g, ' and ')
      .replace(PER, function (m, c, n, u) { return c === '4' && u === 'week' ? m : c + ' per ' + (n || '') + (n ? many(UNIT[u]) : UNIT[u]); }).replace(PER, function (m, c, n, u) { return c === '4' && u === 'week' ? m : c + ' per ' + UNIT[u]; }).replace(/\/(?=1(?:00)?,?000\b)/g, ' per ')
      .replace(NUM_UNIT, function (m, d, sp, u, i, all) { return !sp && /^(?:s|m2|d)$/.test(u) ? m : d + ' ' + (/(?:^|[^\d.,])1$/.test(all.slice(Math.max(0, i - 1), i + 1)) ? UNIT[u] : many(UNIT[u])); })
      .replace(new RegExp('\\b(mg|mcg|µg|ng|pg|kg|mL|mEq|mmol|kcal) per ', 'g'), function (m, u) { return many(UNIT[u]) + ' per '; }).replace(/µ[- ]?(?=opioid|agonist|receptor)/g, 'mew ').replace(/µg/g, 'micrograms').replace(/µ/g, 'mew')
      .replace(/\b24\/7\b/g, '24 7').replace(/\b9\/11\b/g, '9 11').replace(/\b10\/20\b/g, '10 20').replace(/\b(\d{2,3})\/(\d{2,3})(?= milligram)/g, '$1 slash $2').replace(/16\/17/g, '16 or 17').replace(/\b(\d{1,3})\/(\d{2,3}|0\.5)(?!\d)/g, '$1 over $2').replace(/([a-z])\/(?=[A-Za-z])/g, '$1, ').replace(/([A-Z0-9]{2,})\/(?=[A-Z][A-Z0-9])/g, '$1, ').replace(/ {2,}/g, ' ');
  }
  function title(s) { return A.plain(s).replace(/([A-Za-zÀ-ž])–(?=[A-Za-zÀ-ž])/g, '$1-'); }   // shown in the player as well as spoken
  function dot(s) { s = plain(s).trim(); return !s || /[.!?:]$/.test(s) ? s : s + '.'; }
  function blockItems(b) {
    var out = [], add = function (s) { s = dot(s); if (s) out.push(s); };
    switch (b.type) {
      case 'p': case 'h': add(b.text); break;
      case 'list': if (b.title) add(b.title); b.items.forEach(add); break;
      case 'defs': if (b.title) add(b.title); b.items.forEach(function (d) { add(plain(d[0]) + ': ' + plain(d[1])); }); break;
      case 'callout': add(b.title || BOX[b.kind]); add(b.text); break;
      case 'update': add('Post-publication update' + (b.year ? ', ' + b.year : '') + '. This is not from the 12th edition'); if (b.title) add(b.title); add(b.text); add('Confirm against current labeling'); break;
      case 'steps': if (b.title) add(b.title); b.items.forEach(function (s) { add(dot(s[0]) + ' ' + plain(s[1] || '')); }); break;
      case 'case': add(b.title); add(b.text); if (b.point) add('Teaching point: ' + plain(b.point)); break;
      case 'chronology': if (b.title) add(b.title); b.events.forEach(function (e) { add(dot(plain(e.year) + ': ' + plain(e.label)) + (e.note ? ' ' + plain(e.note) : '')); }); if (b.note) add(b.note); break;
      case 'table': case 'timeline': case 'heatmap': var cap = plain(b.caption || b.title || '').replace(/^(?:Figures?|Tables?) [^:]*(?::\s*|$)/, ''); add('There is a table here to read on the screen' + (cap ? ': ' + cap : '')); break;
    }
    return out;
  }
  function track(ch, kind) {
    var t;
    if (kind === 'guide') {
      t = { key: ch.id + '/guide', title: 'Chapter ' + ch.number + ' study guide', sections: [{ id: 'intro', title: 'Introduction', items: [dot('Chapter ' + ch.number + ': ' + plain(ch.title)), dot(ch.guide.intro)].concat(ch.guide.objectives ? ['By the end of this chapter you should be able to:'].concat(ch.guide.objectives.map(dot)) : []) }] };
      ch.guide.parts.forEach(function (p) { p.sections.forEach(function (s) { t.sections.push({ id: s.id, title: title(s.title), items: s.blocks.reduce(function (a, b) { return a.concat(blockItems(b)); }, []) }); }); });
    } else {
      t = { key: ch.id + '/high-yield', title: 'Chapter ' + ch.number + ' high yield', sections: ch.highYield.map(function (h) { return { id: h.id, title: title(h.topic), items: h.items.map(dot) }; }) };
    }
    return t;
  }
  /* The player is loaded from here, not from index.html, so a slow or missing player never holds up the app.
     Offline on a first visit it never arrives, and nothing below runs. */
  if (window.IsabellaVoice) return start(window.IsabellaVoice);
  var tag = document.createElement('script');
  tag.src = 'https://isaymotion.github.io/isabella-voice/voice.js';
  tag.onload = function () { if (window.IsabellaVoice) start(window.IsabellaVoice); };
  document.head.appendChild(tag);

  function start(V) {
  var cur = {};
  A.voiceTrack = track;   // for the recording tools, which wait for it: set only once the player is in
  V.init({
    app: 'kaplan', audioBase: 'https://isaymotion.github.io/isabella-voice-kaplan/', tabbar: '.tabbar', set: A.store.set,
    get: function (k, d) {   // the read-aloud speed chosen before this player existed carries over
      var v = A.store.get(k, null);
      if (v === null && k === 'voiceSpeed') v = { '0.8': 0.8, '1.2': 1.15, '1.5': 1.5, '1.8': 1.5 }[A.store.get('ttsRate', '1')] || null;
      return v === null ? d : v;
    }
  });
  var ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15 9a4.200 4.200 0 0 1 0 6M17.600 6.500a7.800 7.800 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/></svg>';
  function label(key) { return cur.key !== key ? 'Listen' : cur.playing ? 'Pause' : 'Resume'; }
  A.listenBtn = function (ch, kind) {
    var key = ch.id + '/' + kind;
    return '<button type="button" class="btn listen-btn" data-listen-track="' + key + '">' + ICON + '<span>' + label(key) + '</span></button>';
  };
  A.listenFrom = function (ch, secId) {   // the small speaker beside a section title
    var t = track(ch, 'guide'), i = 0;
    t.sections.forEach(function (s, n) { if (s.id === secId) i = n; });
    V.play(t, i);
  };
  function mark() {   // highlight the title of the section being read, when that page is open
    document.querySelectorAll('.is-speaking').forEach(function (el) { el.classList.remove('is-speaking'); });
    if (!cur.playing || !cur.section || location.hash.indexOf('#/c/' + cur.key) !== 0) return;
    var s = document.getElementById(cur.section), h = s && s.querySelector('h2, h3');
    if (h) h.classList.add('is-speaking');
  }
  document.addEventListener('isabellavoice', function (e) {
    cur = e.detail; mark();
    document.querySelectorAll('[data-listen-track]').forEach(function (b) { var l = label(b.getAttribute('data-listen-track')), s = b.querySelector('span'); if (s.textContent !== l) s.textContent = l; });
  });
  window.addEventListener('hashchange', function () { setTimeout(mark, 60); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-listen-track]');
    if (b) { var k = b.getAttribute('data-listen-track').split('/'); V.toggle(track(A.chapter(k[0]), k[1])); }
    if (e.target.closest('[data-more="voice"]')) setTimeout(V.settings, 0);
  });
  /* The page and the menu may have been drawn before the player arrived. If not, the app adds both itself,
     and A.chapter() must not be called yet: it would keep an empty copy of every chapter. */
  if (!A.ready) return;
  A.buildNav();
  var m = /^#\/c\/([^\/]+)\/(guide|high-yield)/.exec(location.hash), ch = m && A.chapter(m[1]), at = null;
  if (ch) ({ guide: ['.g-present a'], 'high-yield': ['#hy-listen', '#hy-teach'] })[m[2]].forEach(function (q) { at = at || document.querySelector('main ' + q); });
  if (at && !document.querySelector('main .listen-btn')) { if (at.id === 'hy-listen') at.outerHTML = A.listenBtn(ch, m[2]); else at.insertAdjacentHTML('afterend', A.listenBtn(ch, m[2])); }
  }
})();
