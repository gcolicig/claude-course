/* Course content. Source material: https://github.com/shanraisshan/claude-code-best-practice (MIT, Shayan Rais).
   Snapshot: commit 33d3e28, 2026-12-19. Each point cites the original source it is based on. */
const R = 'https://github.com/shanraisshan/claude-code-best-practice/blob/main/';
const D = 'https://code.claude.com/docs/en/';
const X = 'https://x.com/';
const t = (en, de) => ({ en, de });
const s = (label, url) => [label, url];

/* reusable sources */
const S = {
  repo: s('claude-code-best-practice', 'https://github.com/shanraisshan/claude-code-best-practice'),
  readme: s('Repo README: Tips and Tricks', R + 'README.md#-tips-and-tricks-84'),
  day0: s('Repo: Tutorial Day 0', R + 'tutorial/day0/README.md'),
  day1: s('Repo: Tutorial Day 1', R + 'tutorial/day1/README.md'),
  memory: s('Repo: Claude Memory', R + 'best-practice/claude-memory.md'),
  subagents: s('Repo: Sub-agents Best Practice', R + 'best-practice/claude-subagents.md'),
  skills: s('Repo: Skills Best Practice', R + 'best-practice/claude-skills.md'),
  commands: s('Repo: Commands Best Practice', R + 'best-practice/claude-commands.md'),
  settings: s('Repo: Settings Best Practice', R + 'best-practice/claude-settings.md'),
  mcp: s('Repo: MCP Servers Best Practice', R + 'best-practice/claude-mcp.md'),
  orch: s('Repo: Orchestration Workflow', R + 'orchestration-workflow/orchestration-workflow.md'),
  rpi: s('Repo: RPI Workflow', R + 'development-workflows/rpi/rpi-workflow.md'),
  cross: s('Repo: Cross-Model Workflow', R + 'development-workflows/cross-model-workflow/cross-model-workflow.md'),
  thariqSess: s('Thariq: Session Management and 1M Context', R + 'tips/claude-thariq-tips-16-apr-26.md'),
  thariqSkills: s('Thariq: How we use Skills', X + 'trq212/status/2033949937936085378'),
  boris6: s('Boris: 6 Tips for Opus 4.7', R + 'tips/claude-boris-6-tips-16-apr-26.md'),
  boris13: s('Boris: 13 Tips', X + 'bcherny/status/2007179832300581177'),
  boris10: s('Boris: 10 Tips from the team', X + 'bcherny/status/2017742741636321619'),
  borisPR: s('Boris: Squash merging and PR size', R + 'tips/claude-boris-2-tips-25-mar-26.md'),
  dexVideo: s('Dex (MLOps Community) video', 'https://youtu.be/YwZR6tc7qYg?t=1541'),
  docsMemory: s('Docs: Memory', D + 'memory'),
  docsSub: s('Docs: Subagents', D + 'sub-agents'),
  docsSkills: s('Docs: Skills', D + 'skills'),
  docsHooks: s('Docs: Hooks', D + 'hooks'),
  docsPerm: s('Docs: Permissions', D + 'permissions'),
  docsMcp: s('Docs: MCP', D + 'mcp'),
  docsSetup: s('Docs: Setup', D + 'setup'),
  changelog: s('Claude Code CHANGELOG', 'https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md')
};

