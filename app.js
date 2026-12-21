{
const UI = {
  title: t('From vibe coding to agentic engineering', 'Von Vibe Coding zu Agentic Engineering'),
  sub: t('A self-paced course in five parts and twelve modules: from the agentic loop to steering, securing, checking and scaling Claude Code. One practice project runs through all exercises.',
         'Ein Kurs im eigenen Tempo, in fünf Teilen und zwölf Modulen: vom agentischen Loop über Steuern, Absichern und Prüfen bis zum Skalieren mit Claude Code. Ein Übungsprojekt zieht sich durch alle Übungen.'),
  who: t('<b>For</b> developers who want to use Claude Code in daily work, from first install to autonomous runs. <b>You need</b> a terminal, Git basics, a Claude subscription or Console access, and Node.js 18+ for the practice project. <b>How to use it:</b> each module shows its core points; open "In depth" when you want more. About 4 hours with exercises.',
         '<b>Für</b> Entwicklerinnen und Entwickler, die Claude Code im Alltag einsetzen wollen, von der ersten Installation bis zu autonomen Läufen. <b>Du brauchst</b> ein Terminal, Git-Grundlagen, ein Claude-Abo oder Console-Zugang und Node.js 18+ für das Übungsprojekt. <b>So nutzt du ihn:</b> Jedes Modul zeigt seine Kernpunkte; "Vertiefung" klappst du auf, wenn du mehr willst. Rund 4 Stunden mit Übungen.'),
  note: t('Based on <a href="https://github.com/shanraisshan/claude-code-best-practice">shanraisshan/claude-code-best-practice</a> (MIT), snapshot of 19 Dec 2026, checked against the official Claude Code docs and <a href="https://claude.dev/blog/rethinking-claude-code-best-practices/">Rethinking Claude Code best practices</a> (16 Dec 2026). Where the two differ, the course follows the docs and says so. Claude Code changes fast: check the linked docs for current details.',
          'Basiert auf <a href="https://github.com/shanraisshan/claude-code-best-practice">shanraisshan/claude-code-best-practice</a> (MIT), Stand 19.12.2026, abgeglichen mit der offiziellen Claude-Code-Doku und <a href="https://claude.dev/blog/rethinking-claude-code-best-practices/">Rethinking Claude Code best practices</a> (16.12.2026). Wo sich beide unterscheiden, folgt der Kurs der Doku und sagt das. Claude Code ändert sich schnell: Prüfe die verlinkten Docs für aktuelle Details.'),
  brand: t('Course', 'Kurs'),
  skip: t('Skip to content', 'Zum Inhalt springen'),
  module: t('Module', 'Modul'),
  of: t('of', 'von'),
  min: t('approx. {n} min', 'ca. {n} Min.'),
  goals: t('Learning objectives', 'Lernziele'),
  part: t('Part', 'Teil'),
  deep: t('In depth', 'Vertiefung'),
  practice: t('Practice tip', 'Praxistipp'),
  practiceTitle: t('Experience from practitioners, not confirmed by the official docs', 'Erfahrungswert aus der Praxis, nicht durch die offizielle Doku belegt'),
  files: t('Templates', 'Vorlagen'),
  take: t('Key takeaways', 'Kernaussagen'),
  tools: t('Decision table: which tool for what', 'Entscheidungstabelle: welches Werkzeug wofür'),
  exProject: t('Practice project', 'Übungsprojekt'),
  try: t('Try it', 'Ausprobieren'),
  quiz: t('Check yourself', 'Selbsttest'),
  reset: t('Reset quiz', 'Quiz zurücksetzen'),
  sources: t('Sources for this module', 'Quellen zu diesem Modul'),
  copy: t('Copy', 'Kopieren'), copied: t('Copied', 'Kopiert'),
  prev: t('Previous', 'Zurück'), next: t('Next module', 'Nächstes Modul'),
  mark: t('Mark as done', 'Als erledigt markieren'), done: t('Done', 'Erledigt'),
  right: t('Correct.', 'Richtig.'), wrong: t('Not quite.', 'Nicht ganz.'),
  isRight: t('(correct answer)', '(richtige Antwort)'), isMine: t('(your answer)', '(deine Antwort)'),
  test: t('Final test', 'Abschlusstest'),
  toTest: t('Go to the final test', 'Zum Abschlusstest'),
  testLead: t('Ten scenario questions across all modules. Answer them after working through the course.',
              'Zehn Praxisfragen über alle Module. Beantworte sie, nachdem du den Kurs durchgearbeitet hast.'),
  score: t('{r} of {n} correct', '{r} von {n} richtig'),
  progress: t('Modules done', 'Erledigte Module'),
  allT: t('All sources', 'Alle Quellen'),
  allL: t('Every link used in the course, grouped by module. Primary source: the claude-code-best-practice repository; further links point to the official Claude Code docs, Anthropic resources, posts by the Claude Code team and community material referenced there.',
          'Alle im Kurs verwendeten Links, nach Modul gruppiert. Hauptquelle ist das Repository claude-code-best-practice; weitere Links führen zur offiziellen Claude-Code-Doku, zu Ressourcen von Anthropic, zu Beiträgen des Claude-Code-Teams und zu dort referenziertem Community-Material.'),
  foot: t(`<p>Course content curated and translated from <a href="https://github.com/shanraisshan/claude-code-best-practice">claude-code-best-practice</a> by Shayan Rais (MIT License, see <a href="https://github.com/gcolicig/claude-course/blob/main/THIRD_PARTY_NOTICES.md">third-party notices</a>), commit <a href="https://github.com/shanraisshan/claude-code-best-practice/tree/33d3e286d8f5805b23b58bbe917aed1b1c60fbad">33d3e28</a>. Quotes from tweets and videos are kept in English. Code examples marked "illustrative" are written for this course; the rest is taken from the source. Fonts: Hanken Grotesk and JetBrains Mono (SIL Open Font License), served from this site.</p><p>Your progress and quiz answers are saved only in this browser.</p>`,
          `<p>Kursinhalte ausgewählt und übersetzt aus <a href="https://github.com/shanraisshan/claude-code-best-practice">claude-code-best-practice</a> von Shayan Rais (MIT-Lizenz, siehe <a href="https://github.com/gcolicig/claude-course/blob/main/THIRD_PARTY_NOTICES.md">Lizenzhinweise</a>), Commit <a href="https://github.com/shanraisshan/claude-code-best-practice/tree/33d3e286d8f5805b23b58bbe917aed1b1c60fbad">33d3e28</a>. Zitate aus Tweets und Videos bleiben auf Englisch. Mit "Beispiel zur Veranschaulichung" markierter Code wurde für diesen Kurs geschrieben, der Rest stammt aus der Quelle. Die offiziellen Docs sind in der deutschen Ansicht auf Deutsch verlinkt. Schriften: Hanken Grotesk und JetBrains Mono (SIL Open Font License), von dieser Website ausgeliefert.</p><p>Dein Fortschritt und deine Quiz-Antworten werden nur in diesem Browser gespeichert.</p>`)
};

const KEY = 'cc-course-v1';
const navLang = (navigator.language || '').toLowerCase().startsWith('de') ? 'de' : 'en';
let st = { lang: navLang, done: {}, ans: {} };
try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const qLang = new URLSearchParams(location.search).get('lang');
if (qLang === 'de' || qLang === 'en') st.lang = qLang;
const hot = window.claude && window.claude.hot;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
if (hot) hot.snapshot(() => st);

const L = o => (o && (o[st.lang] ?? o.en)) || '';
const F = (o, v) => L(o).replace(/\{(\w+)\}/g, (_, k) => v[k]);
const $ = id => document.getElementById(id);
const esc = x => String(x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ids = MODULES.map(m => m.id);
const TEST = 'test';
const cur = () => { const h = location.hash.slice(1); return ids.includes(h) || h === TEST ? h : ids[0]; };
const docUrl = u => st.lang === 'de' ? u.replace('https://code.claude.com/docs/en/', 'https://code.claude.com/docs/de/') : u;
const kind = u => /code\.claude\.com\/docs/.test(u) ? 'docs' : /(claude\.com|claude\.dev|anthropic\.com|academy\.claude)/.test(u) ? 'anthropic' : /shanraisshan|gcolicig/.test(u) ? 'repo' : /x\.com/.test(u) ? 'x' : /youtu/.test(u) ? 'video' : 'web';
const KIND = { docs: t('Docs', 'Doku'), anthropic: t('Anthropic', 'Anthropic'), repo: t('Repo', 'Repo'), x: t('X', 'X'), video: t('Video', 'Video'), web: t('Web', 'Web') };
const official = u => ['docs', 'anthropic'].includes(kind(u));
const byWeight = list => [...list].sort((a, b) => official(b[1]) - official(a[1]));
const link = ([l, u]) => `<a href="${esc(docUrl(u))}" target="_blank" rel="noopener">${esc(l)}</a>`;
const chip = ([l, u]) => `<a href="${esc(docUrl(u))}" target="_blank" rel="noopener" class="k-${kind(u)}"><span class="kind">${L(KIND[kind(u)])}</span> ${esc(l)}</a>`;
const uniq = list => { const seen = new Set(); return list.filter(([, u]) => !seen.has(u) && seen.add(u)); };
const modSrc = m => byWeight(uniq([].concat(...m.points.map(p => p.src), m.table ? [m.table.src] : [])));
const partOf = m => PARTS.findIndex(p => p.id === m.part);

/* Stable per-question shuffle, so the correct answer is not always in the same position. */
function order(key, n) {
  let h = 2166136261;
  for (const ch of key) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const idx = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx;
}

function head() {
  document.documentElement.lang = st.lang;
  document.title = st.lang === 'de' ? 'Claude Code Kurs' : 'Claude Code course';
  $('skip').textContent = L(UI.skip);
  $('brand').innerHTML = 'Claude Code <span>' + L(UI.brand) + '</span>';
  $('h-title').textContent = L(UI.title);
  $('h-sub').textContent = L(UI.sub);
  $('h-who').innerHTML = L(UI.who);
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
  const bar = $('pbarw');
  bar.setAttribute('aria-valuenow', n);
  bar.setAttribute('aria-valuemax', ids.length);
  bar.setAttribute('aria-label', L(UI.progress));
}

function map() {
  const c = cur();
  const tile = (id, dot, label, cls) =>
    `<li><a href="#${id}" data-go="${id}" class="${cls} ${id === c ? 'cur' : ''}"${id === c ? ' aria-current="step"' : ''}>
      <span class="dot" aria-hidden="true">${dot}</span><span class="t">${esc(label)}${cls === 'done' ? `<span class="sr"> (${esc(L(UI.done))})</span>` : ''}</span></a></li>`;
  $('map').innerHTML = PARTS.map((p, pi) => `<div class="part"><h2 class="ph"><span>${L(UI.part)} ${pi + 1}</span> ${esc(L(p.title))}</h2><ol class="map">${
    MODULES.map((m, i) => [m, i]).filter(([m]) => m.part === p.id).map(([m, i]) => tile(m.id, st.done[m.id] ? '&#10003;' : i + 1, L(m.short), st.done[m.id] ? 'done' : '')).join('')
  }${pi === PARTS.length - 1 ? tile(TEST, '&#9733;', L(UI.test), 'final') : ''}</ol></div>`).join('');
}

function table(tb) {
  if (!tb) return '';
  return `<div class="box"><div class="boxh"><span>${L(UI.tools)}</span></div><div class="scroll"><table class="stack"><thead><tr>${tb.head.map(h => `<th>${esc(L(h))}</th>`).join('')}</tr></thead>
    <tbody>${tb.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(L(c))}</td>` : `<th scope="row">${esc(L(c))}</th>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
}

function quiz(prefix, list) {
  return list.map((q, qi) => {
    const k = prefix + ':' + qi, a = st.ans[k];
    return `<fieldset class="q"><legend class="qq">${esc(L(q.q))}</legend><div class="opts">${order(k, q.a.length).map(oi => {
      const o = q.a[oi];
      const cls = a === undefined ? '' : oi === q.c ? 'right' : oi === a ? 'wrong' : '';
      const sr = a === undefined ? '' : (oi === q.c ? ' ' + L(UI.isRight) : '') + (oi === a ? ' ' + L(UI.isMine) : '');
      return `<button data-q="${k}" data-o="${oi}" class="${cls}"${a === undefined ? '' : ' aria-disabled="true"'}>${esc(L(o))}${sr ? `<span class="sr">${esc(sr)}</span>` : ''}</button>`;
    }).join('')}</div>${a === undefined ? '' : `<p class="why"><b>${L(a === q.c ? UI.right : UI.wrong)}</b> ${esc(L(q.why))}</p>`}</fieldset>`;
  }).join('');
}

function score(prefix, list) {
  const keys = list.map((_, i) => prefix + ':' + i).filter(k => st.ans[k] !== undefined);
  const r = list.filter((q, i) => st.ans[prefix + ':' + i] === q.c).length;
  return { answered: keys.length, r, n: list.length };
}

function quizBlock(prefix, list, title) {
  const sc = score(prefix, list);
  return `<div class="quiz"><h3>${title}</h3>${quiz(prefix, list)}
    ${sc.answered ? `<div class="qfoot"><p class="score">${sc.answered === sc.n ? F(UI.score, sc) : ''}</p><button class="btn" data-reset="${prefix}">${L(UI.reset)}</button></div>` : ''}</div>`;
}

function testView() {
  const last = MODULES[MODULES.length - 1];
  $('mod').innerHTML = `
    <p class="kick">${L(UI.module)} 1&ndash;${ids.length}</p>
    <h2 tabindex="-1" id="mod-h">${L(UI.test)}</h2>
    <p class="lead">${L(UI.testLead)}</p>
    ${quizBlock(TEST, FINAL, L(UI.quiz))}
    <div class="nav"><a class="btn" href="#${last.id}" data-go="${last.id}">&larr; ${L(UI.prev)}</a></div>`;
}

function point(p) {
  const tip = !p.src.some(([, u]) => official(u));
  return `<section class="pt"><h3>${esc(L(p.h))}${tip ? ` <span class="badge" title="${esc(L(UI.practiceTitle))}">${L(UI.practice)}<span class="sr">: ${esc(L(UI.practiceTitle))}</span></span>` : ''}</h3><p>${L(p.p)}</p><div class="cites">${byWeight(p.src).map(chip).join('')}</div></section>`;
}

function mod() {
  const id = cur();
  if (id === TEST) return testView();
  const i = ids.indexOf(id), m = MODULES[i];
  const prev = MODULES[i - 1], next = MODULES[i + 1];
  $('mod').innerHTML = `
    <p class="kick">${L(UI.part)} ${partOf(m) + 1} &middot; ${esc(L(PARTS[partOf(m)].title))} &middot; ${L(UI.module)} ${i + 1} ${L(UI.of)} ${ids.length} &middot; ${F(UI.min, { n: m.time })}</p>
    <h2 tabindex="-1" id="mod-h">${esc(L(m.title))}</h2>
    ${!prev || prev.part !== m.part ? `<p class="pintro">${esc(L(PARTS[partOf(m)].intro))}</p>` : ''}
    <p class="lead">${L(m.lead)}</p>
    <div class="goals"><h3>${L(UI.goals)}</h3><ul>${m.goals.map(g => `<li>${esc(L(g))}</li>`).join('')}</ul></div>
    ${m.points.filter(p => p.level !== 'deep').map(point).join('')}
    ${table(m.table)}
    ${m.points.some(p => p.level === 'deep') ? `<details class="deep"><summary>${L(UI.deep)} (${m.points.filter(p => p.level === 'deep').length})</summary>${m.points.filter(p => p.level === 'deep').map(point).join('')}</details>` : ''}
    ${m.code ? `<div class="box"><div class="boxh"><span>${esc(L(m.code.cap))}</span><button class="copy" id="copy">${L(UI.copy)}</button></div><pre><code id="code">${esc(m.code.text)}</code></pre></div>` : ''}
    ${m.files ? `<p class="files"><b>${L(UI.files)}:</b> ${m.files.map(([l, f]) => `<a href="${esc(f)}"${/^https?:/.test(f) ? ' target="_blank" rel="noopener"' : ' download'}>${esc(L(l))}</a>`).join(' &middot; ')}</p>` : ''}
    <div class="ex"><h3>${L(UI.try)} <span class="exp">${L(UI.exProject)}</span></h3><p>${L(m.exercise)}</p><p class="check">${L(m.check)}</p></div>
    <div class="take"><h3>${L(UI.take)}</h3><ul>${m.takeaways.map(x => `<li>${esc(L(x))}</li>`).join('')}</ul></div>
    ${quizBlock(id, m.quiz, L(UI.quiz))}
    <div class="msrc"><h3>${L(UI.sources)}</h3><ul>${modSrc(m).map(x => `<li>${link(x)}</li>`).join('')}</ul></div>
    <div class="nav">
      ${prev ? `<a class="btn" href="#${prev.id}" data-go="${prev.id}">&larr; ${L(UI.prev)}</a>` : '<span></span>'}
      <button class="btn ${st.done[id] ? 'isdone' : ''}" id="mark" aria-pressed="${!!st.done[id]}">${st.done[id] ? '&#10003; ' + L(UI.done) : L(UI.mark)}</button>
      ${next ? `<a class="btn main" href="#${next.id}" data-go="${next.id}">${L(UI.next)} &rarr;</a>` : `<a class="btn main" href="#${TEST}" data-go="${TEST}">${L(UI.toTest)} &rarr;</a>`}
    </div>`;
}

function all() {
  $('srcall').innerHTML = `<div><h3>${esc(L(UI.allT))}: Repo</h3><ul><li>${link(S.repo)}</li><li>${link(S.readme)}</li></ul></div>` +
    MODULES.map((m, i) => `<div><h3>${i + 1}. ${esc(L(m.short))}</h3><ul>${modSrc(m).map(x => `<li>${link(x)}</li>`).join('')}</ul></div>`).join('');
}

function render(scroll) {
  head(); prog(); map(); mod(); all();
  if (scroll) {
    $('main').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    $('mod-h').focus({ preventScroll: true });
  }
}

const announce = msg => { $('live').textContent = ''; setTimeout(() => { $('live').textContent = msg; }, 50); };

document.addEventListener('click', e => {
  if (e.target.closest('#skip')) { e.preventDefault(); $('main').scrollIntoView(); $('mod-h').focus({ preventScroll: true }); return; }
  const a = e.target.closest('a[data-go]');
  if (a) { if (location.hash.slice(1) === a.dataset.go) { e.preventDefault(); render(true); } return; }
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.l) { st.lang = b.dataset.l; save(); render(false); return; }
  if (b.dataset.q) {
    const k = b.dataset.q;
    if (st.ans[k] === undefined) {
      st.ans[k] = +b.dataset.o; save(); mod();
      const fb = document.querySelector(`[data-q="${k}"]`)?.closest('.q')?.querySelector('.why');
      if (fb) announce(fb.textContent);
      document.querySelector(`[data-q="${k}"][data-o="${b.dataset.o}"]`)?.focus();
    }
    return;
  }
  if (b.dataset.reset) {
    const p = b.dataset.reset + ':';
    for (const k of Object.keys(st.ans)) if (k.startsWith(p)) delete st.ans[k];
    save(); mod(); document.querySelector('.quiz h3')?.setAttribute('tabindex', '-1'); document.querySelector('.quiz h3')?.focus();
    return;
  }
  if (b.id === 'mark') { const id = cur(); st.done[id] = !st.done[id]; save(); prog(); map(); mod(); $('mark').focus(); return; }
  if (b.id === 'copy') {
    const txt = $('code').textContent;
    Promise.resolve().then(() => navigator.clipboard.writeText(txt)).then(() => { b.textContent = L(UI.copied); announce(L(UI.copied)); setTimeout(() => b.textContent = L(UI.copy), 1500); }).catch(() => {});
  }
});
addEventListener('hashchange', () => render(true));
addEventListener('claude:export', e => e.detail.setRows('#srcall', MODULES.flatMap((m, i) => modSrc(m).map(([l, u]) => ({ Module: (i + 1) + '. ' + L(m.short), Source: l, URL: docUrl(u) })))));

const start = d => {
  if (d && d.lang) Object.assign(st, d);
  const h = location.hash.slice(1);
  render(ids.includes(h) || h === TEST);
};
if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
}
