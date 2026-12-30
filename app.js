const $ = s => document.querySelector(s);
let peer, conn, local, isHost = false, leaving = false;
let cur = null;
const show = id => document.querySelectorAll('.s').forEach(e => e.classList.toggle('on', e.id == id));
const rnd = () => [...Array(6)].map(() => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random() * 32 | 0]).join('');

/* ---------- connection and voice ---------- */
async function mic() {
  if (local) return;
  local = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
}
function tm() {
  const t = local.getAudioTracks()[0];
  t.enabled = !t.enabled;
  $('#mic').textContent = t.enabled ? '\u{1F3A4}' : '\u{1F507}';
  $('#mic').classList.toggle('off', !t.enabled);
}
function ts() {
  const a = $('#aud');
  a.muted = !a.muted;
  $('#spk').textContent = a.muted ? '\u{1F508}' : '\u{1F50A}';
  $('#spk').classList.toggle('off', a.muted);
}
function end() {
  leaving = true;
  if (local) local.getTracks().forEach(t => t.stop());
  if (peer) peer.destroy();
  location.reload();
}
function cut() { tx({ t: 'bye' }); setTimeout(end, 300); }
function copyCode() {
  const code = $('#code').textContent;
  const done = ok => {
    $('#copy').textContent = ok ? 'Copied \u2713' : 'Could not copy';
    setTimeout(() => { $('#copy').textContent = '\u{1F4CB} Copy code'; }, 1500);
  };
  if (!navigator.clipboard) return done(false);
  navigator.clipboard.writeText(code).then(() => done(true), () => done(false));
}
function gotCall(c) { c.on('stream', s => { $('#aud').srcObject = s; $('#aud').play().catch(() => {}); }); }
function reset() {
  if (local) local.getTracks().forEach(t => t.stop());
  local = null;
  if (peer) peer.destroy();
  peer = null;
}
async function host() {
  try { await mic(); } catch (e) { alert('Please allow the microphone'); return; }
  isHost = true;
  const id = rnd();
  peer = new Peer('game' + id);
  peer.on('open', () => { $('#code').textContent = id; show('wait'); });
  peer.on('connection', c => {
    if (conn && conn.open) { c.close(); return; }
    conn = c;
    wire();
  });
  peer.on('call', c => {
    if (!conn || c.peer !== conn.peer) { c.close(); return; }
    c.answer(local);
    gotCall(c);
  });
  peer.on('error', e => { alert(e.type); reset(); show('home'); });
}
async function join() {
  const id = $('#j').value.trim().toUpperCase();
  if (id.length < 6) return;
  try { await mic(); } catch (e) { alert('Please allow the microphone'); return; }
  if (peer) peer.destroy();
  peer = new Peer();
  peer.on('open', () => {
    conn = peer.connect('game' + id, { reliable: true });
    wire();
    conn.on('open', () => gotCall(peer.call('game' + id, local)));
  });
  peer.on('error', e => { alert(e.type); reset(); show('home'); });
}
function wire() {
  conn.on('open', () => { $('#bar').classList.remove('hide'); show('menu'); });
  conn.on('data', handle);
  conn.on('close', () => { if (leaving) return; alert('Partner left'); end(); });
}
const tx = o => conn && conn.open && conn.send(o);

/* ---------- menu and routing ---------- */
const G = {};
function pick(g) { tx({ t: 'go', g }); start(g, true); }
function start(g, starter) {
  cur = g;
  show(g);
  G[g].init(starter);
}
function toMenu(send) {
  if (send) tx({ t: 'menu' });
  cur = null;
  show('menu');
}
function rematch(g) { tx({ t: 'again', g }); G[g].init(false, true); }
function handle(m) {
  if (m.t == 'bye') end();
  else if (m.t == 'menu') toMenu(false);
  else if (m.t == 'go') start(m.g, false);
  else if (m.t == 'again') G[m.g].init(true, true);
  else if (G[m.t]) G[m.t].on(m);
}

