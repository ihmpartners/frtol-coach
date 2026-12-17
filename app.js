import { course } from './content/course.js';
import { exam as bank } from './content/exam.js';
import { brands, DEFAULT_BRAND } from './brands/brands.js';

const MIN_PASS = 85;
const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- brand ----------
let brand;
function pickBrand() {
  const h = location.hash.slice(1);
  brand = brands[h] || brands[DEFAULT_BRAND] || Object.values(brands)[0];
  brand.passMarkEff = Math.max(MIN_PASS, Number(brand.passMark) || MIN_PASS);
  const r = document.documentElement.style;
  r.setProperty('--pri', brand.colors.primary);
  r.setProperty('--acc', brand.colors.accent);
  r.setProperty('--ground', brand.colors.ground);
  document.title = `${brand.name} · FRTOL course`;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', brand.colors.primary);
}

// ---------- saved progress (per brand, on this device) ----------
const key = () => `frtol:v1:${brand.id}`;
function load() {
  try { return Object.assign(fresh(), JSON.parse(localStorage.getItem(key())) || {}); } catch { return fresh(); }
}
function fresh() { return { name: '', done: [], pos: { s: 0, c: 0 }, attempts: [], passed: null, live: null }; }
function save() { try { localStorage.setItem(key(), JSON.stringify(st)); } catch {} }
let st;

// ---------- helpers ----------
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Shuffle a question's options and remember where the right answer went.
const deal = q => { const order = shuffle(q.o.map((_, i) => i)); return { q: q.q, o: order.map(i => q.o[i]), c: order.indexOf(q.c) }; };
const isDone = i => st.done.includes(course[i].id);
const isOpen = i => i === 0 || isDone(i - 1);
const courseDone = () => course.every((_, i) => isDone(i));
const examOpen = () => !brand.courseFirst || courseDone();
const examCount = () => Math.min(bank.length, Number(brand.examQuestions) || bank.length);
const letters = 'ABCD';
const logo = (cls = 'logo') => brand.logo
  ? `<img class="${cls}" src="${esc(brand.logo)}" alt="">`
  : `<span class="${cls}" aria-hidden="true">${esc(brand.initials || brand.name.slice(0, 2))}</span>`;

function header(title, back = true) {
  return `<header class="bar">
    ${back ? '<button class="icon" data-go="home" aria-label="Back to course home">&#8592;</button>' : logo()}
    <div class="bar-t"><b>${esc(title)}</b><small>${esc(brand.name)}</small></div>
  </header>`;
}

// ---------- dialog (alerts and confirms are blocked in some frames, so build our own) ----------
function ask(msg, yes, no = 'Cancel') {
  return new Promise(res => {
    const d = document.createElement('div');
    d.className = 'dlg';
    d.innerHTML = `<div class="dlg-box" role="dialog" aria-modal="true"><p>${esc(msg)}</p><div class="row"><button class="btn ghost" data-a="0">${esc(no)}</button><button class="btn" data-a="1">${esc(yes)}</button></div></div>`;
    d.addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (a) { d.remove(); res(a.dataset.a === '1'); } });
    document.body.append(d);
    d.querySelector('[data-a="1"]').focus();
  });
}

// ---------- views ----------
let view = 'home';
let timer = null;
function go(v, arg) {
  clearInterval(timer);
  view = v;
  ({ home, name: nameView, cards, check, examIntro, exam: examView, result, cert })[v](arg);
  window.scrollTo(0, 0);
}

