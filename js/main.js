/* Spielsteuerung: Speicherstand, Uhr, Räume, Hinweise, Finale und Urkunde */
(() => {
  const KEY = 'krugBreakout_v1';
  const GAME_SEC = 30 * 60;          // 23:30 bis Mitternacht
  const HINT_MIN = 2;                // Strafminuten je Hinweis
  const $ = s => document.querySelector(s);
  const stage = $('#stage');
  let S = load();
  let leaveFns = [], hintStep = 0, clockTimer = null;

  function blank() { return { v: 1, name: '', kurs: '', started: 0, idx: -1, pStart: 0, times: [], hints: [], fails: [], done: false, end: 0, midnight: false, flags: {} }; }
  function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return s; } catch (e) {} return blank(); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  /* ---------- Schnee ---------- */
  (function snow() {
    const cv = $('#snow'), c = cv.getContext('2d'); let W, H, F = [];
    const rs = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; F = Array.from({ length: Math.min(110, Math.floor(W * H / 9000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.2 + 0.4, s: Math.random() * 0.6 + 0.25, d: Math.random() * 6 })); };
    rs(); addEventListener('resize', rs);
    (function f(t) { c.clearRect(0, 0, W, H); c.fillStyle = '#e9eef8';
      F.forEach(p => { p.y += p.s; p.x += Math.sin(t / 1600 + p.d) * 0.35; if (p.y > H) { p.y = -4; p.x = Math.random() * W; } c.globalAlpha = 0.35 + p.r / 4; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); });
      requestAnimationFrame(f); })(0);
  })();

  /* ---------- Helfer ---------- */
  let toastT;
  function toast(html, bad = false, ms = 5200) { const t = $('#toast'); t.innerHTML = html; t.className = bad ? 'bad' : ''; clearTimeout(toastT); toastT = setTimeout(() => t.classList.add('hidden'), ms); }
  function openModal(html) { $('#modalCard').innerHTML = html; $('#modal').classList.remove('hidden'); return $('#modalCard'); }
  function closeModal() { $('#modal').classList.add('hidden'); }
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  function choose(title, opts) {
    return new Promise(res => {
      const card = openModal(`<h3>${title}</h3>${opts.map((o, i) => `<button class="opt" data-i="${i}">${o}</button>`).join('')}<button class="btn ghost" data-x>Abbrechen</button>`);
      card.onclick = e => { const b = e.target.closest('button'); if (!b) return; closeModal(); card.onclick = null; res(b.dataset.x !== undefined ? null : +b.dataset.i); };
    });
  }
  const fmt = sec => { sec = Math.max(0, Math.round(sec)); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; };
  const totalHints = () => S.hints.reduce((a, b) => a + (b || 0), 0);
  const elapsed = () => ((S.done ? S.end : Date.now()) - S.started) / 1000 + totalHints() * HINT_MIN * 60;

  /* ---------- HUD & Uhr ---------- */
  function buildHud() {
    $('#hud').classList.remove('hidden');
    $('#hudShards').innerHTML = PUZZLES.map((_, i) => `<span class="${S.times[i] != null ? 'got' : ''}"></span>`).join('');
    updateSoundBtn();
  }
  function tickClock() {
    if (!S.started) return;
    const e = elapsed(); const m = 23 * 60 + 30 + Math.floor(e / 60);
    const hh = Math.floor(m / 60) % 24, mm = m % 60;
    $('#clockText').textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    const left = GAME_SEC - e;
    $('#hudClock').classList.toggle('late', left < 5 * 60 && !S.done);
    if (!S.done) {
      if (left < 5 * 60 && left > 0) { SFX.tick(0.04); SFX.tension(true); }
      if (left <= 0 && !S.midnight) {
        S.midnight = true; save(); SFX.midnight(12); setTimeout(() => SFX.laugh(), 800);
        document.body.classList.add('dim'); setTimeout(() => document.body.classList.remove('dim'), 6000);
        toast('<b>Mitternacht!</b> Die Glocken schlagen zwölf, Adams Geist lacht. Du darfst weitersuchen – deine Zeit wird weiter gezählt.', true, 9000);
      }
    }
  }
  function startClock() { clearInterval(clockTimer); clockTimer = setInterval(tickClock, 1000); tickClock(); }

  /* ---------- Ton ---------- */
  function updateSoundBtn() { $('#btnSound').classList.toggle('off', SFX.isMuted()); }
  $('#btnSound').onclick = () => { SFX.init(); SFX.setMuted(!SFX.isMuted()); updateSoundBtn(); };

  /* ---------- Hinweise ---------- */
  $('#btnHint').onclick = () => {
    if (S.idx < 0 || S.idx >= PUZZLES.length || S.done) return;
    const p = PUZZLES[S.idx]; const list = (p.hints[hintStep] || p.hints[p.hints.length - 1]);
    S.flags.rev = S.flags.rev || {}; const key = S.idx + ':' + hintStep; const shown = S.flags.rev[key] || 0;
    const render = () => {
      const n = S.flags.rev[key] || 0;
      const card = openModal(`<h3>Hinweise</h3>
        ${n === 0 ? '<p class="small" style="text-align:center">Noch kein Hinweis aufgedeckt.</p>' : list.slice(0, n).map((h, i) => `<div class="reveal-box"><b>${i + 1}.</b> ${h}</div>`).join('')}
        ${n < list.length ? `<button class="btn" id="hb">Hinweis aufdecken (+${HINT_MIN} Min.)</button>` : '<p class="small" style="text-align:center">Mehr Hinweise gibt es für diesen Schritt nicht.</p>'}
        <button class="btn ghost" id="hc">Schließen</button>`);
      card.querySelector('#hc').onclick = closeModal;
      const hb = card.querySelector('#hb');
      if (hb) hb.onclick = () => { S.flags.rev[key] = n + 1; S.hints[S.idx] = (S.hints[S.idx] || 0) + 1; save(); SFX.bell(330, 0, 0.12); SFX.whisper(1.2); tickClock(); render(); };
    };
    render(); void shown;
  };

  /* ---------- Schreckmoment ---------- */
  function scare(after) {
    const sc = $('#scare'); $('#blackout').classList.remove('hidden');
    SFX.thud(0, 0.6);
    setTimeout(() => {
      sc.innerHTML = ART.ghostFace(); sc.classList.remove('hidden'); SFX.stinger(); quake();
      setTimeout(() => { sc.classList.add('hidden'); sc.innerHTML = ''; $('#blackout').classList.add('hidden'); after && after(); }, 1100);
    }, 900);
  }
  function quake() { document.body.classList.add('quake'); setTimeout(() => document.body.classList.remove('quake'), 600); try { navigator.vibrate && navigator.vibrate([120, 60, 220]); } catch (e) {} }

  /* ---------- API für die Rätsel ---------- */
  function makeApi(i, root) {
    return {
      choose, toast, scare, quake,
      setStep(n) { hintStep = n; },
      onLeave(fn) { leaveFns.push(fn); },
      flag(k, v) { if (v === undefined) return !!S.flags[k]; S.flags[k] = v; save(); },
      wrong(msg, el, secs = 8) {
        SFX.error(); SFX.whisper(1.4, 0.2, 0.1); toast(msg, true);
        S.fails[i] = (S.fails[i] || 0) + 1; save();
        root.classList.remove('shake'); void root.offsetWidth; root.classList.add('shake');
        if (!el) return;
        const isBtn = el.tagName === 'BUTTON'; const orig = isBtn ? el.innerHTML : null;
        el.classList.add('locked'); if (isBtn) el.disabled = true;
        let s = secs;
        const t = setInterval(() => {
          s--; if (isBtn) el.innerHTML = `Eine kalte Hand hält das Schloss … ${s}`;
          if (s <= 0) { clearInterval(t); el.classList.remove('locked'); if (isBtn) { el.disabled = false; el.innerHTML = orig; } }
        }, 1000);
        if (isBtn) el.innerHTML = `Eine kalte Hand hält das Schloss … ${s}`;
      },
      done(html) {
        if (S.times[i] != null) return;
        S.times[i] = (Date.now() - S.pStart) / 1000; save();
        SFX.chime(); setTimeout(() => SFX.bell(523, 0, 0.12), 400);
        buildHud(); const sp = $('#hudShards').children[i]; if (sp) { sp.style.transform = 'scale(1.8) rotate(20deg)'; setTimeout(() => sp.style.transform = '', 700); }
        const box = document.createElement('div');
        box.className = 'screen';
        box.innerHTML = `${ART.ornament()}<h2 style="font-size:30px">Die ${['erste', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte'][i]} Scherbe</h2>
          <div class="reveal-box">${html}</div>
          <p class="small" style="text-align:center">Gelöst in ${fmt(S.times[i])} Min.</p>
          <button class="btn" id="next">${i < PUZZLES.length - 1 ? 'Weiter in den nächsten Raum' : 'Die Scherben zusammenfügen'}</button>`;
        root.appendChild(box);
        setTimeout(() => box.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
        box.querySelector('#next').onclick = () => { S.idx = i + 1; save(); go(); };
      }
    };
  }

  /* ---------- Bildschirme ---------- */
  function leave() { leaveFns.forEach(f => { try { f(); } catch (e) {} }); leaveFns = []; closeModal(); }
  function screen(html) { leave(); stage.innerHTML = `<div class="screen">${html}</div>`; scrollTo(0, 0); return stage.firstElementChild; }

  function title() {
    const resume = S.started && !S.done;
    const el = screen(`
      <div style="height:6vh"></div>
      <p class="room-label">Ein Breakout zu Heinrich von Kleist</p>
      <h1>Der zerbrochne Krug</h1>
      <p class="room-label" style="color:var(--gold2)">Eine Weihnachtsnacht im Archiv</p>
      ${ART.ornament()}
      ${S.done ? `<p class="lead" style="text-align:center">Du hast den Krug bereits zusammengefügt.</p><button class="btn" id="cert">Urkunde ansehen</button>` :
      resume ? `<p class="lead" style="text-align:center">Willkommen zurück, ${esc(S.name)}. Die Uhr läuft weiter.</p><button class="btn" id="cont">Weiterspielen</button>` : `
      <div class="task">
        <label class="lab">Dein Name</label><input class="field" id="nm" maxlength="40" autocomplete="off">
        <label class="lab">Kurs</label><input class="field" id="ks" maxlength="20" value="LK-Q3" autocomplete="off">
      </div>
      <p class="small" style="text-align:center">🎧 Setz bitte <b>Kopfhörer</b> auf und schalte den Ton an.<br>Achtung: Es gibt <b>Schreckmomente</b>.</p>
      <button class="btn" id="go">Die Tür öffnen</button>`}
      ${(resume || S.done) ? '<button class="btn ghost" id="reset">Neu beginnen (alles löschen)</button>' : ''}`);
    const g = el.querySelector('#go');
    if (g) g.onclick = () => {
      const nm = el.querySelector('#nm').value.trim(), ks = el.querySelector('#ks').value.trim();
      if (nm.length < 2) { toast('Bitte trage deinen Namen ein – er steht später auf der Urkunde.', true); return; }
      SFX.init(); SFX.startAmbient(); SFX.door(); SFX.footsteps(5, 2.6);
      S = blank(); S.name = nm; S.kurs = ks; save(); intro();
    };
    const c = el.querySelector('#cont'); if (c) c.onclick = () => { SFX.init(); SFX.startAmbient(); SFX.creak(1.4); buildHud(); startClock(); go(); };
    const ce = el.querySelector('#cert'); if (ce) ce.onclick = () => { SFX.init(); certificate(); };
    const r = el.querySelector('#reset'); if (r) r.onclick = async () => { const k = await choose('Wirklich alles löschen?', ['Ja, Spielstand und Zeiten löschen']); if (k === 0) { S = blank(); save(); title(); } };
  }

  function intro() {
    const P = [
      'Cambridge, Heiligabend, kurz vor Mitternacht. Schnee fällt auf die Fialen der Kapelle. Du bist Gast im Archiv eines alten Colleges und suchst eine seltene Handschrift: Heinrich von Kleists <i>Der zerbrochne Krug</i>.',
      'Hinter dir fällt die schwere Eichentür ins Schloss. Ein Schlüssel dreht sich – <b>von außen</b>. Auf dem Lesepult steht ein alter Delfter Krug. Mit einem Knall zerspringt er in <b>sieben Scherben</b>, die in die Dunkelheit der Hallen davonfliegen.',
      'Eine heisere Stimme hallt durch die Gänge: „Ich bin der Richter hier!“ – der Geist des Dorfrichters Adam aus Huisum. Wer seine Geschichte nicht durchschaut, bleibt in dieser Nacht im Archiv.',
      'Finde die sieben Scherben, bevor die Glocken <b>Mitternacht</b> schlagen.'];
    const el = screen(`<p class="room-label">Prolog</p><h2>Heiligabend</h2>${ART.ornament()}
      <div class="story">${P.map((p, i) => `<p class="lead" style="animation-delay:${i * 2.6}s">${p}</p>`).join('')}</div>
      <div class="task story"><p style="animation-delay:10.5s;margin:0"><b>So funktioniert es:</b> 7 Räume, 7 Scherben. Die Uhr oben zeigt die Zeit bis Mitternacht (30 Minuten). Die <b>Flamme</b> gibt Hinweise – jeder kostet ${HINT_MIN} Minuten. Falsche Lösungen sperren das Schloss kurz. Den Ton schaltest du oben rechts.</p></div>
      <button class="btn" id="st" style="opacity:0;animation:fadeIn 1s 11s forwards">Ich nehme die Laterne</button>`);
    setTimeout(() => { SFX.shatter(); }, 2700);
    setTimeout(() => { SFX.ghostSay('Ich bin der Richter hier!'); }, 5400);
    setTimeout(() => SFX.musicBox(true, 8), 7800);
    el.querySelector('#st').onclick = () => {
      S.started = Date.now(); S.idx = 0; save(); buildHud(); startClock(); SFX.footsteps(6, 0, 0.5); go();
    };
  }

  function go() {
    if (S.idx >= PUZZLES.length) return finale();
    const i = S.idx, p = PUZZLES[i];
    hintStep = 0;
    if (S.times[i] != null) { S.idx++; save(); return go(); }
    S.pStart = S.pStart && S.flags.cur === i ? S.pStart : Date.now(); S.flags.cur = i; save();
    SFX.setMood(p.mood); if (i > 0) { SFX.door(); SFX.footsteps(4, 2.4, 0.55, 0.3); }
    const el = screen(`<p class="room-label">${p.room}</p><h2>${p.title}</h2>${ART.ornament()}<div class="puzzle"></div>`);
    const root = el.querySelector('.puzzle');
    p.render(root, makeApi(i, root));
  }

  function finale() {
    if (!S.done) { S.done = true; S.end = Date.now(); save(); }
    SFX.setMood('finale'); SFX.tension(false);
    const before = elapsed() <= GAME_SEC;
    const el = screen(`<p class="room-label">Epilog</p><h2>Der Krug ist ganz</h2>${ART.ornament()}
      <div class="jug-wrap" id="fj">${ART.jug()}</div>
      <div class="reveal-box">${before ? 'Noch bevor die Glocken Mitternacht schlagen, fügen sich die sieben Scherben zusammen. Goldene Nähte ziehen sich über den Krug – wie bei der japanischen Kintsugi-Kunst: <b>Der Bruch gehört zur Geschichte.</b>' : 'Mitternacht ist vorbei, doch die sieben Scherben fügen sich zusammen. Goldene Nähte ziehen sich über den Krug: <b>Der Bruch gehört zur Geschichte.</b>'} Adams Geist verblasst mit einem letzten Seufzer. Knarrend öffnet sich die Eichentür; von draußen klingt eine Spieluhr: <i>Stille Nacht</i>.</div>
      <button class="btn" id="cert">Urkunde öffnen</button>`);
    const svg = el.querySelector('#jugSvg');
    svg.querySelectorAll('.piece').forEach(p => p.style.display = ''); svg.querySelectorAll('.slot').forEach(s => s.style.display = 'none'); svg.querySelector('#goldLines').style.display = '';
    SFX.bell(262, 0, 0.3); SFX.bell(330, 1.2, 0.25); SFX.bell(392, 2.4, 0.25); setTimeout(() => SFX.door(), 3500); setTimeout(() => SFX.musicBox(false), 6200);
    el.querySelector('#cert').onclick = certificate;
  }

  /* Prüfcode: kodiert Wertungszeit + Hinweiszahl, Prüfsumme über den Namen */
  function fnv(str) { let h = 0x811c9dc5; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h; }
  function code() {
    const tot = Math.min(99999, Math.round(elapsed())), payload = tot * 100 + Math.min(99, totalHints());
    const chk = fnv(S.name.toLowerCase().trim() + '|' + payload + '|Huisum1808') % 1296;
    return 'KRUG-' + payload.toString(36).toUpperCase().padStart(5, '0') + '-' + chk.toString(36).toUpperCase().padStart(2, '0');
  }

  function certificate() {
    $('#hud').classList.add('hidden');
    const real = (S.end - S.started) / 1000, pen = totalHints() * HINT_MIN * 60, tot = real + pen;
    const d = new Date(S.end || Date.now());
    const el = screen(`<div class="cert">${ART.waxSeal('K')}
      <h2>Urkunde</h2>
      <p style="text-align:center;margin:0">Das Archiv bezeugt, dass</p>
      <div class="name">${esc(S.name)}</div>
      <p style="text-align:center;margin:2px 0 10px">${esc(S.kurs)} · ${d.toLocaleDateString('de-DE')} · ${d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr</p>
      <p style="text-align:center">den zerbrochnen Krug ${tot <= GAME_SEC ? '<b>vor Mitternacht</b>' : '<b>nach Mitternacht</b>'} wieder zusammengefügt hat.</p>
      <table><tr><th>Raum</th><th class="r">Zeit</th><th class="r">Hinweise</th></tr>
      ${PUZZLES.map((p, i) => `<tr><td>${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][i]}. ${p.title}</td><td class="r">${fmt(S.times[i] || 0)}</td><td class="r">${S.hints[i] || 0}</td></tr>`).join('')}
      <tr><td>Spielzeit</td><td class="r">${fmt(real)}</td><td></td></tr>
      <tr><td>Strafzeit (${totalHints()} × ${HINT_MIN} Min.)</td><td class="r">+${fmt(pen)}</td><td></td></tr>
      <tr class="total"><td>Wertungszeit</td><td class="r">${fmt(tot)}</td><td></td></tr></table>
      <div class="code">${code()}</div>
      <p class="small" style="text-align:center;color:#6b4a1a;margin:0">Prüfcode</p>
    </div>
    <p class="lead" style="text-align:center;margin-top:16px">📸 Mach jetzt einen <b>Screenshot</b> dieser Urkunde und lade ihn in <b>Teams</b> hoch.</p>
    <button class="btn ghost" id="back">Zum Anfang</button>`);
    el.querySelector('#back').onclick = () => title();
  }

  /* Start */
  if (S.started && !S.done) { /* Fortsetzen über Titelbildschirm (Ton braucht eine Berührung) */ }
  title();
})();