/* ---------- Tic Tac Toe ---------- */
const T = G.ttt = {
  b: [], turn: 'X', me: 'X', over: false, first: 'X',
  lines: [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],
  init(starter, swap) {
    this.me = isHost ? 'X' : 'O';
    if (swap) this.first = this.first == 'X' ? 'O' : 'X';
    else this.first = 'X';
    this.b = Array(9).fill('');
    this.turn = this.first;
    this.over = false;
    this.win = [];
    this.draw();
  },
  draw() {
    const el = $('#ttt-b');
    el.innerHTML = '';
    this.b.forEach((v, i) => {
      const d = document.createElement('div');
      d.className = 'cell ' + v + (v && i === this.newest ? ' new' : '') + (this.win.includes(i) ? ' win' : '');
      d.textContent = v;
      d.onclick = () => this.tap(i);
      el.appendChild(d);
    });
    let s;
    if (this.over) s = this.win.length ? (this.b[this.win[0]] == this.me ? 'You win! \u{1F389}' : 'You lose') : "It's a draw";
    else s = this.turn == this.me ? 'Your turn (' + this.me + ')' : "Partner's turn";
    $('#ttt-st').textContent = s;
  },
  tap(i) {
    if (this.over || this.turn != this.me || this.b[i]) return;
    this.place(i, this.me);
    tx({ t: 'ttt', i });
  },
  place(i, who) {
    this.b[i] = who;
    this.newest = i;
    this.turn = who == 'X' ? 'O' : 'X';
    for (const l of this.lines) {
      if (this.b[l[0]] && this.b[l[0]] == this.b[l[1]] && this.b[l[0]] == this.b[l[2]]) { this.over = true; this.win = l; }
    }
    if (!this.over && this.b.every(x => x)) this.over = true;
    this.draw();
  },
  on(m) { if (cur == 'ttt' && !this.over && !this.b[m.i]) this.place(m.i, this.me == 'X' ? 'O' : 'X'); }
};

/* ---------- Rock Paper Scissors ---------- */
const R = G.rps = {
  mine: null, theirs: null, sw: 0, sl: 0, sd: 0,
  init(starter, again) {
    this.mine = null;
    this.theirs = null;
    if (!again) { this.sw = 0; this.sl = 0; this.sd = 0; }
    $('#rps-btns').classList.remove('lock');
    document.querySelectorAll('#rps-btns button').forEach(b => b.classList.remove('sel'));
    $('#rps-st').textContent = 'Pick one';
    this.score();
  },
  score() { $('#rps-score').textContent = 'Wins ' + this.sw + '  Losses ' + this.sl + '  Draws ' + this.sd; },
  pick(n) {
    if (this.mine !== null) return;
    this.mine = n;
    document.querySelectorAll('#rps-btns button')[n].classList.add('sel');
    $('#rps-btns').classList.add('lock');
    tx({ t: 'rps', n });
    $('#rps-st').textContent = 'Waiting for partner...';
    this.check();
  },
  on(m) { this.theirs = m.n; this.check(); },
  check() {
    if (this.mine === null || this.theirs === null) return;
    const e = ['\u270a', '\u270b', '\u270c\ufe0f'];
    const d = (this.mine - this.theirs + 3) % 3;
    let r;
    if (d == 0) { r = "Draw"; this.sd++; }
    else if (d == 1) { r = 'You win! \u{1F389}'; this.sw++; }
    else { r = 'You lose'; this.sl++; }
    $('#rps-st').textContent = e[this.mine] + ' vs ' + e[this.theirs] + '  ' + r;
    this.score();
    setTimeout(() => {
      if (cur != 'rps') return;
      this.mine = null;
      this.theirs = null;
      $('#rps-btns').classList.remove('lock');
      document.querySelectorAll('#rps-btns button').forEach(b => b.classList.remove('sel'));
    }, 2200);
  }
};
function rpsPick(n) { R.pick(n); }