function home() {
  const n = st.done.length, total = course.length;
  const cur = Math.min(st.pos.s, total - 1);
  const pct = Math.round(n / total * 100);
  const best = st.attempts.length ? Math.max(...st.attempts.map(a => a.pct)) : null;
  const voided = st.live; // an exam was left part-way through
  if (voided) { st.live = null; save(); }
  app.innerHTML = `
  <section class="hero">
    <div class="brandline">${logo()}<div><b>${esc(brand.name)}</b><small>${esc(brand.tagline || '')}</small></div></div>
    <h1>${st.name ? `Welcome back, ${esc(st.name.split(' ')[0])}` : 'FRTOL theory course'}</h1>
    <p class="lede">Work through the cue cards, pass each section check, then sit the practice exam. Presented by ${esc(brand.presenter)}.</p>
    <div class="meter" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
    <p class="meta">${n} of ${total} sections passed</p>
    ${courseDone() ? (st.passed ? '' : '<button class="btn big" data-go="examIntro">Sit the practice exam</button>') : `<button class="btn big" data-go="cards" data-s="${cur}">${n || st.pos.c ? 'Continue' : 'Start the course'}: ${esc(course[cur].title)}</button>`}
  </section>
  ${voided ? '<p class="note warn">Your last exam was left before it was finished, so that attempt does not count. The exam has to be sat in one go.</p>' : ''}
  ${st.passed ? `<section class="pass-card"><h2>You passed with ${st.passed.pct}%</h2><p>You can now be put forward to ${esc(brand.invigilator.name)} for your invigilated exam.</p><button class="btn big acc" data-go="cert">View your certificate</button></section>` : ''}
  <section class="block">
    <h2>Course</h2>
    <ol class="sections">
      ${course.map((s, i) => {
        const done = isDone(i), open = isOpen(i), here = !done && open;
        const state = done ? 'Passed' : here ? (st.pos.s === i && st.pos.c ? `Card ${st.pos.c + 1} of ${s.cards.length}` : `${s.cards.length} cards`) : 'Locked';
        return `<li class="${done ? 'done' : here ? 'here' : 'locked'}">
          <button ${open ? `data-go="cards" data-s="${i}"` : 'disabled'}>
            <span class="num">${done ? '&#10003;' : i + 1}</span>
            <span class="st"><b>${esc(s.title)}</b><small>${state}</small></span>
          </button></li>`;
      }).join('')}
    </ol>
  </section>
  <section class="block exam-card ${examOpen() ? '' : 'locked'}">
    <h2>Practice exam</h2>
    <ul class="facts">
      <li><b>${examCount()}</b><span>questions</span></li>
      <li><b>${brand.passMarkEff}%</b><span>to pass</span></li>
      <li><b>${brand.examMinutes ? brand.examMinutes + ' min' : 'Untimed'}</b><span>one sitting</span></li>
    </ul>
    ${best !== null ? `<p class="meta">Best score so far: ${best}% from ${st.attempts.length} attempt${st.attempts.length > 1 ? 's' : ''}</p>` : ''}
    ${examOpen() ? '<button class="btn big" data-go="examIntro">Sit the practice exam</button>' : '<p class="meta">Unlocks when you have passed every course section.</p>'}
  </section>
  <footer class="foot">
    <p>${st.name ? `Certificate name: <b>${esc(st.name)}</b> · <button class="link" data-go="name">Change</button> · ` : ''}<button class="link" id="reset">Reset my progress</button></p>
    <p class="small">Progress is saved on this device. Course based on the CAA Radiotelephony Manual (CAP413).</p>
    ${Object.keys(brands).length > 1 ? `<p class="small">Preview presenter branding: ${Object.values(brands).map(b => `<a href="#${esc(b.id)}">${esc(b.name)}</a>`).join(' · ')}</p>` : ''}
  </footer>`;
  document.getElementById('reset').onclick = async () => {
    if (await ask('Reset all course progress and exam results on this device?', 'Reset')) { st = fresh(); save(); go('home'); }
  };
}

function nameView(next) {
  app.innerHTML = `${header('Your name')}
  <form class="block narrow" id="f">
    <h1>What name should go on your certificate?</h1>
    <label for="nm">Full name</label>
    <input id="nm" name="nm" autocomplete="name" required value="${esc(st.name)}" placeholder="e.g. Taylor Smith">
    <button class="btn big" type="submit">Save and continue</button>
  </form>`;
  const f = document.getElementById('f');
  f.onsubmit = e => {
    e.preventDefault();
    st.name = f.nm.value.trim().replace(/\s+/g, ' ');
    if (!st.name) return;
    save();
    next ? go(next.v, next.arg) : go('home');
  };
  f.nm.focus();
}

