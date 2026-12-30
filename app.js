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
  conn = null;
  isHost = false;
  $('#code').textContent = '';
  busy();
}
/* lock the home buttons while connecting, so a double tap cannot start twice */
let waiting = false, limit = 0;
function busy(text) {
  waiting = !!text;
  clearTimeout(limit);
  document.querySelectorAll('#home button').forEach(b => { b.disabled = waiting; });
  $('#home .big').textContent = text == 'Creating...' ? text : 'Create code';
  $('#home .g').textContent = text == 'Connecting...' ? text : 'Join';
}
function countdown() { limit = setTimeout(() => stop('Could not connect. Check the code and your internet, then try again.'), 25000); }
function stop(msg) { reset(); show('home'); alert(msg); }
function fail(e) {
  if (conn && conn.open) return; /* the direct link still works, so keep playing */
  const net = ['network', 'disconnected', 'socket-error', 'socket-closed', 'server-error'].includes(e.type);
  if (net && isHost && $('#code').textContent) return void setTimeout(revive, 1500);
  stop(e.type == 'peer-unavailable' ? 'No game found with that code. Check it, or ask for a new one.' : 'Connection problem. Check your internet and try again.');
}
function revive() { if (peer && !peer.destroyed && peer.disconnected) peer.reconnect(); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) revive(); });
async function host() {
  if (waiting) return;
  busy('Creating...');
  try { await mic(); } catch (e) { busy(); alert('Please allow the microphone'); return; }
  countdown();
  isHost = true;
  const id = rnd();
  peer = new Peer('game' + id);
  peer.on('open', () => { busy(); $('#code').textContent = id; show('wait'); });
  peer.on('connection', c => {
    /* only the same partner may come back */
    if (conn && c.peer !== conn.peer) { c.close(); return; }
    conn = c;
    wire();
  });
  peer.on('call', c => {
    if (!conn || c.peer !== conn.peer) { c.close(); return; }
    c.answer(local);
    gotCall(c);
  });
  peer.on('error', fail);
  peer.on('disconnected', () => setTimeout(revive, 1500));
}
async function join() {
  const id = $('#j').value.trim().toUpperCase();
  if (waiting) return;
  if (id.length < 6) return alert('The code has 6 characters.');
  busy('Connecting...');
  try { await mic(); } catch (e) { busy(); alert('Please allow the microphone'); return; }
  countdown();
  if (peer) peer.destroy();
  peer = new Peer();
  peer.on('open', () => { if (!conn) dial(id); });
  peer.on('error', fail);
  peer.on('disconnected', () => setTimeout(revive, 1500));
}
let room = '', retry = 0;
function dial(id) {
  room = id;
  conn = peer.connect('game' + id, { reliable: true });
  wire();
  const c = conn;
  c.on('open', () => gotCall(peer.call('game' + id, local)));
}
function wire() {
  const c = conn;
  c.on('open', () => {
    if (c !== conn) return;
    busy();
    clearInterval(retry);
    retry = 0;
    $('#lost').style.display = 'none';
    $('#bar').classList.remove('hide');
    toMenu(false);
  });
  c.on('data', m => { if (c === conn) handle(m); });
  c.on('close', () => { if (c === conn && !leaving) lost(); });
}
function lost() {
  if (retry) return;
  toMenu(false);
  $('#lost').style.display = 'flex';
  const since = Date.now();
  retry = setInterval(() => {
    if (Date.now() - since > 300000) { clearInterval(retry); alert('Could not reconnect'); end(); return; }
    revive();
    if (!isHost && !peer.disconnected) dial(room);
  }, 6000);
}
let gen = 0;
const tx = o => conn && conn.open && conn.send(G[o.t] ? { ...o, g: gen } : o);

document.body.insertAdjacentHTML('beforeend', '<div id="lost"><p>Connection lost. Reconnecting...</p><button onclick="end()">End</button></div>');

/* ---------- menu and routing ---------- */
const G = {};
function pick(g) {
  if (isHost) { tx({ t: 'go', g }); start(g); }
  else tx({ t: 'ask', g });
}
function start(g, starter) {
  cur = g;
  gen = 0;
  show(g);
  G[g].init(starter);
}
function toMenu(send) {
  if (send && cur) {
    const st = $('#' + cur + ' .st');
    if (!/You win|You lose|draw/i.test(st ? st.textContent : '') && !confirm('Leave this game? It will end for both of you.')) return;
  }
  if (send) tx({ t: 'menu' });
  cur = null;
  show('menu');
}
function rematch(g) {
  const over = /You win|You lose|draw/i.test($('#' + g + ' .st').textContent) || (g == 'react' && G.react.state == 'idle');
  if (!over && !confirm('Stop this game and start a new one?')) return;
  gen++;
  tx({ t: 'again', g });
  G[g].init(false, true);
}
function handle(m) {
  if (m.t == 'bye') end();
  else if (m.t == 'menu') toMenu(false);
  else if (m.t == 'ask') { if (isHost && !cur) pick(m.g); }
  else if (m.t == 'go') start(m.g);
  else if (m.t == 'again') { if (cur == m.g) { gen++; G[m.g].init(true, true); } }
  else if (G[m.t] && m.g === gen) G[m.t].on(m);
}