/* ---------- Connect Four ---------- */
const C4 = G.c4 = {
  b: [], turn: 'r', me: 'r', over: false, first: 'r', win: [],
  init(starter, swap) {
    this.me = isHost ? 'r' : 'y';
    if (swap) this.first = this.first == 'r' ? 'y' : 'r';
    else this.first = 'r';
    this.b = Array(42).fill('');
    this.turn = this.first;
    this.over = false;
    this.win = [];
    this.draw();
  },
  draw() {
    const el = $('#c4-b');
    el.innerHTML = '';
    for (let i = 0; i < 42; i++) {
      const d = document.createElement('div');
      d.className = 'cell ' + this.b[i] + (this.b[i] && i === this.newest ? ' new' : '') + (this.win.includes(i) ? ' win' : '');
      d.onclick = () => this.tap(i % 7);
      el.appendChild(d);
    }
    let s;
    const col = this.me == 'r' ? 'red' : 'yellow';
    if (this.over) s = this.win.length ? (this.b[this.win[0]] == this.me ? 'You win! \u{1F389}' : 'You lose') : "It's a draw";
    else s = this.turn == this.me ? 'Your turn (' + col + ')' : "Partner's turn";
    $('#c4-st').textContent = s;
  },
  tap(c) {
    if (this.over || this.turn != this.me) return;
    if (this.drop(c, this.me)) tx({ t: 'c4', c });
  },
  drop(c, who) {
    for (let r = 5; r >= 0; r--) {
      const i = r * 7 + c;
      if (!this.b[i]) {
        this.b[i] = who;
        this.newest = i;
        this.turn = who == 'r' ? 'y' : 'r';
        this.check(i, who);
        this.draw();
        return true;
      }
    }
    return false;
  },
  check(i, who) {
    const r0 = Math.floor(i / 7), c0 = i % 7;
    for (const [dr, dc] of [[0,1],[1,0],[1,1],[1,-1]]) {
      const cells = [i];
      for (const s of [1, -1]) {
        let r = r0 + dr * s, c = c0 + dc * s;
        while (r >= 0 && r < 6 && c >= 0 && c < 7 && this.b[r * 7 + c] == who) { cells.push(r * 7 + c); r += dr * s; c += dc * s; }
      }
      if (cells.length >= 4) { this.over = true; this.win = cells; return; }
    }
    if (this.b.every(x => x)) this.over = true;
  },
  on(m) { if (cur == 'c4' && !this.over) this.drop(m.c, this.me == 'r' ? 'y' : 'r'); }
};

/* ---------- Bingo ---------- */
/* Each player gets their own random card. Players take turns calling a number from 1 to 25.
   The call is marked on both cards. First to complete 5 lines wins. */
const B = G.bingo = {
  card: [], marked: [], turn: false, over: false, lines: 0, first: true, won: null,
  L: (() => {
    const a = [];
    for (let i = 0; i < 5; i++) {
      a.push([0,1,2,3,4].map(j => i * 5 + j));
      a.push([0,1,2,3,4].map(j => j * 5 + i));
    }
    a.push([0,6,12,18,24], [4,8,12,16,20]);
    return a;
  })(),
  init(starter, swap) {
    const nums = [...Array(25)].map((_, i) => i + 1);
    for (let i = 24; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [nums[i], nums[j]] = [nums[j], nums[i]]; }
    this.card = nums;
    this.marked = Array(25).fill(false);
    this.over = false;
    this.won = null;
    this.lines = 0;
    this.theirLines = 0;
    if (swap) this.first = !this.first;
    else this.first = isHost;
    this.turn = this.first;
    this.draw();
  },
  count() { return this.L.filter(l => l.every(i => this.marked[i])).length; },
  draw() {
    const el = $('#bingo-b');
    el.innerHTML = '';
    const done = new Set();
    this.L.forEach(l => { if (l.every(i => this.marked[i])) l.forEach(i => done.add(i)); });
    this.card.forEach((n, i) => {
      const d = document.createElement('div');
      d.className = 'cell' + (this.marked[i] ? ' on' : '') + (done.has(i) ? ' line' : '');
      d.textContent = n;
      d.onclick = () => this.tap(i);
      el.appendChild(d);
    });
    this.lines = this.count();
    const bl = $('#bingo-bl');
    bl.innerHTML = '';
    'BINGO'.split('').forEach((ch, k) => {
      const sp = document.createElement('span');
      sp.textContent = ch;
      if (k < this.lines) sp.className = 'on l' + k;
      bl.appendChild(sp);
    });
    let s = '';
    if (this.over) s = this.won == 'me' ? 'BINGO! You win! \u{1F389}' : this.won == 'them' ? 'Partner got Bingo. You lose' : 'Both got Bingo. Draw!';
    else s += this.turn ? 'Your turn: tap a number to call' : "Partner's turn";
    $('#bingo-st').textContent = s;
  },
  tap(i) {
    if (this.over || !this.turn || this.marked[i]) return;
    const n = this.card[i];
    this.mark(n);
    this.turn = false;
    tx({ t: 'bingo', n, lines: this.count() });
    this.finish(this.count() >= 5, this.theirLines >= 5);
    this.draw();
  },
  mark(n) {
    const i = this.card.indexOf(n);
    if (i >= 0) this.marked[i] = true;
  },
  on(m) {
    if (cur != 'bingo' || this.over) return;
    this.mark(m.n);
    this.theirLines = m.lines;
    this.turn = true;
    this.finish(this.count() >= 5, m.lines >= 5);
    this.draw();
  },
  finish(me, them) {
    if (!me && !them) return;
    this.over = true;
    this.won = me && them ? 'draw' : me ? 'me' : 'them';
  }
};
B.theirLines = 0;