function cards(si) {
  si = Number(si);
  if (!st.name) return go('name', { v: 'cards', arg: si });
  if (!isOpen(si)) return go('home');
  const s = course[si];
  const startAt = st.pos.s === si ? Math.min(st.pos.c, s.cards.length) : 0;
  const slides = s.cards.map((c, i) => `<article class="card" data-i="${i}">
      <p class="kicker">Card ${i + 1} of ${s.cards.length}</p>
      <h2>${esc(c.t)}</h2>${c.ref ? `<p class="ref">${esc(c.ref)}</p>` : ''}
      ${(c.p || []).map(t => `<p>${esc(t)}</p>`).join('')}
      ${c.li ? `<ul>${c.li.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      ${c.tbl ? `<table><thead><tr>${c.tbl.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${c.tbl.rows.map(r => `<tr>${r.map(d => `<td>${esc(d)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : ''}
      ${c.say ? `<div class="say">${c.say.map(([w, t]) => `<p class="${w === 'P' ? 'pilot' : 'ground'}"><span>${w === 'P' ? 'Pilot' : 'Ground'}</span>${esc(t)}</p>`).join('')}</div>` : ''}
    </article>`).join('');
  app.innerHTML = `${header(`Section ${si + 1}: ${s.title}`)}
  <div class="meter thin"><i id="pm"></i></div>
  <div class="deck" id="deck" tabindex="0" aria-label="Cue cards">${slides}
    <article class="card end" data-i="${s.cards.length}">
      <p class="kicker">Section check</p>
      <h2>${isDone(si) ? 'You have already passed this section' : 'Ready for the section check?'}</h2>
      <p>${s.check.length} questions. Answer them all correctly to ${si < course.length - 1 ? 'unlock the next section' : 'finish the course'}.</p>
      <button class="btn big" data-go="check" data-s="${si}">Start the section check</button>
    </article>
  </div>
  <nav class="pager">
    <button class="btn ghost" id="prev">Back</button>
    <span id="pos"></span>
    <button class="btn" id="next">Next</button>
  </nav>`;
  const deck = document.getElementById('deck'), n = s.cards.length + 1;
  const pos = document.getElementById('pos'), pm = document.getElementById('pm');
  let idx = startAt, t;
  const show = () => {
    pos.textContent = idx < s.cards.length ? `${idx + 1} / ${s.cards.length}` : 'Check';
    pm.style.width = `${(idx + 1) / n * 100}%`;
    document.getElementById('prev').disabled = idx === 0;
    document.getElementById('next').disabled = idx === n - 1;
  };
  const to = (i, smooth = true) => { idx = Math.max(0, Math.min(n - 1, i)); deck.children[idx].scrollIntoView({ behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto', block: 'nearest', inline: 'start' }); show(); };
  deck.addEventListener('scroll', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      idx = Math.round(deck.scrollLeft / deck.clientWidth);
      show();
      if (!isDone(si)) { st.pos = { s: si, c: Math.min(idx, s.cards.length - 1) }; save(); }
    }, 120);
  });
  document.getElementById('prev').onclick = () => to(idx - 1);
  document.getElementById('next').onclick = () => to(idx + 1);
  deck.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); to(idx + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); to(idx - 1); } });
  requestAnimationFrame(() => to(startAt, false));
  if (!isDone(si)) { st.pos = { s: si, c: Math.min(startAt, s.cards.length - 1) }; save(); }
}

function quizHTML(qs, name) {
  return qs.map((q, i) => `<fieldset class="q" data-q="${i}">
    <legend><span>${i + 1}</span>${esc(q.q)}</legend>
    ${q.o.map((o, j) => `<label class="opt"><input type="radio" name="${name}${i}" value="${j}"><b>${letters[j]}</b><span>${esc(o)}</span></label>`).join('')}
  </fieldset>`).join('');
}

