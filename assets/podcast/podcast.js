(() => {
  'use strict';
  const KEY = 'hse-progress-v1', BUCKET = 5, $ = id => document.getElementById(id);
  const audio = $('audio'), seek = $('seek'), RATES = [1, 1.25, 1.5, 1.75, 2, 0.8];
  let store = { rate: 1, current: null, eps: {} };
  try { store = Object.assign(store, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
  const fmt = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const cards = [...document.querySelectorAll('button.ep')];
  let ep = null, st = null, lastT = null, lastCue = -1, lastSave = 0, token = 0;

  // heard: array of 0/1, one per 5 s of audio. Only time actually played counts, so skipping ahead does not.
  const state = id => store.eps[id] || (store.eps[id] = { pos: 0, heard: [], done: false, tasks: [], quiz: [] });
  const share = (h, a, b) => { let n = 0, c = 0; for (let i = Math.floor(a / BUCKET); i < Math.ceil(b / BUCKET); i++) { n++; if (h[i]) c++; } return n ? c / n : 0; };

  function drawList() {
    let done = 0;
    cards.forEach(c => {
      const s = store.eps[c.dataset.id], sec = +c.dataset.seconds, p = s ? (s.done ? 1 : share(s.heard, 0, sec)) : 0;
      if (s && s.done) done++;
      c.querySelector('.ep-state').textContent = s && s.done ? 'Finished' : p > 0 ? Math.max(1, Math.floor(p * 100)) + '% heard' : Math.round(sec / 60) + ' min';
      c.querySelector('i').style.width = p * 100 + '%';
      c.setAttribute('aria-pressed', String(!!ep && ep.id === c.dataset.id));
    });
    $('hse-total').textContent = done + ' of ' + cards.length + (cards.length === 1 ? ' episode' : ' episodes') + ' finished';
  }
  function drawHeard() {
    const box = $('heard'), D = ep.seconds; box.textContent = '';
    for (let i = 0, n = Math.ceil(D / BUCKET); i < n; i++) {
      if (!st.heard[i]) continue;
      let j = i; while (j < n && st.heard[j]) j++;
      const r = el('i'); r.style.left = i * BUCKET / D * 100 + '%'; r.style.width = (Math.min(j * BUCKET, D) - i * BUCKET) / D * 100 + '%'; box.append(r); i = j;
    }
    ep.chapters.slice(1).forEach(c => { const t = el('b'); t.style.left = c.s / D * 100 + '%'; box.append(t); });
    ep.chapters.forEach((c, i) => {
      const row = $('chapters').children[i], p = share(st.heard, c.s, c.e), all = p >= .9;
      row.classList.toggle('heard-all', all);
      row.querySelector('.c-state').textContent = all ? '✓ Heard' : p > 0 ? Math.max(1, Math.floor(p * 100)) + '%' : fmt(c.e - c.s);
    });
    $('heard-label').textContent = Math.floor(share(st.heard, 0, D) * 100) + '% heard';
    $('finish').textContent = st.done ? 'Mark as not finished' : 'Mark as finished';
    drawList();
  }
  function drawTime() {
    const t = audio.readyState ? audio.currentTime : st.pos;
    seek.value = t; seek.setAttribute('aria-valuetext', fmt(t) + ' of ' + fmt(ep.seconds)); $('time').textContent = fmt(t);
    let c = 0; ep.chapters.forEach((x, i) => { if (t >= x.s - .05) c = i; });
    $('now-chapter').textContent = 'Chapter ' + (c + 1) + ' of ' + ep.chapters.length + ': ' + ep.chapters[c].t;
    [...$('chapters').children].forEach((r, i) => r.classList.toggle('on', i === c));
    let q = -1; ep.cues.forEach((x, i) => { if (t >= x.s - .05) q = i; });
    if (q !== lastCue) {
      const box = $('transcript'), old = box.querySelector('.on'); if (old) old.classList.remove('on');
      const n = box.querySelector('[data-i="' + q + '"]');
      if (n) { n.classList.add('on'); if (!box.matches(':hover')) box.scrollTop = n.offsetTop - box.clientHeight / 3; }
      lastCue = q;
    }
  }
  function jump(t, play) {
    st.pos = t; lastT = null;
    if (audio.readyState) audio.currentTime = t;
    drawTime(); save();
    if (play) start();
  }
  function start() {
    $('error').hidden = true;
    const p = audio.play(); if (p) p.catch(e => { if (e.name !== 'AbortError') fail(); });
  }
  function fail() { $('error').textContent = 'The audio did not load. Check your connection and press play again.'; $('error').hidden = false; }

  function drawEpisode() {
    $('now-title').textContent = ep.title; $('ep-desc').textContent = ep.description; $('dur').textContent = fmt(ep.seconds);
    seek.max = ep.seconds; $('download').href = ep.audio;
    const ch = $('chapters'); ch.textContent = '';
    ep.chapters.forEach(c => {
      const li = el('li'), b = el('button'); b.type = 'button';
      b.append(el('span', 'c-time', fmt(c.s)), el('span', 'c-title', c.t), el('span', 'c-state')); b.onclick = () => jump(c.s, true); li.append(b); ch.append(li);
    });
    const tr = $('transcript'); tr.textContent = ''; let who = null, ci = 0;
    ep.cues.forEach((q, i) => {
      while (ci < ep.chapters.length && q.s >= ep.chapters[ci].s - .05) { tr.append(el('h3', '', ep.chapters[ci++].t)); who = null; }
      if (q.h !== who) { tr.append(el('span', 'who', ep.hosts[q.h])); who = q.h; }
      const b = el('button', 'cue', q.t); b.type = 'button'; b.dataset.i = i; b.onclick = () => jump(q.s, true); tr.append(b);
    });
    $('takeaways').textContent = ''; ep.takeaways.forEach(t => $('takeaways').append(el('li', '', t)));
    $('refs').textContent = ''; ep.references.forEach(r => { const li = el('li'), a = el('a', '', r.title); a.href = r.url; li.append(r.who + '. ', a, '. ' + r.journal + '.'); $('refs').append(li); });
    drawQuiz(); drawTasks();
  }
  function drawQuiz() {
    const box = $('quiz'); box.textContent = '';
    ep.quiz.forEach((q, i) => {
      const f = el('fieldset'); f.append(el('legend', '', (i + 1) + '. ' + q.q));
      const why = el('p', 'why'); why.setAttribute('role', 'status');
      const show = () => { const a = st.quiz[i]; why.hidden = a == null; if (a != null) why.textContent = (a === q.correct ? 'Correct. ' : 'Not quite. ') + q.why; };
      q.a.forEach((o, j) => { const l = el('label'), r = el('input'); r.type = 'radio'; r.name = 'q' + i; r.checked = st.quiz[i] === j; r.onchange = () => { st.quiz[i] = j; save(); show(); score(); }; l.append(r, el('span', '', o)); f.append(l); });
      show(); f.append(why); box.append(f);
    });
    const s = el('p'), again = el('button', 'linkish', 'Try again'); again.type = 'button'; again.onclick = () => { st.quiz = []; save(); drawQuiz(); };
    const score = () => { const n = ep.quiz.filter((q, i) => st.quiz[i] != null).length; s.textContent = n < ep.quiz.length ? '' : 'Score: ' + ep.quiz.filter((q, i) => st.quiz[i] === q.correct).length + ' of ' + ep.quiz.length; again.hidden = n === 0; };
    score(); box.append(s, again);
  }
  function drawTasks() {
    const box = $('tasks'); box.textContent = '';
    ep.tasks.forEach((t, i) => { const l = el('label'), c = el('input'); c.type = 'checkbox'; c.checked = !!st.tasks[i]; c.onchange = () => { st.tasks[i] = c.checked; save(); }; l.append(c, el('span', '', t)); box.append(l); });
  }
  async function load(card, play) {
    if (ep && ep.id === card.dataset.id) { if (play) start(); return; }
    const mine = ++token;
    try {
      const r = await fetch(card.dataset.src); if (!r.ok) throw new Error(r.status);
      const data = await r.json(); if (mine !== token) return;
      audio.pause(); ep = data; st = state(ep.id); store.current = ep.id; lastCue = -1; lastT = null;
      $('player').hidden = $('episode').hidden = false; $('error').hidden = true;
      drawEpisode(); audio.src = ep.audio; audio.defaultPlaybackRate = audio.playbackRate = store.rate; $('rate').textContent = store.rate + '×';
      drawHeard(); drawTime(); save();
      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: ep.title, artist: 'Human Systems Engineering', album: 'Season 1' });
        const m = (k, f) => { try { navigator.mediaSession.setActionHandler(k, f); } catch (e) {} };
        m('seekbackward', () => skip(-15)); m('seekforward', () => skip(30));
      }
      if (play) start();
    } catch (e) { if (mine === token) { $('player').hidden = false; $('error').textContent = 'This episode did not load. Refresh the page to try again.'; $('error').hidden = false; } }
  }
  const skip = d => jump(Math.min(ep.seconds - 1, Math.max(0, (audio.readyState ? audio.currentTime : st.pos) + d)));

  audio.onloadedmetadata = () => { if (st.pos > 0 && st.pos < ep.seconds - 2) audio.currentTime = st.pos; };
  audio.onplay = () => { $('play').classList.add('playing'); $('play').setAttribute('aria-label', 'Pause'); };
  audio.onpause = () => { $('play').classList.remove('playing'); $('play').setAttribute('aria-label', 'Play'); if (st && audio.readyState) { st.pos = audio.currentTime; save(); } };
  audio.onerror = () => { if (ep) fail(); };
  audio.onseeking = () => { lastT = null; };
  audio.ontimeupdate = () => {
    if (!ep) return; const t = audio.currentTime;
    if (!audio.paused && !audio.seeking) {
      if (lastT != null && t > lastT && t - lastT < 5) {
        let changed = false;
        for (let i = Math.floor(lastT / BUCKET); i <= Math.floor(t / BUCKET); i++) if (!st.heard[i]) { st.heard[i] = 1; changed = true; }
        if (changed) { if (!st.done && share(st.heard, 0, ep.seconds) >= .95) st.done = true; drawHeard(); }
      }
      lastT = t; st.pos = t;
      if (Date.now() - lastSave > 2000) { save(); lastSave = Date.now(); }
    }
    drawTime();
  };
  audio.onended = () => { st.pos = 0; if (share(st.heard, 0, ep.seconds) >= .9) st.done = true; drawHeard(); save(); };
  $('play').onclick = () => audio.paused ? start() : audio.pause();
  $('back').onclick = () => skip(-15); $('fwd').onclick = () => skip(30);
  $('rate').onclick = () => { store.rate = RATES[(RATES.indexOf(store.rate) + 1) % RATES.length]; audio.defaultPlaybackRate = audio.playbackRate = store.rate; $('rate').textContent = store.rate + '×'; save(); };
  seek.oninput = () => jump(+seek.value);
  $('finish').onclick = () => { st.done = !st.done; save(); drawHeard(); };
  $('reset').onclick = () => { if (!confirm('Reset your listening progress, answers and checklist for this episode?')) return; audio.pause(); store.eps[ep.id] = null; st = state(ep.id); jump(0); drawQuiz(); drawTasks(); drawHeard(); save(); };
  cards.forEach(c => { c.onclick = () => load(c, true); });
  addEventListener('pagehide', save);
  drawList();
  const first = cards.find(c => c.dataset.id === store.current) || cards[0]; if (first) load(first, false);
})();