/* ---------- Draw ---------- */
const D = G.draw = {
  ctx: null, col: '#000000', size: 4, down: false, last: null, ready: false,
  colors: ['#000000', '#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899'],
  init() {
    const cv = $('#cv');
    this.ctx = cv.getContext('2d');
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
    this.clear(false);
    const box = $('#cols');
    box.innerHTML = '';
    this.colors.forEach(c => {
      const b = document.createElement('button');
      b.className = 'sw' + (c == this.col ? ' sel' : '');
      b.style.background = c;
      b.onclick = () => { this.col = c; this.size = 4; this.init2(); };
      box.appendChild(b);
    });
    if (!this.ready) {
      this.ready = true;
      cv.addEventListener('pointerdown', e => { this.down = true; this.last = this.pt(e); cv.setPointerCapture(e.pointerId); this.seg(this.last, this.last, true); });
      cv.addEventListener('pointermove', e => { if (!this.down) return; const p = this.pt(e); this.seg(this.last, p, true); this.last = p; });
      const up = () => { this.down = false; };
      cv.addEventListener('pointerup', up);
      cv.addEventListener('pointercancel', up);
    }
  },
  init2() {
    document.querySelectorAll('#cols .sw').forEach((b, i) => b.classList.toggle('sel', this.colors[i] == this.col));
  },
  pt(e) {
    const r = $('#cv').getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  },
  seg(a, b, send, col, size) {
    const cv = $('#cv');
    const c = col || this.col, s = size || this.size;
    this.ctx.strokeStyle = c;
    this.ctx.lineWidth = s * (c == '#ffffff' ? 4 : 1);
    this.ctx.beginPath();
    this.ctx.moveTo(a.x * cv.width, a.y * cv.height);
    this.ctx.lineTo(b.x * cv.width + 0.01, b.y * cv.height);
    this.ctx.stroke();
    if (send) tx({ t: 'draw', k: 's', a, b, c, s });
  },
  clear(send) {
    const cv = $('#cv');
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(0, 0, cv.width, cv.height);
    if (send) tx({ t: 'draw', k: 'c' });
  },
  on(m) {
    if (cur != 'draw') return;
    if (m.k == 'c') this.clear(false);
    else this.seg(m.a, m.b, false, m.c, m.s);
  }
};
function drawErase() { D.col = '#ffffff'; D.size = 4; D.init2(); }
function drawClear(send) { D.clear(send); }