function check(si) {
  si = Number(si);
  const s = course[si];
  const qs = shuffle(s.check).map(deal);
  app.innerHTML = `${header(`Section ${si + 1} check`)}
  <form class="block" id="f">
    <h1>${esc(s.title)}</h1>
    <p class="meta">Answer every question correctly to pass this section.</p>
    ${quizHTML(qs, 'c')}
    <div id="out"></div>
    <button class="btn big" type="submit" id="sub">Check my answers</button>
  </form>`;
  const f = document.getElementById('f');
  f.onsubmit = e => {
    e.preventDefault();
    const picks = qs.map((_, i) => f.querySelector(`input[name=c${i}]:checked`)?.value);
    if (picks.some(p => p === undefined)) { document.getElementById('out').innerHTML = '<p class="note warn">Answer every question first.</p>'; return; }
    let right = 0;
    qs.forEach((q, i) => {
      const ok = Number(picks[i]) === q.c; right += ok;
      const fs = f.querySelector(`[data-q="${i}"]`);
      fs.classList.add(ok ? 'ok' : 'bad');
      fs.querySelectorAll('.opt')[q.c].classList.add('right');
      fs.querySelectorAll('input').forEach(x => x.disabled = true);
    });
    const pass = right === qs.length;
    document.getElementById('sub').remove();
    if (pass) {
      if (!isDone(si)) st.done.push(s.id);
      if (si < course.length - 1) st.pos = { s: si + 1, c: 0 };
      save();
    }
    document.getElementById('out').innerHTML = pass
      ? `<div class="note good"><b>Section passed.</b> ${si < course.length - 1 ? `Next up: ${esc(course[si + 1].title)}.` : 'That is the whole course. The practice exam is now open.'}</div>
         <div class="row">${si < course.length - 1 ? `<button class="btn big" type="button" data-go="cards" data-s="${si + 1}">Next section</button>` : '<button class="btn big" type="button" data-go="examIntro">Go to the practice exam</button>'}<button class="btn ghost" type="button" data-go="home">Course home</button></div>`
      : `<div class="note warn"><b>${right} of ${qs.length} correct.</b> The right answers are highlighted. Review the cards or try again; the questions will be reshuffled.</div>
         <div class="row"><button class="btn big" type="button" data-go="check" data-s="${si}">Try again</button><button class="btn ghost" type="button" data-go="cards" data-s="${si}">Review the cards</button></div>`;
    document.getElementById('out').scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
}

function examIntro() {
  if (!examOpen()) return go('home');
  if (!st.name) return go('name', { v: 'examIntro' });
  app.innerHTML = `${header('Practice exam')}
  <section class="block narrow">
    <h1>Before you start</h1>
    <ul class="rules">
      <li><b>${examCount()} questions</b>, four answers each. Questions and answers are in a new order every time.</li>
      <li>You need <b>${brand.passMarkEff}%</b> to pass.</li>
      <li>${brand.examMinutes ? `You have <b>${brand.examMinutes} minutes</b>. The exam ends automatically when time runs out.` : 'There is no time limit.'}</li>
      <li><b>Sit it in one go.</b> If you leave or close the app before finishing, the attempt does not count.</li>
    </ul>
    <button class="btn big" data-go="exam">Start the exam</button>
  </section>`;
}

let ex = null; // the sitting in progress
function examView() {
  ex = { qs: shuffle(bank).slice(0, examCount()).map(deal), picks: [], i: 0, end: brand.examMinutes ? Date.now() + brand.examMinutes * 60000 : 0 };
  st.live = { at: Date.now() }; save();
  app.innerHTML = `<header class="bar exam-bar">
      <button class="icon" id="quit" aria-label="Leave the exam">&#10005;</button>
      <div class="bar-t"><b>Practice exam</b><small id="prog"></small></div>
      <span class="clock" id="clock"></span>
    </header>
    <div class="meter thin"><i id="pm"></i></div>
    <section class="block" id="qbox"></section>
    <nav class="pager">
      <button class="btn ghost" id="prev">Back</button>
      <button class="btn" id="next">Next</button>
    </nav>
    <div class="dots" id="dots"></div>`;
  const draw = () => {
    const q = ex.qs[ex.i], n = ex.qs.length;
    document.getElementById('prog').textContent = `Question ${ex.i + 1} of ${n} · ${ex.picks.filter(p => p !== undefined).length} answered`;
    document.getElementById('pm').style.width = `${(ex.i + 1) / n * 100}%`;
    document.getElementById('qbox').innerHTML = `<fieldset class="q"><legend><span>${ex.i + 1}</span>${esc(q.q)}</legend>
      ${q.o.map((o, j) => `<label class="opt"><input type="radio" name="x" value="${j}" ${ex.picks[ex.i] === j ? 'checked' : ''}><b>${letters[j]}</b><span>${esc(o)}</span></label>`).join('')}</fieldset>`;
    document.getElementById('prev').disabled = ex.i === 0;
    const nx = document.getElementById('next');
    nx.textContent = ex.i === n - 1 ? 'Finish exam' : 'Next';
    nx.classList.toggle('acc', ex.i === n - 1);
    document.getElementById('dots').innerHTML = ex.qs.map((_, k) => `<button class="${k === ex.i ? 'cur' : ''} ${ex.picks[k] !== undefined ? 'ans' : ''}" data-k="${k}" aria-label="Question ${k + 1}">${k + 1}</button>`).join('');
  };
  document.getElementById('qbox').addEventListener('change', e => { ex.picks[ex.i] = Number(e.target.value); draw(); });
  document.getElementById('dots').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { ex.i = Number(b.dataset.k); draw(); } });
  document.getElementById('prev').onclick = () => { ex.i--; draw(); };
  document.getElementById('next').onclick = async () => {
    if (ex.i < ex.qs.length - 1) { ex.i++; draw(); return; }
    const left = ex.qs.length - ex.picks.filter(p => p !== undefined).length;
    if (await ask(left ? `You have ${left} unanswered question${left > 1 ? 's' : ''}. Unanswered questions are marked wrong. Finish anyway?` : 'Finish the exam and see your result?', 'Finish', 'Keep going')) finish();
  };
  document.getElementById('quit').onclick = async () => {
    if (await ask('Leave the exam? This attempt will not count and you will need to start again.', 'Leave', 'Stay')) { ex = null; go('home'); }
  };
  if (ex.end) {
    const clock = document.getElementById('clock');
    const tick = () => {
      const ms = ex.end - Date.now();
      if (ms <= 0) { finish(true); return; }
      const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60;
      clock.textContent = `${m}:${String(s).padStart(2, '0')}`;
      clock.classList.toggle('low', ms < 120000);
    };
    tick(); timer = setInterval(tick, 1000);
  }
  draw();
}

