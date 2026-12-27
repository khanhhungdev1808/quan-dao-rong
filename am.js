// Âm thanh: tiếng động và nhạc nền, giải mã một lần rồi phát bằng WebAudio
const Am = (() => {
  const N = ['cham', 'xu', 'an', 'lencap', 'loi', 'nothat', 'thang', 'thua', 'cao', 'gong', 'trung', 'trungmanh', 'do', 'hoanhao', 'nokhi', ...EK.flatMap(e => [e, e + '2'])];
  const M = { dao: 2880 / 63, dau: 1920 / 69, bay: 1920 / 63 }, B = {}, R = {}; let ac, out, mus, vT, vN, L = [.5, .5], cur = null, want = null, on = true, mon = true;
  const ctx = () => { if (ac) return ac; try { ac = new (window.AudioContext || window.webkitAudioContext)(); const c = ac.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 5; c.connect(ac.destination); out = ac.createGain(); vT = ac.createGain(); vT.gain.value = L[0]; vT.connect(c); out.connect(vT); mus = ac.createGain(); vN = ac.createGain(); vN.gain.value = L[1]; vN.connect(c); mus.connect(vN); mus.gain.value = 1; } catch { ac = null; } return ac; };
  // Mọi tiếng động nằm chung một tệp: [vị trí, độ dài]
  const IX = {"am":[0,45758],"am2":[45758,69530],"an":[115288,4433],"bang":[119721,43930],"bang2":[163651,69164],"cao":[232815,9553],"cay":[242368,28935],"cay2":[271303,56730],"cham":[328033,2552],"dat":[330585,36250],"dat2":[366835,62215],"do":[429050,12270],"gong":[441320,15770],"hoanhao":[457090,15405],"lencap":[472495,14778],"loi":[487273,10389],"lua":[497662,30033],"lua2":[527695,55998],"nokhi":[583693,34421],"nothat":[618114,30765],"nuoc":[648879,32227],"nuoc2":[681106,62581],"quang":[743687,41370],"quang2":[785057,60387],"sam":[845444,38444],"sam2":[883888,59655],"thang":[943543,35467],"thua":[979010,45498],"trung":[1024508,7358],"trungmanh":[1031866,16135],"xu":[1048001,9762]};
  const load = u => R[u] ??= fetch(u).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(e => { delete R[u]; throw e; });
  const get = n => IX[n] ? load('am/tieng2.mp3').then(b => b.slice(IX[n][0], IX[n][0] + IX[n][1])) : load(`am/${n}.mp3`);
  const buf = async n => { if (B[n]) return B[n]; if (!ctx()) throw 0; const a = await get(n); return B[n] ??= await ac.decodeAudioData(a.slice(0)); };
  const play = (n, { v = 1, rate = 1, d = 0, pan = 0, tu = 0 } = {}) => { if (!on || document.hidden || !ctx()) return; const t0 = ac.currentTime; buf(n).then(b => { if (ac.currentTime - t0 > .5 + d) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = v; s.connect(g); if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p).connect(out); } else g.connect(out); if (tu > 0) { g.gain.setValueAtTime(0, ac.currentTime); g.gain.linearRampToValueAtTime(v, ac.currentTime + .05); } s.start(Math.max(ac.currentTime, t0 + d), tu); }).catch(() => {}); };
  const stop = () => { if (!cur) return; const c = cur; cur = null; c.g.gain.cancelScheduledValues(ac.currentTime); c.g.gain.setTargetAtTime(0, ac.currentTime, .25); c.s.stop(ac.currentTime + 1.4); };
  // Tiếng riêng cho chiêu của từng rồng: am/c-<tên>.mp3, một tệp gồm cả lấy đà lẫn cú nổ. Số bên cạnh là giây mà cú nổ rơi vào trong tệp.
  // cho: còn bao nhiêu giây nữa thì chiêu trúng đòn. Trận chạy 2x, 3x thì bỏ bớt đoạn đầu để cú nổ vẫn khớp hình
  const RIENG = { loivuong: 1.95, thietgiap: 1.75, toanh: 1.75 };
  const chieu = (k, cho, o = {}) => { const h = RIENG[k]; if (!h || !B['c-' + k]) return false; play('c-' + k, { ...o, d: Math.max(0, cho - h), tu: Math.max(0, h - cho) }); duck(cho + 1.2); return true; };
  const sanChieu = L => new Set(L).forEach(k => RIENG[k] && buf('c-' + k).catch(() => {}));
  const music = n => { want = n; if (!mon || !ac || ac.state !== 'running') return; if (cur && cur.n === n) return; stop(); if (!n) return; buf('nhac-' + n).then(b => { if (want !== n || !mon || cur) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; s.loopStart = .12; s.loopEnd = .12 + M[n]; g.gain.value = 0; g.gain.setTargetAtTime(n === 'dau' ? .4 : .34, ac.currentTime, .5); s.connect(g).connect(mus); s.start(0, .12); cur = { s, g, n }; }).catch(() => {}); };
  // Trình duyệt chỉ cho phát tiếng sau lần chạm đầu tiên
  const wake = () => { if (!on && !mon || !ctx()) return; const go = () => { if (want && !cur) music(want); }; ac.state === 'running' ? go() : ac.resume().then(go).catch(() => {}); };
  ['pointerdown', 'pointerup', 'keydown'].forEach(e => addEventListener(e, wake, true));
  document.addEventListener('visibilitychange', () => { if (!ac) return; document.hidden ? ac.suspend().catch(() => {}) : wake(); });
  // Nhạc nhỏ xuống khi có chiêu cuối
  const duck = s => { if (!ac) return; const g = mus.gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(.3, t, .08); g.setTargetAtTime(1, t + s, .4); };
  return { vol: (a, b) => { L = [a, b]; if (ac) { vT.gain.value = a; vN.gain.value = b; } }, play, music, duck, chieu, sanChieu, set: (a, b) => { on = a; mon = b; if (!mon) stop(); else if (ac) wake(); }, warm: l => (l || N).forEach(n => get(n).catch(() => {})) , names: N };
})();