/* ---------- Dots and Boxes ---------- */
/* 'a' is the host (blue), 'b' is the joiner (pink). Finishing a box gives another turn. */
const DB = G.dots = {
  own: {}, turn: 'a', me: 'a', first: 'a',
  init(starter, swap) {
    this.me = isHost ? 'a' : 'b';
    this.first = swap && this.first == 'a' ? 'b' : 'a';
    this.turn = this.first;
    this.own = {};
    this.draw();
  },
  score(p) { return Object.keys(this.own).filter(k => Math.floor(k / 9) % 2 && k % 9 % 2 && this.own[k] == p).length; },
  draw() {
    const el = $('#dots-b');
    el.innerHTML = '';
    for (let k = 0; k < 81; k++) {
      const r = Math.floor(k / 9) % 2, c = k % 9 % 2;
      const d = document.createElement('div');
      d.className = (!r && !c ? 'dot' : r && c ? 'box' : 'edge cell') + ' ' + (this.own[k] || '');
      if (r && c && this.own[k]) d.textContent = '\u2665';
      if (r != c) d.onclick = () => this.tap(k);
      el.appendChild(d);
    }
    const mine = this.score(this.me), theirs = this.score(this.me == 'a' ? 'b' : 'a');
    $('#dots-score').textContent = 'You (' + (this.me == 'a' ? 'blue' : 'pink') + ') ' + mine + '  Partner ' + theirs;
    let s = this.turn == this.me ? 'Your turn' : "Partner's turn";
    if (mine + theirs == 16) s = mine > theirs ? 'You win! \u{1F389}' : mine < theirs ? 'You lose' : "It's a draw";
    $('#dots-st').textContent = s;
  },
  tap(k) {
    if (this.turn != this.me || this.own[k]) return;
    this.play(k, this.me);
    tx({ t: 'dots', k });
  },
  play(k, who) {
    this.own[k] = who;
    let made = false;
    for (let r = 1; r < 9; r += 2) for (let c = 1; c < 9; c += 2) {
      const b = r * 9 + c;
      if (!this.own[b] && [b - 9, b + 9, b - 1, b + 1].every(e => this.own[e])) { this.own[b] = who; made = true; }
    }
    if (!made) this.turn = who == 'a' ? 'b' : 'a';
    this.draw();
  },
  on(m) { if (cur == 'dots' && !this.own[m.k]) this.play(m.k, this.me == 'a' ? 'b' : 'a'); }
};

/* ---------- Memory Match ---------- */
/* The host shuffles the cards and sends them, so both phones have the same board. A match gives another turn. */
const MM = G.memory = {
  deck: [], open: [], done: {}, turn: 'a', me: 'a', first: 'a', timer: 0,
  init(starter, swap) {
    clearTimeout(this.timer);
    this.me = isHost ? 'a' : 'b';
    this.first = swap && this.first == 'a' ? 'b' : 'a';
    this.turn = this.first;
    this.open = [];
    this.done = {};
    this.deck = [];
    if (isHost) {
      /* 8 random pictures from a bigger set, so every game is different */
      const pool = '🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🐤 🦆 🦉 🐴 🦄 🐝 🦋 🐌 🐞 🐢 🐙 🐠 🌹 🌸 🌻 🌷 🌼 🌺 🍀 🌵 🌴 🍁 🌙 ⭐ 🌈 ☀️ ❄️ 🔥 🌊 ⚡ ☁️ 🌍 🍎 🍓 🍒 🍇 🍉 🍌 🍍 🥭 🍑 🥝 🍕 🍔 🍟 🌮 🍩 🍪 🎂 🍰 🧁 🍫 🍬 🍭 🍦 🍿 ☕ ❤️ 💍 💌 🎁 🎀 🎈 🧸 🔑 🎵 🎸 📷 ⌚ 👑 👓 🕯️ 💎 🚗 ✈️ 🚲 ⛵ 🏠 ⚽ 🎨 📚 🎲'.split(' ');
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [pool[i], pool[j]] = [pool[j], pool[i]]; }
      const d = pool.slice(0, 8).flatMap(x => [x, x]);
      for (let i = 15; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [d[i], d[j]] = [d[j], d[i]]; }
      this.deck = d;
      tx({ t: 'memory', deck: d });
    }
    this.draw();
  },
  score(p) { return Object.values(this.done).filter(v => v == p).length / 2; },
  draw() {
    const el = $('#mem-b');
    el.innerHTML = '';
    this.deck.forEach((x, i) => {
      const d = document.createElement('div');
      const up = this.done[i] || this.open.includes(i);
      d.className = 'card cell' + (this.done[i] ? ' done' : this.open.includes(i) ? ' open' : '');
      d.textContent = up ? x : '';
      d.onclick = () => this.tap(i);
      el.appendChild(d);
    });
    const mine = this.score(this.me), theirs = this.score(this.me == 'a' ? 'b' : 'a');
    $('#mem-score').textContent = 'Your pairs ' + mine + '  Partner ' + theirs;
    let s = this.turn == this.me ? 'Your turn' : "Partner's turn";
    if (mine + theirs == 8) s = mine > theirs ? 'You win! \u{1F389}' : mine < theirs ? 'You lose' : "It's a draw";
    $('#mem-st').textContent = s;
  },
  tap(i) {
    if (this.turn != this.me || this.open.length > 1 || this.open.includes(i) || this.done[i]) return;
    tx({ t: 'memory', i });
    this.flip(i);
  },
  flip(i) {
    this.open.push(i);
    if (this.open.length == 2) {
      const [a, b] = this.open;
      if (this.deck[a] == this.deck[b]) { this.done[a] = this.done[b] = this.turn; this.open = []; }
      else this.timer = setTimeout(() => { this.open = []; this.turn = this.turn == 'a' ? 'b' : 'a'; this.draw(); }, 1100);
    }
    this.draw();
  },
  on(m) {
    if (cur != 'memory') return;
    if (m.deck) { this.deck = m.deck; this.draw(); }
    else this.flip(m.i);
  }
};