function finish(timeUp = false) {
  const right = ex.qs.reduce((a, q, i) => a + (ex.picks[i] === q.c), 0);
  const pct = Math.round(right / ex.qs.length * 100);
  const pass = pct >= brand.passMarkEff;
  const at = Date.now();
  st.live = null;
  st.attempts.push({ at, right, total: ex.qs.length, pct, pass });
  if (pass && (!st.passed || pct > st.passed.pct)) st.passed = { at, pct, ref: `${brand.id.slice(0, 3).toUpperCase()}-${new Date(at).toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}` };
  save();
  go('result', { right, pct, pass, timeUp, sat: ex });
  ex = null;
}

function result(r) {
  if (!r) return go('home');
  const wrong = r.sat.qs.map((q, i) => ({ q, p: r.sat.picks[i] })).filter(x => x.p !== x.q.c);
  app.innerHTML = `${header('Exam result')}
  <section class="hero ${r.pass ? 'won' : ''}">
    ${r.timeUp ? '<p class="meta">Time ran out, so the exam was marked as it stood.</p>' : ''}
    <p class="score">${r.pct}%</p>
    <h1>${r.pass ? 'Passed' : 'Not this time'}</h1>
    <p class="lede">${r.right} of ${r.sat.qs.length} correct. The pass mark is ${brand.passMarkEff}%.</p>
    ${r.pass ? '<button class="btn big acc" data-go="cert">Get your certificate</button>' : '<button class="btn big" data-go="examIntro">Try again</button>'}
  </section>
  ${wrong.length ? `<section class="block"><h2>Review ${wrong.length === 1 ? 'the question' : `the ${wrong.length} questions`} you missed</h2>
    ${wrong.map(({ q, p }) => `<div class="rev"><p><b>${esc(q.q)}</b></p>
      ${p !== undefined ? `<p class="no">Your answer: ${esc(q.o[p])}</p>` : '<p class="no">Not answered</p>'}
      <p class="yes">Correct answer: ${esc(q.o[q.c])}</p></div>`).join('')}</section>` : ''}
  <p class="center"><button class="btn ghost" data-go="home">Course home</button></p>`;
}

