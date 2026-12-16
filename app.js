(function () {
  'use strict';

  var P = window.PROGRAM;
  var KEY = 'muscu.v1';
  var DAY_LETTERS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

  /* ---------- utilitaires ---------- */

  function $(sel) { return document.querySelector(sel); }

  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') el.className = v;
        else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
        else if (k === 'value') el.value = v;
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, v);
      });
    }
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, kid) {
    if (kid === null || kid === undefined || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { append(el, k); }); return; }
    el.appendChild(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dateStr(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today() { return dateStr(new Date()); }
  function parseDate(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmtDate(s, long) {
    return parseDate(s).toLocaleDateString('fr-FR', long
      ? { weekday: 'long', day: 'numeric', month: 'long' }
      : { day: 'numeric', month: 'short' });
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function num(v) {
    var n = parseFloat(String(v).replace(',', '.'));
    return isFinite(n) ? n : NaN;
  }
  function fmt(n) {
    var r = Math.round(n * 100) / 100;
    return String(r).replace('.', ',');
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ---------- stockage ---------- */

  function emptyStore() { return { v: 1, sessions: [], weights: [], draft: null, target: null }; }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === 1) {
        s.sessions = s.sessions || [];
        s.weights = s.weights || [];
        return s;
      }
    } catch (e) { /* ignoré */ }
    return emptyStore();
  }
  var store = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); }
    catch (e) { toast('Impossible d\'enregistrer sur cet appareil'); }
  }
  function sortData() {
    store.sessions.sort(function (a, b) {
      return a.date === b.date ? (a.startedAt || 0) - (b.startedAt || 0) : (a.date < b.date ? -1 : 1);
    });
    store.weights.sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : 0); });
  }
  sortData();

  /* ---------- interface ---------- */

  var ui = { tab: 'today', view: null, histEx: '', openId: null };

  function go(tab) {
    ui.tab = tab;
    ui.view = null;
    unlock();
    render();
    window.scrollTo(0, 0);
  }

  function render() {
    var root = $('#app');
    root.replaceChildren();
    var el;
    if (ui.view === 'session' && store.draft) el = viewSession();
    else if (ui.tab === 'program') el = viewProgram();
    else if (ui.tab === 'history') el = viewHistory();
    else if (ui.tab === 'weight') el = viewWeight();
    else if (ui.tab === 'food') el = viewFood();
    else { ui.view = null; el = viewToday(); }
    root.appendChild(el);
    document.querySelectorAll('#nav button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.tab === ui.tab);
    });
  }

  document.querySelectorAll('#nav button').forEach(function (b) {
    b.addEventListener('click', function () { go(b.dataset.tab); });
  });

  /* ---------- données d'entraînement ---------- */

  function lastFor(exId) {
    for (var i = store.sessions.length - 1; i >= 0; i--) {
      var s = store.sessions[i];
      if (!s.ex) continue;
      for (var j = 0; j < s.ex.length; j++) {
        if (s.ex[j].ex === exId && s.ex[j].sets.length) return { session: s, sets: s.ex[j].sets };
      }
    }
    return null;
  }

  function suggest(exId, item) {
    var e = P.exercises[exId];
    var last = lastFor(exId);
    if (!last) return null;
    var sets = last.sets;
    if (e.unit === 's') {
      var best = Math.max.apply(null, sets.map(function (s) { return s.reps; }));
      return {
        text: 'Dernière fois : ' + sets.map(function (s) { return s.reps + ' s'; }).join(' · '),
        hint: 'Essaie de tenir ' + (best + 5) + ' s', ready: false, kg: null
      };
    }
    var top = Math.max.apply(null, sets.map(function (s) { return s.kg; }));
    var atTop = sets.filter(function (s) { return s.kg === top; });
    var ready = !!item && atTop.length >= item.sets && atTop.every(function (s) { return s.reps >= item.reps[1]; });
    var next = ready ? top + (e.inc || 2.5) : top;
    var text = 'Dernière fois : ' + sets.map(function (s) {
      return (s.kg ? fmt(s.kg) + ' kg × ' : '') + s.reps;
    }).join(' · ');
    var hint = '';
    if (top > 0) {
      hint = ready
        ? 'Objectif atteint, passe à ' + fmt(next) + ' kg'
        : 'Garde ' + fmt(top) + ' kg' + (item ? ' et vise ' + item.reps[1] + ' reps partout' : '');
    }
    return { text: text, hint: hint, ready: ready, kg: top > 0 ? next : null };
  }

  function findItem(sessionId, exId) {
    var s = P.sessions[sessionId];
    if (!s || !s.items) return null;
    for (var i = 0; i < s.items.length; i++) if (s.items[i].ex === exId) return s.items[i];
    return null;
  }

  function targetText(item, ex) {
    var r = item.reps[0] === item.reps[1] ? item.reps[0] : item.reps[0] + '-' + item.reps[1];
    return item.sets + ' × ' + r + (ex.unit === 's' ? ' s' : '');
  }

  function weekDates() {
    var now = new Date();
    var offset = (now.getDay() + 6) % 7;
    var mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
    var out = [];
    for (var i = 0; i < 7; i++) out.push(dateStr(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i)));
    return out;
  }

  /* ---------- écran « Séance » ---------- */

  function sessionCard(id, opts) {
    var s = P.sessions[id];
    opts = opts || {};
    var icon = s.icon || (s.type === 'strength' ? '🏋️' : '🏃');
    var meta = s.type === 'strength' ? s.items.length + ' exercices · ~' + s.minutes + ' min' : s.sub;
    return h('button', { class: 'card session-card' + (opts.accent ? ' accent' : ''), onclick: function () { startSession(id); } },
      h('div', { class: 'big' }, icon),
      h('div', { class: 'grow' },
        h('h3', null, s.name),
        h('div', { class: 'muted small' }, s.type === 'strength' ? s.sub + ' · ' + meta : meta)),
      h('div', { class: 'chev' }, '›'));
  }

  function orderedSessions() {
    function rank(id) {
      var r = 99;
      Object.keys(P.week).forEach(function (k) {
        if (P.week[k] === id) r = Math.min(r, (+k + 6) % 7);
      });
      return r;
    }
    return Object.keys(P.sessions).sort(function (a, b) { return rank(a) - rank(b); });
  }

  function sessionPreview(id) {
    var s = P.sessions[id];
    var card = h('div', { class: 'card accent' },
      h('div', { class: 'row spread' }, h('h3', null, s.name), h('span', { class: 'pill' }, s.sub)));
    if (s.type === 'strength') {
      s.items.forEach(function (it) {
        var e = P.exercises[it.ex];
        card.append(h('button', { class: 'list-item prev', onclick: function () { openExercise(it.ex); } },
          e.img ? h('img', { class: 'thumb sm', src: 'img/' + e.img + '/0.jpg', alt: '', loading: 'lazy' }) : null,
          h('div', { class: 'grow' }, e.name),
          h('div', { class: 'target' }, targetText(it, e))));
      });
    } else {
      card.append(h('div', { class: 'detail' }, s.tip));
    }
    card.append(h('button', { class: 'btn primary block', style: 'margin-top:12px', onclick: function () { startSession(id); } }, 'Commencer cette séance'));
    return card;
  }

  function viewToday() {
    var now = new Date();
    var dates = weekDates();
    var t = today();
    var selDate = ui.day && dates.indexOf(ui.day) >= 0 ? ui.day : t;
    var planned = P.week[parseDate(selDate).getDay()];
    var wrap = h('div', { class: 'page' });

    wrap.append(
      h('div', { class: 'eyebrow' }, cap(now.toLocaleDateString('fr-FR', { weekday: 'long' }))),
      h('h1', null, now.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })));

    var week = h('div', { class: 'week' });
    dates.forEach(function (d, i) {
      var done = store.sessions.some(function (s) { return s.date === d; });
      var pid = P.week[parseDate(d).getDay()];
      var ps = pid ? P.sessions[pid] : null;
      var tag = !ps ? '😴' : (ps.type === 'strength' ? ps.name : ps.icon);
      week.append(h('button', {
        class: 'd' + (done ? ' done' : '') + (d === t ? ' today' : '') + (d === selDate ? ' sel' : ''),
        'aria-label': cap(fmtDate(d, true)) + ' : ' + (ps ? ps.name : 'repos'),
        onclick: function () { ui.day = d; render(); }
      }, DAY_LETTERS[i], h('b', null, parseDate(d).getDate()), h('span', { class: 'tag' }, tag)));
    });
    wrap.append(week);

    var muscuCount = store.sessions.filter(function (s) {
      return s.type === 'strength' && dates.indexOf(s.date) >= 0;
    }).length;
    wrap.append(h('div', { class: 'muted small' }, 'Musculation cette semaine : ' + muscuCount + ' / 4'));

    if (store.draft) {
      var ds = P.sessions[store.draft.sessionId];
      wrap.append(
        h('h2', null, 'Séance en cours'),
        h('div', { class: 'card accent' },
          h('h3', null, ds ? ds.name : 'Séance'),
          h('div', { class: 'muted small' }, 'Commencée à ' + new Date(store.draft.startedAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })),
          h('div', { class: 'row', style: 'margin-top:12px' },
            h('button', { class: 'btn primary grow', onclick: function () { ui.view = 'session'; render(); window.scrollTo(0, 0); lock(); } }, 'Reprendre'),
            h('button', { class: 'btn danger', onclick: discardDraft }, 'Abandonner'))));
    }

    wrap.append(h('h2', null, selDate === t ? 'Aujourd\'hui' : cap(fmtDate(selDate, true))));
    store.sessions.filter(function (z) { return z.date === selDate; }).forEach(function (z) {
      wrap.append(h('div', { class: 'card ok' },
        h('div', { class: 'small', style: 'color:var(--ok);font-weight:700' }, '✓ Séance faite'),
        h('h3', null, z.name),
        h('div', { class: 'muted small' }, sessionSummary(z))));
    });
    if (planned) wrap.append(sessionPreview(planned));
    else wrap.append(h('div', { class: 'card' },
      h('h3', null, 'Jour de repos 😴'),
      h('div', { class: 'muted small' }, 'Récupération, étirements ou une bonne marche. Les muscles se construisent pendant le repos.')));

    var others = orderedSessions().filter(function (id) { return id !== planned; });
    wrap.append(h('h2', null, 'Faire une autre séance'));
    others.forEach(function (id) { wrap.append(sessionCard(id)); });
    return wrap;
  }

  function startSession(id) {
    var s = P.sessions[id];
    if (store.draft && store.draft.sessionId !== id) {
      if (!confirm('Une séance est déjà en cours. La remplacer par celle-ci ?')) return;
      store.draft = null;
    }
    if (!store.draft) {
      var ex = {};
      if (s.type === 'strength') {
        s.items.forEach(function (it) {
          var sg = suggest(it.ex, it);
          var kg = sg && sg.kg ? fmt(sg.kg) : '';
          ex[it.ex] = [];
          for (var i = 0; i < it.sets; i++) ex[it.ex].push({ kg: kg, reps: '', done: false });
        });
      }
      store.draft = {
        sessionId: id, date: today(), startedAt: Date.now(), ex: ex,
        cardio: { activity: s.activity || 'Vélo', minutes: '', note: '' }
      };
      save();
    }
    ui.view = 'session';
    render();
    window.scrollTo(0, 0);
    lock();
  }

  function discardDraft() {
    if (!confirm('Abandonner la séance en cours ? Les séries saisies seront perdues.')) return;
    store.draft = null;
    save();
    stopRest(false);
    unlock();
    ui.view = null;
    render();
  }

  /* ---------- vue séance ---------- */

  function viewSession() {
    var d = store.draft;
    var s = P.sessions[d.sessionId];
    var wrap = h('div', { class: 'page' });

    var elapsed = h('span', { class: 'pill' }, '0 min');
    function tickElapsed() { elapsed.textContent = Math.max(0, Math.round((Date.now() - d.startedAt) / 60000)) + ' min'; }
    tickElapsed();
    clearInterval(viewSession.iv);
    viewSession.iv = setInterval(function () {
      if (!elapsed.isConnected) { clearInterval(viewSession.iv); return; }
      tickElapsed();
    }, 30000);

    wrap.append(h('div', { class: 'sticky-top' },
      h('button', { class: 'btn small ghost', onclick: function () { ui.view = null; render(); window.scrollTo(0, 0); } }, '‹ Retour'),
      h('div', { class: 'title' }, s.name),
      elapsed));

    if (s.type === 'cardio') {
      wrap.append(viewCardio(s));
      return wrap;
    }

    s.items.forEach(function (it) { wrap.append(exerciseCard(d, s, it)); });

    wrap.append(h('div', { style: 'margin:20px 0' },
      h('button', { class: 'btn ok block', onclick: finishStrength }, 'Terminer la séance')));
    return wrap;
  }

  function exerciseCard(d, s, it) {
    var e = P.exercises[it.ex];
    var sg = suggest(it.ex, it);
    var isTime = e.unit === 's';
    var setsBox = h('div', { class: 'sets' });

    function setRow(i) {
      var st = d.ex[it.ex][i];
      var row = h('div', { class: 'set' + (isTime ? ' time' : '') + (st.done ? ' done' : '') });
      var kgIn = isTime ? null : h('input', {
        type: 'text', inputmode: 'decimal', placeholder: 'kg', value: st.kg, 'aria-label': 'Charge en kg, série ' + (i + 1),
        oninput: function (ev) { st.kg = ev.target.value; save(); }
      });
      var repsIn = h('input', {
        type: 'text', inputmode: 'numeric', placeholder: isTime ? 'sec' : (it.reps[0] + '-' + it.reps[1]), value: st.reps,
        'aria-label': (isTime ? 'Secondes' : 'Répétitions') + ', série ' + (i + 1),
        oninput: function (ev) { st.reps = ev.target.value; save(); }
      });
      var btn = h('button', { class: 'check', 'aria-label': 'Valider la série ' + (i + 1) }, '✓');
      btn.addEventListener('click', function () {
        if (!st.done) {
          var r = num(st.reps);
          if (!(r > 0)) { toast(isTime ? 'Indique la durée en secondes' : 'Indique les répétitions'); repsIn.focus(); return; }
          st.done = true;
          row.classList.add('done');
          startRest(e.rest || 90);
        } else {
          st.done = false;
          row.classList.remove('done');
        }
        save();
      });
      row.append(h('div', { class: 'n' }, i + 1));
      if (kgIn) row.append(kgIn);
      row.append(repsIn, btn);
      return row;
    }

    function fillSets() {
      setsBox.replaceChildren();
      setsBox.append(h('div', { class: 'set-labels' + (isTime ? ' time' : '') },
        h('span'), isTime ? null : h('span', null, 'kg'), h('span', null, isTime ? 'secondes' : 'répétitions'), h('span')));
      d.ex[it.ex].forEach(function (_, i) { setsBox.append(setRow(i)); });
      setsBox.append(h('div', { class: 'set-tools' },
        h('button', { class: 'btn small ghost', onclick: function () {
          var arr = d.ex[it.ex];
          var prev = arr[arr.length - 1];
          arr.push({ kg: prev ? prev.kg : '', reps: '', done: false });
          save(); fillSets();
        } }, '+ série'),
        d.ex[it.ex].length > 1 ? h('button', { class: 'btn small ghost', onclick: function () {
          d.ex[it.ex].pop(); save(); fillSets();
        } }, '− série') : null));
    }
    fillSets();

    var thumb = e.img
      ? h('img', { class: 'thumb', src: 'img/' + e.img + '/0.jpg', alt: '', loading: 'lazy' })
      : h('div', { class: 'thumb empty' }, '🏋️');

    return h('div', { class: 'card' },
      h('button', { class: 'ex-head', onclick: function () { openExercise(it.ex); }, 'aria-label': 'Voir l\'exercice ' + e.name },
        thumb,
        h('div', { class: 'grow' },
          h('h3', null, e.name),
          h('div', { class: 'target' }, targetText(it, e)),
          h('div', { class: 'muted small' }, e.muscles)),
        h('div', { class: 'chev' }, 'ⓘ')),
      sg ? h('div', { class: 'hint' }, sg.text, sg.hint ? h('br') : null,
        sg.hint ? h('span', { class: sg.ready ? 'go' : '' }, sg.hint) : null)
        : h('div', { class: 'hint' }, 'Première fois : commence léger pour trouver ta charge de travail.'),
      setsBox);
  }

  function finishStrength() {
    var d = store.draft;
    var s = P.sessions[d.sessionId];
    var exs = [];
    s.items.forEach(function (it) {
      var e = P.exercises[it.ex];
      var sets = [];
      d.ex[it.ex].forEach(function (st) {
        var reps = num(st.reps);
        if (!(reps > 0)) return;
        var kg = e.unit === 's' ? 0 : num(st.kg);
        sets.push({ kg: isFinite(kg) ? kg : 0, reps: reps });
      });
      if (sets.length) exs.push({ ex: it.ex, sets: sets });
    });
    if (!exs.length) { toast('Saisis au moins une série avant de terminer'); return; }
    var entry = {
      id: uid(), date: d.date, startedAt: d.startedAt, type: 'strength',
      sessionId: d.sessionId, name: s.name,
      durationMin: Math.max(1, Math.round((Date.now() - d.startedAt) / 60000)),
      ex: exs
    };
    store.sessions.push(entry);
    store.draft = null;
    sortData();
    save();
    stopRest(false);
    unlock();
    toast('Séance enregistrée, bien joué 💪');
    ui.tab = 'history';
    ui.view = null;
    ui.openId = entry.id;
    render();
    window.scrollTo(0, 0);
  }

  function viewCardio(s) {
    var d = store.draft;
    var c = d.cardio;
    var sel = h('select', { onchange: function (ev) { c.activity = ev.target.value; save(); } },
      P.cardioActivities.map(function (a) { return h('option', { value: a }, a); }));
    sel.value = c.activity;
    return h('div', null,
      h('div', { class: 'card' },
        h('div', { class: 'row' }, h('div', { class: 'big', style: 'font-size:32px' }, s.icon || '🏃'),
          h('div', null, h('h3', null, s.name), h('div', { class: 'muted small' }, s.tip || s.sub)))),
      h('div', { class: 'card form' },
        h('div', null, h('label', null, 'Activité'), sel),
        h('div', null, h('label', null, 'Durée (minutes)'),
          h('input', { type: 'text', inputmode: 'numeric', placeholder: '35', value: c.minutes,
            oninput: function (ev) { c.minutes = ev.target.value; save(); } })),
        h('div', null, h('label', null, 'Réglages / ressenti (facultatif)'),
          h('input', { type: 'text', placeholder: 'Inclinaison 6 %, 5,5 km/h, niveau 8…', value: c.note,
            oninput: function (ev) { c.note = ev.target.value; save(); } }))),
      h('div', { style: 'margin:20px 0' },
        h('button', { class: 'btn ok block', onclick: finishCardio }, 'Terminer la séance')));
  }

  function finishCardio() {
    var d = store.draft;
    var s = P.sessions[d.sessionId];
    var min = num(d.cardio.minutes);
    if (!(min > 0)) { toast('Indique la durée en minutes'); return; }
    var entry = {
      id: uid(), date: d.date, startedAt: d.startedAt, type: 'cardio',
      sessionId: d.sessionId, name: s.name, activity: d.cardio.activity,
      minutes: min, note: d.cardio.note || ''
    };
    store.sessions.push(entry);
    store.draft = null;
    sortData();
    save();
    unlock();
    toast('Cardio enregistré 👏');
    ui.tab = 'history';
    ui.view = null;
    ui.openId = entry.id;
    render();
    window.scrollTo(0, 0);
  }

  /* ---------- fiche exercice (modale) ---------- */

  var modalIv = null;
  function closeModal() {
    clearInterval(modalIv);
    var m = $('#modal');
    m.hidden = true;
    m.replaceChildren();
  }
  $('#modal').addEventListener('click', function (ev) { if (ev.target.id === 'modal') closeModal(); });

  function openExercise(exId) {
    var e = P.exercises[exId];
    var m = $('#modal');
    m.replaceChildren();
    clearInterval(modalIv);

    var sheet = h('div', { class: 'sheet', role: 'dialog', 'aria-label': e.name });
    sheet.append(h('div', { class: 'row spread' },
      h('h3', { style: 'font-size:20px' }, e.name),
      h('button', { class: 'btn small ghost', onclick: closeModal }, 'Fermer')));
    sheet.append(h('div', { class: 'muted' }, e.muscles));

    if (e.img) {
      var imgs = [0, 1].map(function (i) {
        return h('img', { src: 'img/' + e.img + '/' + i + '.jpg', alt: e.name + ' (position ' + (i ? 'finale' : 'de départ') + ')', class: i ? '' : 'on' });
      });
      sheet.append(h('div', { class: 'demo' }, imgs), h('div', { class: 'legend' }, 'Position de départ ↔ position d\'arrivée'));
      var cur = 0;
      modalIv = setInterval(function () {
        cur = 1 - cur;
        imgs[0].classList.toggle('on', cur === 0);
        imgs[1].classList.toggle('on', cur === 1);
      }, 1000);
    }

    sheet.append(h('h2', { style: 'margin-top:12px' }, 'À retenir'),
      h('ul', { class: 'tips' }, e.tips.map(function (t) { return h('li', null, t); })));

    var last = lastFor(exId);
    if (last) {
      var sg = suggest(exId, null);
      sheet.append(h('h2', null, 'Ta dernière séance'),
        h('div', { class: 'muted' }, fmtDate(last.session.date, true) + ' : ' + sg.text.replace('Dernière fois : ', '')));
    }
    m.append(sheet);
    m.hidden = false;
  }

  function openRecipe(r) {
    var m = $('#modal');
    m.replaceChildren();
    clearInterval(modalIv);
    m.append(h('div', { class: 'sheet', role: 'dialog', 'aria-label': r.name },
      h('div', { class: 'row spread' },
        h('h3', { style: 'font-size:20px' }, r.icon + ' ' + r.name),
        h('button', { class: 'btn small ghost', onclick: closeModal }, 'Fermer')),
      h('div', { class: 'stats' },
        h('div', { class: 'stat' }, h('b', null, r.kcal), h('span', null, 'kcal / portion')),
        h('div', { class: 'stat' }, h('b', null, r.prot + ' g'), h('span', null, 'protéines')),
        h('div', { class: 'stat' }, h('b', null, r.minutes + ' min'), h('span', null, r.portions + ' portion' + (r.portions > 1 ? 's' : '')))),
      h('div', { class: 'card ok small' }, r.light),
      h('h2', null, 'Ingrédients'),
      h('ul', { class: 'tips' }, r.ingredients.map(function (t) { return h('li', null, t); })),
      h('h2', null, 'Préparation'),
      h('ol', { class: 'tips' }, r.steps.map(function (t) { return h('li', null, t); }))));
    m.hidden = false;
  }

  /* ---------- minuteur de repos ---------- */

  var rest = { end: 0, iv: null };
  var actx = null;

  function beep() {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator();
      var g = actx.createGain();
      o.connect(g); g.connect(actx.destination);
      o.frequency.value = 880; g.gain.value = 0.15;
      o.start(); o.stop(actx.currentTime + 0.3);
    } catch (e) { /* ignoré */ }
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  }

  function renderRest(left, finished) {
    var bar = $('#timerbar');
    bar.hidden = false;
    bar.classList.toggle('done', !!finished);
    bar.replaceChildren();
    if (finished) {
      bar.append(h('div', { class: 't' }, 'Repos terminé ✔'));
      return;
    }
    var mm = Math.floor(left / 60);
    var ss = left % 60;
    bar.append(
      h('div', null, h('div', { class: 'small' }, 'Repos')),
      h('div', { class: 't' }, mm + ':' + pad(ss)),
      h('button', { onclick: function () { rest.end += 15000; tickRest(); } }, '+15 s'),
      h('button', { onclick: function () { stopRest(false); } }, 'Passer'));
  }

  function tickRest() {
    var left = Math.ceil((rest.end - Date.now()) / 1000);
    if (left <= 0) {
      clearInterval(rest.iv);
      rest.iv = null;
      renderRest(0, true);
      beep();
      setTimeout(function () { if (!rest.iv) $('#timerbar').hidden = true; }, 3000);
      return;
    }
    renderRest(left, false);
  }

  function startRest(sec) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
    } catch (e) { /* ignoré */ }
    clearInterval(rest.iv);
    rest.end = Date.now() + sec * 1000;
    tickRest();
    rest.iv = setInterval(tickRest, 250);
  }

  function stopRest() {
    clearInterval(rest.iv);
    rest.iv = null;
    $('#timerbar').hidden = true;
  }

  /* ---------- écran maintenu allumé pendant la séance ---------- */

  var wl = null;
  function lock() {
    try {
      if ('wakeLock' in navigator && !wl) {
        navigator.wakeLock.request('screen').then(function (l) {
          wl = l;
          l.addEventListener('release', function () { wl = null; });
        }).catch(function () { /* ignoré */ });
      }
    } catch (e) { /* ignoré */ }
  }
  function unlock() {
    if (wl) { wl.release().catch(function () {}); wl = null; }
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && ui.view === 'session') lock();
  });

  /* ---------- graphiques ---------- */

  function svgEl(tag, attrs) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    return el;
  }

  function lineChart(points, opts) {
    opts = opts || {};
    if (!points.length) return h('div', { class: 'empty' }, 'Pas encore de données');
    var W = 320, H = 180, pl = 38, pr = 12, pt = 12, pb = 26;
    var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'chart', role: 'img', 'aria-label': opts.label || 'Graphique' });
    var ys = points.map(function (p) { return p.y; });
    if (opts.target != null) ys.push(opts.target);
    var minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys);
    if (minY === maxY) { minY -= 1; maxY += 1; }
    var padY = (maxY - minY) * 0.15;
    minY -= padY; maxY += padY;
    var xs = points.map(function (p) { return p.x; });
    var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs);
    if (minX === maxX) { minX -= 864e5; maxX += 864e5; }
    function sx(x) { return pl + (x - minX) / (maxX - minX) * (W - pl - pr); }
    function sy(y) { return pt + (1 - (y - minY) / (maxY - minY)) * (H - pt - pb); }

    for (var i = 0; i < 3; i++) {
      var v = minY + (maxY - minY) * i / 2;
      var y = sy(v);
      svg.append(svgEl('line', { x1: pl, x2: W - pr, y1: y, y2: y, class: 'grid' }));
      var tx = svgEl('text', { x: pl - 6, y: y + 3, 'text-anchor': 'end' });
      tx.textContent = fmt(Math.round(v * 10) / 10);
      svg.append(tx);
    }
    if (opts.target != null) {
      svg.append(svgEl('line', { x1: pl, x2: W - pr, y1: sy(opts.target), y2: sy(opts.target), class: 'tgt' }));
    }
    var d = points.map(function (p, i) { return (i ? 'L' : 'M') + sx(p.x).toFixed(1) + ' ' + sy(p.y).toFixed(1); }).join(' ');
    svg.append(svgEl('path', { d: d, class: 'line' }));
    points.forEach(function (p) {
      svg.append(svgEl('circle', { cx: sx(p.x).toFixed(1), cy: sy(p.y).toFixed(1), r: 3.5, class: 'dot' }));
    });
    var a = svgEl('text', { x: pl, y: H - 6 });
    a.textContent = new Date(Math.min.apply(null, xs)).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
    var b = svgEl('text', { x: W - pr, y: H - 6, 'text-anchor': 'end' });
    b.textContent = new Date(Math.max.apply(null, xs)).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
    svg.append(a, b);
    return svg;
  }

  /* ---------- écran « Programme » ---------- */

  function viewProgram() {
    var wrap = h('div', { class: 'page' }, h('h1', null, 'Programme'));
    wrap.append(h('div', { class: 'muted small' }, 'Touche un exercice pour voir comment le faire.'));

    orderedSessions().forEach(function (id) {
      var s = P.sessions[id];
      var card = h('div', { class: 'card' },
        h('div', { class: 'row spread' }, h('h3', null, s.name),
          h('span', { class: 'pill' }, (function () {
            var days = Object.keys(P.week).filter(function (k) { return P.week[k] === id; });
            var names = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
            return days.map(function (k) { return names[+k]; }).join(', ') || '—';
          })())),
        h('div', { class: 'muted small' }, s.sub));
      if (s.type === 'strength') {
        s.items.forEach(function (it) {
          var e = P.exercises[it.ex];
          card.append(h('button', { class: 'list-item', style: 'width:100%;background:none;border:0;border-bottom:1px solid var(--line);color:inherit;text-align:left', onclick: function () { openExercise(it.ex); } },
            e.img ? h('img', { class: 'thumb', style: 'width:44px;height:44px', src: 'img/' + e.img + '/0.jpg', alt: '', loading: 'lazy' }) : null,
            h('div', { class: 'grow' }, e.name),
            h('div', { class: 'target' }, targetText(it, e))));
        });
      } else {
        card.append(h('div', { class: 'detail' }, s.tip));
      }
      wrap.append(card);
    });

    wrap.append(h('h2', null, 'Mes données'),
      h('div', { class: 'card' },
        h('div', { class: 'muted small', style: 'margin-bottom:10px' }, 'Tout est enregistré sur ton téléphone uniquement. Fais une sauvegarde de temps en temps, surtout avant de changer de téléphone ou d\'effacer les données du navigateur.'),
        h('div', { class: 'row' },
          h('button', { class: 'btn grow', onclick: exportData }, 'Sauvegarder'),
          h('label', { class: 'btn grow', style: 'text-align:center;margin:0;color:var(--text);font-size:16px' }, 'Restaurer',
            h('input', { type: 'file', accept: 'application/json,.json', style: 'display:none', onchange: importData }))),
        h('button', { class: 'btn danger block', style: 'margin-top:10px', onclick: resetAll }, 'Tout effacer')),
      h('div', { class: 'muted small', style: 'margin:16px 0' },
        'Photos des exercices : base libre « Free Exercise DB » (domaine public).'));
    return wrap;
  }

  function exportData() {
    var blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'muscu-sauvegarde-' + today() + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  function importData(ev) {
    var f = ev.target.files && ev.target.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var data = JSON.parse(r.result);
        if (!data || data.v !== 1 || !Array.isArray(data.sessions) || !Array.isArray(data.weights)) throw new Error('format');
        if (!confirm('Remplacer toutes les données actuelles par cette sauvegarde ?')) return;
        store = data;
        store.draft = store.draft || null;
        sortData();
        save();
        toast('Sauvegarde restaurée');
        render();
      } catch (e) { toast('Fichier de sauvegarde non valide'); }
    };
    r.readAsText(f);
    ev.target.value = '';
  }

  function resetAll() {
    if (!confirm('Effacer toutes les séances et le suivi du poids ? Cette action est définitive.')) return;
    store = emptyStore();
    save();
    stopRest();
    toast('Données effacées');
    render();
  }

  /* ---------- écran « Repas » ---------- */

  function viewFood() {
    var F = window.FOOD;
    var wrap = h('div', { class: 'page' }, h('h1', null, 'Alimentation'),
      h('div', { class: 'card accent' },
        h('h3', null, 'Manger beaucoup, pour peu de calories'),
        h('ul', { class: 'tips small' }, F.tips.map(function (t) { return h('li', null, t); }))));
    var cats = [];
    F.recipes.forEach(function (r) { if (cats.indexOf(r.cat) < 0) cats.push(r.cat); });
    cats.forEach(function (c) {
      wrap.append(h('h2', null, c), h('div', { class: 'card' }, F.recipes.filter(function (r) { return r.cat === c; }).map(function (r) {
        return h('button', { class: 'list-item prev', onclick: function () { openRecipe(r); } },
          h('div', { class: 'thumb sm empty', style: 'padding:0;font-size:24px', 'aria-hidden': 'true' }, r.icon),
          h('div', { class: 'grow' }, r.name, h('div', { class: 'muted small' }, r.minutes + ' min · ' + r.prot + ' g de protéines')),
          h('div', { class: 'target' }, r.kcal + ' kcal'));
      })));
    });
    wrap.append(h('div', { class: 'muted small', style: 'margin:16px 0' },
      'Valeurs par portion, approximatives : elles varient selon les marques.'));
    return wrap;
  }

  /* ---------- écran « Historique » ---------- */

  function exercisesWithData() {
    var seen = {};
    store.sessions.forEach(function (s) { (s.ex || []).forEach(function (e) { seen[e.ex] = true; }); });
    return Object.keys(P.exercises).filter(function (k) { return seen[k]; });
  }

  function sessionSummary(s) {
    if (s.type === 'cardio') return s.activity + ' · ' + fmt(s.minutes) + ' min' + (s.note ? ' · ' + s.note : '');
    var sets = s.ex.reduce(function (n, e) { return n + e.sets.length; }, 0);
    return s.ex.length + ' exercices · ' + sets + ' séries' + (s.durationMin ? ' · ' + s.durationMin + ' min' : '');
  }

  function viewHistory() {
    var wrap = h('div', { class: 'page' }, h('h1', null, 'Historique'));

    var withData = exercisesWithData();
    wrap.append(h('h2', { style: 'margin-top:4px' }, 'Progression'));
    if (!withData.length) {
      wrap.append(h('div', { class: 'card empty' }, 'Termine ta première séance pour voir ta progression ici.'));
    } else {
      if (!ui.histEx || withData.indexOf(ui.histEx) < 0) ui.histEx = withData[0];
      var sel = h('select', { onchange: function (ev) { ui.histEx = ev.target.value; render(); } },
        withData.map(function (k) { return h('option', { value: k }, P.exercises[k].name); }));
      sel.value = ui.histEx;
      var e = P.exercises[ui.histEx];
      var pts = [];
      store.sessions.forEach(function (s) {
        (s.ex || []).forEach(function (x) {
          if (x.ex !== ui.histEx) return;
          var vals = x.sets.map(function (st) { return e.unit === 's' || !st.kg ? st.reps : st.kg; });
          pts.push({ x: parseDate(s.date).getTime(), y: Math.max.apply(null, vals) });
        });
      });
      var unitLabel = e.unit === 's' ? 's' : (pts.length && store.sessions.some(function (s) {
        return (s.ex || []).some(function (x) { return x.ex === ui.histEx && x.sets.some(function (st) { return st.kg > 0; }); });
      }) ? 'kg' : 'reps');
      var best = Math.max.apply(null, pts.map(function (p) { return p.y; }));
      wrap.append(h('div', { class: 'card' }, sel,
        h('div', { class: 'muted small', style: 'margin:10px 0 4px' }, 'Meilleure série par séance (' + unitLabel + ')'),
        lineChart(pts, { label: 'Progression ' + e.name }),
        h('div', { class: 'muted small' }, 'Record : ' + fmt(best) + ' ' + unitLabel + ' · ' + pts.length + ' séance' + (pts.length > 1 ? 's' : ''))));
    }

    wrap.append(h('h2', null, 'Séances'));
    if (!store.sessions.length) {
      wrap.append(h('div', { class: 'card empty' }, 'Aucune séance enregistrée pour l\'instant.'));
    } else {
      store.sessions.slice().reverse().forEach(function (s) { wrap.append(historyCard(s)); });
    }
    return wrap;
  }

  function historyCard(s) {
    var open = ui.openId === s.id;
    var card = h('div', { class: 'card' },
      h('button', { class: 'ex-head', onclick: function () { ui.openId = open ? null : s.id; render(); } },
        h('div', { class: 'grow' },
          h('div', { class: 'muted small' }, cap(fmtDate(s.date, true))),
          h('h3', null, s.name),
          h('div', { class: 'muted small' }, sessionSummary(s))),
        h('div', { class: 'chev' }, open ? '⌃' : '⌄')));
    if (open) {
      var det = h('div', { class: 'detail' });
      if (s.type === 'strength') {
        s.ex.forEach(function (x) {
          var e = P.exercises[x.ex];
          var line = x.sets.map(function (st) {
            return e && e.unit === 's' ? st.reps + ' s' : (st.kg ? fmt(st.kg) + ' kg × ' + st.reps : st.reps + ' reps');
          }).join(' · ');
          det.append(h('div', null, h('b', null, e ? e.name : x.ex), h('br'), line));
        });
      } else if (s.note) {
        det.append(h('div', null, s.note));
      }
      card.append(det, h('button', { class: 'btn danger small', style: 'margin-top:12px', onclick: function () {
        if (!confirm('Supprimer cette séance de l\'historique ?')) return;
        store.sessions = store.sessions.filter(function (z) { return z.id !== s.id; });
        save(); render();
      } }, 'Supprimer'));
    }
    return card;
  }

  /* ---------- écran « Poids » ---------- */

  function viewWeight() {
    var wrap = h('div', { class: 'page' }, h('h1', null, 'Suivi du poids'));
    var ws = store.weights;

    if (ws.length) {
      var first = ws[0].kg, cur = ws[ws.length - 1].kg;
      var diff = cur - first;
      wrap.append(h('div', { class: 'stats' },
        h('div', { class: 'stat' }, h('b', null, fmt(first)), h('span', null, 'départ (kg)')),
        h('div', { class: 'stat' }, h('b', null, fmt(cur)), h('span', null, 'actuel (kg)')),
        h('div', { class: 'stat' }, h('b', { style: 'color:' + (diff <= 0 ? 'var(--ok)' : 'var(--accent)') }, (diff > 0 ? '+' : '') + fmt(Math.round(diff * 10) / 10)), h('span', null, 'écart (kg)'))));
      if (store.target) {
        var left = cur - store.target;
        wrap.append(h('div', { class: 'muted small' }, left > 0
          ? 'Objectif ' + fmt(store.target) + ' kg : encore ' + fmt(Math.round(left * 10) / 10) + ' kg à perdre.'
          : 'Objectif ' + fmt(store.target) + ' kg atteint 🎉'));
      }
    }

    wrap.append(h('div', { class: 'card' },
      lineChart(ws.map(function (w) { return { x: parseDate(w.date).getTime(), y: w.kg }; }),
        { target: store.target || null, label: 'Évolution du poids' })));

    var dateIn = h('input', { type: 'date', value: today() });
    var kgIn = h('input', { type: 'text', inputmode: 'decimal', placeholder: ws.length ? fmt(ws[ws.length - 1].kg) : '120' });
    var waistIn = h('input', { type: 'text', inputmode: 'decimal', placeholder: 'cm' });
    wrap.append(h('h2', null, 'Ajouter une mesure'),
      h('div', { class: 'card form' },
        h('div', { class: 'two' },
          h('div', null, h('label', null, 'Date'), dateIn),
          h('div', null, h('label', null, 'Poids (kg)'), kgIn)),
        h('div', null, h('label', null, 'Tour de taille (cm, facultatif)'), waistIn),
        h('button', { class: 'btn primary block', onclick: function () {
          var kg = num(kgIn.value);
          if (!(kg > 20 && kg < 400)) { toast('Indique un poids valide'); return; }
          if (!dateIn.value) { toast('Choisis une date'); return; }
          var waist = num(waistIn.value);
          store.weights = store.weights.filter(function (w) { return w.date !== dateIn.value; });
          store.weights.push({ date: dateIn.value, kg: kg, waist: isFinite(waist) ? waist : null });
          sortData(); save(); toast('Mesure ajoutée'); render();
        } }, 'Enregistrer')));

    var tgtIn = h('input', { type: 'text', inputmode: 'decimal', placeholder: 'ex. 100', value: store.target ? fmt(store.target) : '' });
    wrap.append(h('h2', null, 'Poids visé'),
      h('div', { class: 'card' },
        h('div', { class: 'row' }, tgtIn,
          h('button', { class: 'btn', onclick: function () {
            var t = num(tgtIn.value);
            store.target = t > 20 && t < 400 ? t : null;
            save(); toast(store.target ? 'Objectif enregistré' : 'Objectif retiré'); render();
          } }, 'OK'))));

    if (ws.length) {
      wrap.append(h('h2', null, 'Mesures'));
      var card = h('div', { class: 'card' });
      ws.slice().reverse().forEach(function (w) {
        card.append(h('div', { class: 'list-item' },
          h('div', { class: 'grow' }, h('b', null, fmt(w.kg) + ' kg'),
            w.waist ? h('span', { class: 'muted' }, ' · taille ' + fmt(w.waist) + ' cm') : null,
            h('div', { class: 'muted small' }, cap(fmtDate(w.date, true)))),
          h('button', { class: 'btn small ghost', 'aria-label': 'Supprimer la mesure', onclick: function () {
            if (!confirm('Supprimer cette mesure ?')) return;
            store.weights = store.weights.filter(function (z) { return z.date !== w.date; });
            save(); render();
          } }, '✕')));
      });
      wrap.append(card);
    }
    return wrap;
  }

  /* ---------- démarrage ---------- */

  render();
  if (store.draft) lock();

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* ignoré */ });
    });
  }
})();