/* ---------- Truth or Dare ---------- */
const TD = G.tod = {
  turn: 'a', card: null, used: new Set(),
  lists: [
    ['What did you first notice about me?', 'What is your favourite memory of us?', 'When did you miss me the most?', 'What small thing do I do that you love?', 'What is one dream you want us to share?', 'What made you smile about me recently?'],
    ['Sing one line of a song for me.', 'Give me three sweet compliments.', 'Say I love you in a funny voice.', 'Describe our perfect date in 30 seconds.', 'Do your best impression of me.', 'Send me a flying kiss with sound.']
  ],
  mine() { return this.turn == (isHost ? 'a' : 'b'); },
  init() { this.turn = 'a'; this.card = null; this.draw(); },
  draw() {
    $('#tod-st').textContent = this.mine() ? 'Your turn' : "Partner's turn";
    $('#tod-q').textContent = this.card || 'Truth or Dare?';
    $('#tod-pick').style.display = this.mine() && !this.card ? '' : 'none';
    $('#tod-done').style.display = this.mine() && this.card ? '' : 'none';
  },
  choose(k) {
    const all = window.Q ? (k ? Q.dare : Q.truth) : this.lists[k];
    let left = all.filter(x => !this.used.has(x));
    if (!left.length) { all.forEach(x => this.used.delete(x)); left = all; }
    this.card = left[Math.random() * left.length | 0];
    this.used.add(this.card);
    tx({ t: 'tod', card: this.card });
    this.draw();
  },
  done() { tx({ t: 'tod', card: null }); this.pass(); },
  pass() { this.turn = this.turn == 'a' ? 'b' : 'a'; this.card = null; this.draw(); },
  on(m) {
    if (cur != 'tod') return;
    if (m.card) { this.used.add(m.card); this.card = m.card; this.draw(); }
    else this.pass();
  }
};

