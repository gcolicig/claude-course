{
const UI = {
  title: t('From vibe coding to agentic engineering', 'Von Vibe Coding zu Agentic Engineering'),
  sub: t('A self-paced course in eleven modules on Claude Code best practices. Every point links to the source it comes from.',
         'Ein Kurs im eigenen Tempo, in elf Modulen, zu Best Practices für Claude Code. Jeder Punkt verlinkt die Quelle, aus der er stammt.'),
  note: t('Based on <a href="https://github.com/shanraisshan/claude-code-best-practice">shanraisshan/claude-code-best-practice</a> (MIT), snapshot of 19 Dec 2026. Claude Code changes fast: check the linked docs for current details.',
          'Basiert auf <a href="https://github.com/shanraisshan/claude-code-best-practice">shanraisshan/claude-code-best-practice</a> (MIT), Stand 19.12.2026. Claude Code ändert sich schnell: Prüfe die verlinkten Docs für aktuelle Details.'),
  brand: t('Course', 'Kurs'),
  module: t('Module', 'Modul'),
  of: t('of', 'von'),
  try: t('Try it', 'Ausprobieren'),
  quiz: t('Check yourself', 'Selbsttest'),
  sources: t('Sources for this module', 'Quellen zu diesem Modul'),
  copy: t('Copy', 'Kopieren'), copied: t('Copied', 'Kopiert'),
  prev: t('Previous', 'Zurück'), next: t('Next module', 'Nächstes Modul'),
  mark: t('Mark as done', 'Als erledigt markieren'), done: t('Done', 'Erledigt'),
  right: t('Correct.', 'Richtig.'), wrong: t('Not quite.', 'Nicht ganz.'),
  allT: t('All sources', 'Alle Quellen'),
  allL: t('Every link used in the course, grouped by module. Primary source: the claude-code-best-practice repository; further links point to the official Claude Code docs, posts by the Claude Code team and community material referenced there.',
          'Alle im Kurs verwendeten Links, nach Modul gruppiert. Hauptquelle ist das Repository claude-code-best-practice; weitere Links führen zur offiziellen Claude-Code-Doku, zu Beiträgen des Claude-Code-Teams und zu dort referenziertem Community-Material.'),
  foot: t(`<p>Course content curated and translated from <a href="https://github.com/shanraisshan/claude-code-best-practice">claude-code-best-practice</a> by Shayan Rais (MIT License), commit <a href="https://github.com/shanraisshan/claude-code-best-practice/tree/33d3e286d8f5805b23b58bbe917aed1b1c60fbad">33d3e28</a>. Quotes from tweets and videos are kept in English. Code examples marked "illustrative" are written for this course; the rest is taken from the source.</p><p>Your progress and quiz answers are saved only in this browser.</p>`,
          `<p>Kursinhalte ausgewählt und übersetzt aus <a href="https://github.com/shanraisshan/claude-code-best-practice">claude-code-best-practice</a> von Shayan Rais (MIT-Lizenz), Commit <a href="https://github.com/shanraisshan/claude-code-best-practice/tree/33d3e286d8f5805b23b58bbe917aed1b1c60fbad">33d3e28</a>. Zitate aus Tweets und Videos bleiben auf Englisch. Mit "Beispiel zur Veranschaulichung" markierter Code wurde für diesen Kurs geschrieben, der Rest stammt aus der Quelle.</p><p>Dein Fortschritt und deine Quiz-Antworten werden nur in diesem Browser gespeichert.</p>`)
};

const KEY = 'cc-course-v1';
let st = { lang: 'de', done: {}, ans: {} };
try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const hot = window.claude && window.claude.hot;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
if (hot) hot.snapshot(() => st);

const L = o => (o && (o[st.lang] ?? o.en)) || '';
const $ = id => document.getElementById(id);
const esc = x => String(x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ids = MODULES.map(m => m.id);
const cur = () => ids.includes(location.hash.slice(1)) ? location.hash.slice(1) : ids[0];
const link = ([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>`;
const uniq = list => { const seen = new Set(); return list.filter(([, u]) => !seen.has(u) && seen.add(u)); };
const modSrc = m => uniq([].concat(...m.points.map(p => p.src), m.table ? [m.table.src] : []));

function head() {
  document.documentElement.lang = st.lang;
  document.title = st.lang === 'de' ? 'Claude Code Kurs' : 'Claude Code course';
  $('brand').innerHTML = 'Claude Code <span>' + L(UI.brand) + '</span>';
  $('h-title').textContent = L(UI.title);
  $('h-sub').textContent = L(UI.sub);
  $('h-note').innerHTML = L(UI.note);
  $('s-title').textContent = L(UI.allT);
  $('s-lead').textContent = L(UI.allL);
  $('foot').innerHTML = L(UI.foot);
  for (const b of document.querySelectorAll('.lang button')) b.setAttribute('aria-pressed', b.dataset.l === st.lang);
}

function prog() {
  const n = ids.filter(i => st.done[i]).length;
  $('pbar').style.width = (n / ids.length * 100) + '%';
  $('ptxt').textContent = n + ' / ' + ids.length;
}

function map() {
  const c = cur();
  $('map').innerHTML = MODULES.map((m, i) =>
    `<li><button data-go="${m.id}" class="${st.done[m.id] ? 'done' : ''} ${m.id === c ? 'cur' : ''}" aria-current="${m.id === c ? 'step' : 'false'}">
      <span class="dot">${st.done[m.id] ? '&#10003;' : i + 1}</span><span class="t">${esc(L(m.short))}</span></button></li>`).join('');
}

function table(tb) {
  if (!tb) return '';
  return `<div class="box"><div class="scroll"><table class="stack"><thead><tr>${tb.head.map(h => `<th>${esc(L(h))}</th>`).join('')}</tr></thead>
    <tbody>${tb.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(L(c))}</td>` : `<th scope="row">${esc(L(c))}</th>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
}

function quiz(m) {
  return m.quiz.map((q, qi) => {
    const k = m.id + ':' + qi, a = st.ans[k];
    return `<div class="q"><p class="qq">${esc(L(q.q))}</p><div class="opts">${q.a.map((o, oi) => {
      const cls = a === undefined ? '' : oi === q.c ? 'right' : oi === a ? 'wrong' : '';
      return `<button data-q="${k}" data-o="${oi}" class="${cls}">${esc(L(o))}</button>`;
    }).join('')}</div>${a === undefined ? '' : `<p class="why"><b>${L(a === q.c ? UI.right : UI.wrong)}</b> ${esc(L(q.why))}</p>`}</div>`;
  }).join('');
}

function mod() {
  const id = cur(), i = ids.indexOf(id), m = MODULES[i];
  const prev = MODULES[i - 1], next = MODULES[i + 1];
  $('mod').innerHTML = `
    <p class="kick">${L(UI.module)} ${i + 1} ${L(UI.of)} ${ids.length}</p>
    <h2>${esc(L(m.title))}</h2>
    <p class="lead">${L(m.lead)}</p>
    ${m.points.map(p => `<section class="pt"><h3>${esc(L(p.h))}</h3><p>${L(p.p)}</p><div class="cites">${p.src.map(link).join('')}</div></section>`).join('')}
    ${table(m.table)}
    ${m.code ? `<div class="box"><div class="boxh"><span>${esc(L(m.code.cap))}</span><button class="copy" id="copy">${L(UI.copy)}</button></div><pre><code id="code">${esc(m.code.text)}</code></pre></div>` : ''}
    <div class="ex"><h3>${L(UI.try)}</h3><p>${L(m.exercise)}</p></div>
    <div class="quiz"><h3>${L(UI.quiz)}</h3>${quiz(m)}</div>
    <div class="msrc"><h3>${L(UI.sources)}</h3><ul>${modSrc(m).map(x => `<li>${link(x)}</li>`).join('')}</ul></div>
    <div class="nav">
      ${prev ? `<button class="btn" data-go="${prev.id}">&larr; ${L(UI.prev)}</button>` : '<span></span>'}
      <button class="btn ${st.done[id] ? 'isdone' : ''}" id="mark">${st.done[id] ? '&#10003; ' + L(UI.done) : L(UI.mark)}</button>
      ${next ? `<button class="btn main" data-go="${next.id}">${L(UI.next)} &rarr;</button>` : ''}
    </div>`;
}

function all() {
  $('srcall').innerHTML = `<div><h3>${esc(L(UI.allT))}: Repo</h3><ul><li>${link(S.repo)}</li><li>${link(S.readme)}</li></ul></div>` +
    MODULES.map((m, i) => `<div><h3>${i + 1}. ${esc(L(m.short))}</h3><ul>${modSrc(m).map(x => `<li>${link(x)}</li>`).join('')}</ul></div>`).join('');
}

function render(scroll) {
  head(); prog(); map(); mod(); all();
  if (scroll) $('main').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.l) { st.lang = b.dataset.l; save(); render(false); return; }
  if (b.dataset.go) { if (location.hash.slice(1) === b.dataset.go) render(true); else location.hash = b.dataset.go; return; }
  if (b.dataset.q) { if (st.ans[b.dataset.q] === undefined) { st.ans[b.dataset.q] = +b.dataset.o; save(); mod(); } return; }
  if (b.id === 'mark') { const id = cur(); st.done[id] = !st.done[id]; save(); prog(); map(); mod(); return; }
  if (b.id === 'copy') {
    const txt = $('code').textContent;
    Promise.resolve().then(() => navigator.clipboard.writeText(txt)).then(() => { b.textContent = L(UI.copied); setTimeout(() => b.textContent = L(UI.copy), 1500); }).catch(() => {});
  }
});
addEventListener('hashchange', () => render(true));
addEventListener('claude:export', e => e.detail.setRows('#srcall', MODULES.flatMap((m, i) => modSrc(m).map(([l, u]) => ({ Module: (i + 1) + '. ' + L(m.short), Source: l, URL: u })))));

const start = d => { if (d && d.lang) Object.assign(st, d); render(false); };
if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
}
