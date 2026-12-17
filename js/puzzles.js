/* Die sieben Räume. Jeder Raum: render(root, api) baut das Rätsel auf und ruft api.done() auf. */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffleFixed = (arr, order) => order.map(i => arr[i]);

const PUZZLES = [
/* ================= RAUM I: Kupferstich ================= */
{
  id: 'stich', room: 'Raum I · Der Lesesaal', title: 'Der Kupferstich', mood: 'archive',
  hints: [
    ['Lies Kleists Vorrede genau: Die alte Frau hält den Krug; das Mädchen steht in der Mitte zwischen Mutter und Bräutigam.',
     'Der Richter sitzt erhöht auf dem Richterstuhl, der Beklagte verteidigt sich mit erhobenen Händen, der Schreiber sitzt am Pult.'],
    ['Gesucht ist eine Szene aus einer antiken Tragödie, in der ein Herrscher ein Verbrechen aufklären will, das er selbst begangen hat.',
     'Sophokles: „König Ödipus“ – Kreon ist sein Schwager.']
  ],
  render(root, api) {
    const FIG = [
      { k: 'richter', x: 70, y: 46, n: 3 }, { k: 'marthe', x: 149, y: 94, n: 5 }, { k: 'eve', x: 215, y: 94, n: 1 },
      { k: 'ruprecht', x: 285, y: 76, n: 4 }, { k: 'licht', x: 355, y: 84, n: 2 }];
    const NAMES = { richter: 'Dorfrichter Adam', marthe: 'Frau Marthe', eve: 'Eve', ruprecht: 'Ruprecht', licht: 'Schreiber Licht' };
    const SHORT = { richter: 'Adam', marthe: 'Marthe', eve: 'Eve', ruprecht: 'Ruprecht', licht: 'Licht' };
    const ORDER = ['ruprecht', 'licht', 'marthe', 'richter', 'eve'];
    const asg = {};
    root.innerHTML = `
<div class="task">Kleist sah in der Schweiz einen <b>Kupferstich</b>, der ihn zu seinem Lustspiel anregte. In der Vorrede beschreibt er ihn. <b>Tippe auf die Messingmarken</b> und ordne jeder Figur ihre Rolle zu.</div>
<div class="engraving">${ART.engraving()}</div>
<div class="parch" style="margin-top:14px">
<p>„… Man bemerkte darauf – zuerst einen Richter, der gravitätisch auf dem Richterstuhl saß: vor ihm stand eine alte Frau, die einen zerbrochenen Krug hielt, sie schien das Unrecht, das ihm widerfahren war, zu demonstrieren: Beklagter, ein junger Bauerkerl, den der Richter, als überwiesen, andonnerte, verteidigte sich noch, aber schwach: ein Mädchen, das wahrscheinlich in dieser Sache gezeugt hatte […], spielte sich, in der Mitte zwischen Mutter und Bräutigam, an der Schürze; […] und der Gerichtsschreiber sah (er hatte vielleicht kurz vorher das Mädchen angesehen) jetzt den Richter mißtrauisch zur Seite an, wie <span id="blot" style="background:#2b1c0e;color:#2b1c0e;border-radius:6px;padding:0 4px">██████████████</span>.“</p>
<div class="src">Heinrich von Kleist, Vorrede zum „Zerbrochnen Krug“ (1811), Auszug</div></div>
<button class="btn" id="chk1" disabled>Zuordnung prüfen</button>
<div id="step2"></div>`;
    const mg = root.querySelector('#markers');
    const drawMarkers = () => {
      mg.innerHTML = FIG.map(f => `<g class="marker" data-k="${f.k}" transform="translate(${f.x},${f.y})">
        <circle r="11"/><text y="4.5">${f.n}</text>
        ${asg[f.k] ? `<rect class="tagbg" x="-27" y="-30" width="54" height="15" rx="2"/><text class="tag" y="-19">${esc(SHORT[asg[f.k]])}</text>` : ''}
      </g>`).join('');
      root.querySelector('#chk1').disabled = Object.keys(asg).length < 5;
    };
    drawMarkers();
    mg.addEventListener('click', async e => {
      const g = e.target.closest('.marker'); if (!g) return; SFX.clink();
      const f = FIG.find(x => x.k === g.dataset.k);
      const i = await api.choose(`Figur ${f.n}`, ORDER.map(k => NAMES[k]));
      if (i == null) return;
      const k = ORDER[i]; Object.keys(asg).forEach(x => { if (asg[x] === k) delete asg[x]; });
      asg[f.k] = k; SFX.page(); drawMarkers();
    });
    root.querySelector('#chk1').onclick = e => {
      const wrong = FIG.filter(f => asg[f.k] !== f.k).length;
      if (wrong) return api.wrong(`Der Stich bleibt stumm. ${wrong} ${wrong === 1 ? 'Zuordnung stimmt' : 'Zuordnungen stimmen'} noch nicht.`, e.target);
      SFX.chime(); e.target.remove(); api.setStep(1);
      const s2 = root.querySelector('#step2');
      s2.innerHTML = `<div class="task">Die Figuren erwachen. Doch auf Kleists Satz liegt ein <b>Tintenfleck</b>. Mit welcher berühmten Szene vergleicht Kleist den Blick des Schreibers auf den Richter?</div>
        <div id="opts2"></div>`;
      const O = ['Wie Kain, bei einer ähnlichen Gelegenheit, den Abel.', 'Wie Kreon, bei einer ähnlichen Gelegenheit, den Ödip.', 'Wie Mephisto, bei einer ähnlichen Gelegenheit, den Faust.', 'Wie Brutus, bei einer ähnlichen Gelegenheit, den Cäsar.'];
      const box = s2.querySelector('#opts2');
      box.innerHTML = O.map((o, i) => `<button class="opt" data-i="${i}">${o}</button>`).join('');
      box.onclick = ev => {
        const b = ev.target.closest('.opt'); if (!b || box.classList.contains('locked')) return;
        if (+b.dataset.i !== 1) return api.wrong('Der Fleck wird dunkler. Das war nicht Kleists Vergleich.', box);
        const bl = root.querySelector('#blot'); bl.textContent = 'Kreon, bei einer ähnlichen Gelegenheit, den Ödip'; bl.style.background = 'transparent'; bl.style.color = '#6b1a14'; bl.style.fontWeight = '700';
        box.remove();
        api.done(`Wie in Sophokles' „König Ödipus“ ermittelt ein Richter in einem Fall, in dem er <b>selbst der Täter</b> ist: ein <b>analytisches Drama</b>, das eine vergangene Tat Schritt für Schritt aufdeckt. Kleist hielt das Original für das Werk eines niederländischen Meisters – deshalb spielt sein Lustspiel im niederländischen Dorf Huisum.`);
      };
      s2.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }
},

/* ================= RAUM II: Kirchenfenster ================= */
{
  id: 'fenster', room: 'Raum II · Die Kapelle', title: 'Das Kirchenfenster', mood: 'chapel',
  hints: [[
    'Gesucht sind Wörter, die zugleich einen Sturz in der Stube und den biblischen Sündenfall meinen – dazu das Wort, mit dem Licht nach dem „Bild“ fragt.',
    'Es sind fünf Scheiben. Flüche, Anreden und Höflichkeitsfloskeln gehören nicht dazu.'
  ]],
  render(root, api) {
    const W = ['Henker', 'Straucheln', 'Gevatter', 'Stein zum Anstoß', 'Was beliebt?', 'Ältervater', 'fiel · Fall', 'Freund', 'unbildlich'];
    const OK = new Set([1, 3, 5, 6, 8]);
    const on = new Set();
    root.innerHTML = `
<div class="task">Im Kapellenfenster glimmen neun Scheiben. Lies den Anfang des Stücks. <b>Lass genau die Scheiben leuchten</b>, deren Worte <b>doppeldeutig</b> sind: konkret ein Sturz in der Stube – übertragen der Sündenfall.</div>
<div class="parch">
<p><span class="speaker">Licht.</span> Ei, was zum Henker, sagt, Gevatter Adam! / Was ist mit Euch geschehn? Wie seht Ihr aus?</p>
<p><span class="speaker">Adam.</span> Ja, seht. Zum Straucheln brauchts doch nichts, als Füße. / Auf diesem glatten Boden, ist ein Strauch hier? / Gestrauchelt bin ich hier; denn jeder trägt / Den leidgen Stein zum Anstoß in sich selbst.</p>
<p><span class="speaker">Licht.</span> Nein, sagt mir, Freund! Den Stein trüg jeglicher –?</p>
<p><span class="speaker">Adam.</span> Ja, in sich selbst! <span class="speaker">Licht.</span> Verflucht das! <span class="speaker">Adam.</span> Was beliebt?</p>
<p><span class="speaker">Licht.</span> Ihr stammt von einem lockern Ältervater, / Der so beim Anbeginn der Dinge fiel, / Und wegen seines Falls berühmt geworden; / Ihr seid doch nicht –?</p>
<p><span class="speaker">Adam.</span> Nun? <span class="speaker">Licht.</span> Gleichfalls –? <span class="speaker">Adam.</span> Ob ich –? Ich glaube –! / Hier bin ich hingefallen, sag ich Euch.</p>
<p><span class="speaker">Licht.</span> Unbildlich hingeschlagen? <span class="speaker">Adam.</span> Ja, unbildlich. / Es mag ein schlechtes Bild gewesen sein.</p>
<div class="src">1. Auftritt, V. 1–20 (Auszug)</div></div>
<div class="chapel-window">
  <svg class="tracery" viewBox="0 0 300 60" preserveAspectRatio="none"><path d="M10 60 Q150 -20 290 60" fill="none" stroke="#2a2620" stroke-width="6"/><circle cx="150" cy="30" r="14" fill="none" stroke="#2a2620" stroke-width="4"/><circle cx="150" cy="30" r="9" fill="#8a1a14" opacity=".6"/></svg>
  <div class="panes">${W.map((w, i) => `<div class="pane" data-i="${i}">${w}</div>`).join('')}</div>
  <div class="paradise">${ART.paradise()}</div>
</div>
<button class="btn" id="chk">Das Fenster entzünden</button>`;
    root.querySelector('.panes').onclick = e => {
      const p = e.target.closest('.pane'); if (!p) return; const i = +p.dataset.i;
      on.has(i) ? on.delete(i) : on.add(i); p.classList.toggle('lit', on.has(i)); SFX.clink();
    };
    root.querySelector('#chk').onclick = e => {
      let bad = 0; for (let i = 0; i < 9; i++) if (on.has(i) !== OK.has(i)) bad++;
      if (bad) return api.wrong(`Ein Windstoß löscht das Licht. ${bad} ${bad === 1 ? 'Scheibe ist' : 'Scheiben sind'} falsch gewählt oder fehlen.`, e.target);
      e.target.remove(); root.querySelector('.paradise').classList.add('on'); SFX.musicBox(false, 14);
      api.done(`Adams „Sturz“ ist <b>doppeldeutig</b>: konkret der Fall auf dem glatten Boden der Stube, übertragen der <b>Sündenfall</b>. Licht spielt auf den „Ältervater“ an, „der so beim Anbeginn der Dinge fiel“. Und wer betont „unbildlich“ hingeschlagen sein will, lenkt den Blick gerade auf das Bild. Schon die Exposition deutet an: Der Richter selbst ist gefallen.`);
    };
  }
},

/* ================= RAUM III: Ahnengalerie ================= */
{
  id: 'namen', room: 'Raum III · Die Hall', title: 'Die Ahnengalerie', mood: 'hall',
  hints: [[
    'Achte auf die Embleme unten rechts: Waage, Apfel, Schlange, Lampe, Vogel, Kalenderblatt.',
    'Der Gimpel steht für „Simpel“; der 1. Februar ist der Namenstag der heiligen Brigitta.'
  ]],
  render(root, api) {
    const P = [
      { k: 'ruprecht', c: 'Ruppig, aber rechtschaffen – und doch nennt man mich auch einen „Gimpel“.' },
      { k: 'licht', c: 'Ich erhelle, was mein Vorgesetzter im Dunkeln halten will.' },
      { k: 'adam', c: 'Mein Name bedeutet auf Hebräisch „Mensch“ – der Mensch des Sündenfalls.' },
      { k: 'brigitte', c: 'Meine Namensheilige begegnete dem Teufel. Ihr Tag, der 1. Februar, ist der Tag der Handlung.' },
      { k: 'eve', c: 'Mein Name gehört wie seiner zur Geschichte vom Paradies.' },
      { k: 'walter', c: 'Ich komme im Auftrag der Regierung und sorge dafür, dass Recht gewaltet wird.' }];
    const N = { walter: 'Walter', adam: 'Adam', eve: 'Eve', licht: 'Licht', ruprecht: 'Ruprecht', brigitte: 'Brigitte' };
    const TOK = ['walter', 'eve', 'licht', 'brigitte', 'adam', 'ruprecht'];
    const asg = {}; let sel = null;
    root.innerHTML = `
<div class="task">In der dunklen Hall hängen sechs Ölporträts. Ihre Namensschilder sind abgefallen – doch fast alle Figuren tragen <b>sprechende Namen</b>. <b>Tippe ein Namensschild an und dann das passende Bild.</b></div>
<div class="tokens" id="tok"></div>
<div class="gallery">${P.map(p => `<div class="portrait" data-k="${p.k}"><div class="frame">${ART.portrait(p.k)}</div><div class="plate empty">· · ·</div><div class="caption">${p.c}</div></div>`).join('')}</div>
<button class="btn" id="chk" disabled>Die Namen anbringen</button>`;
    const tok = root.querySelector('#tok');
    const draw = () => {
      tok.innerHTML = TOK.map(k => `<button class="token ${Object.values(asg).includes(k) ? 'used' : ''} ${sel === k ? 'sel' : ''}" data-k="${k}">${N[k]}</button>`).join('');
      root.querySelectorAll('.portrait').forEach(el => { const a = asg[el.dataset.k]; const pl = el.querySelector('.plate'); pl.textContent = a ? N[a] : '· · ·'; pl.classList.toggle('empty', !a); });
      root.querySelector('#chk').disabled = Object.keys(asg).length < 6;
    };
    draw();
    tok.onclick = e => { const b = e.target.closest('.token'); if (!b) return; sel = sel === b.dataset.k ? null : b.dataset.k; SFX.clink(); draw(); };
    root.querySelector('.gallery').onclick = e => {
      const p = e.target.closest('.portrait'); if (!p) return; const k = p.dataset.k;
      if (sel) { Object.keys(asg).forEach(x => { if (asg[x] === sel) delete asg[x]; }); asg[k] = sel; sel = null; SFX.page(); }
      else if (asg[k]) { delete asg[k]; }
      draw();
    };
    // Augen folgen dem Finger
    const follow = ev => {
      const pt = ev.touches ? ev.touches[0] : ev;
      root.querySelectorAll('.portrait svg').forEach(svg => {
        const r = svg.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height * 0.43;
        const dx = Math.max(-1, Math.min(1, (pt.clientX - cx) / 160)) * 2.2, dy = Math.max(-1, Math.min(1, (pt.clientY - cy) / 160)) * 1.1;
        svg.querySelectorAll('.pupil').forEach(p => { p.setAttribute('cx', +p.dataset.cx + dx); p.setAttribute('cy', 54 + dy); });
      });
    };
    window.addEventListener('pointermove', follow); window.addEventListener('touchmove', follow, { passive: true });
    api.onLeave(() => { window.removeEventListener('pointermove', follow); window.removeEventListener('touchmove', follow); });
    root.querySelector('#chk').onclick = e => {
      const bad = P.filter(p => asg[p.k] !== p.k).length;
      if (bad) return api.wrong(`Die Augen der Bilder folgen dir … ${bad} ${bad === 1 ? 'Schild hängt' : 'Schilder hängen'} am falschen Bild.`, e.target);
      e.target.remove();
      api.scare(() => {
        SFX.ghostSay('Ich bin kein ehrlicher Kerl.');
        api.done(`<b>Walter</b> „waltet“ des Rechts. <b>Adam</b> (hebr. „Mensch“) und <b>Eve</b> verweisen auf den Sündenfall. <b>Licht</b> bringt Licht in die dunklen Machenschaften seines Vorgesetzten. <b>Ruprecht Tümpel</b>: ruppig-rechtschaffen, aber einfältig („Gimpel“, „Simpel“). <b>Frau Brigitte</b>: Die heilige Brigitta begegnete dem Teufel; ihr Namenstag, der 1. Februar, ist der Tag der Handlung.<br><span class="small">Das Flüstern eben? „Ich bin kein ehrlicher Kerl“ – so entfährt es Adam selbst, als er Eve warnt (V. 1108).</span>`);
      });
    };
  }
},

/* ================= RAUM IV: Der Krug ================= */
{
  id: 'krug', room: 'Raum IV · Das Gewölbe', title: 'Die Scherben des Krugs', mood: 'vault',
  hints: [[
    'Die Malerei auf jeder Zone verrät die Deutungsebene: Herzen (Familie, Hochzeit), Krone und „1555“ (Geschichte), Baum mit Schlange (Bibel), Feder (Sprache und Dichtung).',
    'Ruf und Hochzeit → Frau Marthe · Niederlande und Generationen → Geschichte · Paradies und Urzustand → Bibel · Lüge und Poesie → Sprache & Dichtung.'
  ]],
  render(root, api) {
    const SH = [
      { t: 'Der Krug ist mit der Hochzeit von Eve und Ruprecht verbunden.', b: 0 },
      { t: 'Am Krug hängen der gute Ruf der Tochter und die Ehre des Hauses.', b: 0 },
      { t: 'Wo jetzt das Loch klafft, übergab Karl V. 1555 die Niederlande an Philipp von Spanien.', b: 1 },
      { t: 'Der „unverwüstliche“ Krug überstand Generationen und Kriege – Bild für die Dauer der Gemeinschaft.', b: 1 },
      { t: 'Zerbrochen ist der heile Urzustand.', b: 2 },
      { t: 'Vertreibung aus dem Paradies: Vertrauen und Verlässlichkeit gehen verloren.', b: 2 },
      { t: 'Sprache und Wirklichkeit fallen auseinander – die Lüge.', b: 3 },
      { t: 'Das Abbild bleibt unvollständig – die Poesie macht das Fehlende gegenwärtig.', b: 3 }];
    const ORDER = [5, 2, 7, 0, 4, 3, 6, 1];
    let sel = null, placed = 0;
    root.innerHTML = `
<div class="task">Im Gewölbe liegt der Delfter Krug in Scherben. Frau Marthe weiß: An ihm hängt mehr als Ton. <b>Wähle eine Scherbe</b> und <b>tippe auf die Zone</b>, zu deren Deutung sie gehört.</div>
<div class="jug-wrap">${ART.jug()}</div>
<div class="shard-list" id="sl">${ORDER.map(i => `<div class="shardcard" data-i="${i}">${SH[i].t}</div>`).join('')}</div>`;
    const svg = root.querySelector('#jugSvg');
    const sl = root.querySelector('#sl');
    sl.onclick = e => { const c = e.target.closest('.shardcard'); if (!c || sl.classList.contains('locked')) return; sel = +c.dataset.i; sl.querySelectorAll('.shardcard').forEach(x => x.classList.toggle('sel', x === c)); svg.querySelectorAll('.slot').forEach(s => s.classList.toggle('pulse', !s.dataset.filled)); SFX.clink(); };
    svg.addEventListener('click', e => {
      const s = e.target.closest('.slot'); if (!s || s.dataset.filled) return;
      if (sel == null) return api.toast('Wähle zuerst unten eine Scherbe.');
      if (+s.dataset.band !== SH[sel].b) { sel = null; sl.querySelectorAll('.shardcard').forEach(x => x.classList.remove('sel')); svg.querySelectorAll('.slot').forEach(x => x.classList.remove('pulse')); return api.wrong('Die Scherbe passt nicht – sie gleitet zurück auf den Boden.', sl, 4); }
      s.dataset.filled = 1; s.style.pointerEvents = 'none'; svg.querySelector('#piece' + s.dataset.slot).style.display = '';
      sl.querySelector(`[data-i="${sel}"]`).classList.add('placed'); sel = null; placed++;
      svg.querySelectorAll('.slot').forEach(x => x.classList.remove('pulse'));
      SFX.clink(); SFX.thud(0, 0.15);
      if (placed === 8) {
        svg.querySelector('#goldLines').style.display = ''; SFX.chime(); SFX.bell(392, 0.3, 0.2);
        api.done(`Der Krug ist mehr als ein Sachschaden: Für <b>Frau Marthe</b> hängen Hochzeit, Ruf und Ehre daran; die Bilder erzählen <b>Geschichte</b> (Belehnung der Niederlande 1555, Kontinuität der Gemeinschaft); <b>biblisch</b> steht der Bruch für den Sündenfall; <b>sprachphilosophisch</b> für das Auseinanderfallen von Wort und Wirklichkeit. Marthes lange Krugbeschreibung (V. 648–729) ist zugleich ein Glanzstück der Sprachkomik.`);
      }
    });
  }
},

/* ================= RAUM V: Der Garten ================= */
{
  id: 'garten', room: 'Raum V · Durch das Gemälde: Huisum, die Tatnacht', title: 'Unter Eves Fenster', mood: 'garden',
  hints: [[
    'Lass die Laterne langsam über die ganze Szene wandern – auch über den Schnee, den Weinstock, die Hauswand und das Fenster. Halte kurz still, wenn du etwas siehst.',
    'Fünf Spuren: etwas Weißes im Weinstock, Abdrücke im Schnee, ein Stück Eisen, etwas Körniges unter dem Fenster – und das Fenster selbst.'
  ], [
    'Der Weinstock gehört zu Dionysos, dem Gott des Rausches und der Triebe. Die Perücke ist das Zeichen der Richterwürde.'
  ]],
  render(root, api) {
    const OBJ = [
      { k: 'Perücke', x: 176, y: 210, t: 'Adams <b>Perücke</b> – Sinnbild der Richterwürde – hängt im <b>Weinstock</b> unter Eves Fenster.' },
      { k: 'Spur im Schnee', x: 82, y: 440, t: 'Frau Brigitte folgte einer <b>Spur im Schnee</b>: ein Menschenfuß, daneben ein Pferdefuß. Für sie die Spur des Teufels – doch Adam hat einen <b>Klumpfuß</b>.' },
      { k: 'Türklinke', x: 304, y: 438, t: 'Mit der <b>Türklinke</b> schlug Ruprecht dem Fliehenden auf den Kopf – daher Adams Wunden.' },
      { k: 'Sand', x: 248, y: 400, t: 'Ein Wurf <b>Sand</b> blendete Ruprecht. Er konnte den Täter in der Dunkelheit nicht erkennen.' },
      { k: 'Fenster', x: 240, y: 178, t: 'Aus diesem <b>Fenster</b> sprang der Unbekannte – und riss dabei den Krug zu Boden.' }];
    root.innerHTML = `
<div class="task">Ein Gemälde in der Gruft saugt dich hinein – in die Nacht vor dem 1. Februar, in den Garten von Frau Marthe. Es ist stockdunkel. <b>Ziehe die Laterne mit dem Finger über das Bild</b> und finde fünf Spuren der Tatnacht.</div>
<div class="garden-wrap"><canvas id="gardenCanvas"></canvas></div>
<div class="found-list" id="fl">${OBJ.map(o => `<span>${o.k}</span>`).join('')}</div>
<div id="q5"></div>`;
    const cv = root.querySelector('#gardenCanvas'), W = 360, H = 480;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr;
    const c = cv.getContext('2d'); c.scale(dpr, dpr);
    const scene = document.createElement('canvas'); scene.width = W * dpr; scene.height = H * dpr; const sc = scene.getContext('2d'); sc.scale(dpr, dpr); ART.drawGarden(sc, W, H);
    const dark = document.createElement('canvas'); dark.width = W * dpr; dark.height = H * dpr; const dc = dark.getContext('2d'); dc.scale(dpr, dpr);
    let L = { x: 60, y: 300 }, found = new Set(), dwell = {}, ghost = 0, last = performance.now(), run = true, allFound = false;
    const pos = ev => { const r = cv.getBoundingClientRect(); return { x: (ev.clientX - r.left) / r.width * W, y: (ev.clientY - r.top) / r.height * H }; };
    let dragging = false;
    cv.addEventListener('pointerdown', ev => { dragging = true; cv.setPointerCapture(ev.pointerId); L = pos(ev); });
    cv.addEventListener('pointermove', ev => { if (dragging || ev.pointerType === 'mouse') L = pos(ev); });
    cv.addEventListener('pointerup', () => dragging = false);
    const fl = root.querySelector('#fl');
    function frame(now) {
      if (!run) return; const dt = now - last; last = now;
      c.drawImage(scene, 0, 0, W, H);
      if (ghost > 0) { ART.drawWindowGhost(c, Math.min(1, ghost / 400)); ghost -= dt; }
      dc.globalCompositeOperation = 'source-over'; dc.clearRect(0, 0, W, H); dc.fillStyle = 'rgba(2,3,10,0.955)'; dc.fillRect(0, 0, W, H);
      dc.globalCompositeOperation = 'destination-out';
      const r = 72 + Math.sin(now / 90) * 2 + Math.random() * 2;
      const g = dc.createRadialGradient(L.x, L.y, 4, L.x, L.y, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.55, 'rgba(0,0,0,.85)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      dc.fillStyle = g; dc.beginPath(); dc.arc(L.x, L.y, r, 0, 7); dc.fill();
      found.forEach(i => { const o = OBJ[i]; const g2 = dc.createRadialGradient(o.x, o.y, 2, o.x, o.y, 30); g2.addColorStop(0, 'rgba(0,0,0,.6)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); dc.fillStyle = g2; dc.beginPath(); dc.arc(o.x, o.y, 30, 0, 7); dc.fill(); });
      c.drawImage(dark, 0, 0, W, H);
      ART.drawMoon(c);
      c.fillStyle = 'rgba(255,190,90,.10)'; c.beginPath(); c.arc(L.x, L.y, r * 0.8, 0, 7); c.fill();
      found.forEach(i => { const o = OBJ[i]; c.strokeStyle = 'rgba(240,200,110,.7)'; c.lineWidth = 1.5; c.setLineDash([3, 4]); c.beginPath(); c.arc(o.x, o.y, 26, 0, 7); c.stroke(); c.setLineDash([]); });
      if (!allFound) OBJ.forEach((o, i) => {
        if (found.has(i)) return;
        const d = Math.hypot(o.x - L.x, o.y - L.y);
        dwell[i] = d < 40 ? (dwell[i] || 0) + dt : 0;
        if (dwell[i] > 650) discover(i);
      });
      requestAnimationFrame(frame);
    }
    function discover(i) {
      found.add(i); fl.children[i].classList.add('ok');
      if (OBJ[i].k === 'Fenster' && !api.flag('gardenScare')) {
        ghost = 1600; SFX.stinger(); api.quake(); api.flag('gardenScare', true);
        setTimeout(() => { api.toast(OBJ[i].t); SFX.laugh(); }, 1400);
      } else { SFX.chime(); api.toast(OBJ[i].t); }
      if (found.size === OBJ.length) { allFound = true; setTimeout(ask, 1800); }
    }
    function ask() {
      api.setStep(1);
      const q = root.querySelector('#q5');
      q.innerHTML = `<div class="task">Alle Spuren sind gefunden. Doch was bedeutet es, dass die <b>Perücke</b> ausgerechnet im <b>Weinstock</b> hängt?</div>
      <div id="o5">${['Der Weinstock steht für Fruchtbarkeit: Adam wollte nachts den Garten der Familie segnen.', 'Der Weinstock steht für Dionysos, Rausch und Trieb: Der Richter hat seine Amtswürde seinen Begierden geopfert.', 'Ruprecht hat die Perücke aus Eifersucht in den Weinstock geworfen, um Adam zu belasten.'].map((o, i) => `<button class="opt" data-i="${i}">${o}</button>`).join('')}</div>`;
      q.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const box = q.querySelector('#o5');
      box.onclick = e => {
        const b = e.target.closest('.opt'); if (!b) return;
        if (+b.dataset.i !== 1) return api.wrong('Ein kalter Hauch löscht fast die Laterne. Denk an Dionysos.', box);
        box.remove();
        api.done(`<b>Perücke im Weinstock:</b> Der Dorfrichter hat seine Amtsautorität verspielt, weil er seinen Lüsten nachgegeben und dabei Übergriffe und Rechtsbrüche begangen hat. Der Weinstock (Dionysos) passt zum Genießer Adam, der mit Essen und Wein ablenkt.<br><b>Licht und Dunkel:</b> Die Tatnacht verbirgt den Täter – erst die Verhandlung am Morgen und der Schreiber <i>Licht</i> bringen die Wahrheit ans Licht.`);
      };
    }
    requestAnimationFrame(frame);
    api.onLeave(() => { run = false; });
  }
},

/* ================= RAUM VI: Grüne Gläser ================= */
{
  id: 'glas', room: 'Raum VI · Kleists Schreibstube', title: 'Die grünen Gläser', mood: 'study',
  hints: [[
    'Ziehe das grüne Glas langsam Zeile für Zeile über die Randnotiz. Einige Buchstaben leuchten rot – lies sie in der Reihenfolge des Textes.',
    'Das Wort hat sieben Buchstaben und beginnt mit S.'
  ], [
    'Gesucht sind die Fehldeutungen der Figuren, nicht die Wahrheit: Adams Ausreden, Brigittes Aberglaube, Ruprechts Eifersucht.',
    'Adam: Sturz am Ofen und die Katze in der Perücke · Brigitte: der Teufel · Ruprecht: der Schuster Lebrecht.'
  ], [
    'Ein weiterer Beweis wäre wieder nur eine Spur, die gedeutet werden muss. Gesucht ist etwas, das zwischen Menschen gilt.'
  ]],
  render(root, api) {
    const NOTE = 'Wer richten will, muss wissen, was geschah. Doch das Vergangene ist fort; zurück bleiben nur Spuren, Splitter und Scherben. Jede Spur muss erst gedeutet, jede Deutung erst ausgesprochen werden – und ob das Wort die Sache trifft, prüft man wieder nur mit Worten. So dreht sich der Richter im Kreis, und mit ihm jeder, der nach der Wahrheit fragt.';
    const target = 'SPRACHE', marks = new Set(); let p = 28;
    for (const ch of target) { while (p < NOTE.length && NOTE[p].toUpperCase() !== ch) p++; marks.add(p); p += 22; }
    const mk = withMarks => [...NOTE].map((ch, i) => withMarks && marks.has(i) ? `<span class="mk">${ch}</span>` : esc(ch)).join('');
    const KLEIST = '„Wenn alle Menschen statt der Augen grüne Gläser hätten, so würden sie urteilen müssen, die Gegenstände, welche sie dadurch erblicken, <i>sind</i> grün – und nie würden sie entscheiden können, ob ihr Auge ihnen die Dinge zeigt, wie sie sind, oder ob es nicht etwas zu ihnen hinzutut, was nicht ihnen, sondern dem Auge gehört. So ist es mit dem Verstande.“';
    const body = m => `<p>${KLEIST}</p><div class="src">Kleist an Wilhelmine von Zenge, 22. März 1801</div><div class="marginal"><span class="small">Randnotiz von unbekannter Hand:</span><br>${mk(m)}</div>`;
    root.innerHTML = `
<div class="task">Auf dem Schreibtisch liegt Kleists Brief über seine <b>Kant-Krise</b> – und ein grünes Vergrößerungsglas. <b>Tippe oder ziehe das Glas über die Randnotiz.</b> Welche Buchstaben verrät es dir?</div>
<div class="parch letter" id="letter"><div class="layer">${body(false)}</div><div class="over" id="over">${body(true)}</div><div class="lens" id="lens"></div></div>
<div class="task" style="margin-top:12px">Vergangenes existiert nur in Bruchstücken. Jede Spur muss gedeutet und ausgesprochen werden. Zwischen Wirklichkeit und Wahrheit steht immer die …</div>
<input class="field" id="w6" autocomplete="off" autocapitalize="characters" placeholder="Lösungswort">
<button class="btn" id="chkA">Wort prüfen</button>
<div id="s6b"></div>`;
    const letter = root.querySelector('#letter'), over = root.querySelector('#over'), lens = root.querySelector('#lens');
    const setLens = (x, y) => { over.style.clipPath = `circle(54px at ${x}px ${y}px)`; over.style.webkitClipPath = `circle(54px at ${x}px ${y}px)`; lens.style.left = x + 'px'; lens.style.top = y + 'px'; };
    const place = () => { const m = letter.querySelector('.marginal'); setLens(letter.clientWidth / 2, m.offsetTop + 40); };
    setTimeout(place, 50);
    let drag = false;
    const loc = ev => { const r = letter.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
    lens.style.pointerEvents = 'auto'; lens.style.touchAction = 'none';
    lens.addEventListener('pointerdown', ev => { drag = true; lens.setPointerCapture(ev.pointerId); ev.preventDefault(); });
    lens.addEventListener('pointermove', ev => { if (drag) setLens(...loc(ev)); });
    lens.addEventListener('pointerup', () => drag = false);
    letter.addEventListener('click', ev => { if (ev.target !== lens) { setLens(...loc(ev)); SFX.page(); } });
    root.querySelector('#chkA').onclick = e => {
      const v = root.querySelector('#w6').value.trim().toUpperCase().replace(/\s/g, '');
      if (v !== target) return api.wrong('Die Tinte verschwimmt. Das ist nicht das gesuchte Wort.', e.target);
      SFX.chime(); e.target.remove(); root.querySelector('#w6').disabled = true; api.setStep(1); stepB();
    };
    function stepB() {
      const C = [
        { t: 'Adams Wunden am Kopf', w: 'Wie erklärt Adam sie?', o: ['Ruprecht schlug ihn mit der Türklinke.', 'Er sei beim Aufstehen gestürzt – gegen den Ofen.', 'Ein Pferd habe ihn getreten.'], a: 1 },
        { t: 'Die fehlende Perücke', w: 'Wie erklärt Adam der Magd ihr Fehlen?', o: ['Sie hängt im Weinstock unter Eves Fenster.', 'Schreiber Licht habe sie versteckt.', 'Die Katze habe in der Nacht darin gejungt.'], a: 2 },
        { t: 'Spur im Schnee: Menschen- und Pferdefuß', w: 'Wie deutet Frau Brigitte sie?', o: ['Der Teufel selbst war im Garten.', 'Adam mit seinem Klumpfuß.', 'Ein Bauer mit seinem Pferd.'], a: 0 },
        { t: 'Ein Mann mit Eve im Garten', w: 'Wen vermutet Ruprecht?', o: ['Den Dorfrichter Adam.', 'Den Schuster Lebrecht.', 'Den Gerichtsrat Walter.'], a: 1 }];
      const st = C.map(() => -1);
      const b = root.querySelector('#s6b');
      b.innerHTML = `<div class="task">Das Wort ist gefunden – doch an der Wand hängt ein <b>Indizienbrett</b>. Jede Spur wird im Stück <b>gedeutet</b>, meist falsch. <b>Tippe auf die Karten</b>, bis dort steht, wie die jeweilige Figur das Indiz erklärt.</div>
      <div class="board" id="board">${C.map((c, i) => `<div class="clue" data-i="${i}"><div class="t">${c.t}</div><div class="who">${c.w}</div><div class="d">— tippen —</div></div>`).join('')}</div>
      <button class="btn" id="chkB">Deutungen festnageln</button><div id="s6c"></div>`;
      b.scrollIntoView({ behavior: 'smooth', block: 'start' });
      b.querySelector('#board').onclick = e => { const cl = e.target.closest('.clue'); if (!cl) return; const i = +cl.dataset.i; st[i] = (st[i] + 1) % 3; cl.querySelector('.d').textContent = C[i].o[st[i]]; SFX.page(); };
      b.querySelector('#chkB').onclick = e => {
        const bad = C.filter((c, i) => st[i] !== c.a).length;
        if (bad) return api.wrong(`Eine Nadel fällt zu Boden. ${bad} ${bad === 1 ? 'Deutung stimmt' : 'Deutungen stimmen'} nicht mit dem Stück überein.`, e.target);
        SFX.chime(); e.target.remove(); api.setStep(2); stepC();
      };
    }
    function stepC() {
      const S = ['Ein Geständnis unter Druck', 'Ein verbindliches Versprechen – Vertrauen', 'Noch mehr Indizien', 'Die Autorität des Richters'];
      const c = root.querySelector('#s6c');
      c.innerHTML = `<div class="task">Ein Zirkel: Spuren müssen sprachlich gedeutet werden – und geprüft werden sie wieder nur mit Sprache. <b>Welches Siegel bricht den Zirkel?</b> Worauf bleibt man nach Kleist (und dem Literaturwissenschaftler Peter Michelsen) angewiesen?</div><div class="seals" id="seals">${S.map((s, i) => `<div class="seal" data-i="${i}">${s}</div>`).join('')}</div>`;
      c.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const box = c.querySelector('#seals');
      box.onclick = e => {
        const s = e.target.closest('.seal'); if (!s) return;
        if (+s.dataset.i !== 1) return api.wrong('Das Wachs bleibt hart. Dieses Siegel führt nur tiefer in den Zirkel.', box);
        SFX.shatter(); box.remove();
        api.done(`<b>Kant-Krise:</b> Wahrheit erscheint Kleist nur noch subjektiv, gefärbt durch die „grünen Gläser“ von Wahrnehmung und Verstand. <b>Im Krug</b> wird jede Spur sprachlich (fehl)gedeutet: Adams komische Ausreden, Brigittes Teufel, Ruprechts Eifersucht. Weil das Vergangene nur in Bruchstücken existiert, entsteht ein <b>Zirkelschluss</b>. Ausweg: das <b>verbindliche, gegenseitige Versprechen</b> als Grundlage des Vertrauens – etwa Walters Zusage, Ruprecht notfalls freizukaufen.`);
      };
    }
  }
},

/* ================= RAUM VII: Scherenschnitt ================= */
{
  id: 'variant', room: 'Raum VII · Das Kaminzimmer', title: 'Eves Nacht im Scherenschnitt', mood: 'fire',
  hints: [[
    'Am Anfang steht die Einberufung, am Ende der zerbrochene Krug.',
    'Die Mitte: Attest angeboten → Brief über Ostindien → „List gegen List“ → nachts im Garten → in der verriegelten Kammer.'
  ], [
    'Achte auf das kleine Wort, das Walter stellt, bevor er Eve nahekommt.'
  ]],
  render(root, api) {
    const CAP = [
      'Ruprecht wird kurz vor der Hochzeit zur Miliz einberufen.',
      'Adam bietet Eve ein gefälschtes Attest an – sie lehnt ab.',
      'Adam zeigt einen Brief: Die Soldaten sollen heimlich nach Ostindien. Eve kann ihn nicht lesen.',
      'Eve willigt ein: „List gegen List“ – sie will das Attest.',
      'Nachts im Garten: Adam drängt in Eves Kammer, um den Namen einzutragen.',
      'Adam verriegelt die Tür, hängt die Perücke an den Krug und hält Eves Hände fest.',
      'Ruprecht bricht die Tür auf – Adam springt aus dem Fenster, der Krug zerbricht.'];
    const ORDER = [3, 6, 1, 4, 0, 5, 2];
    let seq = [];
    root.innerHTML = `
<div class="task">Am Kamin, neben dem Christbaum, liegen sieben <b>Scherenschnitte</b>. Sie zeigen, was Eve im <b>Variant</b> (der ursprünglichen Fassung des 12. Auftritts) erzählt. <b>Tippe die Bilder in der richtigen Reihenfolge an.</b> Nochmal tippen nimmt die Nummer zurück.</div>
<div class="fireplace"><div class="cuts" id="cuts">${ORDER.map((i, n) => `<div class="cut ${n === 6 ? 'wide' : ''}" data-i="${i}"><div class="num"></div>${ART.silhouette(i)}<div class="cap">${CAP[i]}</div></div>`).join('')}</div></div>
<button class="btn" id="chk" disabled>Die Geschichte erzählen</button><div id="s7b"></div>`;
    const cuts = root.querySelector('#cuts');
    const draw = () => {
      cuts.querySelectorAll('.cut').forEach(c => { const k = seq.indexOf(+c.dataset.i); c.classList.toggle('on', k >= 0); c.querySelector('.num').textContent = k >= 0 ? k + 1 : ''; });
      root.querySelector('#chk').disabled = seq.length < 7;
    };
    cuts.onclick = e => {
      const c = e.target.closest('.cut'); if (!c) return; const i = +c.dataset.i; const k = seq.indexOf(i);
      if (k >= 0) seq = seq.slice(0, k); else seq.push(i);
      SFX.page(); draw();
    };
    root.querySelector('#chk').onclick = e => {
      const right = seq.filter((v, k) => v === k).length;
      if (right < 7) { const btn = e.target; seq = []; draw(); return api.wrong(`Das Feuer flackert. Nur ${right} von 7 Bildern standen an der richtigen Stelle.`, btn); }
      SFX.chime(); e.target.remove(); api.setStep(1);
      const s = root.querySelector('#s7b');
      s.innerHTML = `<div class="parch quote-card"><p><span class="speaker">Walter.</span> Darf ich?<br><span class="speaker">Ruprecht.</span> Und einen tüchtigen.</p><div class="src">Variant, V. 2378 f.</div></div>
      <div class="task">Am Ende will Gerichtsrat Walter Eve küssen. <b>Was macht seine Frage zum Gegenmodell zu Adam?</b></div>
      <div id="o7">${['Er ist als Gerichtsrat höhergestellt und darf deshalb mehr als der Dorfrichter.', 'Er fragt, bevor er eine Grenze überschreitet – Adam übergeht Eves Willen mit Erpressung und Zudringlichkeit.', 'Er spricht Eve mit Kosenamen an und schafft so Vertrauen.'].map((o, i) => `<button class="opt" data-i="${i}">${o}</button>`).join('')}</div>`;
      s.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const box = s.querySelector('#o7');
      box.onclick = ev => {
        const b = ev.target.closest('.opt'); if (!b) return;
        if (+b.dataset.i !== 1) return api.wrong('Die Flammen schlagen hoch. Lies Walters Frage noch einmal.', box);
        box.remove();
        api.done(`Adam erpresst Eve mit einer Lüge (Ostindien) und einem gefälschten Attest, dringt in ihren Schutzraum ein und wird körperlich übergriffig. Walter dagegen <b>fragt</b>, bevor er eine Grenze überschreitet.<br><b>Aber:</b> Die Antwort gibt Ruprecht – nicht Eve. Wie modern ist Kleists Gegenmodell wirklich? <span class="small">(Diese Frage nehmen wir mit in die Auswertung.)</span>`);
      };
    };
  }
}];
