import { EVENT, CARD_MIX, TEAMS, SQUARES } from 'bingo-data';

const STORE = 'sbb:' + EVENT.name;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ── seeded random, so a card code always rebuilds the same card ──
function rng(seedStr) {
  let h = 1779033703 ^ seedStr.length;
  for (let i = 0; i < seedStr.length; i++) { h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const shuffle = (arr, r) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const newCode = () => Array.from({ length: 6 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 31)]).join('');

function tokensFor(abbr) {
  const t = TEAMS[abbr];
  const oppAbbr = EVENT.matchup ? EVENT.matchup.find(x => x !== abbr) : null;
  const o = oppAbbr ? TEAMS[oppAbbr] : null;
  return {
    team: t.nick, qb: t.qb, rb: t.rb, wr: t.wr, te: t.te, coach: t.coach, k: t.k, edge: t.edge,
    opp: o?.nick, oppQb: o?.qb, oppK: o?.k, oppCoach: o?.coach,
    halftime: EVENT.halftime, anthem: EVENT.anthem, stadium: EVENT.stadium, network: EVENT.network,
  };
}
// Fill {words}; returns null if any word has no value yet.
function fill(str, tok) {
  if (!str) return '';
  let missing = false;
  const out = str.replace(/\{(\w+)\}/g, (_, k) => { if (!tok[k]) missing = true; return tok[k] || ''; });
  return missing ? null : out;
}

function allSquaresFor(abbr) {
  const tok = tokensFor(abbr);
  const extras = (TEAMS[abbr].extras || []);
  return [...SQUARES, ...extras].map(s => {
    const text = fill(s.text, tok);
    return text && { pool: s.pool, group: s.group, text, hint: fill(s.hint, tok) || '' };
  }).filter(Boolean);
}

function buildCard(abbr, code) {
  const r = rng(`${EVENT.edition}|${abbr}|${code}`);
  const all = shuffle(allSquaresFor(abbr), r);
  const picked = [], groups = new Set(), used = new Set();
  const take = (s) => { picked.push(s); used.add(s.text); if (s.group) groups.add(s.group); };
  const ok = s => !used.has(s.text) && !(s.group && groups.has(s.group));
  for (const [pool, n] of Object.entries(CARD_MIX)) {
    let got = 0;
    for (const s of all) { if (got >= n) break; if (s.pool === pool && ok(s)) { take(s); got++; } }
  }
  for (const s of all) { if (picked.length >= 24) break; if (ok(s)) take(s); } // top up if a pool ran short
  const cells = shuffle(picked.slice(0, 24), r);
  cells.splice(12, 0, { free: true, text: 'FREE', hint: '' });
  return cells;
}

const LINES = [];
for (let i = 0; i < 5; i++) { LINES.push([0, 1, 2, 3, 4].map(c => i * 5 + c)); LINES.push([0, 1, 2, 3, 4].map(rw => rw * 5 + i)); }
LINES.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
const countBingos = marks => LINES.filter(l => l.every(i => marks[i])).length;

// ── state ──
let state = load();
let explain = false;
function load() { try { return JSON.parse(localStorage.getItem(STORE)) || null; } catch { return null; } }
function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch {} }

function teamList() { return EVENT.matchup ? EVENT.matchup : Object.keys(TEAMS); }

function show(id) { for (const s of document.querySelectorAll('main > section')) s.hidden = s.id !== id; window.scrollTo(0, 0); }

function setTeamColors(abbr) {
  const t = TEAMS[abbr];
  document.documentElement.style.setProperty('--team', t ? t.color : '#06b6d4');
  document.documentElement.style.setProperty('--team-alt', t ? t.alt : '#22d3ee');
}

// ── home ──
function renderHome() {
  setTeamColors(null);
  const pre = !EVENT.matchup;
  $('modeTag').textContent = pre ? 'Preview' : 'Game day';
  $('modeTag').classList.toggle('test', pre);
  $('teamPrompt').textContent = pre ? 'Who are you riding with? (Pick any contender for now)' : 'Who are you rooting for?';
  $('preNote').hidden = !pre;
  $('teams').classList.toggle('two', !pre);
  $('teams').innerHTML = teamList().map(a => {
    const t = TEAMS[a];
    return `<button class="team" data-team="${a}" style="--c:${t.color};--c2:${t.alt}"><span class="city">${esc(t.city)}</span><span class="nick">${esc(t.nick)}</span></button>`;
  }).join('');
  if (state?.name) $('name').value = state.name;
  $('resume').hidden = !state;
  if (state) $('resume').textContent = `Back to my ${TEAMS[state.team]?.nick || ''} card`;
  show('home');
}

function startCard(abbr, code) {
  const name = $('name').value.trim().slice(0, 24);
  code = code || newCode();
  state = { name, team: abbr, code, edition: EVENT.edition, cells: buildCard(abbr, code), marks: Array(25).fill(false), seen: 0 };
  state.marks[12] = true;
  save();
  renderCard();
}