// ---------- certificate ----------
function drawCert() {
  const W = 1754, H = 1240, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d'), P = brand.colors.primary, A = brand.colors.accent;
  const font = (w, s) => `${w} ${s}px "Atkinson Hyperlegible", Arial, sans-serif`;
  // Draw centred text, shrinking it if it would run past the border (long names).
  const center = (t, y, f, col = '#141a26') => { g.font = f; g.fillStyle = col; g.textAlign = 'center'; const w = g.measureText(t).width, max = W - 240; if (w > max) g.font = f.replace(/(\d+)px/, (_, n) => `${Math.floor(n * max / w)}px`); g.fillText(t, W / 2, y); };
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
  g.fillStyle = P; g.fillRect(0, 0, W, 170);
  g.fillStyle = A; g.fillRect(0, 170, W, 14);
  g.strokeStyle = P; g.lineWidth = 6; g.strokeRect(40, 224, W - 80, H - 264);
  // logo badge
  g.fillStyle = '#fff'; g.beginPath(); g.arc(130, 85, 56, 0, Math.PI * 2); g.fill();
  g.fillStyle = P; g.font = font(700, 46); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(brand.initials || brand.name.slice(0, 2), 130, 88);
  g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = '#fff';
  g.font = font(700, 52); g.fillText(brand.name, 220, 100);
  g.font = font(400, 28); g.fillText('FRTOL theory course', 220, 140);
  center('Certificate of readiness', 340, font(700, 76), P);
  center('This certifies that', 430, font(400, 34), '#4a5568');
  center(st.name, 530, font(700, 84));
  g.fillStyle = A; g.fillRect(W / 2 - 160, 562, 320, 6);
  center('has completed the FRTOL theory course and passed the radiotelephony', 640, font(400, 36));
  center(`practice exam with a score of ${st.passed.pct}% (pass mark ${brand.passMarkEff}%).`, 690, font(400, 36));
  center('Put forward for the invigilated FRTOL exam with', 790, font(400, 32), '#4a5568');
  center(`${brand.invigilator.name}, ${brand.invigilator.role}`, 850, font(700, 44));
  center([brand.invigilator.email, brand.invigilator.phone].filter(Boolean).join('   ·   '), 905, font(400, 30), '#4a5568');
  const date = new Date(st.passed.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  g.font = font(400, 28); g.fillStyle = '#4a5568'; g.textAlign = 'left';
  g.fillText(`Presenter: ${brand.presenter}`, 110, 1040);
  g.fillText(`Date: ${date}`, 110, 1085);
  g.textAlign = 'right';
  g.fillText(`Certificate ref: ${st.passed.ref}`, W - 110, 1040);
  g.fillText('Course based on CAA CAP413', W - 110, 1085);
  center('This certificate records course completion. It is not a licence. The FRTOL is issued by the UK Civil Aviation Authority.', 1160, font(400, 22), '#718096');
  return c;
}

let dl = null; // the host's download helper, where the app runs inside Claude
async function saveFile(blob, filename) {
  if (dl) {
    try { await dl.save({ filename, data: blob }); return; } catch (e) { if (e?.name === 'AbortError') return; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

async function cert() {
  if (!st.passed) return go('home');
  await document.fonts?.load('700 40px "Atkinson Hyperlegible"').catch(() => {});
  const c = drawCert();
  const url = c.toDataURL('image/png');
  app.innerHTML = `${header('Your certificate')}
  <section class="block">
    <img class="cert" src="${url}" alt="Certificate of readiness for ${esc(st.name)}, ${st.passed.pct}%">
    <div class="row"><button class="btn big acc" id="dlb">Download certificate</button></div>
    <p class="meta">On a phone you can also press and hold the certificate to save it to your photos.</p>
    <div class="note"><b>Next step:</b> contact ${esc(brand.invigilator.name)} to book your invigilated exam.
      ${brand.invigilator.email ? `<br>Email: <a href="mailto:${esc(brand.invigilator.email)}">${esc(brand.invigilator.email)}</a>` : ''}
      ${brand.invigilator.phone ? `<br>Phone: ${esc(brand.invigilator.phone)}` : ''}</div>
    <p class="center"><button class="btn ghost" data-go="home">Course home</button></p>
  </section>`;
  document.getElementById('dlb').onclick = () => c.toBlob(b => saveFile(b, `FRTOL-certificate-${st.name.replace(/[^\w]+/g, '-')}.png`), 'image/png');
}

// ---------- wiring ----------
app.addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (!b) return;
  e.preventDefault();
  go(b.dataset.go, b.dataset.s);
});
addEventListener('beforeunload', e => { if (view === 'exam' && ex) { e.preventDefault(); e.returnValue = ''; } });
addEventListener('hashchange', () => { pickBrand(); st = load(); go('home'); });

pickBrand();
st = load();
go('home');
window.claude?.use?.('downloads').then(d => { dl = d; }).catch(() => {});
