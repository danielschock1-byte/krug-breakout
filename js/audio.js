/* Alle Klänge werden live im Browser erzeugt (Web Audio API) – keine Sounddateien nötig. */
const SFX = (() => {
  let ctx = null, master, comp, rev, muted = false;
  const amb = { on: false };
  let noiseBuf = null, voices = [];

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 5;
    master = ctx.createGain(); master.gain.value = muted ? 0 : 0.85;
    master.connect(comp); comp.connect(ctx.destination);
    rev = ctx.createConvolver(); rev.buffer = makeIR(4.5, 2.4);
    const rg = ctx.createGain(); rg.gain.value = 0.9; rev.connect(rg); rg.connect(master);
    // Smartphone-Safari: stummes Anspielen entsperrt Audio
    const b = ctx.createBuffer(1, 1, 22050); const s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.start(0);
    if ('speechSynthesis' in window) { voices = speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => { voices = speechSynthesis.getVoices(); }; }
  }
  const ok = () => ctx && !muted;
  function makeIR(sec, decay) {
    const len = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
    return b;
  }
  function noise() {
    if (!noiseBuf) { const len = ctx.sampleRate * 2; noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; }
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true; return s;
  }
  function out(node, wet = 0.3, dry = 1, pan = 0) {
    let n = node;
    if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; node.connect(p); n = p; }
    const g1 = ctx.createGain(); g1.gain.value = dry; n.connect(g1); g1.connect(master);
    if (wet > 0) { const g2 = ctx.createGain(); g2.gain.value = wet; n.connect(g2); g2.connect(rev); }
  }
  const T = (t = 0) => ctx.currentTime + t;

  /* ---------- Einzelklänge ---------- */
  function creak(dur = 1.6, t = 0, vol = 0.35, pan = 0) {
    if (!ok()) return; const now = T(t);
    const o = ctx.createOscillator(); o.type = 'sawtooth';
    let tt = now, f = 45;
    while (tt < now + dur) { f = Math.max(16, Math.min(150, f + (Math.random() - 0.42) * 28)); o.frequency.setValueAtTime(f, tt); tt += 0.012 + Math.random() * 0.03; }
    const b1 = ctx.createBiquadFilter(); b1.type = 'bandpass'; b1.frequency.value = 650; b1.Q.value = 7;
    const b2 = ctx.createBiquadFilter(); b2.type = 'bandpass'; b2.frequency.value = 1450; b2.Q.value = 10;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(vol, now + 0.08);
    for (let k = 0.12; k < dur; k += 0.09) g.gain.linearRampToValueAtTime(vol * (0.3 + Math.random() * 0.7), now + k);
    g.gain.linearRampToValueAtTime(0, now + dur);
    o.connect(b1); o.connect(b2); b1.connect(g); b2.connect(g); out(g, 0.55, 1, pan);
    o.start(now); o.stop(now + dur + 0.05);
  }
  function thud(t = 0, vol = 0.8) {
    if (!ok()) return; const now = T(t);
    const o = ctx.createOscillator(); o.frequency.setValueAtTime(90, now); o.frequency.exponentialRampToValueAtTime(35, now + 0.5);
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
    o.connect(g); out(g, 0.8); o.start(now); o.stop(now + 0.8);
    const n = noise(), lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
    const g2 = ctx.createGain(); g2.gain.setValueAtTime(vol * 0.9, now); g2.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    n.connect(lp); lp.connect(g2); out(g2, 0.9); n.start(now); n.stop(now + 0.4);
  }
  function door() { creak(2.2, 0, 0.4); thud(2.15, 0.9); }
  function footsteps(n = 6, t = 0, gap = 0.55, vol = 0.45) {
    if (!ok()) return;
    for (let i = 0; i < n; i++) {
      const now = T(t + i * gap + Math.random() * 0.04);
      const s = noise(), lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520 + Math.random() * 120;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(vol * (i % 2 ? 0.8 : 1), now + 0.008); g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      s.connect(lp); lp.connect(g); out(g, 1.3, 0.55, (i % 2 ? 0.25 : -0.25)); s.start(now); s.stop(now + 0.2);
    }
  }
  function bell(f = 196, t = 0, amp = 0.3) {
    if (!ok()) return; const now = T(t);
    const R = [0.5, 1, 1.19, 1.56, 2, 2.51, 2.66, 3.01, 4.1], D = [7, 5.5, 3.8, 3.2, 2.6, 2, 1.6, 1.2, 0.8];
    const g0 = ctx.createGain(); g0.gain.value = 1; out(g0, 0.75, 0.6);
    R.forEach((r, i) => {
      const o = ctx.createOscillator(); o.frequency.value = f * r;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(amp / (i + 1.3), now + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, now + D[i]);
      o.connect(g); g.connect(g0); o.start(now); o.stop(now + D[i] + 0.1);
    });
  }
  function midnight(strokes = 12) { for (let i = 0; i < strokes; i++) bell(147, i * 2.1, 0.42); }
  function chime() { if (!ok()) return; [784, 988, 1175, 1568].forEach((f, i) => bell(f, i * 0.11, 0.08)); }
  function error() {
    if (!ok()) return; const now = T();
    [92, 97.5].forEach(f => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500; const g = ctx.createGain(); g.gain.setValueAtTime(0.25, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.6); o.connect(lp); lp.connect(g); out(g, 0.5); o.start(now); o.stop(now + 0.65); });
  }
  function clink(t = 0) {
    if (!ok()) return;
    for (let i = 0; i < 3; i++) { const now = T(t + i * 0.06 + Math.random() * 0.03); const o = ctx.createOscillator(); o.frequency.value = 2300 + Math.random() * 2200; const g = ctx.createGain(); g.gain.setValueAtTime(0.12, now); g.gain.exponentialRampToValueAtTime(0.0005, now + 0.3); o.connect(g); out(g, 0.4); o.start(now); o.stop(now + 0.32); }
  }
  function shatter() { if (!ok()) return; for (let i = 0; i < 6; i++) clink(i * 0.04); const now = T(); const n = noise(); const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2500; const g = ctx.createGain(); g.gain.setValueAtTime(0.5, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.6); n.connect(hp); hp.connect(g); out(g, 0.6); n.start(now); n.stop(now + 0.7); thud(0, 0.4); }
  function page() {
    if (!ok()) return; const now = T(); const n = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.8; bp.frequency.setValueAtTime(3500, now); bp.frequency.exponentialRampToValueAtTime(700, now + 0.35);
    const g = ctx.createGain(); g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(0.22, now + 0.05); g.gain.exponentialRampToValueAtTime(0.001, now + 0.4); n.connect(bp); bp.connect(g); out(g, 0.3); n.start(now); n.stop(now + 0.45);
  }
  function tick(vol = 0.05) { if (!ok()) return; const now = T(); const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 2100; const g = ctx.createGain(); g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.03); o.connect(g); out(g, 0.5, 0.6); o.start(now); o.stop(now + 0.04); }
  function whisper(dur = 2.5, t = 0, vol = 0.22) {
    if (!ok()) return; const now = T(t);
    const n = noise(), bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 4;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, now);
    for (let k = 0; k < dur; k += 0.09) { bp.frequency.setValueAtTime(1300 + Math.random() * 2400, now + k); g.gain.linearRampToValueAtTime(Math.random() < 0.3 ? 0.01 : vol * Math.random(), now + k + 0.045); }
    g.gain.linearRampToValueAtTime(0, now + dur);
    n.connect(bp); bp.connect(g); out(g, 0.7, 0.8, Math.random() * 1.6 - 0.8); n.start(now); n.stop(now + dur + 0.1);
  }
  function stinger() {
    if (!ok()) return; const now = T();
    for (let i = 0; i < 8; i++) {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; const f = 480 + Math.random() * 340;
      o.frequency.setValueAtTime(f, now); o.frequency.exponentialRampToValueAtTime(f * 0.45, now + 1.5);
      const g = ctx.createGain(); g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(0.11, now + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, now + 1.7);
      o.connect(g); out(g, 0.6); o.start(now); o.stop(now + 1.8);
    }
    const n = noise(), hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 900;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.7, now); g.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
    n.connect(hp); hp.connect(g); out(g, 0.5); n.start(now); n.stop(now + 1.1);
    thud(0, 1);
  }
  function crackle(dur = 3) {
    if (!ok()) return;
    for (let i = 0; i < dur * 14; i++) { const now = T(Math.random() * dur); const n = noise(); const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1500 + Math.random() * 3000; const g = ctx.createGain(); g.gain.setValueAtTime(0.06 + Math.random() * 0.12, now); g.gain.exponentialRampToValueAtTime(0.0005, now + 0.02 + Math.random() * 0.04); n.connect(hp); hp.connect(g); out(g, 0.15, 0.8); n.start(now); n.stop(now + 0.08); }
  }
  function laugh() { // tiefes, hallendes Lachen
    if (!ok()) return;
    for (let i = 0; i < 5; i++) {
      const now = T(i * 0.28); const o = ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(130 - i * 6, now); o.frequency.exponentialRampToValueAtTime(85 - i * 4, now + 0.22);
      const f1 = ctx.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.value = 700; f1.Q.value = 3;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(0.28, now + 0.03); g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      o.connect(f1); f1.connect(g); out(g, 1.2, 0.5); o.start(now); o.stop(now + 0.3);
    }
  }

  /* Spieluhr: „Stille Nacht“ (Franz Xaver Gruber, 1818) */
  const SN = [['G4',3],['A4',1],['G4',2],['E4',6],['G4',3],['A4',1],['G4',2],['E4',6],['D5',4],['D5',2],['B4',6],['C5',4],['C5',2],['G4',6],
    ['A4',4],['A4',2],['C5',3],['B4',1],['A4',2],['G4',3],['A4',1],['G4',2],['E4',6],['A4',4],['A4',2],['C5',3],['B4',1],['A4',2],['G4',3],['A4',1],['G4',2],['E4',6],
    ['D5',4],['D5',2],['F5',3],['D5',1],['B4',2],['C5',6],['E5',6],['C5',3],['G4',1],['E4',2],['G4',3],['F4',1],['D4',2],['C4',12]];
  const NOTE = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 };
  const hz = n => 440 * Math.pow(2, (NOTE[n[0]] + (parseInt(n[1]) - 4) * 12) / 12);
  let mbTimer = null;
  function musicBox(eerie = false, maxNotes = 999) {
    if (!ok()) return; stopMusicBox();
    const step = eerie ? 0.36 : 0.24; let t = 0.2;
    SN.slice(0, maxNotes).forEach(([n, d]) => {
      const now = T(t); const f = hz(n) * 2 * (eerie ? (1 + (Math.random() - 0.5) * 0.025) : 1);
      [[1, 0.16], [2, 0.05], [4.2, 0.03]].forEach(([m, a]) => {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * m;
        const g = ctx.createGain(); g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(a, now + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, now + (m === 1 ? 1.6 : 0.5));
        o.connect(g); out(g, 0.6, 0.7); o.start(now); o.stop(now + 1.7);
      });
      t += d * step;
    });
  }
  function stopMusicBox() { if (mbTimer) clearTimeout(mbTimer); }

  /* Geisterstimme über Sprachausgabe des Handys */
  function ghostSay(text, pitch = 0.1, rate = 0.72) {
    if (muted || !('speechSynthesis' in window)) return;
    try {
      const u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE'; u.pitch = pitch; u.rate = rate; u.volume = 1;
      const v = (voices.length ? voices : speechSynthesis.getVoices()).find(v => v.lang && v.lang.toLowerCase().startsWith('de'));
      if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u);
      whisper(2.2, 0, 0.12);
    } catch (e) {}
  }

  /* ---------- Atmosphäre (Dauerklang) ---------- */
  const MOODS = {
    archive: { drone: [55, 82.4, 110, 130.8], wind: 0.05, lp: 380, dv: 0.09 },
    chapel:  { drone: [65.4, 98, 130.8, 155.6], wind: 0.03, lp: 900, dv: 0.12 },
    hall:    { drone: [49, 73.4, 98, 116.5], wind: 0.04, lp: 500, dv: 0.10 },
    vault:   { drone: [41.2, 61.7, 82.4, 87.3], wind: 0.06, lp: 320, dv: 0.12 },
    garden:  { drone: [46.2, 69.3, 92.5, 110], wind: 0.16, lp: 300, dv: 0.07 },
    study:   { drone: [58.3, 87.3, 116.5, 138.6], wind: 0.05, lp: 450, dv: 0.08 },
    fire:    { drone: [65.4, 98, 130.8, 164.8], wind: 0.03, lp: 420, dv: 0.07 },
    finale:  { drone: [65.4, 98, 130.8, 164.8], wind: 0.02, lp: 1100, dv: 0.10 },
  };
  function startAmbient() {
    if (!ctx || amb.on) return; amb.on = true;
    const n = noise(), bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 480; bp.Q.value = 0.9;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07; const lg = ctx.createGain(); lg.gain.value = 260; lfo.connect(lg); lg.connect(bp.frequency);
    const wg = ctx.createGain(); wg.gain.value = 0.05;
    const lfo2 = ctx.createOscillator(); lfo2.frequency.value = 0.11; const lg2 = ctx.createGain(); lg2.gain.value = 0.03; lfo2.connect(lg2); lg2.connect(wg.gain);
    n.connect(bp); bp.connect(wg); out(wg, 0.25, 1); n.start(); lfo.start(); lfo2.start();
    amb.wind = wg;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
    const dg = ctx.createGain(); dg.gain.value = 0; lp.connect(dg); out(dg, 0.6, 0.6);
    const trem = ctx.createOscillator(); trem.frequency.value = 0.18; const tg = ctx.createGain(); tg.gain.value = 0.025; trem.connect(tg); tg.connect(dg.gain); trem.start();
    amb.osc = [55, 82.4, 110, 130.8].map((f, i) => { const o = ctx.createOscillator(); o.type = i % 2 ? 'sawtooth' : 'triangle'; o.frequency.value = f; o.detune.value = (Math.random() - 0.5) * 14; const g = ctx.createGain(); g.gain.value = i === 0 ? 0.55 : 0.16; o.connect(g); g.connect(lp); o.start(); return o; });
    amb.lp = lp; amb.drone = dg; amb.trem = trem;
    dg.gain.linearRampToValueAtTime(0.09, T(5));
    amb.timer = setInterval(() => { if (Math.random() < 0.4) randomEvent(); }, 8000);
  }
  function setMood(m) {
    if (!ctx || !amb.on) return; const M = MOODS[m] || MOODS.archive; amb.mood = m;
    amb.osc.forEach((o, i) => o.frequency.setTargetAtTime(M.drone[i], T(), 2));
    amb.wind.gain.setTargetAtTime(M.wind, T(), 2); amb.lp.frequency.setTargetAtTime(M.lp, T(), 2); amb.drone.gain.setTargetAtTime(M.dv, T(), 2);
    if (m === 'fire') { amb.fire = setInterval(() => crackle(3), 3000); } else if (amb.fire) { clearInterval(amb.fire); amb.fire = null; }
  }
  function tension(on) { if (!amb.on) return; amb.trem.frequency.setTargetAtTime(on ? 2.4 : 0.18, T(), 1); }
  function randomEvent() {
    if (!ok()) return; const r = Math.random(), mood = amb.mood;
    if (mood === 'finale') return;
    if (r < 0.28) creak(1 + Math.random() * 1.5, 0, 0.12, Math.random() * 1.6 - 0.8);
    else if (r < 0.5) whisper(1.8 + Math.random() * 2, 0, 0.09);
    else if (r < 0.68) footsteps(4, 0, 0.7, 0.12);
    else if (r < 0.8) bell(98, 0, 0.12);
    else if (r < 0.92) { if (mood === 'garden') laugh(); else creak(0.6, 0, 0.1, 0.6); }
    else thud(0, 0.25);
  }

  function setMuted(m) {
    muted = m; if (master) master.gain.setTargetAtTime(m ? 0 : 0.85, ctx.currentTime, 0.1);
    if (m && 'speechSynthesis' in window) speechSynthesis.cancel();
  }
  return { init, startAmbient, setMood, tension, creak, thud, door, footsteps, bell, midnight, chime, error, clink, shatter, page, tick, whisper, stinger, crackle, laugh, musicBox, ghostSay, setMuted, isMuted: () => muted, ready: () => !!ctx };
})();