// ── card ──
function renderCard() {
  const t = TEAMS[state.team];
  setTeamColors(state.team);
  $('cardTitle').textContent = `${t.nick} card`;
  $('cardWho').textContent = state.name ? `${state.name} · #${state.code}` : `#${state.code}`;
  $('stale').hidden = state.edition === EVENT.edition;
  $('grid').innerHTML = state.cells.map((c, i) =>
    `<button class="sq${c.free ? ' free' : ''}${state.marks[i] ? ' on' : ''}" data-i="${i}" ${c.free ? 'disabled' : ''}><span>${esc(c.text)}</span>${c.hint ? '<i class="q" aria-hidden="true">?</i>' : ''}</button>`
  ).join('');
  document.body.classList.toggle('explain', explain);
  $('explainBtn').setAttribute('aria-pressed', explain);
  updateStatus(false);
  show('card');
}

function updateStatus(celebrate) {
  const n = countBingos(state.marks);
  const marked = state.marks.filter(Boolean).length - 1;
  $('status').textContent = n ? `${n} BINGO${n > 1 ? 'S' : ''}!` : `${marked} of 24 marked`;
  $('status').classList.toggle('win', n > 0);
  const win = new Set();
  LINES.forEach(l => { if (l.every(i => state.marks[i])) l.forEach(i => win.add(i)); });
  document.querySelectorAll('.sq').forEach((el, i) => el.classList.toggle('line', win.has(i)));
  if (celebrate && n > (state.seen || 0)) {
    $('winText').textContent = n === 12 ? 'BLACKOUT' : n > 1 ? `${n} BINGOS` : 'BINGO!';
    $('winWho').textContent = `${state.name || 'You'} · ${TEAMS[state.team].nick} · #${state.code}`;
    $('winSheet').showModal();
  }
  state.seen = n;
}

function tap(i) {
  const c = state.cells[i];
  if (explain) {
    $('hintText').textContent = c.text;
    $('hintBody').textContent = c.hint || 'No explainer needed — what you see is what you get.';
    $('hintSheet').showModal();
    return;
  }
  state.marks[i] = !state.marks[i];
  save();
  document.querySelector(`.sq[data-i="${i}"]`).classList.toggle('on', state.marks[i]);
  if (navigator.vibrate && state.marks[i]) navigator.vibrate(12);
  updateStatus(true);
  save();
}

// ── countdown ──
function tick() {
  const ms = new Date(EVENT.kickoff) - Date.now();
  if (ms <= 0) { $('countdown').textContent = ms > -5 * 3600e3 ? 'Game on' : 'Final'; return; }
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
  $('countdown').textContent = d ? `${d}d ${h}h to kickoff` : `${h}h ${m}m to kickoff`;
}

// ── review page for Luc: ?review shows every square each team can get ──
function renderReview() {
  $('review').innerHTML = teamList().map(a => {
    const sq = allSquaresFor(a);
    const pools = Object.keys(CARD_MIX).map(p => {
      const list = sq.filter(s => s.pool === p);
      return `<h3>${p} <small>${list.length} squares · ${CARD_MIX[p]} per card</small></h3><ul>${list.map(s => `<li>${esc(s.text)}${s.group ? ` <code>${esc(s.group)}</code>` : ''}</li>`).join('')}</ul>`;
    }).join('');
    return `<details class="card"><summary><b>${esc(TEAMS[a].city)} ${esc(TEAMS[a].nick)}</b> — ${sq.length} possible squares</summary>${pools}</details>`;
  }).join('');
  show('reviewSec');
}

// ── wire up ──
$('teams').addEventListener('click', e => { const b = e.target.closest('[data-team]'); if (b) startCard(b.dataset.team); });
$('resume').addEventListener('click', renderCard);
$('grid').addEventListener('click', e => { const b = e.target.closest('.sq'); if (b && !b.disabled) tap(+b.dataset.i); });
$('explainBtn').addEventListener('click', () => { explain = !explain; document.body.classList.toggle('explain', explain); $('explainBtn').setAttribute('aria-pressed', explain); });
$('newBtn').addEventListener('click', () => { if (confirm('Get a brand-new card? Your marks on this one go away.')) renderHome(); });
$('printBtn').addEventListener('click', () => window.print());
$('shareBtn').addEventListener('click', async () => {
  const url = `${location.origin}${location.pathname}`;
  const text = `Super Bowl Bingo — grab a card and pick your team:`;
  try { if (navigator.share) await navigator.share({ title: 'Super Bowl Bingo', text, url }); else { await navigator.clipboard.writeText(url); $('shareBtn').textContent = 'Link copied'; setTimeout(() => $('shareBtn').textContent = 'Invite friends', 1800); } } catch {}
});
document.querySelectorAll('dialog [data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
$('rulesBtn').addEventListener('click', () => $('rulesSheet').showModal());

$('kickoffLine').textContent = `${EVENT.name} · Sun ${new Date(EVENT.kickoff).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} · ${EVENT.stadium} · ${EVENT.network}`;
tick(); setInterval(tick, 30e3);

const qs = new URLSearchParams(location.search);
if (qs.has('review')) renderReview();
else if (state && state.cells && TEAMS[state.team] && teamList().includes(state.team)) renderCard();
else { if (state && !teamList().includes(state?.team)) state = null; renderHome(); }