/* ---------- How Well Do You Know Me and Would You Rather ---------- */
/* Both pick in secret, then both answers are shown. */
/* Same random order on both phones, using the room code as the seed. New code, new order. */
function mix(src) {
  let s = 0;
  for (const ch of (isHost ? peer.id : conn.peer)) s = (s * 31 + ch.charCodeAt(0)) % 233280;
  const a = [...src];
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor(s / 233280 * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function quiz(id, list, know) {
  return G[id] = {
    n: 0, me: null, them: null, hits: 0, rounds: 0,
    init() {
      this.hits = 0; this.rounds = 0;
      if (window.Q) list.splice(0, list.length, ...mix(Q[id]));
      this.go(this.n);
    },
    go(n) { this.n = n; this.me = this.them = null; this.draw(); },
    subject() { return (this.n % 2 == 0) == isHost; },
    draw() {
      const [q, ...ops] = list[this.n % list.length];
      const both = this.me !== null && this.them !== null;
      $('#' + id + '-q').textContent = q;
      const box = $('#' + id + '-ops');
      box.innerHTML = '';
      ops.forEach((o, i) => {
        const b = document.createElement('button');
        b.textContent = o + (both && this.them === i ? '  \u2665 partner' : '');
        b.className = (this.me === i ? 'sel' : '') + (both && this.them === i ? ' ans' : '');
        b.onclick = () => this.pick(i);
        box.appendChild(b);
      });
      let s = !know ? 'Pick one' : this.subject() ? 'Answer about yourself' : "Guess your partner's answer";
      if (this.me !== null) s = 'Waiting for partner...';
      if (both) s = this.me === this.them ? (know ? 'Correct guess! \u{1F496}' : 'You both chose the same! \u{1F496}') : (know ? 'Not this time' : 'Different choices');
      $('#' + id + '-st').textContent = s;
      $('#' + id + '-score').textContent = (know ? 'Right guesses ' : 'Matches ') + this.hits + ' of ' + this.rounds;
      $('#' + id + '-next').style.display = both ? '' : 'none';
    },
    pick(i) {
      if (this.me !== null) return;
      this.me = i;
      tx({ t: id, n: this.n, i });
      this.check();
    },
    check() {
      if (this.me !== null && this.them !== null) { this.rounds++; if (this.me === this.them) this.hits++; }
      this.draw();
    },
    next() { const n = this.n + 1; tx({ t: id, n, next: true }); this.go(n); },
    on(m) {
      if (cur != id) return;
      if (m.next) this.go(m.n);
      else if (m.n == this.n) { this.them = m.i; this.check(); }
    }
  };
}
quiz('know', [
  ['Favourite way to spend a free day?', 'Sleeping in', 'Going out', 'Movies at home', 'Being with you'],
  ['What cheers you up fastest?', 'Food', 'A hug', 'Music', 'A long call'],
  ['Dream trip?', 'Mountains', 'Beach', 'Big city', 'Quiet village'],
  ['Favourite treat?', 'Chocolate', 'Ice cream', 'Spicy snacks', 'Sweets'],
  ['When upset, what do you want?', 'Space', 'Talking', 'A surprise', 'Just company'],
  ['Best gift?', 'Flowers', 'A letter', 'Jewellery or a watch', 'Time together']
], true);
quiz('wyr', [
  ['Would you rather...', 'Have a candlelight dinner', 'Take a long night drive'],
  ['Would you rather...', 'Live by the sea', 'Live in the hills'],
  ['Would you rather...', 'Get a love letter', 'Get a surprise visit'],
  ['Would you rather...', 'Cook together', 'Dance together'],
  ['Would you rather...', 'Relive our first talk', 'See us in ten years'],
  ['Would you rather...', 'Watch the sunrise', 'Count the stars']
], false);

/* ---------- Back button ---------- */
/* Pressing the phone's back button goes to the game menu on both devices instead of leaving the site. */
function trap() { history.pushState({ g: 1 }, ''); }
window.addEventListener('popstate', () => {
  if (conn && conn.open) {
    if (cur) toMenu(true);
    trap();
  } else {
    trap();
  }
});
history.replaceState({ g: 0 }, '');
trap();

/* ---------- Sound effects and audio unlock ---------- */
let ac;
function tone(notes, len = 0.12, type = 'sine') {
  if (!ac || $('#aud').muted) return;
  notes.forEach((f, i) => {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * len;
    /* each game has its own instrument and pitch */
    const v = { ttt: ['square', 1], rps: ['sawtooth', 0.75], c4: ['triangle', 0.5], bingo: ['sine', 1.5], draw: ['sine', 2], dots: ['square', 1.25], memory: ['triangle', 1.5], tod: ['sawtooth', 1], know: ['sine', 1.25], wyr: ['triangle', 1] }[cur] || [type, 1];
    o.type = v[0];
    o.frequency.value = f * v[1];
    g.gain.setValueAtTime(0.15, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g).connect(ac.destination);
    o.start(t);
    o.stop(t + len);
  });
}
/* Phones only allow sound after a tap, so every tap wakes the sound and the partner's voice. */
document.addEventListener('pointerdown', e => {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  if (ac.state != 'running') ac.resume();
  const a = $('#aud');
  if (a.srcObject && a.paused) a.play().catch(() => {});
  if (e.target.closest('button, .cell, .gm')) tone([600], 0.06);
});
document.querySelectorAll('.st').forEach(el => new MutationObserver(() => {
  const s = el.textContent;
  if (s.includes('You win')) tone([523, 659, 784, 1047], 0.15, 'triangle');
  else if (s.includes('You lose')) tone([392, 330, 262], 0.22, 'sawtooth');
  else if (/draw/i.test(s)) tone([440, 440], 0.18);
  else if (s.includes('Your turn')) tone([880], 0.08);
}).observe(el, { childList: true }));