const MODULES = [
/* ---------------------------------------------------------------- 1 */
{
  id: 'setup',
  short: t('Setup', 'Setup'),
  title: t('Install, log in, stay current', 'Installieren, anmelden, aktuell bleiben'),
  lead: t('Before any workflow: a working installation, a login method that fits your situation, and a daily habit of updating.',
          'Vor jedem Workflow: eine funktionierende Installation, eine passende Anmeldemethode und die tägliche Gewohnheit, zu aktualisieren.'),
  points: [
    { h: t('Install and verify', 'Installieren und prüfen'),
      p: t('Follow the guide for your OS (Windows, Linux, macOS), then check both <code>node --version</code> (v18 or higher per the tutorial) and <code>claude --version</code>.',
           'Folge der Anleitung für dein Betriebssystem (Windows, Linux, macOS) und prüfe danach <code>node --version</code> (laut Tutorial v18 oder höher) und <code>claude --version</code>.'),
      src: [S.day0, S.docsSetup] },
    { h: t('Pick a login method', 'Anmeldemethode wählen'),
      p: t('On first launch of <code>claude</code> you choose: a <b>Claude.ai account</b> (Pro or Max subscription, browser sign-in), or an <b>Anthropic API key</b>, either via a team invite (key generated on the dashboard) or by pasting a key that starts with <code>sk-ant-</code>. The key is stored permanently.',
           'Beim ersten Start von <code>claude</code> wählst du: ein <b>Claude.ai-Konto</b> (Pro- oder Max-Abo, Anmeldung im Browser) oder einen <b>Anthropic API Key</b>, entweder per Team-Einladung (Key wird im Dashboard erzeugt) oder indem du einen Key einfügst, der mit <code>sk-ant-</code> beginnt. Der Key wird dauerhaft gespeichert.'),
      src: [S.day0] },
    { h: t('Diagnose with /doctor', 'Diagnose mit /doctor'),
      p: t('<code>/doctor</code> checks installation, authentication and configuration. Use it first when something behaves oddly.',
           '<code>/doctor</code> prüft Installation, Authentifizierung und Konfiguration. Setze es als Erstes ein, wenn sich etwas seltsam verhält.'),
      src: [S.readme, s('Docs: CLI reference', D + 'cli-reference')] },
    { h: t('Update daily, read the changelog', 'Täglich aktualisieren, Changelog lesen'),
      p: t('Claude Code ships very frequently. The repo recommends updating every day and starting the day by reading the changelog, so new features (and changed defaults) do not pass you by.',
           'Claude Code erscheint sehr häufig in neuen Versionen. Das Repo empfiehlt, täglich zu aktualisieren und den Tag mit dem Changelog zu beginnen, damit dir neue Funktionen (und geänderte Standards) nicht entgehen.'),
      src: [S.readme, S.changelog] },
    { h: t('Learn features interactively', 'Funktionen interaktiv lernen'),
      p: t('<code>/powerup</code> offers short interactive lessons with animated demos of Claude Code features.',
           '<code>/powerup</code> bietet kurze interaktive Lektionen mit animierten Demos zu Funktionen von Claude Code.'),
      src: [s('Repo: Power-ups', R + 'best-practice/claude-power-ups.md')] }
  ],
  code: { cap: t('Terminal', 'Terminal'), text: `node --version     # v18.x or higher
claude --version   # installed Claude Code version
claude             # first launch: choose login method
/doctor            # inside a session: health check` },
  exercise: t('Install Claude Code, run <code>/doctor</code> and note which login method you use. Then bookmark the changelog.',
              'Installiere Claude Code, führe <code>/doctor</code> aus und notiere, welche Anmeldemethode du nutzt. Setze danach ein Lesezeichen auf den Changelog.'),
  quiz: [
    { q: t('A colleague sends you a key starting with sk-ant-. Which login option do you choose?', 'Ein Kollege schickt dir einen Key, der mit sk-ant- beginnt. Welche Anmeldeoption wählst du?'),
      a: [t('Claude.ai account', 'Claude.ai-Konto'), t('Anthropic API Key', 'Anthropic API Key'), t('/doctor', '/doctor')], c: 1,
      why: t('A pasted sk-ant- key is login method 2b in the Day 0 tutorial.', 'Ein eingefügter sk-ant-Key ist Methode 2b im Day-0-Tutorial.') },
    { q: t('Which command diagnoses installation and authentication problems?', 'Welcher Befehl diagnostiziert Installations- und Anmeldeprobleme?'),
      a: [t('/doctor', '/doctor'), t('/compact', '/compact'), t('/powerup', '/powerup')], c: 0,
      why: t('/doctor is the health check for installation, auth and configuration.', '/doctor ist der Gesundheitscheck für Installation, Anmeldung und Konfiguration.') }
  ]
},
/* ---------------------------------------------------------------- 2 */
{
  id: 'levels',
  short: t('Prompt, agent, skill', 'Prompt, Agent, Skill'),
  title: t('Three levels: prompting, agents, skills', 'Drei Stufen: Prompting, Agents, Skills'),
  lead: t('Each level gives you more control over how Claude does its work. The tutorial compares it to hiring someone.',
          'Jede Stufe gibt dir mehr Kontrolle darüber, wie Claude arbeitet. Das Tutorial vergleicht es mit dem Einstellen einer Person.'),
  points: [
    { h: t('Level 1: prompting', 'Stufe 1: Prompting'),
      p: t('Like asking a stranger for directions: you get an answer, but not how it was found. Great for questions about your codebase, rewriting, brainstorming and explanations. The limit: no guarantee the same method or source is used twice.',
           'Wie einen Fremden nach dem Weg fragen: Du bekommst eine Antwort, weisst aber nicht, wie sie zustande kam. Ideal für Fragen zur Codebasis, Umformulieren, Brainstorming und Erklärungen. Die Grenze: Es gibt keine Garantie, dass zweimal dieselbe Methode oder Quelle verwendet wird.'),
      src: [S.day1] },
    { h: t('Level 2: agents give predictability', 'Stufe 2: Agents bringen Vorhersehbarkeit'),
      p: t('An agent is Claude in a defined role with a job description. The repo\'s <code>weather-agent</code> always uses the Open-Meteo API for Dubai and returns temperature plus unit. The gain is consistency, not extra intelligence.',
           'Ein Agent ist Claude in einer definierten Rolle mit Stellenbeschrieb. Der <code>weather-agent</code> des Repos nutzt immer die Open-Meteo-API für Dubai und liefert Temperatur plus Einheit. Der Gewinn ist Konsistenz, nicht zusätzliche Intelligenz.'),
      src: [S.day1, s('Repo: weather-agent.md', R + '.claude/agents/weather-agent.md')] },
    { h: t('Level 3: skills are the training manual', 'Stufe 3: Skills sind das Schulungshandbuch'),
      p: t('A skill is a specific capability an agent (or Claude itself) can use, like a training module for a new employee. The role says what to do, the skill says how. Example: <code>weather-agent</code> uses the skill <code>weather-fetcher</code>.',
           'Ein Skill ist eine bestimmte Fähigkeit, die ein Agent (oder Claude selbst) nutzen kann, wie ein Schulungsmodul für neue Mitarbeitende. Die Rolle sagt was, der Skill sagt wie. Beispiel: <code>weather-agent</code> nutzt den Skill <code>weather-fetcher</code>.'),
      src: [S.day1, s('Repo: weather-fetcher SKILL.md', R + '.claude/skills/weather-fetcher/SKILL.md')] },
    { h: t('Where each lives', 'Wo was liegt'),
      p: t('Subagents: <code>.claude/agents/&lt;name&gt;.md</code>. Commands: <code>.claude/commands/&lt;name&gt;.md</code>. Skills: <code>.claude/skills/&lt;name&gt;/SKILL.md</code>. All are plain Markdown with YAML frontmatter and can be committed to git.',
           'Subagents: <code>.claude/agents/&lt;name&gt;.md</code>. Commands: <code>.claude/commands/&lt;name&gt;.md</code>. Skills: <code>.claude/skills/&lt;name&gt;/SKILL.md</code>. Alles ist reines Markdown mit YAML-Frontmatter und kann ins Git eingecheckt werden.'),
      src: [s('Repo README: Concepts', R + 'README.md#-concepts'), S.docsSub, S.docsSkills] }
  ],
  table: {
    head: [t('', ''), t('Prompting', 'Prompting'), t('Agent', 'Agent')],
    rows: [
      [t('Source', 'Quelle'), t('Could be anywhere', 'Irgendwoher'), t('Always Open-Meteo API', 'Immer Open-Meteo-API')],
      [t('Location', 'Ort'), t('Whatever Claude picks', 'Was Claude wählt'), t('Always Dubai', 'Immer Dubai')],
      [t('Format', 'Format'), t('Random paragraph', 'Beliebiger Absatz'), t('Temperature + unit', 'Temperatur + Einheit')],
      [t('Consistency', 'Konsistenz'), t('Different every time', 'Jedes Mal anders'), t('Same method every time', 'Immer dieselbe Methode')]
    ],
    src: S.day1
  },
  exercise: t('Ask Claude "what is the weather in Zurich?" three times in fresh sessions. Note whether the source and format change. Then write down what a job description for a <code>zurich-weather-agent</code> would need to fix.',
              'Frage Claude dreimal in neuen Sessions "Wie ist das Wetter in Zürich?". Notiere, ob Quelle und Format wechseln. Schreibe dann auf, was ein Stellenbeschrieb für einen <code>zurich-weather-agent</code> festlegen müsste.'),
  quiz: [
    { q: t('What is the main benefit of an agent over a plain prompt, according to the tutorial?', 'Was ist laut Tutorial der Hauptvorteil eines Agents gegenüber einem einfachen Prompt?'),
      a: [t('It is smarter', 'Er ist klüger'), t('It is consistent', 'Er ist konsistent'), t('It is cheaper', 'Er ist günstiger')], c: 1,
      why: t('"Not that agents are smarter, but that they\'re consistent."', '"Nicht, dass Agents klüger sind, sondern dass sie konsistent sind."') },
    { q: t('Where does a skill named deploy live?', 'Wo liegt ein Skill namens deploy?'),
      a: [t('.claude/skills/deploy/SKILL.md', '.claude/skills/deploy/SKILL.md'), t('.claude/agents/deploy.md', '.claude/agents/deploy.md'), t('CLAUDE.md', 'CLAUDE.md')], c: 0,
      why: t('Skills are folders with a SKILL.md inside.', 'Skills sind Ordner mit einer SKILL.md darin.') }
  ]
},
/* ---------------------------------------------------------------- 3 */
{
  id: 'planning',
  short: t('Plan and prompt', 'Planen und prompten'),
  title: t('Plan first, then let Claude work', 'Erst planen, dann Claude arbeiten lassen'),
  lead: t('Most quality problems start before the first line of code. These practices come from Boris Cherny (creator of Claude Code), Thariq (Anthropic), Dex Horthy and Matt Pocock.',
          'Die meisten Qualitätsprobleme beginnen vor der ersten Codezeile. Diese Praktiken stammen von Boris Cherny (Entwickler von Claude Code), Thariq (Anthropic), Dex Horthy und Matt Pocock.'),
  points: [
    { h: t('Always start in plan mode', 'Immer im Plan Mode beginnen'),
      p: t('Let Claude explore and propose before it edits. <code>Shift+Tab</code> cycles through the permission modes, including Plan.',
           'Lass Claude zuerst erkunden und vorschlagen, bevor es editiert. <code>Shift+Tab</code> wechselt durch die Permission-Modi, darunter Plan.'),
      src: [s('Boris on X', X + 'bcherny/status/2007179845336527000'), s('Docs: Common workflows', D + 'common-workflows')] },
    { h: t('Let Claude interview you', 'Lass dich von Claude interviewen'),
      p: t('Start with a minimal spec, ask Claude to interview you with the AskUserQuestion tool, then execute the finished spec in a new session.',
           'Beginne mit einer minimalen Spezifikation, lass Claude dich mit dem AskUserQuestion-Tool interviewen und setze die fertige Spezifikation dann in einer neuen Session um.'),
      src: [s('Thariq on X', X + 'trq212/status/2005315275026260309')] },
    { h: t('Phase-gated plans with tests', 'Phasenplan mit Tests als Gates'),
      p: t('Make the plan phase-wise, with tests (unit, automation, integration) as the gate for each phase.',
           'Gliedere den Plan in Phasen, mit Tests (Unit, Automation, Integration) als Gate für jede Phase.'),
      src: [s('Repo: Dex video notes', R + 'videos/claude-dex-mlops-community-24-mar-26.md'), s('Video', 'https://youtu.be/YwZR6tc7qYg?t=1032')] },
    { h: t('Vertical slices, not horizontal layers', 'Vertikale Schnitte statt horizontaler Schichten'),
      p: t('AI defaults to DB phase, then API, then frontend, which delays end-to-end feedback. Break PRDs into tracer bullets that cross all layers (an idea from The Pragmatic Programmer).',
           'KI plant standardmässig erst die DB, dann die API, dann das Frontend, was End-to-End-Feedback verzögert. Zerlege PRDs in Tracer Bullets, die alle Schichten durchqueren (eine Idee aus The Pragmatic Programmer).'),
      src: [s('Repo: Matt Pocock video notes', R + 'videos/claude-matt-pocock-24-apr-26.md'), s('Video', 'https://youtu.be/-QFHIoCo-Ko')] },
    { h: t('Get the plan reviewed', 'Plan prüfen lassen'),
      p: t('Spin up a second Claude to review the plan as a staff engineer, or use a different model for the review (cross-model).',
           'Starte eine zweite Claude-Instanz, die den Plan als Staff Engineer prüft, oder nutze ein anderes Modell für das Review (Cross-Model).'),
      src: [s('Boris on X', X + 'bcherny/status/2017742745365057733'), S.cross] },
    { h: t('Prompting: challenge, scrap, trust', 'Prompting: herausfordern, verwerfen, vertrauen'),
      p: t('"Grill me on these changes and don\'t make a PR until I pass your test." After a mediocre fix: "knowing everything you know now, scrap this and implement the elegant solution." For most bugs: paste the bug, say "fix", and don\'t micromanage.',
           '"Grill me on these changes and don\'t make a PR until I pass your test." Nach einem mittelmässigen Fix: "knowing everything you know now, scrap this and implement the elegant solution." Bei den meisten Bugs: Bug einfügen, "fix" sagen, nicht mikromanagen.'),
      src: [s('Boris on X (1)', X + 'bcherny/status/2017742752566632544'), s('Boris on X (2)', X + 'bcherny/status/2017742750473720121')] },
    { h: t('Prototype beats PRD', 'Prototyp schlägt PRD'),
      p: t('Building is cheap now: try 20 to 30 versions instead of writing long specs.',
           'Bauen ist heute günstig: Probiere 20 bis 30 Versionen, statt lange Spezifikationen zu schreiben.'),
      src: [s('Boris video (YC)', 'https://youtu.be/julbw1JuAz0?t=3630')] }
  ],
  code: { cap: t('Example prompts (quoted from the sources)', 'Beispiel-Prompts (Zitate aus den Quellen)'), text: `grill me on these changes and don't make a PR until I pass your test.

knowing everything you know now, scrap this and implement the elegant solution

prove to me this works` },
  exercise: t('Pick a small feature. Write a three-line spec, ask Claude to interview you with AskUserQuestion, then open a new session and implement the resulting spec as one vertical slice.',
              'Wähle ein kleines Feature. Schreibe eine dreizeilige Spezifikation, lass Claude dich mit AskUserQuestion interviewen, öffne dann eine neue Session und setze die entstandene Spezifikation als einen vertikalen Schnitt um.'),
  quiz: [
    { q: t('Why prefer vertical slices?', 'Warum vertikale Schnitte bevorzugen?'),
      a: [t('They use fewer tokens', 'Sie brauchen weniger Tokens'), t('They give end-to-end feedback early', 'Sie liefern früh End-to-End-Feedback'), t('They avoid tests', 'Sie vermeiden Tests')], c: 1,
      why: t('Horizontal phasing delays end-to-end feedback until the last phase.', 'Horizontale Phasen verzögern End-to-End-Feedback bis zur letzten Phase.') },
    { q: t('After Claude interviews you and the spec is done, what next?', 'Was folgt, nachdem Claude dich interviewt hat und die Spezifikation steht?'),
      a: [t('Continue in the same session', 'In derselben Session weiterarbeiten'), t('Execute the spec in a new session', 'Die Spezifikation in einer neuen Session umsetzen'), t('Run /doctor', '/doctor ausführen')], c: 1,
      why: t('Thariq: make a new session to execute the spec, with a clean context.', 'Thariq: eine neue Session für die Umsetzung, mit sauberem Kontext.') }
  ]
},
/* ---------------------------------------------------------------- 4 */
{
  id: 'context',
  short: t('Context and sessions', 'Kontext und Sessions'),
  title: t('Manage context like a scarce resource', 'Kontext wie eine knappe Ressource behandeln'),
  lead: t('Output quality drops as the context window fills. Knowing when to compact, clear, rewind or delegate is one of the highest-leverage skills.',
          'Die Qualität sinkt, je voller das Kontextfenster ist. Zu wissen, wann man kompaktiert, leert, zurückspult oder delegiert, ist eine der wirkungsvollsten Fähigkeiten.'),
  points: [
    { h: t('The dumb zone starts around 40 %', 'Die Dumb Zone beginnt bei rund 40 %'),
      p: t('Dex: newcomers should aim to stay under 40 % context and think about wrapping up at 60 %; experienced users keep it below 30 % and go to 60 % only for simple tasks. Check usage with <code>/context</code>.',
           'Dex: Einsteiger sollten unter 40 % Kontext bleiben und ab 60 % ans Abschliessen denken; Erfahrene halten ihn unter 30 % und gehen nur bei einfachen Aufgaben bis 60 %. Auslastung prüfen mit <code>/context</code>.'),
      src: [S.dexVideo, s('Repo: Dex video notes', R + 'videos/claude-dex-mlops-community-24-mar-26.md')] },
    { h: t('Context rot on the 1M model', 'Context Rot beim 1M-Modell'),
      p: t('Thariq: on the 1M-token model, context rot kicks in around 300k to 400k tokens. Do not let intelligence-sensitive sessions drift past that.',
           'Thariq: Beim 1M-Token-Modell setzt Context Rot bei etwa 300k bis 400k Tokens ein. Lass anspruchsvolle Sessions nicht darüber hinauslaufen.'),
      src: [S.thariqSess] },
    { h: t('Rewind beats correcting', 'Zurückspulen schlägt Korrigieren'),
      p: t('Double-Esc or <code>/rewind</code> back to before a failed attempt and re-prompt with what you learned, instead of piling corrections on top. Before rewinding, ask Claude to "summarize from here" as a handoff note.',
           'Mit doppeltem Esc oder <code>/rewind</code> vor den gescheiterten Versuch zurückspringen und mit dem Gelernten neu prompten, statt Korrekturen aufzutürmen. Vor dem Zurückspulen Claude bitten, "summarize from here" als Übergabenotiz zu schreiben.'),
      src: [S.thariqSess, s('Docs: Checkpointing', D + 'checkpointing')] },
    { h: t('/compact with a hint, or /clear with a brief', '/compact mit Hinweis oder /clear mit Briefing'),
      p: t('Compact is lossy but keeps momentum; <code>/clear</code> plus a brief is more work but you control exactly what carries forward. Manual compact with a hint beats autocompact, which fires when the model is at its least intelligent.',
           'Compact ist verlustbehaftet, hält aber den Schwung; <code>/clear</code> plus Briefing ist mehr Arbeit, dafür bestimmst du genau, was mitkommt. Manuelles Compact mit Hinweis schlägt Autocompact, das ausgerechnet dann auslöst, wenn das Modell am schwächsten ist.'),
      src: [S.thariqSess, s('Docs: Interactive mode', D + 'interactive-mode')] },
    { h: t('Every turn is a branching point', 'Jeder Turn ist eine Weggabelung'),
      p: t('After each turn choose: continue, rewind, clear, compact or hand off to a subagent. New task means new session; related follow-ups (docs for what you just built) can reuse context.',
           'Nach jedem Turn wählen: weitermachen, zurückspulen, leeren, kompaktieren oder an einen Subagent abgeben. Neue Aufgabe heisst neue Session; verwandte Folgeaufgaben (Doku zum eben Gebauten) dürfen den Kontext weiter nutzen.'),
      src: [S.thariqSess] },
    { h: t('Subagents as context firewall', 'Subagents als Kontext-Firewall'),
      p: t('Ask: "will I need this tool output again, or just the conclusion?" Twenty file reads and three dead ends stay in the child\'s context; only the report returns.',
           'Frage dich: "Brauche ich diese Tool-Ausgabe nochmals oder nur das Ergebnis?" Zwanzig Dateilesungen und drei Sackgassen bleiben im Kontext des Subagents; nur der Bericht kommt zurück.'),
      src: [S.thariqSess] },
    { h: t('Name and resume sessions', 'Sessions benennen und fortsetzen'),
      p: t('<code>/rename</code> important sessions and <code>/resume</code> them later, especially when several Claudes run in parallel.',
           'Wichtige Sessions mit <code>/rename</code> benennen und später mit <code>/resume</code> fortsetzen, besonders wenn mehrere Claudes parallel laufen.'),
      src: [s('Cat Wu (Every podcast)', 'https://every.to/podcast/how-to-use-claude-code-like-the-people-who-built-it'), s('Docs: Sessions', D + 'sessions')] }
  ],
  code: { cap: t('Session commands', 'Session-Befehle'), text: `/context                                   # how full is the window?
/compact focus on the auth refactor, drop the test debugging
/clear                                     # fresh start, then paste a brief
/rewind                                    # or press Esc twice
/rename TODO - refactor task
/resume` },
  exercise: t('In your next real session, run <code>/context</code> every few turns. When you pass 40 %, try <code>/compact</code> with a focus hint and compare the next answer with what you expected.',
              'Führe in deiner nächsten echten Session alle paar Turns <code>/context</code> aus. Sobald du 40 % überschreitest, probiere <code>/compact</code> mit einem Fokus-Hinweis und vergleiche die nächste Antwort mit deiner Erwartung.'),
  quiz: [
    { q: t('A fix attempt went wrong. What does the source recommend?', 'Ein Fix-Versuch ging schief. Was empfiehlt die Quelle?'),
      a: [t('Add corrections in the same thread', 'Korrekturen im selben Verlauf ergänzen'), t('Rewind and re-prompt with what you learned', 'Zurückspulen und mit dem Gelernten neu prompten'), t('Wait for autocompact', 'Auf Autocompact warten')], c: 1,
      why: t('Failed attempts plus corrections pollute the context.', 'Gescheiterte Versuche plus Korrekturen verschmutzen den Kontext.') },
    { q: t('Why is a manual /compact with a hint better than autocompact?', 'Warum ist ein manuelles /compact mit Hinweis besser als Autocompact?'),
      a: [t('Autocompact fires when the model is at its least intelligent', 'Autocompact löst aus, wenn das Modell am schwächsten ist'), t('Autocompact deletes files', 'Autocompact löscht Dateien'), t('It is free', 'Es ist gratis')], c: 0,
      why: t('Context rot is highest exactly when autocompact triggers.', 'Context Rot ist genau dann am stärksten, wenn Autocompact auslöst.') }
  ]
},
/* ---------------------------------------------------------------- 5 */
{
  id: 'memory',
  short: t('CLAUDE.md and rules', 'CLAUDE.md und Rules'),
  title: t('CLAUDE.md, rules and how memory loads', 'CLAUDE.md, Rules und wie Memory geladen wird'),
  lead: t('A well-structured CLAUDE.md is called the single most impactful way to improve Claude Code\'s output for a project. Keep it short and know how it loads.',
          'Eine gut strukturierte CLAUDE.md gilt als der wirkungsvollste Hebel, um die Ergebnisse von Claude Code in einem Projekt zu verbessern. Halte sie kurz und verstehe, wie sie geladen wird.'),
  points: [
    { h: t('Under 200 lines per file', 'Unter 200 Zeilen pro Datei'),
      p: t('The docs target under 200 lines per CLAUDE.md; HumanLayer keeps theirs at about 60. Even then compliance is not 100 % guaranteed.',
           'Die Doku empfiehlt unter 200 Zeilen pro CLAUDE.md; HumanLayer hält seine bei etwa 60. Auch dann ist die Befolgung nicht zu 100 % garantiert.'),
      src: [s('Docs: write effective instructions', D + 'memory#write-effective-instructions'), s('HumanLayer: Writing a good CLAUDE.md', 'https://www.humanlayer.dev/blog/writing-a-good-claude-md'), s('Boris on X', X + 'bcherny/status/2007179840848597422')] },
    { h: t('Ancestors load at startup, descendants lazily', 'Vorfahren laden beim Start, Nachfahren bei Bedarf'),
      p: t('Claude walks <b>up</b> from the working directory and loads every CLAUDE.md immediately. CLAUDE.md files <b>below</b> load only when Claude reads files there. Siblings never load. <code>~/.claude/CLAUDE.md</code> applies to all sessions.',
           'Claude geht vom Arbeitsverzeichnis <b>aufwärts</b> und lädt jede CLAUDE.md sofort. CLAUDE.md-Dateien <b>darunter</b> laden erst, wenn Claude dort Dateien liest. Geschwister laden nie. <code>~/.claude/CLAUDE.md</code> gilt für alle Sessions.'),
      src: [S.memory, s('Docs: how Claude looks up memories', D + 'memory#how-claude-looks-up-memories'), s('Boris on X', X + 'bcherny/status/2016339448863355206')] },
    { h: t('Personal notes in CLAUDE.local.md', 'Persönliches in CLAUDE.local.md'),
      p: t('Shared conventions go into the root CLAUDE.md, component specifics into component CLAUDE.md files, and personal preferences into a git-ignored <code>CLAUDE.local.md</code>.',
           'Gemeinsame Konventionen gehören in die Root-CLAUDE.md, Komponenten-Spezifisches in deren CLAUDE.md und persönliche Vorlieben in eine von Git ignorierte <code>CLAUDE.local.md</code>.'),
      src: [S.memory] },
    { h: t('.claude/rules/ with path globs', '.claude/rules/ mit Pfad-Globs'),
      p: t('Rules in <code>.claude/rules/*.md</code> auto-load like CLAUDE.md. Add <code>paths:</code> frontmatter to load a rule only when Claude touches matching files.',
           'Rules in <code>.claude/rules/*.md</code> laden automatisch wie CLAUDE.md. Mit <code>paths:</code> im Frontmatter wird eine Rule nur geladen, wenn Claude passende Dateien bearbeitet.'),
      src: [s('Docs: organize rules', D + 'memory#organize-rules-with-claude/rules/')] },
    { h: t('The "run the tests" check', 'Der "run the tests"-Test'),
      p: t('Any developer should be able to launch Claude, say "run the tests" and have it work first try. If not, your CLAUDE.md is missing setup, build or test commands.',
           'Alle im Team sollten Claude starten, "run the tests" sagen können, und es klappt beim ersten Mal. Falls nicht, fehlen in deiner CLAUDE.md Setup-, Build- oder Testbefehle.'),
      src: [s('Dex on X', X + 'dexhorthy/status/2034713765401551053')] },
    { h: t('Deterministic things belong in settings.json', 'Deterministisches gehört in settings.json'),
      p: t('Do not write "NEVER add Co-Authored-By" into CLAUDE.md when <code>attribution.commit: ""</code> in settings enforces it reliably. Instructions are advice; settings are enforced by the harness.',
           'Schreib nicht "NEVER add Co-Authored-By" in die CLAUDE.md, wenn <code>attribution.commit: ""</code> in den Settings es zuverlässig durchsetzt. Anweisungen sind Ratschläge, Settings erzwingt der Harness.'),
      src: [s('davila7 on X', X + 'dani_avila7/status/2036182734310195550'), S.settings] },
    { h: t('Keep the codebase clean', 'Codebasis sauber halten'),
      p: t('Finish migrations. Half-migrated frameworks confuse models, which may pick the wrong pattern.',
           'Migrationen abschliessen. Halb migrierte Frameworks verwirren Modelle, die dann womöglich das falsche Muster wählen.'),
      src: [s('Boris video (YC)', 'https://youtu.be/julbw1JuAz0?t=1112')] }
  ],
  code: { cap: t('Monorepo layout (from the source)', 'Monorepo-Struktur (aus der Quelle)'), text: `/mymonorepo/
├── CLAUDE.md          # root: shared conventions
├── frontend/
│   └── CLAUDE.md      # loads when Claude reads frontend/ files
├── backend/
│   └── CLAUDE.md
└── api/
    └── CLAUDE.md

cd /mymonorepo/frontend && claude
# loaded: /mymonorepo/CLAUDE.md (ancestor) + frontend/CLAUDE.md
# not loaded: backend/, api/ (siblings)` },
  exercise: t('Count the lines of your CLAUDE.md. Move anything component-specific into a subfolder CLAUDE.md or a path-scoped rule, then test: fresh session, "run the tests".',
              'Zähle die Zeilen deiner CLAUDE.md. Verschiebe Komponenten-Spezifisches in eine CLAUDE.md im Unterordner oder eine Rule mit Pfad-Glob und teste dann: neue Session, "run the tests".'),
  quiz: [
    { q: t('You start Claude in /repo/frontend. Is /repo/backend/CLAUDE.md loaded?', 'Du startest Claude in /repo/frontend. Wird /repo/backend/CLAUDE.md geladen?'),
      a: [t('Yes, at startup', 'Ja, beim Start'), t('No, siblings never load', 'Nein, Geschwister laden nie'), t('Only after /compact', 'Erst nach /compact')], c: 1,
      why: t('backend/ is a sibling branch of the tree, so it is not loaded.', 'backend/ ist ein Geschwisterzweig, also wird die Datei nicht geladen.') },
    { q: t('Where should "never add Co-Authored-By" be enforced?', 'Wo sollte "nie Co-Authored-By hinzufügen" durchgesetzt werden?'),
      a: [t('CLAUDE.md', 'CLAUDE.md'), t('settings.json attribution', 'attribution in settings.json'), t('A skill', 'In einem Skill')], c: 1,
      why: t('Settings are deterministic; CLAUDE.md is guidance.', 'Settings sind deterministisch, CLAUDE.md ist eine Empfehlung.') }
  ]
},
/* ---------------------------------------------------------------- 6 */
{
  id: 'agents',
  short: t('Subagents', 'Subagents'),
  title: t('Subagents: separate context, focused roles', 'Subagents: eigener Kontext, klare Rollen'),
  lead: t('A subagent runs in its own context window with its own tools, model and instructions. Use them to throw compute at a problem and keep your main context clean.',
          'Ein Subagent läuft in einem eigenen Kontextfenster mit eigenen Tools, Modell und Anweisungen. Nutze sie, um mehr Rechenleistung auf ein Problem zu werfen und den Hauptkontext sauber zu halten.'),
  points: [
    { h: t('Key frontmatter fields', 'Wichtige Frontmatter-Felder'),
      p: t('Required: <code>name</code>, <code>description</code> (when to invoke; "PROACTIVELY" encourages auto-use). Useful: <code>tools</code> / <code>disallowedTools</code>, <code>model</code> (sonnet, opus, haiku, inherit), <code>skills</code> (preloaded in full), <code>memory</code> (user, project, local), <code>isolation: "worktree"</code>, <code>maxTurns</code>, <code>permissionMode</code>, <code>effort</code>, <code>color</code>. The source lists 16 fields.',
           'Pflicht: <code>name</code>, <code>description</code> (wann aufrufen; "PROACTIVELY" fördert automatische Nutzung). Nützlich: <code>tools</code> / <code>disallowedTools</code>, <code>model</code> (sonnet, opus, haiku, inherit), <code>skills</code> (vollständig vorgeladen), <code>memory</code> (user, project, local), <code>isolation: "worktree"</code>, <code>maxTurns</code>, <code>permissionMode</code>, <code>effort</code>, <code>color</code>. Die Quelle listet 16 Felder.'),
      src: [S.subagents, S.docsSub] },
    { h: t('Built-in agent types', 'Eingebaute Agent-Typen'),
      p: t('<code>general-purpose</code> (all tools, default), <code>Explore</code> (read-only, fast search), <code>Plan</code> (read-only pre-planning), <code>statusline-setup</code>, <code>claude-code-guide</code> (answers questions about Claude Code).',
           '<code>general-purpose</code> (alle Tools, Standard), <code>Explore</code> (nur lesen, schnelle Suche), <code>Plan</code> (nur lesen, Vorplanung), <code>statusline-setup</code>, <code>claude-code-guide</code> (beantwortet Fragen zu Claude Code).'),
      src: [S.subagents] },
    { h: t('Feature-specific beats generic roles', 'Feature-spezifisch schlägt generische Rollen'),
      p: t('Prefer feature-specific subagents with skills (progressive disclosure) over generic "QA" or "backend engineer" agents.',
           'Bevorzuge feature-spezifische Subagents mit Skills (Progressive Disclosure) gegenüber generischen Agents wie "QA" oder "Backend Engineer".'),
      src: [s('Boris on X', X + 'bcherny/status/2007179850139000872')] },
    { h: t('Say "use subagents"', 'Sag "use subagents"'),
      p: t('Throw more compute at a problem and offload work so the main context stays focused.',
           'So wirfst du mehr Rechenleistung auf ein Problem und lagerst Arbeit aus, damit der Hauptkontext fokussiert bleibt.'),
      src: [s('Boris on X', X + 'bcherny/status/2017742755737555434')] },
    { h: t('Test-time compute', 'Test-Time Compute'),
      p: t('Separate context windows improve results: one agent can introduce bugs and another (same model) can find them.',
           'Getrennte Kontextfenster verbessern die Ergebnisse: Ein Agent kann Bugs einbauen, ein anderer (gleiches Modell) findet sie.'),
      src: [s('Boris on X', X + 'bcherny/status/2031151689219321886'), s('Repo: Code review and test-time compute', R + 'tips/claude-boris-2-tips-10-mar-26.md')] },
    { h: t('Parallel work with worktrees and agent teams', 'Parallel arbeiten mit Worktrees und Agent Teams'),
      p: t('Git worktrees (<code>--worktree</code>, <code>isolation: "worktree"</code>) and agent teams with tmux let several agents work in parallel without stepping on each other.',
           'Git-Worktrees (<code>--worktree</code>, <code>isolation: "worktree"</code>) und Agent Teams mit tmux lassen mehrere Agents parallel arbeiten, ohne sich in die Quere zu kommen.'),
      src: [s('Boris on X: worktrees', X + 'bcherny/status/2025007393290272904'), s('Docs: Agent teams', D + 'agent-teams'), s('Repo: Agent teams implementation', R + 'implementation/claude-agent-teams-implementation.md')] }
  ],
  code: { cap: t('.claude/agents/weather-agent.md (shortened from the repo)', '.claude/agents/weather-agent.md (gekürzt aus dem Repo)'), text: `---
name: weather-agent
description: Use this agent PROACTIVELY when you need to fetch weather data
  for Dubai, UAE. It invokes the weather-fetcher skill via the Skill tool.
allowedTools:
  - "Read"
  - "Skill"
model: sonnet
color: green
maxTurns: 5
permissionMode: acceptEdits
memory: project
skills:
  - weather-fetcher
---` },
  exercise: t('Create one feature-specific subagent in <code>.claude/agents/</code> with a narrow <code>tools</code> list and a description that says when to use it. Ask Claude to use it on a real task and check whether it fires.',
              'Lege in <code>.claude/agents/</code> einen feature-spezifischen Subagent mit enger <code>tools</code>-Liste und einer Beschreibung an, die sagt, wann er zu nutzen ist. Lass Claude ihn bei einer echten Aufgabe einsetzen und prüfe, ob er greift.'),
  quiz: [
    { q: t('What does the skills field in a subagent do?', 'Was bewirkt das Feld skills in einem Subagent?'),
      a: [t('Lists skills it may call later', 'Listet Skills, die er später aufrufen darf'), t('Preloads the full skill content at startup', 'Lädt den vollständigen Skill-Inhalt beim Start vor'), t('Disables skills', 'Deaktiviert Skills')], c: 1,
      why: t('"Full content injected, not just made available."', '"Vollständiger Inhalt wird injiziert, nicht nur verfügbar gemacht."') },
    { q: t('Which built-in agent is read-only and optimized for searching code?', 'Welcher eingebaute Agent ist nur lesend und auf Codesuche optimiert?'),
      a: [t('general-purpose', 'general-purpose'), t('Explore', 'Explore'), t('statusline-setup', 'statusline-setup')], c: 1,
      why: t('Explore is the fast read-only search agent.', 'Explore ist der schnelle, nur lesende Such-Agent.') }
  ]
},
/* ---------------------------------------------------------------- 7 */
{
  id: 'skills',
  short: t('Commands and skills', 'Commands und Skills'),
  title: t('Commands and skills: package your workflows', 'Commands und Skills: Workflows verpacken'),
  lead: t('If you do something more than once a day, turn it into a skill or command. Skills are folders, loaded on demand, with a description that acts as a trigger.',
          'Wenn du etwas öfter als einmal am Tag machst, mach daraus einen Skill oder Command. Skills sind Ordner, werden bei Bedarf geladen, und ihre Beschreibung wirkt als Auslöser.'),
  points: [
    { h: t('Commands for inner loops', 'Commands für innere Schleifen'),
      p: t('Use slash commands for workflows you run many times a day. They live in <code>.claude/commands/</code> and are checked into git. Boris prefers commands over subagents for workflows.',
           'Nutze Slash-Commands für Workflows, die du mehrmals täglich ausführst. Sie liegen in <code>.claude/commands/</code> und werden ins Git eingecheckt. Boris bevorzugt für Workflows Commands statt Subagents.'),
      src: [s('Boris on X', X + 'bcherny/status/2007179847949500714'), S.commands] },
    { h: t('Description is a trigger, not a summary', 'Description ist Auslöser, keine Zusammenfassung'),
      p: t('Write the <code>description</code> for the model: "when should I fire?". <code>when_to_use</code> adds trigger phrases; together they are capped at 1,536 characters.',
           'Schreib die <code>description</code> für das Modell: "Wann soll ich auslösen?". <code>when_to_use</code> ergänzt Auslöse-Phrasen; zusammen sind sie auf 1536 Zeichen begrenzt.'),
      src: [S.thariqSkills, S.skills] },
    { h: t('Skills are folders', 'Skills sind Ordner'),
      p: t('Use <code>references/</code>, <code>scripts/</code> and <code>examples/</code> for progressive disclosure. Ship scripts and libraries so Claude composes instead of rebuilding boilerplate.',
           'Nutze <code>references/</code>, <code>scripts/</code> und <code>examples/</code> für Progressive Disclosure. Liefere Skripte und Bibliotheken mit, damit Claude kombiniert, statt Boilerplate neu zu bauen.'),
      src: [S.thariqSkills] },
    { h: t('Gotchas, not the obvious', 'Stolperfallen statt Selbstverständliches'),
      p: t('A Gotchas section is the highest-signal content: add Claude\'s failure points over time. Skip what Claude already does by default, and give goals and constraints instead of railroading step by step.',
           'Ein Gotchas-Abschnitt ist der wertvollste Inhalt: Ergänze laufend die Stellen, an denen Claude scheitert. Lass weg, was Claude ohnehin tut, und gib Ziele und Rahmenbedingungen statt starrer Schritt-für-Schritt-Vorgaben.'),
      src: [S.thariqSkills, s('Repo: Thariq skills notes', R + 'tips/claude-thariq-tips-17-mar-26.md')] },
    { h: t('context: fork and !command', 'context: fork und !command'),
      p: t('<code>context: fork</code> runs a skill in an isolated subagent so the main context only sees the result (<code>agent</code> picks the type). Embedding <code>!`command`</code> in SKILL.md injects live shell output when the skill is invoked.',
           '<code>context: fork</code> führt einen Skill in einem isolierten Subagent aus, der Hauptkontext sieht nur das Ergebnis (<code>agent</code> wählt den Typ). Ein <code>!`command`</code> in der SKILL.md fügt beim Aufruf aktuelle Shell-Ausgabe ein.'),
      src: [s('Lydia on X: context fork', X + 'lydiahallie/status/2033603164398883042'), s('Lydia on X: !command', X + 'lydiahallie/status/2034337963820327017'), S.docsSkills] },
    { h: t('Control invocation and scope', 'Aufruf und Geltungsbereich steuern'),
      p: t('<code>disable-model-invocation: true</code> means only you can trigger it; <code>user-invocable: false</code> hides it from the menu (background knowledge for agents); <code>paths</code> limits auto-activation to matching files; <code>allowed-tools</code> skips prompts for listed tools while it runs.',
           '<code>disable-model-invocation: true</code> heisst, nur du kannst ihn auslösen; <code>user-invocable: false</code> versteckt ihn im Menü (Hintergrundwissen für Agents); <code>paths</code> beschränkt die automatische Aktivierung auf passende Dateien; <code>allowed-tools</code> erspart Rückfragen für gelistete Tools während der Ausführung.'),
      src: [S.skills] },
    { h: t('Bundled skills worth knowing', 'Mitgelieferte Skills, die man kennen sollte'),
      p: t('<code>/code-review</code> (bugs in the diff), <code>/simplify</code> (cleanups, not bugs), <code>/batch</code>, <code>/loop</code>, <code>/run</code> and <code>/verify</code> (see the change working in the real app), <code>/fewer-permission-prompts</code>, <code>/security-review</code>. The source lists 31.',
           '<code>/code-review</code> (Bugs im Diff), <code>/simplify</code> (Aufräumen, keine Bugs), <code>/batch</code>, <code>/loop</code>, <code>/run</code> und <code>/verify</code> (die Änderung in der echten App prüfen), <code>/fewer-permission-prompts</code>, <code>/security-review</code>. Die Quelle listet 31.'),
      src: [S.skills, s('Boris on X: bundled skills', X + 'bcherny/status/2027534984534544489')] }
  ],
  code: { cap: t('.claude/skills/release-notes/SKILL.md (illustrative example)', '.claude/skills/release-notes/SKILL.md (Beispiel zur Veranschaulichung)'), text: `---
name: release-notes
description: Use when the user asks for release notes or a changelog entry
  for the current branch.
context: fork
allowed-tools: Bash(git log *), Read
---
Recent commits:
!\`git log --oneline -20\`

Goal: a short user-facing changelog grouped by feature.

## Gotchas
- Skip merge commits and dependency bumps.
- Never invent ticket numbers.` },
  exercise: t('List three things you typed to Claude more than once this week. Turn the most frequent one into a skill with a trigger-style description and a Gotchas section.',
              'Liste drei Dinge auf, die du Claude diese Woche mehrfach getippt hast. Mach aus dem häufigsten einen Skill mit Auslöser-Beschreibung und Gotchas-Abschnitt.'),
  quiz: [
    { q: t('How should a skill description be written?', 'Wie sollte die Beschreibung eines Skills formuliert sein?'),
      a: [t('As a marketing summary', 'Als Marketing-Zusammenfassung'), t('As a trigger: when should the model fire it?', 'Als Auslöser: Wann soll das Modell ihn nutzen?'), t('As step-by-step instructions', 'Als Schritt-für-Schritt-Anleitung')], c: 1,
      why: t('Thariq: the description field is a trigger, not a summary.', 'Thariq: Das Feld description ist ein Auslöser, keine Zusammenfassung.') },
    { q: t('Which frontmatter makes a skill run in an isolated subagent?', 'Welches Frontmatter lässt einen Skill in einem isolierten Subagent laufen?'),
      a: [t('context: fork', 'context: fork'), t('paths', 'paths'), t('user-invocable: false', 'user-invocable: false')], c: 0,
      why: t('With context: fork the main context only sees the final result.', 'Mit context: fork sieht der Hauptkontext nur das Endergebnis.') }
  ]
},
/* ---------------------------------------------------------------- 8 */
{
  id: 'config',
  short: t('Settings and hooks', 'Settings und Hooks'),
  title: t('Settings, permissions and hooks', 'Settings, Permissions und Hooks'),
  lead: t('Settings and hooks are enforced by the harness, so they are the place for rules that must always hold. Fewer permission prompts without giving up safety.',
          'Settings und Hooks setzt der Harness durch, deshalb gehören Regeln, die immer gelten müssen, dorthin. Weniger Rückfragen, ohne auf Sicherheit zu verzichten.'),
  points: [
    { h: t('Five levels of settings', 'Fünf Ebenen von Settings'),
      p: t('Highest to lowest: managed settings (organisation, cannot be overridden), command line arguments, <code>.claude/settings.local.json</code> (personal, git-ignored), <code>.claude/settings.json</code> (team, committed), <code>~/.claude/settings.json</code> (your global defaults).',
           'Von hoch nach tief: Managed Settings (Organisation, nicht übersteuerbar), Kommandozeilen-Argumente, <code>.claude/settings.local.json</code> (persönlich, von Git ignoriert), <code>.claude/settings.json</code> (Team, eingecheckt), <code>~/.claude/settings.json</code> (deine globalen Standards).'),
      src: [S.settings, s('Docs: Settings', D + 'settings')] },
    { h: t('Wildcard permissions instead of skipping them', 'Wildcard-Permissions statt alles zu überspringen'),
      p: t('Use <code>/permissions</code> with patterns like <code>Bash(npm run *)</code> or <code>Edit(/docs/**)</code> rather than <code>--dangerously-skip-permissions</code>.',
           'Nutze <code>/permissions</code> mit Mustern wie <code>Bash(npm run *)</code> oder <code>Edit(/docs/**)</code> statt <code>--dangerously-skip-permissions</code>.'),
      src: [s('Boris on X', X + 'bcherny/status/2007179854077407667'), S.docsPerm] },
    { h: t('Auto mode and sandbox', 'Auto Mode und Sandbox'),
      p: t('Auto mode uses a model-based classifier to approve safe commands and pause on risky ones (<code>Shift+Tab</code> cycles Ask, Plan, Auto). <code>/sandbox</code> adds file and network isolation; Anthropic reports an 84 % reduction in permission prompts internally.',
           'Auto Mode nutzt einen modellbasierten Klassifikator, der sichere Befehle freigibt und bei riskanten anhält (<code>Shift+Tab</code> wechselt zwischen Ask, Plan, Auto). <code>/sandbox</code> ergänzt Datei- und Netzwerkisolation; Anthropic berichtet intern von 84 % weniger Rückfragen.'),
      src: [S.boris6, s('Boris on X: sandbox', X + 'bcherny/status/2021700506465579443'), s('Docs: Sandboxing', D + 'sandboxing'), s('Blog: Auto mode', 'https://claude.com/blog/auto-mode')] },
    { h: t('Let Claude propose an allowlist', 'Claude eine Allowlist vorschlagen lassen'),
      p: t('The bundled <code>fewer-permission-prompts</code> skill scans your transcripts for safe, repeatedly prompted commands and suggests an allowlist for <code>.claude/settings.json</code>.',
           'Der mitgelieferte Skill <code>fewer-permission-prompts</code> durchsucht deine Verläufe nach sicheren, wiederholt abgefragten Befehlen und schlägt eine Allowlist für <code>.claude/settings.json</code> vor.'),
      src: [S.skills, S.boris6] },
    { h: t('Hooks for the last 10 %', 'Hooks für die letzten 10 %'),
      p: t('A <b>PostToolUse</b> hook can auto-format code to avoid CI failures. A <b>Stop</b> hook can nudge Claude to keep going or verify its work. A <b>PreToolUse</b> hook can measure skill usage. Permission requests can even be routed to a model via a hook to auto-approve safe ones.',
           'Ein <b>PostToolUse</b>-Hook kann Code automatisch formatieren und so CI-Fehler vermeiden. Ein <b>Stop</b>-Hook kann Claude anstossen, weiterzumachen oder die Arbeit zu prüfen. Ein <b>PreToolUse</b>-Hook kann die Skill-Nutzung messen. Sogar Permission-Anfragen lassen sich per Hook an ein Modell weiterleiten, das sichere freigibt.'),
      src: [s('Boris on X: PostToolUse', X + 'bcherny/status/2007179852047335529'), s('Boris on X: Stop hook', X + 'bcherny/status/2021701059253874861'), S.thariqSkills, S.docsHooks, s('claude-code-hooks repo', 'https://github.com/shanraisshan/claude-code-hooks')] },
    { h: t('Model, effort and output style', 'Modell, Effort und Output Style'),
      p: t('<code>/model</code> selects model and reasoning, <code>/usage</code> shows plan limits, <code>/config</code> opens settings. Tune effort from low to max; turn on thinking and the Explanatory output style to understand Claude\'s decisions.',
           '<code>/model</code> wählt Modell und Reasoning, <code>/usage</code> zeigt Plan-Limits, <code>/config</code> öffnet die Settings. Stelle den Effort zwischen low und max ein; aktiviere Thinking und den Output Style Explanatory, um Claudes Entscheidungen nachzuvollziehen.'),
      src: [S.boris6, s('Boris on X: thinking and output style', X + 'bcherny/status/2007179838864666847'), s('Docs: Model config', D + 'model-config')] }
  ],
  code: { cap: t('.claude/settings.json (illustrative example)', '.claude/settings.json (Beispiel zur Veranschaulichung)'), text: `{
  "permissions": {
    "allow": ["Bash(npm run *)", "Edit(/docs/**)"],
    "deny": ["Bash(rm -rf *)"]
  },
  "attribution": { "commit": "" },
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "npm run format" }]
      }
    ]
  }
}` },
  exercise: t('Run <code>/fewer-permission-prompts</code> (or review <code>/permissions</code>) and add two wildcard allow rules for commands you approve all the time. Add one PostToolUse formatting hook.',
              'Führe <code>/fewer-permission-prompts</code> aus (oder prüfe <code>/permissions</code>) und ergänze zwei Wildcard-Allow-Regeln für Befehle, die du ständig freigibst. Füge einen PostToolUse-Hook zum Formatieren hinzu.'),
  quiz: [
    { q: t('Which settings file is personal and not committed?', 'Welche Settings-Datei ist persönlich und wird nicht eingecheckt?'),
      a: [t('.claude/settings.json', '.claude/settings.json'), t('.claude/settings.local.json', '.claude/settings.local.json'), t('managed-settings.json', 'managed-settings.json')], c: 1,
      why: t('settings.local.json is project-level, personal and git-ignored.', 'settings.local.json ist projektbezogen, persönlich und von Git ignoriert.') },
    { q: t('What is the recommended alternative to --dangerously-skip-permissions?', 'Was ist die empfohlene Alternative zu --dangerously-skip-permissions?'),
      a: [t('Auto mode or wildcard permissions', 'Auto Mode oder Wildcard-Permissions'), t('A longer CLAUDE.md', 'Eine längere CLAUDE.md'), t('/clear', '/clear')], c: 0,
      why: t('Both reduce prompts while keeping a safety layer.', 'Beides reduziert Rückfragen und behält eine Sicherheitsebene.') }
  ]
},
/* ---------------------------------------------------------------- 9 */
{
  id: 'mcp',
  short: t('MCP servers', 'MCP-Server'),
  title: t('MCP servers: few, well chosen', 'MCP-Server: wenige, gut gewählt'),
  lead: t('MCP connects Claude Code to external tools, databases and APIs. The repo\'s advice: a handful you use daily beats a long list.',
          'MCP verbindet Claude Code mit externen Tools, Datenbanken und APIs. Der Rat des Repos: eine Handvoll täglich genutzter Server schlägt eine lange Liste.'),
  points: [
    { h: t('Five servers for daily use', 'Fünf Server für den Alltag'),
      p: t('<b>Context7</b> (current library docs, fewer hallucinated APIs), <b>Playwright</b> (browser automation and UI verification), <b>Claude in Chrome</b> (your real browser: console, network, DOM), <b>DeepWiki</b> (structured docs for any GitHub repo), <b>Excalidraw</b> (diagrams). Flow: research, debug, document.',
           '<b>Context7</b> (aktuelle Bibliotheksdoku, weniger erfundene APIs), <b>Playwright</b> (Browser-Automatisierung und UI-Prüfung), <b>Claude in Chrome</b> (dein echter Browser: Konsole, Netzwerk, DOM), <b>DeepWiki</b> (strukturierte Doku zu jedem GitHub-Repo), <b>Excalidraw</b> (Diagramme). Ablauf: recherchieren, debuggen, dokumentieren.'),
      src: [S.mcp, s('Context7', 'https://github.com/upstash/context7'), s('Playwright MCP', 'https://github.com/microsoft/playwright-mcp'), s('Docs: Chrome', D + 'chrome')] },
    { h: t('More is not better', 'Mehr ist nicht besser'),
      p: t('A widely upvoted Reddit post: "Went overboard with 15 MCP servers thinking more = better. Ended up using only 4 daily."',
           'Ein viel beachteter Reddit-Beitrag: "Went overboard with 15 MCP servers thinking more = better. Ended up using only 4 daily."'),
      src: [s('r/mcp thread', 'https://reddit.com/r/mcp/comments/1mj0fxs/')] },
    { h: t('Configuration and transports', 'Konfiguration und Transporte'),
      p: t('Project servers go in <code>.mcp.json</code> at the repo root, personal ones in <code>~/.claude.json</code>. <b>stdio</b> spawns a local process (npx, python), <b>http</b> connects to a remote URL. Use environment variable expansion for secrets instead of committing keys.',
           'Projekt-Server gehören in <code>.mcp.json</code> im Repo-Root, persönliche in <code>~/.claude.json</code>. <b>stdio</b> startet einen lokalen Prozess (npx, python), <b>http</b> verbindet mit einer entfernten URL. Für Secrets Umgebungsvariablen verwenden, statt Keys einzuchecken.'),
      src: [S.mcp, S.docsMcp] },
    { h: t('Scopes and precedence', 'Geltungsbereiche und Vorrang'),
      p: t('Three scopes: project (<code>.mcp.json</code>), user (<code>~/.claude.json</code>), subagent (<code>mcpServers</code> in agent frontmatter). Precedence: subagent, then project, then user.',
           'Drei Ebenen: Projekt (<code>.mcp.json</code>), User (<code>~/.claude.json</code>), Subagent (<code>mcpServers</code> im Agent-Frontmatter). Vorrang: Subagent vor Projekt vor User.'),
      src: [S.mcp] },
    { h: t('Approval and permissions', 'Freigabe und Permissions'),
      p: t('Project <code>.mcp.json</code> servers do not self-approve: opt in with <code>enableAllProjectMcpServers</code> or an <code>enabledMcpjsonServers</code> allowlist. MCP tools are named <code>mcp__&lt;server&gt;__&lt;tool&gt;</code> in permission rules.',
           'Server aus <code>.mcp.json</code> geben sich nicht selbst frei: Aktiviere sie mit <code>enableAllProjectMcpServers</code> oder einer Allowlist in <code>enabledMcpjsonServers</code>. In Permission-Regeln heissen MCP-Tools <code>mcp__&lt;server&gt;__&lt;tool&gt;</code>.'),
      src: [S.mcp, S.settings] }
  ],
  code: { cap: t('.mcp.json (from the source)', '.mcp.json (aus der Quelle)'), text: `{
  "mcpServers": {
    "context7":   { "command": "npx", "args": ["-y", "@upstash/context7-mcp"] },
    "playwright": { "command": "npx", "args": ["-y", "@playwright/mcp"] },
    "remote-api": {
      "type": "http",
      "url": "https://mcp.example.com/mcp?token=\${MCP_API_TOKEN}"
    }
  }
}` },
  exercise: t('Add Context7 to a project\'s <code>.mcp.json</code>, approve it, and ask Claude a question about a library version newer than its training. Compare the answer with and without the server.',
              'Füge Context7 zur <code>.mcp.json</code> eines Projekts hinzu, gib es frei und stelle Claude eine Frage zu einer Bibliotheksversion, die neuer als sein Trainingsstand ist. Vergleiche die Antwort mit und ohne Server.'),
  quiz: [
    { q: t('Which scope wins if the same server is defined twice?', 'Welche Ebene gewinnt, wenn derselbe Server doppelt definiert ist?'),
      a: [t('User', 'User'), t('Project', 'Projekt'), t('Subagent', 'Subagent')], c: 2,
      why: t('Precedence: subagent > project > user.', 'Vorrang: Subagent > Projekt > User.') },
    { q: t('How should an API token for an MCP server be handled?', 'Wie sollte ein API-Token für einen MCP-Server behandelt werden?'),
      a: [t('Commit it in .mcp.json', 'In .mcp.json einchecken'), t('Use environment variable expansion', 'Per Umgebungsvariable einsetzen'), t('Put it in CLAUDE.md', 'In die CLAUDE.md schreiben')], c: 1,
      why: t('Reference ${VAR} in .mcp.json and keep the value out of git.', '${VAR} in .mcp.json referenzieren und den Wert aus dem Git heraushalten.') }
  ]
},
/* ---------------------------------------------------------------- 10 */
{
  id: 'workflows',
  short: t('Workflows', 'Workflows'),
  title: t('Orchestration and development workflows', 'Orchestrierung und Entwicklungs-Workflows'),
  lead: t('All major workflows converge on one pattern: research, plan, execute, review, ship. The repo shows how commands, agents and skills combine into it.',
          'Alle grossen Workflows laufen auf dasselbe Muster hinaus: recherchieren, planen, umsetzen, prüfen, ausliefern. Das Repo zeigt, wie Commands, Agents und Skills darin zusammenspielen.'),
  points: [
    { h: t('Command, agent, skill', 'Command, Agent, Skill'),
      p: t('The weather demo: the command <code>/weather-orchestrator</code> asks Celsius or Fahrenheit, calls <code>weather-agent</code> (with the preloaded skill <code>weather-fetcher</code>) via the Agent tool, then calls the skill <code>weather-svg-creator</code> via the Skill tool, which writes an SVG card and a summary.',
           'Die Wetter-Demo: Der Command <code>/weather-orchestrator</code> fragt nach Celsius oder Fahrenheit, ruft per Agent-Tool <code>weather-agent</code> auf (mit vorgeladenem Skill <code>weather-fetcher</code>) und danach per Skill-Tool den Skill <code>weather-svg-creator</code>, der eine SVG-Karte und eine Zusammenfassung schreibt.'),
      src: [S.orch, s('Repo: weather-orchestrator.md', R + '.claude/commands/weather-orchestrator.md')] },
    { h: t('RPI: research, plan, implement', 'RPI: Research, Plan, Implement'),
      p: t('<code>/rpi:research</code> produces a GO or NO-GO verdict, <code>/rpi:plan</code> writes PM, UX and engineering plans plus a phased PLAN.md, <code>/rpi:implement</code> works phase by phase with validation gates. Everything lives in <code>rpi/&lt;feature&gt;/</code>.',
           '<code>/rpi:research</code> liefert ein GO- oder NO-GO-Urteil, <code>/rpi:plan</code> schreibt PM-, UX- und Engineering-Pläne plus eine PLAN.md in Phasen, <code>/rpi:implement</code> arbeitet Phase für Phase mit Validierungs-Gates. Alles liegt in <code>rpi/&lt;feature&gt;/</code>.'),
      src: [S.rpi] },
    { h: t('Community workflows', 'Workflows aus der Community'),
      p: t('Ready-made methodologies listed in the repo include <a href="https://github.com/obra/superpowers">Superpowers</a>, <a href="https://github.com/mattpocock/skills">Matt Pocock Skills</a>, <a href="https://github.com/github/spec-kit">Spec Kit</a>, <a href="https://github.com/garrytan/gstack">gstack</a>, <a href="https://github.com/Fission-AI/OpenSpec">OpenSpec</a>, <a href="https://github.com/bmad-code-org/BMAD-METHOD">BMAD-METHOD</a> and <a href="https://github.com/humanlayer/humanlayer">HumanLayer</a>.',
           'Fertige Methoden, die das Repo listet, sind unter anderem <a href="https://github.com/obra/superpowers">Superpowers</a>, <a href="https://github.com/mattpocock/skills">Matt Pocock Skills</a>, <a href="https://github.com/github/spec-kit">Spec Kit</a>, <a href="https://github.com/garrytan/gstack">gstack</a>, <a href="https://github.com/Fission-AI/OpenSpec">OpenSpec</a>, <a href="https://github.com/bmad-code-org/BMAD-METHOD">BMAD-METHOD</a> und <a href="https://github.com/humanlayer/humanlayer">HumanLayer</a>.'),
      src: [s('Repo README: Development workflows', R + 'README.md#%EF%B8%8F-development-workflows')] },
    { h: t('Cross-model workflows', 'Cross-Model-Workflows'),
      p: t('Three mechanisms: a <b>plugin</b> runs another model\'s CLI inside Claude Code (e.g. <code>/codex:review</code>), <b>MCP</b> calls another model as a tool, a <b>router</b> swaps Claude Code\'s API endpoint. The repo\'s method: plan in Claude, QA review in Codex.',
           'Drei Mechanismen: Ein <b>Plugin</b> lässt die CLI eines anderen Modells in Claude Code laufen (z. B. <code>/codex:review</code>), <b>MCP</b> ruft ein anderes Modell als Tool auf, ein <b>Router</b> tauscht den API-Endpunkt von Claude Code aus. Die Methode des Repos: planen in Claude, QA-Review in Codex.'),
      src: [S.cross, s('openai/codex-plugin-cc', 'https://github.com/openai/codex-plugin-cc')] },
    { h: t('Recurring and long-running work', 'Wiederkehrende und lange Aufgaben'),
      p: t('<code>/loop</code> for local recurring monitoring, <code>/schedule</code> (routines) for cloud tasks that run while your machine is off. The Ralph Wiggum plugin handles long autonomous runs.',
           '<code>/loop</code> für lokales, wiederkehrendes Monitoring, <code>/schedule</code> (Routines) für Cloud-Aufgaben, die laufen, auch wenn dein Rechner aus ist. Das Ralph-Wiggum-Plugin übernimmt lange autonome Läufe.'),
      src: [s('Boris on X: loop and schedule', X + 'bcherny/status/2038454341884154269'), s('Docs: Scheduled tasks', D + 'scheduled-tasks'), s('Docs: Routines', D + 'routines'), s('Ralph Wiggum loop', 'https://github.com/shanraisshan/ralph-wiggum-self-evolving-loop')] },
    { h: t('Use ASCII diagrams', 'ASCII-Diagramme nutzen'),
      p: t('Ask Claude for ASCII diagrams a lot to understand your architecture.',
           'Lass dir von Claude oft ASCII-Diagramme zeichnen, um deine Architektur zu verstehen.'),
      src: [s('Boris on X', X + 'bcherny/status/2017742759218794768')] }
  ],
  code: { cap: t('Orchestration flow (simplified from the source)', 'Orchestrierungs-Ablauf (vereinfacht aus der Quelle)'), text: `/weather-orchestrator        Command: entry point, asks C or F
        │  Agent tool
        ▼
weather-agent                Agent + preloaded skill weather-fetcher
        │  returns temp + unit
        │  Skill tool
        ▼
weather-svg-creator          Skill: writes weather.svg + output.md` },
  exercise: t('Clone the source repo, run <code>claude</code> then <code>/weather-orchestrator</code>. Read the three files involved and sketch how you would apply the same pattern to one of your own workflows.',
              'Klone das Quell-Repo, starte <code>claude</code> und dann <code>/weather-orchestrator</code>. Lies die drei beteiligten Dateien und skizziere, wie du dasselbe Muster auf einen eigenen Workflow anwenden würdest.'),
  quiz: [
    { q: t('In the weather demo, what invokes weather-svg-creator?', 'Was ruft in der Wetter-Demo weather-svg-creator auf?'),
      a: [t('The agent, via its preloaded skill', 'Der Agent über seinen vorgeladenen Skill'), t('The command, via the Skill tool', 'Der Command über das Skill-Tool'), t('A hook', 'Ein Hook')], c: 1,
      why: t('Step 3: the command calls the independent skill via the Skill tool.', 'Schritt 3: Der Command ruft den unabhängigen Skill über das Skill-Tool auf.') },
    { q: t('Which task keeps running when your laptop is off?', 'Welche Aufgabe läuft weiter, wenn dein Laptop aus ist?'),
      a: [t('/loop', '/loop'), t('/schedule (routine)', '/schedule (Routine)'), t('/compact', '/compact')], c: 1,
      why: t('/schedule runs in the cloud; /loop is local.', '/schedule läuft in der Cloud, /loop lokal.') }
  ]
},
/* ---------------------------------------------------------------- 11 */
{
  id: 'shipping',
  short: t('Ship and debug', 'Ausliefern und debuggen'),
  title: t('Git, review, debugging and verification', 'Git, Review, Debugging und Verifikation'),
  lead: t('The last mile: small PRs, automated review, giving Claude ways to see what is wrong, and making sure the code really works before you look at it.',
          'Die letzte Meile: kleine PRs, automatisiertes Review, Claude Wege geben, Fehler selbst zu sehen, und sicherstellen, dass der Code wirklich läuft, bevor du ihn anschaust.'),
  points: [
    { h: t('Small PRs, squash merge', 'Kleine PRs, Squash Merge'),
      p: t('Boris\'s numbers: median PR size 118 lines (141 PRs, 45k lines changed in a day). One feature per PR, always squash merge for a linear history that is easy to revert and bisect.',
           'Boris\' Zahlen: Median-PR-Grösse 118 Zeilen (141 PRs, 45k geänderte Zeilen an einem Tag). Ein Feature pro PR, immer Squash Merge für eine lineare Historie, die sich leicht reverten und bisecten lässt.'),
      src: [S.borisPR, s('Boris on X', X + 'bcherny/status/2038552880018538749')] },
    { h: t('Commit often', 'Oft committen'),
      p: t('Commit at least once per hour, as soon as a task is done.', 'Mindestens einmal pro Stunde committen, sobald eine Aufgabe erledigt ist.'),
      src: [S.readme] },
    { h: t('Automate review', 'Review automatisieren'),
      p: t('<code>/code-review</code> runs a multi-agent analysis for bugs, security issues and regressions. Tag <code>@claude</code> on a PR to turn recurring review feedback into lint rules.',
           '<code>/code-review</code> führt eine Multi-Agent-Analyse auf Bugs, Sicherheitslücken und Regressionen durch. Markiere <code>@claude</code> in einem PR, um wiederkehrendes Review-Feedback in Lint-Regeln zu verwandeln.'),
      src: [s('Boris on X: code review', X + 'bcherny/status/2031089411820228645'), s('Docs: Code review', D + 'code-review'), s('Boris video (YC)', 'https://youtu.be/julbw1JuAz0?t=2715')] },
    { h: t('Let Claude see the problem', 'Claude das Problem sehen lassen'),
      p: t('Share screenshots when stuck. Give Claude browser access (Claude in Chrome, Playwright, Chrome DevTools MCP) to read console logs itself. Run the terminal you need logs from as a background task.',
           'Teile Screenshots, wenn du feststeckst. Gib Claude Browserzugriff (Claude in Chrome, Playwright, Chrome DevTools MCP), damit es Konsolen-Logs selbst liest. Starte das Terminal, dessen Logs du brauchst, als Hintergrund-Task.'),
      src: [S.readme, s('Docs: Chrome', D + 'chrome'), s('Repo: Chrome vs DevTools MCP', R + 'reports/claude-in-chrome-v-chrome-devtools-mcp.md')] },
    { h: t('Agentic search beats RAG', 'Agentic Search schlägt RAG'),
      p: t('Claude Code tried and dropped vector databases: code drifts out of sync and permissions get complex. Glob plus grep wins.',
           'Claude Code hat Vektordatenbanken ausprobiert und verworfen: Code läuft aus dem Takt und Berechtigungen werden komplex. Glob plus Grep gewinnt.'),
      src: [s('Boris video (YC)', 'https://youtu.be/julbw1JuAz0?t=3095')] },
    { h: t('Give Claude a way to verify', 'Claude eine Möglichkeit zur Verifikation geben'),
      p: t('Invest in product verification skills (a signup-flow driver, a checkout verifier). Boris\'s <code>/go</code> idea: test end to end, run <code>/simplify</code>, open a PR, so when you come back you know the code works.',
           'Investiere in Skills zur Produktverifikation (ein Signup-Flow-Driver, ein Checkout-Verifier). Boris\' <code>/go</code>-Idee: End-to-End testen, <code>/simplify</code> ausführen, PR eröffnen, damit du beim Zurückkommen weisst, dass der Code funktioniert.'),
      src: [S.boris6, S.thariqSkills, s('Boris on X: verification', X + 'bcherny/status/2004711722926616680')] },
    { h: t('Usage limits', 'Nutzungslimits'),
      p: t('Hit your limit? Check Settings, Usage for a free reset before paying; Anthropic occasionally grants them. Check limits any time with <code>/usage</code>.',
           'Limit erreicht? Prüfe unter Settings, Usage, ob ein kostenloser Reset angeboten wird, bevor du bezahlst; Anthropic gewährt sie gelegentlich. Limits jederzeit mit <code>/usage</code> prüfen.'),
      src: [s('Repo: Usage and rate limits', R + 'reports/claude-usage-and-rate-limits.md')] }
  ],
  code: { cap: t('A /go-style checklist (paraphrased from Boris)', 'Eine Checkliste im /go-Stil (sinngemäss nach Boris)'), text: `1. test end-to-end (bash, browser or computer use)
2. /simplify
3. put up a PR
# then: /code-review before merge, squash merge` },
  exercise: t('Write a small <code>/go</code> skill for one project: it runs your tests, starts the app once to check the change, runs <code>/simplify</code> and drafts a PR description.',
              'Schreibe für ein Projekt einen kleinen <code>/go</code>-Skill: Er führt die Tests aus, startet die App einmal zur Prüfung der Änderung, ruft <code>/simplify</code> auf und entwirft eine PR-Beschreibung.'),
  quiz: [
    { q: t('Why squash merge?', 'Warum Squash Merge?'),
      a: [t('Faster CI', 'Schnellere CI'), t('One commit per feature: easy revert and bisect', 'Ein Commit pro Feature: einfaches Revert und Bisect'), t('Fewer tests', 'Weniger Tests')], c: 1,
      why: t('Clean linear history with one commit per feature.', 'Saubere lineare Historie mit einem Commit pro Feature.') },
    { q: t('Why does Claude Code use glob and grep instead of RAG?', 'Warum nutzt Claude Code Glob und Grep statt RAG?'),
      a: [t('Vector indexes drift out of sync and permissions get complex', 'Vektorindizes laufen aus dem Takt und Berechtigungen werden komplex'), t('RAG is too expensive', 'RAG ist zu teuer'), t('Grep is newer', 'Grep ist neuer')], c: 0,
      why: t('Boris, Y Combinator interview.', 'Boris, Interview bei Y Combinator.') }
  ]
}
];