/* ---------- Tic Tac Toe ---------- */
const T = G.ttt = {
  b: [], turn: 'X', me: 'X', over: false, first: 'X', round: 0, mine: 0, theirs: 0, newest: -1, fresh: false,
  lines: [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],
  init(starter, swap) {
    this.me = isHost ? 'X' : 'O';
    if (swap) this.first = this.first == 'X' ? 'O' : 'X';
    else this.first = 'X';
    this.b = Array(9).fill('');
    this.turn = this.first;
    this.over = false;
    this.win = [];
    this.wins = [];
    this.newest = -1;
    this.round = swap ? this.round + 1 : 0;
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
    /* a soft line through the winning three */
    const at = i => [50 / 3 + (i % 3) * 100 / 3, 50 / 3 + (i / 3 | 0) * 100 / 3];
    el.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 100 100" preserveAspectRatio="none">' + this.wins.map(l => {
      const [x1, y1] = at(l[0]), [x2, y2] = at(l[2]);
      return `<line class="${this.fresh ? 'new' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    }).join('') + '</svg>');
    this.fresh = false;
    let s;
    if (this.over) s = this.win.length ? (this.b[this.win[0]] == this.me ? 'You win! \u{1F389}' : 'You lose') : "It's a draw";
    else s = this.turn == this.me ? 'Your turn (' + this.me + ')' : "Partner's turn";
    if (this.mine || this.theirs) s += ' · You ' + this.mine + ', Partner ' + this.theirs;
    $('#ttt-st').textContent = s;
  },
  tap(i) {
    if (this.over || this.turn != this.me || this.b[i]) return;
    this.place(i, this.me);
    tx({ t: 'ttt', i, r: this.round });
  },
  place(i, who) {
    this.b[i] = who;
    this.newest = i;
    this.turn = who == 'X' ? 'O' : 'X';
    this.wins = this.lines.filter(l => l.every(k => this.b[k] == who));
    this.win = this.wins.flat();
    if (this.win.length) {
      this.over = true;
      this.fresh = true;
      if (who == this.me) this.mine++; else this.theirs++;
    } else if (this.b.every(v => v)) this.over = true;
    this.draw();
  },
  on(m) { if (cur == 'ttt' && !this.over && m.r === this.round && this.turn != this.me && !this.b[m.i]) this.place(m.i, this.me == 'X' ? 'O' : 'X'); }
};

/* ---------- Rock Paper Scissors ---------- */
const R = G.rps = {
  mine: null, got: {}, round: 0, busy: false, timers: [], sw: 0, sl: 0, sd: 0,
  init(starter, again) {
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.got = {};
    this.round = 0;
    if (!again) { this.sw = 0; this.sl = 0; this.sd = 0; }
    this.clear();
    this.score();
  },
  clear() {
    this.mine = null;
    this.busy = false;
    $('#rps-btns').classList.remove('lock');
    document.querySelectorAll('#rps-btns button').forEach(b => b.classList.remove('sel'));
    /* she may already have picked for this round */
    $('#rps-st').textContent = this.got[this.round] === undefined ? 'Pick one' : 'Partner has picked. Your turn';
  },
  score() { $('#rps-score').textContent = 'Wins ' + this.sw + '  Losses ' + this.sl + '  Draws ' + this.sd; },
  later(ms, fn) { this.timers.push(setTimeout(() => { if (cur == 'rps') fn(); }, ms)); },
  pick(n) {
    if (this.mine !== null) return;
    this.mine = n;
    document.querySelectorAll('#rps-btns button')[n].classList.add('sel');
    $('#rps-btns').classList.add('lock');
    tx({ t: 'rps', n, r: this.round });
    $('#rps-st').textContent = 'Waiting for partner...';
    this.check();
  },
  on(m) {
    if (cur != 'rps') return;
    this.got[m.r] = m.n;
    if (this.mine === null && m.r === this.round) $('#rps-st').textContent = 'Partner has picked. Your turn';
    this.check();
  },
  check() {
    const theirs = this.got[this.round];
    if (this.busy || this.mine === null || theirs === undefined) return;
    this.busy = true;
    ['Rock...', 'Paper...', 'Scissors...'].forEach((w, k) => this.later(k * 400, () => { $('#rps-st').textContent = w; }));
    this.later(1200, () => this.reveal(theirs));
  },
  reveal(theirs) {
    const e = ['\u270a', '\u270b', '\u270c\ufe0f'];
    const d = (this.mine - theirs + 3) % 3;
    let r;
    if (d == 0) { r = 'Draw'; this.sd++; }
    else if (d == 1) { r = 'You win! \u{1F389}'; this.sw++; }
    else { r = 'You lose'; this.sl++; }
    $('#rps-st').textContent = e[this.mine] + ' vs ' + e[theirs] + '  ' + r;
    this.score();
    this.later(2200, () => { this.round++; this.clear(); });
  }
};
function rpsPick(n) { R.pick(n); }

/* ---------- Connect Four ---------- */
const C4 = G.c4 = {
  b: [], turn: 'r', me: 'r', over: false, first: 'r', win: [], wins: [], round: 0, mine: 0, theirs: 0, newest: -1, fresh: false,
  init(starter, swap) {
    this.me = isHost ? 'r' : 'y';
    if (swap) this.first = this.first == 'r' ? 'y' : 'r';
    else this.first = 'r';
    this.b = Array(42).fill('');
    this.turn = this.first;
    this.over = false;
    this.win = [];
    this.wins = [];
    this.newest = -1;
    this.round = swap ? this.round + 1 : 0;
    this.draw();
  },
  draw() {
    const el = $('#c4-b');
    el.innerHTML = '';
    for (let i = 0; i < 42; i++) {
      const d = document.createElement('div');
      d.className = 'cell ' + this.b[i] + (this.b[i] && i === this.newest ? ' new' : '') + (this.win.includes(i) ? ' win' : '');
      d.onclick = () => this.tap(i % 7);
      d.style.setProperty('--row', (i / 7 | 0) + 1);
      el.appendChild(d);
    }
    /* a soft line through the winning discs */
    const at = i => [5 + (i % 7) * 10, 5 + (i / 7 | 0) * 10];
    el.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 70 60" preserveAspectRatio="none">' + this.wins.map(l => {
      const [x1, y1] = at(l[0]), [x2, y2] = at(l[l.length - 1]);
      return `<line class="${this.fresh ? 'new' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    }).join('') + '</svg>');
    this.fresh = false;
    let s;
    const col = this.me == 'r' ? 'red' : 'yellow';
    if (this.over) s = this.win.length ? (this.b[this.win[0]] == this.me ? 'You win! \u{1F389}' : 'You lose') : "It's a draw";
    else s = this.turn == this.me ? 'Your turn (' + col + ')' : "Partner's turn";
    if (this.mine || this.theirs) s += ' · You ' + this.mine + ', Partner ' + this.theirs;
    $('#c4-st').textContent = s;
  },
  tap(c) {
    if (this.over || this.turn != this.me) return;
    if (this.drop(c, this.me)) tx({ t: 'c4', c, r: this.round });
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
      if (cells.length >= 4) this.wins.push(cells.sort((p, q) => p - q));
    }
    if (this.wins.length) {
      this.win = this.wins.flat();
      this.over = true;
      this.fresh = true;
      if (who == this.me) this.mine++; else this.theirs++;
    } else if (this.b.every(v => v)) this.over = true;
  },
  on(m) { if (cur == 'c4' && !this.over && m.r === this.round && this.turn != this.me) this.drop(m.c, this.me == 'r' ? 'y' : 'r'); }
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
    this.last = null;
    this.byMe = false;
    this.shown = new Set();
    this.round = swap ? this.round + 1 : 0;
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
      d.className = 'cell' + (this.marked[i] ? ' on' : '') + (done.has(i) ? ' line' : '') + (this.card[i] === this.last ? ' last' : '');
      d.textContent = n;
      d.onclick = () => this.tap(i);
      el.appendChild(d);
    });
    this.lines = this.count();
    /* one big line through every finished row, column or diagonal */
    const at = i => [10 + (i % 5) * 20, 10 + (i / 5 | 0) * 20];
    el.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 100 100" preserveAspectRatio="none">' + this.L.map((l, k) => {
      if (!l.every(i => this.marked[i])) return '';
      const [x1, y1] = at(l[0]), [x2, y2] = at(l[4]), fresh = !this.shown.has(k);
      this.shown.add(k);
      return `<line class="${fresh ? 'new' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    }).join('') + '</svg>');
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
    else {
      if (this.last) s = (this.byMe ? 'You' : 'Partner') + ' called ' + this.last + '. ';
      s += this.turn ? 'Your turn' : "Partner's turn";
    }
    $('#bingo-st').textContent = s;
  },
  tap(i) {
    if (this.over || !this.turn || this.marked[i]) return;
    const n = this.card[i];
    this.mark(n);
    this.turn = false;
    this.last = n;
    this.byMe = true;
    tx({ t: 'bingo', r: this.round, n, lines: this.count() });
    /* the result is decided when her phone answers with her line count */
    this.draw();
  },
  mark(n) {
    const i = this.card.indexOf(n);
    if (i >= 0) this.marked[i] = true;
  },
  on(m) {
    if (cur != 'bingo' || this.over || m.r !== this.round) return;
    this.theirLines = m.lines;
    if (!m.reply) {
      this.mark(m.n);
      this.last = m.n;
      this.byMe = false;
      this.turn = true;
      tx({ t: 'bingo', r: this.round, reply: true, lines: this.count() });
    }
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
      const d = pool.slice(0, 32).flatMap(x => [x, x]);
      for (let i = d.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [d[i], d[j]] = [d[j], d[i]]; }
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
    if (mine + theirs == 32) s = mine > theirs ? 'You win! \u{1F389}' : mine < theirs ? 'You lose' : "It's a draw";
    $('#mem-st').textContent = s;
  },
  tap(i) {
    if (this.turn != this.me || this.open.length > 1 || this.open.includes(i) || this.done[i]) return;
    tx({ t: 'memory', i });
    this.flip(i);
  },
  settle() { clearTimeout(this.timer); this.open = []; this.turn = this.turn == 'a' ? 'b' : 'a'; this.draw(); },
  flip(i) {
    if (this.open.length == 2) this.settle();
    this.open.push(i);
    if (this.open.length == 2) {
      const [a, b] = this.open;
      if (this.deck[a] == this.deck[b]) { this.done[a] = this.done[b] = this.turn; this.open = []; }
      else this.timer = setTimeout(() => this.settle(), 1100);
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
      if (m.next) { if (m.n > this.n) this.go(m.n); }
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

/* ---------- More games ---------- */
const meId = () => isHost ? 'a' : 'b', other = p => p == 'a' ? 'b' : 'a';
const say = (id, s) => { $('#' + id + '-st').textContent = s; };
const turnText = t => t == meId() ? 'Your turn' : "Partner's turn";
const endText = w => w == meId() ? 'You win! \u{1F389}' : 'You lose';
function cells(id, n, order, paint) {
  const el = $('#' + id);
  el.style.gridTemplateColumns = 'repeat(' + n + ', 1fr)';
  el.innerHTML = '';
  order.forEach(i => { const d = document.createElement('div'); d.className = 'cell'; paint(d, i); el.appendChild(d); });
}
const range = n => [...Array(n).keys()];
let after = document.querySelector('[onclick="pick(\'memory\')"]');
function add(id, icon, title, inner) {
  const tile = document.createElement('div');
  tile.className = 'gm';
  tile.onclick = () => pick(id);
  tile.innerHTML = '<span>' + icon + '</span>' + title;
  after.after(tile);
  after = tile;
  const s = document.createElement('div');
  s.className = 's';
  s.id = id;
  s.innerHTML = '<h1>' + title + '</h1><div class="st" id="' + id + '-st"></div>' + inner + '<button onclick="rematch(\'' + id + '\')">Rematch</button>';
  $('#aud').before(s);
}
add('snake', '🐍', 'Snakes and Ladders', '<div id="snake-b" class="bd"></div><button id="snake-roll" onclick="G.snake.roll()">Roll dice</button>');
add('ship', '🚢', 'Love Battleship', '<div class="c">Find partner\'s hearts</div><div id="ship-b" class="bd"></div><div class="c">Your hearts</div><div id="ship-own" class="bd" style="max-width:180px"></div>');
add('air', '🏒', 'Air Hockey', '<canvas id="air-cv" width="300" height="420"></canvas>');
add('gomoku', '⚫', 'Five in a Row', '<div id="gomoku-b" class="bd"></div>');
add('react', '⚡', 'Reaction Tap', '<button id="react-pad">🤍</button>');
add('check', '🏁', 'Checkers', '<div id="check-b" class="bd" style="gap:0"></div>');

/* Snakes and Ladders */
G.snake = {
  jump: { 4: 25, 13: 46, 33: 49, 42: 63, 50: 69, 62: 81, 74: 92, 27: 5, 40: 3, 54: 31, 66: 45, 76: 58, 89: 53, 99: 41, 35: 14, 71: 29, 87: 36, 95: 72, 8: 30, 57: 77 },
  timers: [],
  at(n) { const r = Math.floor((n - 1) / 10), c = (n - 1) % 10; return [(r % 2 ? 9 - c : c) * 10 + 5, 95 - r * 10]; },
  art() {
    const hues = ['#2f9e44', '#c92a2a', '#7048e8', '#e8590c'];
    let k = 0;
    return Object.entries(this.jump).map(([from, to]) => {
      const [x1, y1] = this.at(+from), [x2, y2] = this.at(to);
      const d = Math.hypot(x2 - x1, y2 - y1), px = -(y2 - y1) / d, py = (x2 - x1) / d;
      if (to > from) {
        let out = '';
        for (const w of [-2, 2]) out += `<line x1="${x1 + px * w}" y1="${y1 + py * w}" x2="${x2 + px * w}" y2="${y2 + py * w}" stroke="#8d5524" stroke-width="1.1" stroke-linecap="round"/>`;
        for (let t = 3; t < d; t += 4) { const x = x1 + (x2 - x1) * t / d, y = y1 + (y2 - y1) * t / d; out += `<line x1="${x - px * 2}" y1="${y - py * 2}" x2="${x + px * 2}" y2="${y + py * 2}" stroke="#b97a45" stroke-width="0.8"/>`; }
        return out;
      }
      const c = hues[k++ % 4];
      const path = `M${x1} ${y1} C${x1 + (x2 - x1) / 3 + px * 9} ${y1 + (y2 - y1) / 3 + py * 9} ${x1 + (x2 - x1) * 2 / 3 - px * 9} ${y1 + (y2 - y1) * 2 / 3 - py * 9} ${x2} ${y2}`;
      return `<path d="${path}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#ffe066" stroke-width="0.7" stroke-dasharray="1.5 2.5"/><circle cx="${x1}" cy="${y1}" r="2.6" fill="${c}"/><circle cx="${x1 - 1}" cy="${y1 - .7}" r=".6" fill="#fff"/><circle cx="${x1 + 1}" cy="${y1 - .7}" r=".6" fill="#fff"/>`;
    }).join('');
  },
  init(s, swap) {
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.first = swap ? other(this.first || 'a') : 'a';
    this.turn = this.first; this.pos = { a: 0, b: 0 }; this.win = null; this.last = ''; this.busy = false; this.face = '\u2680';
    const order = range(100).map(i => { const r = 9 - Math.floor(i / 10), c = i % 10; return r * 10 + (r % 2 ? 9 - c : c) + 1; });
    cells('snake-b', 10, order, (d, n) => { d.textContent = n; d.className = 'cell t' + n % 4; });
    $('#snake-b').insertAdjacentHTML('beforeend', '<svg viewBox="0 0 100 100">' + this.art() + '</svg><i class="tk a"></i><i class="tk b"></i>');
    if (!$('#die')) $('#snake-b').insertAdjacentHTML('beforebegin', '<div id="die"></div>');
    this.place('a', 0); this.place('b', 0);
    this.status();
  },
  place(p, n) {
    const t = $('#snake-b .tk.' + p), [x, y] = n ? this.at(n) : [5, 95];
    const shift = p == 'a' ? -1.8 : 1.8;
    t.style.left = (x + shift) + '%';
    t.style.top = y + '%';
    t.style.opacity = n ? 1 : .5;
  },
  status() {
    const colour = meId() == 'a' ? ' (blue)' : ' (red)';
    say('snake', this.last + (this.busy ? 'Moving...' : this.win ? endText(this.win) : turnText(this.turn) + colour));
    const btn = $('#snake-roll');
    btn.textContent = 'Roll dice';
    const v = this.face.charCodeAt(0) - 0x267F;
    const on = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]][v - 1];
    $('#die').innerHTML = range(9).map(i => '<i' + (on.includes(i) ? ' class="pip"' : '') + '></i>').join('');
    btn.disabled = this.busy || !!this.win || this.turn != meId();
  },
  later(ms, fn) { this.timers.push(setTimeout(fn, ms)); },
  roll() { if (this.busy || this.win || this.turn != meId()) return; const v = 1 + Math.random() * 6 | 0; tx({ t: 'snake', v }); this.move(v); },
  move(v) {
    /* if the last walk is still showing, finish it at once */
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.place('a', this.pos.a); this.place('b', this.pos.b);
    const p = this.turn, start = this.pos[p];
    const walk = start + v <= 100 ? start + v : start;
    this.pos[p] = this.jump[walk] || walk;
    if (this.pos[p] == 100) this.win = p;
    this.turn = other(p);
    this.busy = true;
    this.last = '';
    const faces = '\u2680\u2681\u2682\u2683\u2684\u2685';
    for (let i = 0; i < 6; i++) this.later(i * 80, () => { this.face = faces[Math.random() * 6 | 0]; this.status(); });
    this.later(480, () => { this.face = faces[v - 1]; this.status(); });
    let t = 700;
    for (let n = start + 1; n <= walk; n++, t += 220) this.later(t, () => this.place(p, n));
    if (this.pos[p] != walk) { this.later(t + 150, () => this.place(p, this.pos[p])); t += 700; }
    this.later(t, () => {
      this.busy = false;
      this.last = 'Dice ' + v + (this.pos[p] > walk ? ', ladder! ' : this.pos[p] < walk ? ', snake! ' : walk == start ? ', too high. ' : '. ');
      this.status();
    });
  },
  on(m) { if (cur == 'snake') this.move(m.v); }
};

/* Battleship: 6 hidden hearts each on a 6 x 6 sea */
G.ship = {
  init(s, swap) {
    this.first = swap ? other(this.first || 'a') : 'a';
    this.turn = this.first;
    this.mine = new Set();
    while (this.mine.size < 6) this.mine.add(Math.random() * 36 | 0);
    this.shots = {}; this.got = new Set(); this.win = null; this.wait = false;
    this.draw();
  },
  draw() {
    cells('ship-b', 6, range(36), (d, i) => { d.textContent = i in this.shots ? (this.shots[i] ? '💖' : '💧') : ''; d.onclick = () => this.fire(i); });
    cells('ship-own', 6, range(36), (d, i) => { d.textContent = this.got.has(i) ? (this.mine.has(i) ? '💔' : '💧') : this.mine.has(i) ? '❤️' : ''; });
    say('ship', this.win ? endText(this.win) : turnText(this.turn));
  },
  fire(i) { if (this.win || this.wait || this.turn != meId() || i in this.shots) return; this.wait = true; tx({ t: 'ship', i }); },
  on(m) {
    if (cur != 'ship') return;
    if ('hit' in m) {
      this.shots[m.i] = m.hit; this.wait = false; this.turn = other(meId());
      if (Object.values(this.shots).filter(Boolean).length == 6) this.win = meId();
    } else {
      this.got.add(m.i);
      tx({ t: 'ship', i: m.i, hit: this.mine.has(m.i) });
      this.turn = meId();
      if ([...this.mine].every(x => this.got.has(x))) this.win = other(meId());
    }
    this.draw();
  }
};

/* Gomoku: five in a row on 11 x 11 */
G.gomoku = {
  init(s, swap) { this.first = swap ? other(this.first || 'a') : 'a'; this.turn = this.first; this.b = Array(121).fill(''); this.win = null; this.draw(); },
  draw() {
    cells('gomoku-b', 11, range(121), (d, i) => { d.className = 'cell ' + this.b[i]; d.onclick = () => this.tap(i); });
    say('gomoku', this.win == 'draw' ? "It's a draw" : this.win ? endText(this.win) : turnText(this.turn) + (meId() == 'a' ? ' (blue)' : ' (pink)'));
  },
  tap(i) { if (this.win || this.turn != meId() || this.b[i]) return; tx({ t: 'gomoku', i }); this.place(i); },
  place(i) {
    const p = this.turn;
    this.b[i] = p;
    for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
      let n = 1;
      for (const k of [1, -1]) {
        let r = Math.floor(i / 11) + dr * k, c = i % 11 + dc * k;
        while (r >= 0 && r < 11 && c >= 0 && c < 11 && this.b[r * 11 + c] == p) { n++; r += dr * k; c += dc * k; }
      }
      if (n >= 5) this.win = p;
    }
    if (!this.win && this.b.every(v => v)) this.win = 'draw';
    this.turn = other(p);
    this.draw();
  },
  on(m) { if (cur == 'gomoku') this.place(m.i); }
};

/* Reaction Tap: each phone times its own tap, so network delay does not matter */
G.react = {
  sa: 0, sb: 0,
  init(s, again) { clearTimeout(this.timer); if (!again) this.sa = this.sb = 0; this.reset(); say('react', 'Tap the heart to start'); },
  reset() { this.state = 'idle'; this.mine = this.theirs = null; $('#react-pad').textContent = '🤍'; },
  tap() {
    if (this.state == 'idle') { if (isHost) this.begin(); else tx({ t: 'react', ask: true }); }
    else if (this.state == 'armed') { clearTimeout(this.timer); this.done(9999); }
    else if (this.state == 'go') this.done(Math.round(performance.now() - this.start));
  },
  begin() { const wait = 1500 + Math.random() * 3000; tx({ t: 'react', wait }); this.arm(wait); },
  arm(wait) {
    clearTimeout(this.timer);
    this.state = 'armed'; this.mine = null;
    $('#react-pad').textContent = '🤍';
    say('react', 'Wait for red...');
    this.timer = setTimeout(() => { this.state = 'go'; this.start = performance.now(); $('#react-pad').textContent = '❤️'; say('react', 'TAP!'); }, wait);
  },
  done(ms) { this.state = 'sent'; this.mine = ms; tx({ t: 'react', ms }); say('react', 'Waiting for partner...'); this.check(); },
  check() {
    if (this.mine === null || this.theirs === null) return;
    const a = this.mine, b = this.theirs;
    if (a < b) this.sa++; else if (b < a) this.sb++;
    const txt = v => v == 9999 ? 'too early' : v + ' ms';
    say('react', (a < b ? 'You win! ' : b < a ? 'You lose. ' : "It's a draw. ") + txt(a) + ' vs ' + txt(b) + '. Score ' + this.sa + ':' + this.sb);
    this.reset();
  },
  on(m) {
    if (cur != 'react') return;
    if (m.ask) { if (isHost && this.state == 'idle') this.begin(); }
    else if (m.wait) this.arm(m.wait);
    else { this.theirs = m.ms; this.check(); }
  }
};
$('#react-pad').addEventListener('pointerdown', () => G.react.tap());

/* Checkers: blue moves up, pink moves down, tap a piece then a square */
G.check = {
  init(s, swap) {
    this.first = swap ? other(this.first || 'a') : 'a';
    this.turn = this.first; this.sel = null; this.chain = false; this.win = null;
    this.b = range(64).map(i => { const r = Math.floor(i / 8); return (r + i) % 2 && (r < 3 || r > 4) ? { p: r < 3 ? 'b' : 'a', k: false } : null; });
    this.draw();
  },
  moves(i) {
    const all = this.steps(i), me = this.b[i] && this.b[i].p;
    const must = range(64).some(k => this.b[k] && this.b[k].p == me && this.steps(k).some(m => m[1] >= 0));
    return must ? all.filter(m => m[1] >= 0) : all;
  },
  steps(i) {
    const x = this.b[i], out = [];
    if (!x) return out;
    for (const dr of x.k ? [1, -1] : [x.p == 'a' ? -1 : 1]) for (const dc of [1, -1]) {
      const at = n => { const r = Math.floor(i / 8) + dr * n, c = i % 8 + dc * n; return r >= 0 && r < 8 && c >= 0 && c < 8 ? r * 8 + c : -1; };
      const one = at(1), two = at(2);
      if (one < 0) continue;
      if (!this.b[one]) { if (!this.chain) out.push([one, -1]); }
      else if (this.b[one].p != x.p && two >= 0 && !this.b[two]) out.push([two, one]);
    }
    return out;
  },
  draw() {
    const order = isHost ? range(64) : range(64).reverse();
    cells('check-b', 8, order, (d, i) => {
      const x = this.b[i];
      d.className = 'cell' + ((Math.floor(i / 8) + i) % 2 ? ' dk' : '') + (x ? ' ' + x.p + (x.k ? ' k' : '') : '') + (this.sel === i ? ' sel' : '');
      d.onclick = () => this.tap(i);
    });
    say('check', this.win ? endText(this.win) : turnText(this.turn) + (meId() == 'a' ? ' (blue)' : ' (pink)'));
  },
  tap(i) {
    if (this.win || this.turn != meId()) return;
    if (this.b[i] && this.b[i].p == meId() && !this.chain) { this.sel = i; this.draw(); return; }
    if (this.sel === null || !this.moves(this.sel).some(m => m[0] == i)) return;
    const from = this.sel;
    tx({ t: 'check', from, to: i });
    this.move(from, i);
  },
  move(from, to) {
    const mv = this.moves(from).find(m => m[0] == to);
    if (!mv) return;
    const x = this.b[from];
    this.b[to] = x; this.b[from] = null;
    if (mv[1] >= 0) this.b[mv[1]] = null;
    const crowned = !x.k && Math.floor(to / 8) == (x.p == 'a' ? 0 : 7);
    if (crowned) x.k = true;
    this.chain = mv[1] >= 0 && !crowned;
    if (this.chain && this.moves(to).length) this.sel = to;
    else {
      this.chain = false; this.sel = null; this.turn = other(this.turn);
      if (!range(64).some(i => this.b[i] && this.b[i].p == this.turn && this.moves(i).length)) this.win = other(this.turn);
    }
    this.draw();
  },
  on(m) { if (cur == 'check') this.move(m.from, m.to); }
};

/* Air Hockey: the host runs the puck, the joiner sees the table turned around. First to 5. */
G.air = {
  init() {
    cancelAnimationFrame(this.raf);
    this.s = { x: 150, y: 210, vx: 0, vy: 3, a: { x: 150, y: 370 }, b: { x: 150, y: 50 }, sa: 0, sb: 0 };
    this.frame = 0; this.shown = ''; this.away = false;
    this.loop();
  },
  loop() {
    if (cur != 'air') return;
    const s = this.s, over = s.sa >= 5 || s.sb >= 5;
    if (isHost && !over && !this.away && performance.now() - (this.t || 0) > 14) {
      this.t = performance.now();
      s.x += s.vx; s.y += s.vy;
      if (s.x < 12 || s.x > 288) { s.vx *= -1; s.x = Math.max(12, Math.min(288, s.x)); }
      for (const p of [s.a, s.b]) {
        const dx = s.x - p.x, dy = s.y - p.y, d = Math.hypot(dx, dy) || 1;
        if (d < 34) { s.vx = dx / d * 6; s.vy = dy / d * 6; s.x = p.x + dx / d * 34; s.y = p.y + dy / d * 34; if (Math.abs(s.vy) < 1.5) s.vy = dy < 0 ? -1.5 : 1.5; }
      }
      const goal = s.x > 90 && s.x < 210;
      if (s.y < 12 || s.y > 408) {
        if (goal) { const top = s.y < 12; if (top) s.sa++; else s.sb++; s.x = 150; s.y = 210; s.vx = 0; s.vy = top ? -3 : 3; }
        else { s.vy *= -1; s.y = Math.max(12, Math.min(408, s.y)); }
      }
      if (++this.frame % 2 == 0) tx({ t: 'air', s: { x: s.x, y: s.y, a: s.a, sa: s.sa, sb: s.sb } });
    }
    this.paint();
    this.raf = requestAnimationFrame(() => this.loop());
  },
  paint() {
    const s = this.s, g = $('#air-cv').getContext('2d');
    const dot = (p, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(isHost ? p.x : 300 - p.x, isHost ? p.y : 420 - p.y, r, 0, 7); g.fill(); };
    g.clearRect(0, 0, 300, 420);
    g.fillStyle = '#ffffff55';
    g.fillRect(0, 209, 300, 2); g.fillRect(90, 0, 120, 6); g.fillRect(90, 414, 120, 6);
    dot(s.a, 22, '#22e4ff'); dot(s.b, 22, '#ff5c8a'); dot(s, 12, '#fff');
    const mine = isHost ? s.sa : s.sb, theirs = isHost ? s.sb : s.sa;
    const text = this.away ? 'Paused: partner switched apps' : mine >= 5 ? 'You win! \u{1F389}' : theirs >= 5 ? 'You lose' : 'You ' + mine + '  Partner ' + theirs;
    if (text != this.shown) { this.shown = text; say('air', text); }
  },
  drag(e) {
    const r = $('#air-cv').getBoundingClientRect();
    let x = (e.clientX - r.left) / r.width * 300, y = (e.clientY - r.top) / r.height * 420;
    y = Math.max(232, Math.min(398, y)); x = Math.max(22, Math.min(278, x));
    const p = isHost ? { x, y } : { x: 300 - x, y: 420 - y };
    this.s[meId()] = p;
    if (!isHost) tx({ t: 'air', p });
  },
  on(m) {
    if (cur != 'air') return;
    if ('away' in m) this.away = m.away;
    else if (m.p) this.s.b = m.p;
    else Object.assign(this.s, m.s);
  }
};
document.addEventListener('visibilitychange', () => { if (cur == 'air') tx({ t: 'air', away: document.hidden }); });
$('#air-cv').addEventListener('pointerdown', e => G.air.drag(e));
$('#air-cv').addEventListener('pointermove', e => G.air.drag(e));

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
    const v = { ttt: ['square', 1], rps: ['sawtooth', 0.75], c4: ['triangle', 0.5], bingo: ['sine', 1.5], draw: ['sine', 2], dots: ['square', 1.25], memory: ['triangle', 1.5], tod: ['sawtooth', 1], know: ['sine', 1.25], wyr: ['triangle', 1], snake: ['square', 0.8], ship: ['sawtooth', 0.6], air: ['square', 1.5], gomoku: ['sine', 0.8], react: ['square', 2], check: ['triangle', 0.7] }[cur] || [type, 1];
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