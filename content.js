/* Course content. Source material: https://github.com/shanraisshan/claude-code-best-practice (MIT, Shayan Rais),
   snapshot commit 33d3e28 (2026-12-19), checked against the official Claude Code docs and
   https://claude.dev/blog/rethinking-claude-code-best-practices/ (2026-12-16).
   Structure: PARTS group the MODULES; each point is "core" (always shown) or "deep" (collapsed).
   TOOLS is the decision table of module 2. FINAL is the final test. */
const R = 'https://github.com/shanraisshan/claude-code-best-practice/blob/33d3e286d8f5805b23b58bbe917aed1b1c60fbad/';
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
  docsAuth: s('Docs: Authentication', D + 'authentication'),
  docsPlatforms: s('Docs: Platforms and integrations', D + 'platforms'),
  docsLoop: s('Docs: How Claude Code works', D + 'how-claude-code-works'),
  docsModes: s('Docs: Permission modes', D + 'permission-modes'),
  docsHeadless: s('Docs: Run Claude Code programmatically', D + 'headless'),
  docsActions: s('Docs: GitHub Actions', D + 'github-actions'),
  docsPlugins: s('Docs: Plugins', D + 'plugins'),
  cc101: s('Claude Academy: Claude Code 101', 'https://academy.claude.com/courses/claude-code-101'),
  rethink: s('Claude blog: Rethinking Claude Code best practices', 'https://claude.dev/blog/rethinking-claude-code-best-practices/'),
  sdlc: s('Claude: The AI-native SDLC playbook', 'https://claude.com/de/resources/articles/the-ai-native-sdlc-playbook'),
  changelog: s('Claude Code CHANGELOG', 'https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md'),
  features: s('Docs: Extend Claude Code (features overview)', D + 'features-overview'),
  setupOverTime: s('Docs: Build your setup over time', D + 'features-overview#build-your-setup-over-time'),
  contextCost: s('Docs: Context cost by feature', D + 'features-overview#context-cost-by-feature'),
  verify: s('Docs: Run and verify your app', D + 'skills#run-and-verify-your-app'),
  hooksGuide: s('Docs: Hooks guide', D + 'hooks-guide'),
  cloud: s('Docs: Claude Code in the cloud', D + 'claude-code-on-the-web'),
  practice: s('Course practice project (Veloverleih)', 'https://github.com/gcolicig/claude-course/tree/main/practice')
};

const PARTS = [
  { id: 'basics', title: t('Foundations', 'Grundlagen'),
    intro: t('How Claude Code works and which tool fits which problem. Everything later builds on this map.', 'Wie Claude Code arbeitet und welches Werkzeug zu welchem Problem passt. Alles Weitere baut auf dieser Landkarte auf.') },
  { id: 'steer', title: t('Steer', 'Steuern'),
    intro: t('Tell Claude what you want, once and in the right place: plans for the task, CLAUDE.md for what never changes, skills for procedures, a clean context for focus.', 'Claude sagen, was du willst, einmal und am richtigen Ort: Pläne für die Aufgabe, CLAUDE.md für das, was sich nicht ändert, Skills für Abläufe, ein sauberer Kontext für den Fokus.') },
  { id: 'secure', title: t('Secure', 'Absichern'),
    intro: t('Long autonomous runs need limits that hold without you watching: auto mode approves, deny rules and the sandbox say no.', 'Lange autonome Läufe brauchen Grenzen, die halten, ohne dass du zuschaust: Auto Mode gibt frei, Deny-Regeln und Sandbox sagen Nein.') },
  { id: 'check', title: t('Check', 'Prüfen'),
    intro: t('"Done" is decided by checks that pass or fail, not by a prompt: tests first, hooks, CI and a fresh reviewer.', 'Ob etwas fertig ist, entscheiden Prüfungen, die bestehen oder scheitern, nicht ein Prompt: zuerst Tests, dann Hooks, CI und ein frischer Reviewer.') },
  { id: 'scale', title: t('Scale', 'Skalieren'),
    intro: t('Once one session is safe and checked, delegate: subagents, external tools via MCP, workflows, cloud sessions and a coordinating session.', 'Wenn eine Session sicher und geprüft läuft, delegierst du: an Subagents, über MCP an externe Tools, in Workflows, Cloud-Sessions und an eine koordinierende Session.') }
];

const TOOLS = {
  head: [t('Situation', 'Situation'), t('Tool', 'Werkzeug'), t('Why', 'Warum'), t('Module', 'Modul')],
  rows: [
    [t('Claude gets a convention or command wrong twice', 'Claude macht eine Konvention oder einen Befehl zweimal falsch'),
     t('CLAUDE.md, or a rule with paths', 'CLAUDE.md oder eine Rule mit paths'),
     t('Loaded every session; costs context on every request, so keep it short', 'Wird in jeder Session geladen und kostet bei jeder Anfrage Kontext, also kurz halten'),
     t('4', '4')],
    [t('You type the same prompt or paste the same procedure again', 'Du tippst denselben Prompt oder fügst denselben Ablauf erneut ein'),
     t('Skill or command', 'Skill oder Command'),
     t('Only the description loads until it is used', 'Bis zur Nutzung lädt nur die Beschreibung'),
     t('5', '5')],
    [t('A side task floods the conversation with output you will not need again', 'Eine Nebenaufgabe flutet den Verlauf mit Ausgaben, die du nicht mehr brauchst'),
     t('Subagent', 'Subagent'),
     t('Own context window; only the summary comes back', 'Eigenes Kontextfenster; nur die Zusammenfassung kommt zurück'),
     t('6, 10', '6, 10')],
    [t('Too many approval prompts', 'Zu viele Freigabe-Rückfragen'),
     t('Auto mode (plus autoMode settings)', 'Auto Mode (plus autoMode-Settings)'),
     t('A classifier approves safe actions and blocks risky ones', 'Ein Klassifikator gibt Sicheres frei und blockiert Riskantes'),
     t('7', '7')],
    [t('Something must never happen and cannot be undone', 'Etwas darf nie passieren und lässt sich nicht rückgängig machen'),
     t('Deny rule, sandbox', 'Deny-Regel, Sandbox'),
     t('Enforced by the harness, checked before the classifier', 'Vom Harness durchgesetzt, vor dem Klassifikator geprüft'),
     t('7', '7')],
    [t('Something must happen every time (format, run tests)', 'Etwas muss jedes Mal passieren (formatieren, Tests ausführen)'),
     t('Hook', 'Hook'),
     t('Runs deterministically outside the model, costs no context', 'Läuft deterministisch ausserhalb des Modells und kostet keinen Kontext'),
     t('8', '8')],
    [t('A change is only done when checks pass', 'Eine Änderung ist erst fertig, wenn Prüfungen bestehen'),
     t('Acceptance tests, Stop hook, CI', 'Akzeptanztests, Stop-Hook, CI'),
     t('Pass or fail, independent of what Claude says', 'Bestehen oder scheitern, unabhängig davon, was Claude sagt'),
     t('8, 9', '8, 9')],
    [t('Claude needs data or actions from another system', 'Claude braucht Daten oder Aktionen aus einem anderen System'),
     t('MCP server', 'MCP-Server'),
     t('Connects tools; a skill can teach how to use them well', 'Verbindet Tools; ein Skill kann zeigen, wie man sie gut nutzt'),
     t('11', '11')],
    [t('A second repository or the team needs the same setup', 'Ein zweites Repo oder das Team braucht dasselbe Setup'),
     t('Plugin', 'Plugin'),
     t('Bundles skills, agents, hooks and MCP servers into one install', 'Bündelt Skills, Agents, Hooks und MCP-Server zu einer Installation'),
     t('5', '5')]
  ],
  src: S.features
};

const MODULES = [
/* ---------------------------------------------------------------- 1 */
{
  id: 'setup', part: 'basics', time: 20,
  short: t('Setup', 'Setup'),
  title: t('Install, log in, stay current', 'Installieren, anmelden, aktuell bleiben'),
  lead: t('Problem: nothing else works without a working installation and the right login. Goal: Claude Code runs, you know your login method, and the practice project is ready.', 'Problem: Ohne funktionierende Installation und passende Anmeldung geht nichts. Ziel: Claude Code läuft, du kennst deine Anmeldemethode, und das Übungsprojekt ist bereit.'),
  goals: [t('Install Claude Code with the native installer and verify it', 'Claude Code mit dem nativen Installer installieren und prüfen'),
          t('Choose the login method that fits your account', 'Die passende Anmeldemethode für dein Konto wählen'),
          t('Know where Claude Code runs besides the terminal', 'Wissen, wo Claude Code ausser im Terminal läuft')],
  points: [
    { h: t('Install and verify', 'Installieren und prüfen'), level: 'core',
      p: t('The official docs recommend the <b>native installer</b> (macOS, Linux, WSL: <code>curl -fsSL https://claude.ai/install.sh | bash</code>; Windows has its own command). It needs no Node.js and updates itself in the background. Only the npm route (<code>npm install -g @anthropic-ai/claude-code</code>), which the repo tutorial describes, requires Node.js 18 or later. Check the result with <code>claude --version</code>.', 'Die offizielle Doku empfiehlt den <b>nativen Installer</b> (macOS, Linux, WSL: <code>curl -fsSL https://claude.ai/install.sh | bash</code>; für Windows gibt es einen eigenen Befehl). Er braucht kein Node.js und aktualisiert sich im Hintergrund selbst. Nur der Weg über npm (<code>npm install -g @anthropic-ai/claude-code</code>), den das Tutorial im Repo beschreibt, setzt Node.js 18 oder höher voraus. Prüfe das Ergebnis mit <code>claude --version</code>.'),
      src: [S.docsSetup, S.day0] },
    { h: t('Pick a login method', 'Anmeldemethode wählen'), level: 'core',
      p: t('On first launch, <code>claude</code> asks how to sign in: a <b>Claude subscription</b> (Pro, Max or Ultra, or a Team or Enterprise plan; sign-in in the browser), the <b>Claude Console</b> for usage-based API billing (sign in with your Console account or use an API key starting with <code>sk-ant-</code>), or a <b>cloud provider</b> such as Amazon Bedrock, Google Cloud or Microsoft Foundry, configured via environment variables.', 'Beim ersten Start fragt <code>claude</code>, wie du dich anmeldest: mit einem <b>Claude-Abo</b> (Pro, Max oder Ultra bzw. Team- oder Enterprise-Plan; Anmeldung im Browser), über die <b>Claude Console</b> mit nutzungsbasierter API-Abrechnung (Anmeldung mit dem Console-Konto oder mit einem API Key, der mit <code>sk-ant-</code> beginnt) oder über einen <b>Cloud-Anbieter</b> wie Amazon Bedrock, Google Cloud oder Microsoft Foundry, konfiguriert per Umgebungsvariablen.'),
      src: [S.docsAuth, S.day0] },
    { h: t('Diagnose with /doctor', 'Diagnose mit /doctor'), level: 'core',
      p: t('<code>/doctor</code> checks installation, authentication and configuration. Use it first when something behaves oddly.', '<code>/doctor</code> prüft Installation, Authentifizierung und Konfiguration. Setze es als Erstes ein, wenn sich etwas seltsam verhält.'),
      src: [S.readme, s('Docs: CLI reference', D + 'cli-reference')] },
    { h: t('Stay current, read the changelog', 'Aktuell bleiben, Changelog lesen'), level: 'core',
      p: t('Claude Code ships very frequently. Native installs update automatically; with npm you update yourself. Either way the repo advice holds: read the changelog regularly, so new features and changed defaults do not pass you by.', 'Claude Code erscheint sehr häufig in neuen Versionen. Native Installationen aktualisieren sich automatisch, bei npm aktualisierst du selbst. So oder so gilt der Rat aus dem Repo: Lies regelmässig den Changelog, damit dir neue Funktionen und geänderte Standards nicht entgehen.'),
      src: [S.docsSetup, S.readme, S.changelog] },
    { h: t('The practice project', 'Das Übungsprojekt'), level: 'core',
      p: t('Every exercise in this course builds on one small project: <b>Veloverleih</b>, a bike rental price calculator without dependencies (Node.js 18+). Step by step you give it a CLAUDE.md, a skill, deny rules, a Stop hook, CI and a subagent, and fix the three issues in <code>ISSUES.md</code>.', 'Alle Übungen dieses Kurses bauen auf einem kleinen Projekt auf: <b>Veloverleih</b>, ein Preisrechner für einen Veloverleih ohne Abhängigkeiten (Node.js 18+). Schritt für Schritt bekommt es eine CLAUDE.md, einen Skill, Deny-Regeln, einen Stop-Hook, CI und einen Subagent, und du löst die drei Issues in <code>ISSUES.md</code>.'),
      src: [S.practice] },
    { h: t('Terminal, IDE, desktop, web', 'Terminal, IDE, Desktop, Web'), level: 'deep',
      p: t('Claude Code runs in the terminal (CLI), as an extension for VS Code and JetBrains IDEs, in the Code tab of the Claude desktop app and as cloud sessions in the browser. This course uses the CLI for its examples; the concepts carry over to the other surfaces.', 'Claude Code läuft im Terminal (CLI), als Erweiterung für VS Code und JetBrains-IDEs, im Code-Tab der Claude-Desktop-App und als Cloud-Session im Browser. Der Kurs zeigt die Beispiele in der CLI; die Konzepte gelten auch für die anderen Oberflächen.'),
      src: [S.docsPlatforms, S.cc101] },
    { h: t('Learn features interactively', 'Funktionen interaktiv lernen'), level: 'deep',
      p: t('<code>/powerup</code> offers short interactive lessons with animated demos of Claude Code features.', '<code>/powerup</code> bietet kurze interaktive Lektionen mit animierten Demos zu Funktionen von Claude Code.'),
      src: [s('Repo: Power-ups', R + 'best-practice/claude-power-ups.md')] }
  ],
  code: { cap: t('Terminal', 'Terminal'), text: `curl -fsSL https://claude.ai/install.sh | bash   # native installer (macOS, Linux, WSL)
claude --version

git clone https://github.com/gcolicig/claude-course.git
cp -r claude-course/practice veloverleih && cd veloverleih && git init
npm test                                          # 4 tests pass
claude                                            # first launch: choose login method
/doctor                                           # inside the session: health check` },
  exercise: t('Install Claude Code, set up the practice project as shown above and run <code>npm test</code>. Start <code>claude</code> in the project folder, run <code>/doctor</code> and note which login method you use.', 'Installiere Claude Code, richte das Übungsprojekt wie oben gezeigt ein und führe <code>npm test</code> aus. Starte <code>claude</code> im Projektordner, führe <code>/doctor</code> aus und notiere, welche Anmeldemethode du nutzt.'),
  check: t('Done when the 4 tests pass and <code>/doctor</code> reports no errors.', 'Erledigt, wenn die 4 Tests bestehen und <code>/doctor</code> keine Fehler meldet.'),
  takeaways: [t('The native installer needs no Node.js and updates itself.', 'Der native Installer braucht kein Node.js und aktualisiert sich selbst.'),
              t('Subscription, Console and cloud provider are the three ways to sign in.', 'Abo, Console und Cloud-Anbieter sind die drei Wege zur Anmeldung.'),
              t('/doctor first when something behaves oddly.', 'Wenn etwas seltsam ist: zuerst /doctor.')],
  quiz: [
    { q: t('A colleague sends you an API key starting with sk-ant-. Which login option does it belong to?', 'Ein Kollege schickt dir einen API Key, der mit sk-ant- beginnt. Zu welcher Anmeldeoption gehört er?'),
      a: [t('Claude subscription (claude.ai)', 'Claude-Abo (claude.ai)'), t('Claude Console (API billing)', 'Claude Console (API-Abrechnung)'), t('/doctor', '/doctor')], c: 1,
      why: t('Keys starting with sk-ant- are Console API keys; a subscription signs in through the browser.', 'Keys mit sk-ant- sind API Keys der Console; ein Abo meldet sich über den Browser an.') },
    { q: t('Which command diagnoses installation and authentication problems?', 'Welcher Befehl diagnostiziert Installations- und Anmeldeprobleme?'),
      a: [t('/doctor', '/doctor'), t('/compact', '/compact'), t('/powerup', '/powerup')], c: 0,
      why: t('/doctor is the health check for installation, auth and configuration.', '/doctor ist der Gesundheitscheck für Installation, Anmeldung und Konfiguration.') },
    { q: t('Do you need Node.js for the recommended installation?', 'Brauchst du Node.js für die empfohlene Installation?'),
      a: [t('Yes, version 18 or higher', 'Ja, Version 18 oder höher'), t('No, the native installer needs no Node.js', 'Nein, der native Installer braucht kein Node.js'), t('Only on Windows', 'Nur unter Windows')], c: 1,
      why: t('Node.js 18+ is only required for the npm installation.', 'Node.js 18+ ist nur für die Installation über npm nötig.') }
  ]
},
/* ---------------------------------------------------------------- 2 */
{
  id: 'tools', part: 'basics', time: 20,
  short: t('Loop and tools', 'Loop und Werkzeuge'),
  title: t('The agentic loop and which tool for what', 'Der agentische Loop und welches Werkzeug wofür'),
  lead: t('Problem: Claude Code has many features (CLAUDE.md, skills, subagents, hooks, MCP, plugins) and it is unclear which one solves what. Goal: you understand the loop and can pick the right tool for a situation.', 'Problem: Claude Code hat viele Funktionen (CLAUDE.md, Skills, Subagents, Hooks, MCP, Plugins), und es ist unklar, welche was löst. Ziel: Du verstehst den Loop und wählst für eine Situation das passende Werkzeug.'),
  goals: [t('Explain the agentic loop and what the harness adds', 'Den agentischen Loop erklären und was der Harness beiträgt'),
          t('Pick the right tool for a situation with the decision table', 'Mit der Entscheidungstabelle das passende Werkzeug wählen'),
          t('Know what each tool costs in context', 'Wissen, was jedes Werkzeug an Kontext kostet')],
  points: [
    { h: t('The basis: the agentic loop', 'Die Grundlage: der agentische Loop'), level: 'core',
      p: t('Given a task, Claude works in a loop: <b>gather context</b>, <b>take action</b>, <b>verify results</b>, repeated until the task is done. The model reasons, the tools act; Claude Code is the harness that provides the tools and manages the context. You can interrupt and steer at any point.', 'Bei einer Aufgabe arbeitet Claude in einem Loop: <b>Kontext sammeln</b>, <b>handeln</b>, <b>Ergebnis prüfen</b>, so lange, bis die Aufgabe erledigt ist. Das Modell denkt, die Tools handeln; Claude Code ist der Harness (die Laufzeitumgebung), der die Tools bereitstellt und den Kontext verwaltet. Du kannst jederzeit unterbrechen und die Richtung ändern.'),
      src: [S.docsLoop, S.cc101] },
    { h: t('Pick the tool by the trigger', 'Das Werkzeug nach dem Auslöser wählen'), level: 'core',
      p: t('Do not set everything up on day one. Add a tool when a concrete trigger appears: a repeated mistake, a repeated prompt, a flooded context, a rule that must always hold. The table below maps triggers to tools; each later module starts from one row of it.', 'Richte nicht am ersten Tag alles ein. Ergänze ein Werkzeug, wenn ein konkreter Auslöser auftritt: ein wiederholter Fehler, ein wiederholter Prompt, ein überfluteter Kontext, eine Regel, die immer gelten muss. Die Tabelle unten ordnet Auslöser den Werkzeugen zu; jedes spätere Modul beginnt bei einer ihrer Zeilen.'),
      src: [S.setupOverTime, S.rethink] },
    { h: t('Advice or enforcement?', 'Ratschlag oder Durchsetzung?'), level: 'core',
      p: t('CLAUDE.md, skills and prompts are <b>advice</b>: the model decides how to apply them, and a chat instruction can be gone after a compaction. Deny rules, the sandbox, hooks and CI are <b>enforced</b> by the harness or the environment. Ask: what happens if Claude ignores this once? If the answer is "damage", it belongs in enforcement.', 'CLAUDE.md, Skills und Prompts sind <b>Ratschläge</b>: Das Modell entscheidet, wie es sie anwendet, und eine Anweisung im Chat kann nach einer Kompaktierung weg sein. Deny-Regeln, Sandbox, Hooks und CI werden vom Harness oder der Umgebung <b>durchgesetzt</b>. Frag dich: Was passiert, wenn Claude das einmal ignoriert? Lautet die Antwort "Schaden", gehört es zur Durchsetzung.'),
      src: [S.rethink, S.sdlc] },
    { h: t('Every tool has a context cost', 'Jedes Werkzeug kostet Kontext'), level: 'core',
      p: t('CLAUDE.md loads in full on every request. Skills load only their description until used. MCP servers load tool names, full schemas on demand. Subagents run in their own context. Hooks run outside the model and cost nothing unless they return text. That is why a long CLAUDE.md hurts and a skill usually does not.', 'Die CLAUDE.md wird bei jeder Anfrage vollständig geladen. Skills laden bis zur Nutzung nur ihre Beschreibung. MCP-Server laden Tool-Namen, die vollen Schemas erst bei Bedarf. Subagents laufen in eigenem Kontext. Hooks laufen ausserhalb des Modells und kosten nichts, solange sie keinen Text zurückgeben. Darum schadet eine lange CLAUDE.md, ein Skill meist nicht.'),
      src: [S.contextCost] },
    { h: t('Where each lives', 'Wo was liegt'), level: 'core',
      p: t('Subagents: <code>.claude/agents/&lt;name&gt;.md</code>. Commands: <code>.claude/commands/&lt;name&gt;.md</code>. Skills: <code>.claude/skills/&lt;name&gt;/SKILL.md</code>. All are plain Markdown with YAML frontmatter and can be committed to git.', 'Subagents: <code>.claude/agents/&lt;name&gt;.md</code>. Commands: <code>.claude/commands/&lt;name&gt;.md</code>. Skills: <code>.claude/skills/&lt;name&gt;/SKILL.md</code>. Alles ist reines Markdown mit YAML-Frontmatter und kann ins Git eingecheckt werden.'),
      src: [s('Repo README: Concepts', R + 'README.md#-concepts'), S.docsSub, S.docsSkills] },
    { h: t('Combine tools', 'Werkzeuge kombinieren'), level: 'deep',
      p: t('Typical pairs: MCP connects a database, a skill documents its schema and query patterns. CLAUDE.md says "follow our API conventions", a skill holds the full style guide. A skill starts several subagents for a parallel audit.', 'Typische Paare: MCP verbindet eine Datenbank, ein Skill dokumentiert Schema und Abfragemuster. Die CLAUDE.md sagt "halte unsere API-Konventionen ein", ein Skill enthält den ganzen Styleguide. Ein Skill startet mehrere Subagents für ein paralleles Audit.'),
      src: [s('Docs: Combine features', D + 'features-overview#combine-features')] },
    { h: t('Agentic search beats RAG', 'Agentic Search schlägt RAG'), level: 'deep',
      p: t('Claude Code tried and dropped vector databases: code drifts out of sync and permissions get complex. Glob plus grep wins.', 'Claude Code hat Vektordatenbanken ausprobiert und verworfen: Code läuft aus dem Takt und Berechtigungen werden komplex. Glob plus Grep gewinnt.'),
      src: [s('Boris video (YC)', 'https://youtu.be/julbw1JuAz0?t=3095')] },
    { h: t('Where the "levels" picture comes from', 'Woher das Bild der "Stufen" stammt'), level: 'deep',
      p: t('The source repo explains prompt, agent and skill as three levels, like hiring someone: a prompt is a stranger giving directions, an agent has a job description, a skill is the training manual. The picture helps for consistency, but the docs and this course choose tools by problem, not by level.', 'Das Quell-Repo erklärt Prompt, Agent und Skill als drei Stufen, wie bei einer Anstellung: Ein Prompt ist ein Fremder, der den Weg zeigt, ein Agent hat einen Stellenbeschrieb, ein Skill ist das Schulungshandbuch. Das Bild hilft beim Thema Konsistenz, aber die Doku und dieser Kurs wählen Werkzeuge nach dem Problem, nicht nach Stufen.'),
      src: [S.day1] }
  ],
  table: TOOLS,
  exercise: t('In the practice project, ask Claude "How is the price calculated, and is there a bug with members?" and watch the loop: which files it reads, whether it runs the tests. Then take three situations from your own work and pick a tool for each from the table, with a one-line reason.', 'Frage Claude im Übungsprojekt "Wie wird der Preis berechnet, und gibt es einen Fehler bei Mitgliedern?" und beobachte den Loop: welche Dateien es liest, ob es die Tests ausführt. Nimm dann drei Situationen aus deiner eigenen Arbeit und wähle für jede ein Werkzeug aus der Tabelle, mit einer Zeile Begründung.'),
  check: t('Done when you can name the three loop phases you observed and have a tool with a reason for each of your three situations.', 'Erledigt, wenn du die drei beobachteten Loop-Phasen benennen kannst und für jede deiner drei Situationen ein Werkzeug mit Begründung hast.'),
  takeaways: [t('Claude works in a loop: gather context, act, verify.', 'Claude arbeitet in einem Loop: Kontext sammeln, handeln, prüfen.'),
              t('Add tools when a trigger appears, not up front.', 'Werkzeuge kommen dazu, wenn ein Auslöser auftritt, nicht auf Vorrat.'),
              t('Advice goes into CLAUDE.md and skills; what must hold goes into deny rules, hooks and CI.', 'Ratschläge gehören in CLAUDE.md und Skills; was gelten muss, in Deny-Regeln, Hooks und CI.')],
  quiz: [
    { q: t('What are the three phases of the agentic loop?', 'Was sind die drei Phasen des agentischen Loops?'),
      a: [t('Plan, code, deploy', 'Planen, coden, ausrollen'), t('Gather context, take action, verify results', 'Kontext sammeln, handeln, Ergebnis prüfen'), t('Prompt, agent, skill', 'Prompt, Agent, Skill')], c: 1,
      why: t('Docs: How Claude Code works.', 'Doku: How Claude Code works.') },
    { q: t('A research task reads 30 files, but you only need the result. Which tool?', 'Eine Recherche liest 30 Dateien, du brauchst aber nur das Ergebnis. Welches Werkzeug?'),
      a: [t('CLAUDE.md', 'CLAUDE.md'), t('Subagent', 'Subagent'), t('Hook', 'Hook')], c: 1,
      why: t('A subagent keeps the file reads in its own context and returns a summary.', 'Ein Subagent behält die Dateilesungen in seinem eigenen Kontext und liefert eine Zusammenfassung.') },
    { q: t('Formatting must run after every edit, without exception. Where does that belong?', 'Nach jeder Änderung muss ausnahmslos formatiert werden. Wohin gehört das?'),
      a: [t('A sentence in CLAUDE.md', 'Ein Satz in der CLAUDE.md'), t('A skill', 'Ein Skill'), t('A PostToolUse hook', 'Ein PostToolUse-Hook')], c: 2,
      why: t('"Every time" is a hook: deterministic and outside the model.', '"Jedes Mal" heisst Hook: deterministisch und ausserhalb des Modells.') }
  ]
},
/* ---------------------------------------------------------------- 3 */
{
  id: 'planning', part: 'steer', time: 20,
  short: t('Plan and prompt', 'Planen und prompten'),
  title: t('Plan first, then let Claude work', 'Erst planen, dann Claude arbeiten lassen'),
  lead: t('Problem: most quality issues start before the first line of code, with a vague task. Goal: you decide when to plan and when to prototype, and you end with a plan someone else could implement.', 'Problem: Die meisten Qualitätsprobleme beginnen vor der ersten Codezeile, mit einer unklaren Aufgabe. Ziel: Du entscheidest, wann du planst und wann du einen Prototyp baust, und hast am Ende einen Plan, den jemand anders umsetzen könnte.'),
  goals: [t('Choose between planning and prototyping', 'Zwischen Planen und Prototyp entscheiden'),
          t('Use plan mode and a spec interview', 'Plan Mode und ein Spec-Interview nutzen'),
          t('Write a plan with vertical slices and acceptance criteria', 'Einen Plan mit vertikalen Schnitten und Akzeptanzkriterien schreiben')],
  points: [
    { h: t('Plan or prototype?', 'Planen oder Prototyp?'), level: 'core',
      p: t('Two tips seem to contradict each other: "always start in plan mode" and "prototype beats PRD". They answer different situations. If you do not yet know what you want (UI, interaction, a new idea), build several quick throw-away prototypes; building is cheap. If you know the goal and change existing code, plan first. A prototype ends with a decision, not with merged code.', 'Zwei Tipps scheinen sich zu widersprechen: "immer im Plan Mode beginnen" und "Prototyp schlägt PRD". Sie beantworten verschiedene Situationen. Weisst du noch nicht, was du willst (UI, Interaktion, neue Idee), baue mehrere schnelle Wegwerf-Prototypen; Bauen ist günstig. Kennst du das Ziel und änderst bestehenden Code, plane zuerst. Ein Prototyp endet mit einem Entscheid, nicht mit gemergtem Code.'),
      src: [s('Boris video (YC)', 'https://youtu.be/julbw1JuAz0?t=3630'), s('Docs: Common workflows', D + 'common-workflows'), S.rethink] },
    { h: t('Plan mode for changes to existing code', 'Plan Mode für Änderungen an bestehendem Code'), level: 'core',
      p: t('Let Claude explore and propose before it edits. <code>Shift+Tab</code> cycles through the permission modes, including Plan.', 'Lass Claude zuerst erkunden und vorschlagen, bevor es editiert. <code>Shift+Tab</code> wechselt durch die Permission-Modi, darunter Plan.'),
      src: [s('Boris on X', X + 'bcherny/status/2007179845336527000'), s('Docs: Common workflows', D + 'common-workflows')] },
    { h: t('Let Claude interview you', 'Lass dich von Claude interviewen'), level: 'core',
      p: t('Start with a minimal spec, ask Claude to interview you with the AskUserQuestion tool, then execute the finished spec in a new session.', 'Beginne mit einer minimalen Spezifikation, lass Claude dich mit dem AskUserQuestion-Tool interviewen und setze die fertige Spezifikation dann in einer neuen Session um.'),
      src: [s('Thariq on X', X + 'trq212/status/2005315275026260309')] },
    { h: t('Vertical slices, not horizontal layers', 'Vertikale Schnitte statt horizontaler Schichten'), level: 'core',
      p: t('AI defaults to DB phase, then API, then frontend, which delays end-to-end feedback. Break PRDs into tracer bullets that cross all layers (an idea from The Pragmatic Programmer).', 'KI plant standardmässig erst die DB, dann die API, dann das Frontend, was End-to-End-Feedback verzögert. Zerlege PRDs in Tracer Bullets, die alle Schichten durchqueren (eine Idee aus The Pragmatic Programmer).'),
      src: [s('Repo: Matt Pocock video notes', R + 'videos/claude-matt-pocock-24-apr-26.md'), s('Video', 'https://youtu.be/-QFHIoCo-Ko')] },
    { h: t('Write the plan down', 'Den Plan festhalten'), level: 'core',
      p: t('Refine the plan until a developer who has not seen the conversation could implement it, including acceptance criteria that later become tests (module 8). Commit it (for example as <code>plan.md</code>) and update it when the implementation diverges.', 'Verfeinere den Plan, bis ihn jemand ohne Kenntnis des Gesprächs umsetzen könnte, inklusive Akzeptanzkriterien, die später zu Tests werden (Modul 8). Checke ihn ein (zum Beispiel als <code>plan.md</code>) und passe ihn an, wenn die Umsetzung abweicht.'),
      src: [S.sdlc] },
    { h: t('Phase-gated plans with tests', 'Phasenplan mit Tests als Gates'), level: 'deep',
      p: t('Make the plan phase-wise, with tests (unit, automation, integration) as the gate for each phase.', 'Gliedere den Plan in Phasen, mit Tests (Unit, Automation, Integration) als Gate für jede Phase.'),
      src: [s('Repo: Dex video notes', R + 'videos/claude-dex-mlops-community-24-mar-26.md'), s('Video', 'https://youtu.be/YwZR6tc7qYg?t=1032')] },
    { h: t('Get the plan reviewed', 'Plan prüfen lassen'), level: 'deep',
      p: t('Spin up a second Claude to review the plan as a staff engineer, or use a different model for the review (cross-model).', 'Starte eine zweite Claude-Instanz, die den Plan als Staff Engineer prüft, oder nutze ein anderes Modell für das Review (Cross-Model).'),
      src: [s('Boris on X', X + 'bcherny/status/2017742745365057733'), S.cross] },
    { h: t('Steer with feedback, not with volume', 'Mit Feedback steuern, nicht mit Masse'), level: 'deep',
      p: t('Newer models understand intent well; long, emphatic instructions can backfire. What still works is short feedback in the conversation: "grill me on these changes and don\'t make a PR until I pass your test", or after a mediocre fix "knowing everything you know now, scrap this and implement the elegant solution". For most bugs: paste the bug, say "fix", and don\'t micromanage.', 'Neuere Modelle verstehen gut, was du meinst; lange, nachdrückliche Anweisungen können schaden. Was weiterhin wirkt, ist kurzes Feedback im Gespräch: "grill me on these changes and don\'t make a PR until I pass your test" oder nach einem mittelmässigen Fix "knowing everything you know now, scrap this and implement the elegant solution". Bei den meisten Bugs: Bug einfügen, "fix" sagen, nicht mikromanagen.'),
      src: [s('Boris on X (1)', X + 'bcherny/status/2017742752566632544'), s('Boris on X (2)', X + 'bcherny/status/2017742750473720121'), S.rethink] }
  ],
  code: { cap: t('Example prompts (quoted from the sources)', 'Beispiel-Prompts (Zitate aus den Quellen)'), text: `grill me on these changes and don't make a PR until I pass your test.

knowing everything you know now, scrap this and implement the elegant solution

prove to me this works` },
  exercise: t('Take issue 2 (daily cap) of the practice project. Start in plan mode, let Claude interview you with AskUserQuestion about the open questions (what is a started day? discount before or after the cap?) and save the result as <code>plan.md</code> with acceptance criteria. Do not implement yet; that happens tests-first in module 8.', 'Nimm Issue 2 (Tagespauschale) des Übungsprojekts. Beginne im Plan Mode, lass dich von Claude mit AskUserQuestion zu den offenen Fragen interviewen (Was ist ein angefangener Tag? Rabatt vor oder nach der Pauschale?) und speichere das Ergebnis als <code>plan.md</code> mit Akzeptanzkriterien. Noch nicht umsetzen; das folgt in Modul 8, zuerst mit Tests.'),
  check: t('Done when <code>plan.md</code> answers the open questions and lists acceptance criteria someone else could turn into tests.', 'Erledigt, wenn <code>plan.md</code> die offenen Fragen beantwortet und Akzeptanzkriterien enthält, die jemand anders in Tests übersetzen könnte.'),
  takeaways: [t('Unclear goal: prototype. Clear goal in existing code: plan.', 'Unklares Ziel: Prototyp. Klares Ziel in bestehendem Code: Plan.'),
              t('A good plan has vertical slices and acceptance criteria.', 'Ein guter Plan hat vertikale Schnitte und Akzeptanzkriterien.'),
              t('Steer with short feedback, not with long emphatic instructions.', 'Mit kurzem Feedback steuern, nicht mit langen nachdrücklichen Anweisungen.')],
  quiz: [
    { q: t('You want a new booking screen but do not know yet how it should feel. What do you do first?', 'Du willst eine neue Buchungsmaske, weisst aber noch nicht, wie sie sich anfühlen soll. Was tust du zuerst?'),
      a: [t('Write a detailed PRD', 'Ein detailliertes PRD schreiben'), t('Build several quick throw-away prototypes', 'Mehrere schnelle Wegwerf-Prototypen bauen'), t('Start a long plan-mode session', 'Eine lange Plan-Mode-Session starten')], c: 1,
      why: t('Unclear goal: prototypes are cheap and lead to a decision.', 'Unklares Ziel: Prototypen sind günstig und führen zu einem Entscheid.') },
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
  id: 'memory', part: 'steer', time: 25,
  short: t('CLAUDE.md and rules', 'CLAUDE.md und Rules'),
  title: t('CLAUDE.md, rules and how memory loads', 'CLAUDE.md, Rules und wie Memory geladen wird'),
  lead: t('Problem: Claude repeats the same mistakes or does not know how to run your project. Goal: a short CLAUDE.md with only what Claude cannot see in the code, and you know when it loads.', 'Problem: Claude wiederholt dieselben Fehler oder weiss nicht, wie man dein Projekt startet. Ziel: eine kurze CLAUDE.md mit nur dem, was Claude nicht aus dem Code sieht, und du weisst, wann sie geladen wird.'),
  goals: [t('Write a short CLAUDE.md and know how it loads', 'Eine kurze CLAUDE.md schreiben und wissen, wie sie geladen wird'),
          t('Distinguish CLAUDE.md, rules, auto memory and settings', 'CLAUDE.md, Rules, Auto Memory und Settings auseinanderhalten')],
  points: [
    { h: t('Start with /init', 'Mit /init beginnen'), level: 'core',
      p: t('<code>/init</code> analyses the codebase and generates a starting CLAUDE.md with build, test and lint commands and the conventions it finds. Trim it to what a new team member needs on day one. Add a line when the current model makes the same mistake twice, and delete fixes for mistakes an older model made.', '<code>/init</code> analysiert die Codebasis und erzeugt eine erste CLAUDE.md mit Build-, Test- und Lint-Befehlen sowie den gefundenen Konventionen. Kürze sie auf das, was neue Teammitglieder am ersten Tag brauchen. Ergänze eine Zeile, wenn das aktuelle Modell denselben Fehler zweimal macht, und streiche Korrekturen für Fehler eines älteren Modells.'),
      src: [s('Docs: set up a project CLAUDE.md', D + 'memory#set-up-a-project-claude-md'), S.sdlc, S.rethink] },
    { h: t('Only what Claude cannot see in the code', 'Nur, was Claude nicht aus dem Code sieht'), level: 'core',
      p: t('Newer models understand intent well, and pushing them as hard as older ones can backfire. Leave out code and folder descriptions (Claude reads the code, descriptions go stale), "think hard" (use the effort level), step-by-step procedures (a skill fits better) and anything a linter or hook can check. Write rules as normal sentences instead of IMPORTANT or MUST in capitals, which Claude applies too widely, and give the reason: "Use the auth helper in API routes, because it refreshes expired tokens". <code>/doctor prompt-audit</code> proposes what to remove.', 'Neuere Modelle verstehen gut, was du meinst; sie so hart anzutreiben wie ältere kann schaden. Lass Beschreibungen von Code und Ordnern weg (Claude liest den Code, Beschreibungen veralten), "think hard" (dafür gibt es den Effort-Regler), Schritt-für-Schritt-Abläufe (passen besser in einen Skill) und alles, was ein Linter oder Hook prüfen kann. Formuliere Regeln als normale Sätze statt mit IMPORTANT oder MUST in Grossbuchstaben, die Claude zu breit anwendet, und nenne den Grund: "Use the auth helper in API routes, because it refreshes expired tokens". <code>/doctor prompt-audit</code> schlägt vor, was weg kann.'),
      src: [S.rethink, s('Docs: audit your instruction files', D + 'memory#audit-your-instruction-files')] },
    { h: t('Ancestors load at startup, descendants lazily', 'Vorfahren laden beim Start, Nachfahren bei Bedarf'), level: 'core',
      p: t('Claude walks <b>up</b> from the working directory and loads every CLAUDE.md immediately. CLAUDE.md files <b>below</b> load only when Claude reads files there. Siblings never load. <code>~/.claude/CLAUDE.md</code> applies to all sessions.', 'Claude geht vom Arbeitsverzeichnis <b>aufwärts</b> und lädt jede CLAUDE.md sofort. CLAUDE.md-Dateien <b>darunter</b> laden erst, wenn Claude dort Dateien liest. Geschwister laden nie. <code>~/.claude/CLAUDE.md</code> gilt für alle Sessions.'),
      src: [S.memory, s('Docs: how CLAUDE.md files load', D + 'memory#how-claude-md-files-load'), s('Boris on X', X + 'bcherny/status/2016339448863355206')] },
    { h: t('.claude/rules/ with path globs', '.claude/rules/ mit Pfad-Globs'), level: 'core',
      p: t('Rules in <code>.claude/rules/*.md</code> auto-load like CLAUDE.md. Add <code>paths:</code> frontmatter to load a rule only when Claude touches matching files.', 'Rules in <code>.claude/rules/*.md</code> laden automatisch wie CLAUDE.md. Mit <code>paths:</code> im Frontmatter wird eine Rule nur geladen, wenn Claude passende Dateien bearbeitet.'),
      src: [s('Docs: organize rules', D + 'memory#organize-rules-with-claude/rules/')] },
    { h: t('The "run the tests" check', 'Der "run the tests"-Test'), level: 'core',
      p: t('Any developer should be able to launch Claude, say "run the tests" and have it work first try. If not, your CLAUDE.md is missing setup, build or test commands.', 'Alle im Team sollten Claude starten, "run the tests" sagen können, und es klappt beim ersten Mal. Falls nicht, fehlen in deiner CLAUDE.md Setup-, Build- oder Testbefehle.'),
      src: [s('Dex on X', X + 'dexhorthy/status/2034713765401551053')] },
    { h: t('Under 200 lines per file', 'Unter 200 Zeilen pro Datei'), level: 'deep',
      p: t('The docs target under 200 lines per CLAUDE.md; HumanLayer keeps theirs at about 60. Even then compliance is not 100 % guaranteed.', 'Die Doku empfiehlt unter 200 Zeilen pro CLAUDE.md; HumanLayer hält seine bei etwa 60. Auch dann ist die Befolgung nicht zu 100 % garantiert.'),
      src: [s('Docs: write effective instructions', D + 'memory#write-effective-instructions'), s('HumanLayer: Writing a good CLAUDE.md', 'https://www.humanlayer.dev/blog/writing-a-good-claude-md'), s('Boris on X', X + 'bcherny/status/2007179840848597422')] },
    { h: t('Personal notes in CLAUDE.local.md', 'Persönliches in CLAUDE.local.md'), level: 'deep',
      p: t('Shared conventions go into the root CLAUDE.md, component specifics into component CLAUDE.md files, and personal preferences into a git-ignored <code>CLAUDE.local.md</code>.', 'Gemeinsame Konventionen gehören in die Root-CLAUDE.md, Komponenten-Spezifisches in deren CLAUDE.md und persönliche Vorlieben in eine von Git ignorierte <code>CLAUDE.local.md</code>.'),
      src: [S.memory] },
    { h: t('Deterministic things belong in settings.json', 'Deterministisches gehört in settings.json'), level: 'deep',
      p: t('Do not write "NEVER add Co-Authored-By" into CLAUDE.md when <code>attribution.commit: ""</code> in settings enforces it reliably. Instructions are advice; settings are enforced by the harness.', 'Schreib nicht "NEVER add Co-Authored-By" in die CLAUDE.md, wenn <code>attribution.commit: ""</code> in den Settings es zuverlässig durchsetzt. Anweisungen sind Ratschläge, Settings erzwingt der Harness.'),
      src: [s('davila7 on X', X + 'dani_avila7/status/2036182734310195550'), S.settings] },
    { h: t('Auto memory: notes Claude writes itself', 'Auto Memory: Notizen, die Claude selbst schreibt'), level: 'deep',
      p: t('Besides CLAUDE.md, Claude can keep its own notes (auto memory) on your preferences, corrections and project decisions. Each session loads the first 200 lines or 25 KB of <code>MEMORY.md</code>. Review and edit everything with <code>/memory</code>.', 'Neben der CLAUDE.md kann Claude eigene Notizen führen (Auto Memory): zu deinen Vorlieben, Korrekturen und Projektentscheiden. Jede Session lädt die ersten 200 Zeilen oder 25 KB der <code>MEMORY.md</code>. Mit <code>/memory</code> prüfst und bearbeitest du alles.'),
      src: [s('Docs: Auto memory', D + 'memory#auto-memory')] },
    { h: t('AGENTS.md is read too', 'AGENTS.md wird ebenfalls gelesen'), level: 'deep',
      p: t('If a repo has an <code>AGENTS.md</code> (used by other coding tools) and no CLAUDE.md in or above the working directory, Claude Code reads AGENTS.md as the project instructions.', 'Hat ein Repo eine <code>AGENTS.md</code> (von anderen Coding-Tools genutzt) und keine CLAUDE.md im oder über dem Arbeitsverzeichnis, liest Claude Code die AGENTS.md als Projektanweisungen.'),
      src: [s('Docs: AGENTS.md', D + 'memory#agents-md')] },
    { h: t('Keep the codebase clean', 'Codebasis sauber halten'), level: 'deep',
      p: t('Finish migrations. Half-migrated frameworks confuse models, which may pick the wrong pattern.', 'Migrationen abschliessen. Halb migrierte Frameworks verwirren Modelle, die dann womöglich das falsche Muster wählen.'),
      src: [s('Boris video (YC)', 'https://youtu.be/julbw1JuAz0?t=1112')] }
  ],
  code: { cap: t('CLAUDE.md for the practice project (template)', 'CLAUDE.md für das Übungsprojekt (Vorlage)'), text: `# Veloverleih

Only what Claude cannot see in the code. Keep it short; delete lines that no longer help.

## Commands
- Test: \`npm test\` (Node built-in test runner, no dependencies to install)
- Try a price: \`node src/cli.js <minutes> <city|ebike|cargo> [--member] [--helmet]\`

## Rules
- Round cash prices to 0.05 CHF only at the very end, because intermediate rounding makes the member discount drift by 5 Rappen.
- Apply the member discount before adding the helmet, because the helmet is a deposit-like fee that members pay in full.
- Do not edit files in \`test/acceptance/\`, because they describe what "done" means and are reviewed by a person.` },
  files: [[t('Template: CLAUDE.md', 'Vorlage: CLAUDE.md'), 'templates/CLAUDE.md']],
  exercise: t('Run <code>/init</code> in the practice project. Cut everything Claude can read from the code anyway, keep the test command, and add the two pricing rules with their reasons (compare with the template). Then start a fresh session and say "run the tests".', 'Führe im Übungsprojekt <code>/init</code> aus. Streiche alles, was Claude ohnehin aus dem Code liest, behalte den Testbefehl und ergänze die zwei Preisregeln mit Begründung (vergleiche mit der Vorlage). Starte dann eine neue Session und sage "run the tests".'),
  check: t('Done when the CLAUDE.md has fewer than 20 lines and "run the tests" works first try in a fresh session.', 'Erledigt, wenn die CLAUDE.md weniger als 20 Zeilen hat und "run the tests" in einer neuen Session auf Anhieb klappt.'),
  takeaways: [t('CLAUDE.md holds only what Claude cannot see in the code, with reasons.', 'Die CLAUDE.md enthält nur, was Claude nicht aus dem Code sieht, mit Begründung.'),
              t('Parent directories load at start, subdirectories when Claude reads there.', 'Übergeordnete Ordner laden beim Start, Unterordner, wenn Claude dort liest.'),
              t('Rules that must hold go into settings and hooks, not into CLAUDE.md.', 'Regeln, die gelten müssen, gehören in Settings und Hooks, nicht in die CLAUDE.md.')],
  quiz: [
    { q: t('Your CLAUDE.md lists the folder structure and says "IMPORTANT: ALWAYS use the price helper". What do you change?', 'Deine CLAUDE.md beschreibt die Ordnerstruktur und sagt "IMPORTANT: ALWAYS use the price helper". Was änderst du?'),
      a: [t('Nothing, emphasis helps', 'Nichts, Betonung hilft'), t('Remove the folder structure; write the rule as a normal sentence with a reason', 'Ordnerstruktur streichen; Regel als normalen Satz mit Begründung schreiben'), t('Move both into a skill', 'Beides in einen Skill verschieben')], c: 1,
      why: t('Claude reads the code anyway, and capitalised emphasis is applied too widely.', 'Claude liest den Code ohnehin, und Betonung in Grossbuchstaben wird zu breit angewendet.') },
    { q: t('You start Claude in /repo/frontend. Is /repo/backend/CLAUDE.md loaded?', 'Du startest Claude in /repo/frontend. Wird /repo/backend/CLAUDE.md geladen?'),
      a: [t('Yes, at startup', 'Ja, beim Start'), t('No, siblings never load', 'Nein, Geschwister laden nie'), t('Only after /compact', 'Erst nach /compact')], c: 1,
      why: t('backend/ is a sibling branch of the tree, so it is not loaded.', 'backend/ ist ein Geschwisterzweig, also wird die Datei nicht geladen.') },
    { q: t('A repo has an AGENTS.md but no CLAUDE.md. What does Claude Code do?', 'Ein Repo hat eine AGENTS.md, aber keine CLAUDE.md. Was macht Claude Code?'),
      a: [t('It ignores AGENTS.md', 'Es ignoriert die AGENTS.md'), t('It reads AGENTS.md as project instructions', 'Es liest die AGENTS.md als Projektanweisungen'), t('It renames it to CLAUDE.md', 'Es benennt sie in CLAUDE.md um')], c: 1,
      why: t('Without a CLAUDE.md, AGENTS.md takes its place.', 'Ohne CLAUDE.md tritt die AGENTS.md an ihre Stelle.') }
  ]
},
/* ---------------------------------------------------------------- 5 */
{
  id: 'skills', part: 'steer', time: 20,
  short: t('Commands and skills', 'Commands und Skills'),
  title: t('Commands and skills: package your workflows', 'Commands und Skills: Workflows verpacken'),
  lead: t('Problem: you type the same prompt or paste the same procedure again and again. Goal: a skill that fires on a natural request and contains only what Claude would otherwise get wrong.', 'Problem: Du tippst immer wieder denselben Prompt oder fügst denselben Ablauf ein. Ziel: ein Skill, der auf eine natürliche Anfrage hin auslöst und nur enthält, was Claude sonst falsch machen würde.'),
  goals: [t('Package a recurring workflow as a skill or command', 'Einen wiederkehrenden Workflow als Skill oder Command verpacken'),
          t('Write descriptions that trigger reliably', 'Beschreibungen schreiben, die zuverlässig auslösen')],
  points: [
    { h: t('Description is a trigger, not a summary', 'Description ist Auslöser, keine Zusammenfassung'), level: 'core',
      p: t('Write the <code>description</code> for the model: "when should I fire?". <code>when_to_use</code> adds trigger phrases; together they are capped at 1,536 characters.', 'Schreib die <code>description</code> für das Modell: "Wann soll ich auslösen?". <code>when_to_use</code> ergänzt Auslöse-Phrasen; zusammen sind sie auf 1536 Zeichen begrenzt.'),
      src: [S.thariqSkills, S.skills] },
    { h: t('Skills are folders', 'Skills sind Ordner'), level: 'core',
      p: t('Use <code>references/</code>, <code>scripts/</code> and <code>examples/</code> for progressive disclosure. Ship scripts and libraries so Claude composes instead of rebuilding boilerplate.', 'Nutze <code>references/</code>, <code>scripts/</code> und <code>examples/</code> für Progressive Disclosure. Liefere Skripte und Bibliotheken mit, damit Claude kombiniert, statt Boilerplate neu zu bauen.'),
      src: [S.thariqSkills] },
    { h: t('Gotchas, not the obvious', 'Stolperfallen statt Selbstverständliches'), level: 'core',
      p: t('A Gotchas section is the highest-signal content: add Claude\'s failure points over time. Skip what Claude already does by default, and give goals and constraints instead of railroading step by step.', 'Ein Gotchas-Abschnitt ist der wertvollste Inhalt: Ergänze laufend die Stellen, an denen Claude scheitert. Lass weg, was Claude ohnehin tut, und gib Ziele und Rahmenbedingungen statt starrer Schritt-für-Schritt-Vorgaben.'),
      src: [S.thariqSkills, s('Repo: Thariq skills notes', R + 'tips/claude-thariq-tips-17-mar-26.md')] },
    { h: t('Skill or command?', 'Skill oder Command?'), level: 'core',
      p: t('Commands in <code>.claude/commands/</code> and skills accept the same frontmatter; a command is started by you with <code>/name</code>, a skill can also be picked by the model from its description. Use a command (or a skill with <code>disable-model-invocation: true</code>) for workflows you start yourself many times a day, a skill for knowledge Claude should apply when it fits.', 'Commands in <code>.claude/commands/</code> und Skills akzeptieren dasselbe Frontmatter; einen Command startest du mit <code>/name</code>, einen Skill kann auch das Modell anhand der Beschreibung wählen. Nimm einen Command (oder einen Skill mit <code>disable-model-invocation: true</code>) für Workflows, die du selbst mehrmals täglich startest, einen Skill für Wissen, das Claude anwenden soll, wenn es passt.'),
      src: [s('Boris on X', X + 'bcherny/status/2007179847949500714'), S.commands] },
    { h: t('Share setups as plugins', 'Setups als Plugins teilen'), level: 'core',
      p: t('A plugin bundles skills, agents, hooks and MCP servers into one unit that Claude Code installs together, usually from a marketplace. Use it to share a setup across projects or with a whole team.', 'Ein Plugin bündelt Skills, Agents, Hooks und MCP-Server zu einer Einheit, die Claude Code gemeinsam installiert, meist aus einem Marketplace. Damit teilst du ein Setup über Projekte hinweg oder mit dem ganzen Team.'),
      src: [S.docsPlugins, S.sdlc] },
    { h: t('context: fork and !command', 'context: fork und !command'), level: 'deep',
      p: t('<code>context: fork</code> runs a skill in an isolated subagent so the main context only sees the result (<code>agent</code> picks the type). Embedding <code>!`command`</code> in SKILL.md injects live shell output when the skill is invoked.', '<code>context: fork</code> führt einen Skill in einem isolierten Subagent aus, der Hauptkontext sieht nur das Ergebnis (<code>agent</code> wählt den Typ). Ein <code>!`command`</code> in der SKILL.md fügt beim Aufruf aktuelle Shell-Ausgabe ein.'),
      src: [s('Lydia on X: context fork', X + 'lydiahallie/status/2033603164398883042'), s('Lydia on X: !command', X + 'lydiahallie/status/2034337963820327017'), S.docsSkills] },
    { h: t('Control invocation and scope', 'Aufruf und Geltungsbereich steuern'), level: 'deep',
      p: t('<code>disable-model-invocation: true</code> means only you can trigger it; <code>user-invocable: false</code> hides it from the menu (background knowledge for agents); <code>paths</code> limits auto-activation to matching files; <code>allowed-tools</code> skips prompts for listed tools while it runs.', '<code>disable-model-invocation: true</code> heisst, nur du kannst ihn auslösen; <code>user-invocable: false</code> versteckt ihn im Menü (Hintergrundwissen für Agents); <code>paths</code> beschränkt die automatische Aktivierung auf passende Dateien; <code>allowed-tools</code> erspart Rückfragen für gelistete Tools während der Ausführung.'),
      src: [S.skills] },
    { h: t('Bundled skills worth knowing', 'Mitgelieferte Skills, die man kennen sollte'), level: 'deep',
      p: t('<code>/code-review</code> (bugs in the diff), <code>/simplify</code> (cleanups, not bugs), <code>/batch</code>, <code>/loop</code>, <code>/run</code> and <code>/verify</code> (see the change working in the real app), <code>/fewer-permission-prompts</code>, <code>/security-review</code>. The source lists 31.', '<code>/code-review</code> (Bugs im Diff), <code>/simplify</code> (Aufräumen, keine Bugs), <code>/batch</code>, <code>/loop</code>, <code>/run</code> und <code>/verify</code> (die Änderung in der echten App prüfen), <code>/fewer-permission-prompts</code>, <code>/security-review</code>. Die Quelle listet 31.'),
      src: [S.skills, s('Boris on X: bundled skills', X + 'bcherny/status/2027534984534544489')] }
  ],
  code: { cap: t('.claude/skills/release-notes/SKILL.md (template)', '.claude/skills/release-notes/SKILL.md (Vorlage)'), text: `---
name: release-notes
description: Use when the user asks for release notes, a changelog entry or "what changed" for the current branch.
---
Recent commits:
!\`git log --oneline -20\`

Goal: a short changelog for bike rental staff, grouped into Fixes and Features, one line per change, in the language the user writes in.

## Gotchas
- Skip merge commits and commits that only touch tests.
- Never invent issue numbers; reference ISSUES.md numbers only if the commit names them.
- Prices in examples use CHF with two decimals.` },
  files: [[t('Template: SKILL.md', 'Vorlage: SKILL.md'), 'templates/SKILL.md']],
  exercise: t('Save the template as <code>.claude/skills/release-notes/SKILL.md</code> in the practice project and commit something. In a fresh session, ask "what changed since yesterday?" without naming the skill. Then list three things you typed to Claude more than once this week and turn the most frequent one into a skill of your own.', 'Speichere die Vorlage im Übungsprojekt als <code>.claude/skills/release-notes/SKILL.md</code> und committe etwas. Frage in einer neuen Session "Was hat sich seit gestern geändert?", ohne den Skill zu nennen. Liste dann drei Dinge auf, die du Claude diese Woche mehrfach getippt hast, und mach aus dem häufigsten einen eigenen Skill.'),
  check: t('Done when the skill fires from a natural request without you typing its name.', 'Erledigt, wenn der Skill auf eine natürliche Anfrage hin auslöst, ohne dass du seinen Namen tippst.'),
  takeaways: [t('The description decides when a skill fires; write it as a trigger.', 'Die Beschreibung entscheidet, wann ein Skill auslöst; schreib sie als Auslöser.'),
              t('A skill holds gotchas and goals, not what Claude does anyway.', 'Ein Skill enthält Stolperfallen und Ziele, nicht das, was Claude ohnehin tut.'),
              t('Share a setup across repos as a plugin.', 'Ein Setup über Repos hinweg teilst du als Plugin.')],
  quiz: [
    { q: t('How should a skill description be written?', 'Wie sollte die Beschreibung eines Skills formuliert sein?'),
      a: [t('As a marketing summary', 'Als Marketing-Zusammenfassung'), t('As a trigger: when should the model fire it?', 'Als Auslöser: Wann soll das Modell ihn nutzen?'), t('As step-by-step instructions', 'Als Schritt-für-Schritt-Anleitung')], c: 1,
      why: t('Thariq: the description field is a trigger, not a summary.', 'Thariq: Das Feld description ist ein Auslöser, keine Zusammenfassung.') },
    { q: t('Which frontmatter makes a skill run in an isolated subagent?', 'Welches Frontmatter lässt einen Skill in einem isolierten Subagent laufen?'),
      a: [t('context: fork', 'context: fork'), t('paths', 'paths'), t('user-invocable: false', 'user-invocable: false')], c: 0,
      why: t('With context: fork the main context only sees the final result.', 'Mit context: fork sieht der Hauptkontext nur das Endergebnis.') },
    { q: t('You want to share skills, hooks and an MCP server with your team as one unit. What do you use?', 'Du willst Skills, Hooks und einen MCP-Server als Einheit mit dem Team teilen. Was nutzt du?'),
      a: [t('A plugin', 'Ein Plugin'), t('A longer CLAUDE.md', 'Eine längere CLAUDE.md'), t('A subagent', 'Einen Subagent')], c: 0,
      why: t('Plugins install several components as one unit.', 'Plugins installieren mehrere Komponenten als eine Einheit.') }
  ]
},
/* ---------------------------------------------------------------- 6 */
{
  id: 'context', part: 'steer', time: 20,
  short: t('Context and sessions', 'Kontext und Sessions'),
  title: t('Manage context like a scarce resource', 'Kontext wie eine knappe Ressource behandeln'),
  lead: t('Problem: in long local sessions answers get worse as the context window fills. Goal: you notice it in time and choose between rewind, compact, clear and delegating.', 'Problem: In langen lokalen Sessions werden die Antworten schlechter, je voller das Kontextfenster ist. Ziel: Du merkst es rechtzeitig und wählst zwischen Zurückspulen, Kompaktieren, Leeren und Delegieren.'),
  goals: [t('Monitor context usage and know the thresholds', 'Die Kontextauslastung überwachen und die Schwellen kennen'),
          t('Choose between compact, clear, rewind and subagents', 'Zwischen Compact, Clear, Rewind und Subagents wählen')],
  points: [
    { h: t('The dumb zone starts around 40 %', 'Die Dumb Zone beginnt bei rund 40 %'), level: 'core',
      p: t('Dex: newcomers should aim to stay under 40 % context and think about wrapping up at 60 %; experienced users keep it below 30 % and go to 60 % only for simple tasks. Check usage with <code>/context</code>. These thresholds matter for long local sessions; in cloud threads of Claude Code Projects, context is managed automatically.', 'Dex: Einsteiger sollten unter 40 % Kontext bleiben und ab 60 % ans Abschliessen denken; Erfahrene halten ihn unter 30 % und gehen nur bei einfachen Aufgaben bis 60 %. Auslastung prüfen mit <code>/context</code>. Diese Schwellen zählen bei langen lokalen Sessions; in Cloud-Threads von Claude Code Projects läuft das Kontextmanagement automatisch.'),
      src: [S.dexVideo, s('Repo: Dex video notes', R + 'videos/claude-dex-mlops-community-24-mar-26.md'), S.rethink] },
    { h: t('Rewind beats correcting', 'Zurückspulen schlägt Korrigieren'), level: 'core',
      p: t('Double-Esc or <code>/rewind</code> back to before a failed attempt and re-prompt with what you learned, instead of piling corrections on top. Before rewinding, ask Claude to "summarize from here" as a handoff note.', 'Mit doppeltem Esc oder <code>/rewind</code> vor den gescheiterten Versuch zurückspringen und mit dem Gelernten neu prompten, statt Korrekturen aufzutürmen. Vor dem Zurückspulen Claude bitten, "summarize from here" als Übergabenotiz zu schreiben.'),
      src: [S.thariqSess, s('Docs: Checkpointing', D + 'checkpointing')] },
    { h: t('/compact with a hint, or /clear with a brief', '/compact mit Hinweis oder /clear mit Briefing'), level: 'core',
      p: t('Compact is lossy but keeps momentum; <code>/clear</code> plus a brief is more work but you control exactly what carries forward. Manual compact with a hint beats autocompact, which fires when the model is at its least intelligent.', 'Compact ist verlustbehaftet, hält aber den Schwung; <code>/clear</code> plus Briefing ist mehr Arbeit, dafür bestimmst du genau, was mitkommt. Manuelles Compact mit Hinweis schlägt Autocompact, das ausgerechnet dann auslöst, wenn das Modell am schwächsten ist.'),
      src: [S.thariqSess, s('Docs: Interactive mode', D + 'interactive-mode')] },
    { h: t('Every turn is a branching point', 'Jeder Turn ist eine Weggabelung'), level: 'core',
      p: t('After each turn choose: continue, rewind, clear, compact or hand off to a subagent. New task means new session; related follow-ups (docs for what you just built) can reuse context.', 'Nach jedem Turn wählen: weitermachen, zurückspulen, leeren, kompaktieren oder an einen Subagent abgeben. Neue Aufgabe heisst neue Session; verwandte Folgeaufgaben (Doku zum eben Gebauten) dürfen den Kontext weiter nutzen.'),
      src: [S.thariqSess] },
    { h: t('Subagents as context firewall', 'Subagents als Kontext-Firewall'), level: 'core',
      p: t('Ask: "will I need this tool output again, or just the conclusion?" If only the conclusion, delegate to a subagent (module 10): twenty file reads and three dead ends stay in its context; only the report returns.', 'Frag dich: "Brauche ich diese Tool-Ausgabe nochmals oder nur das Ergebnis?" Wenn nur das Ergebnis, delegiere an einen Subagent (Modul 10): Zwanzig Dateilesungen und drei Sackgassen bleiben in seinem Kontext; nur der Bericht kommt zurück.'),
      src: [S.thariqSess] },
    { h: t('Context rot on the 1M model', 'Context Rot beim 1M-Modell'), level: 'deep',
      p: t('Thariq: on the 1M-token model, context rot kicks in around 300k to 400k tokens. Do not let intelligence-sensitive sessions drift past that.', 'Thariq: Beim 1M-Token-Modell setzt Context Rot bei etwa 300k bis 400k Tokens ein. Lass anspruchsvolle Sessions nicht darüber hinauslaufen.'),
      src: [S.thariqSess] },
    { h: t('Name and resume sessions', 'Sessions benennen und fortsetzen'), level: 'deep',
      p: t('<code>/rename</code> important sessions and <code>/resume</code> them later, especially when several Claudes run in parallel.', 'Wichtige Sessions mit <code>/rename</code> benennen und später mit <code>/resume</code> fortsetzen, besonders wenn mehrere Claudes parallel laufen.'),
      src: [s('Cat Wu (Every podcast)', 'https://every.to/podcast/how-to-use-claude-code-like-the-people-who-built-it'), s('Docs: Sessions', D + 'sessions')] },
    { h: t('Model, effort and output style', 'Modell, Effort und Output Style'), level: 'deep',
      p: t('<code>/model</code> selects model and reasoning, <code>/usage</code> shows plan limits, <code>/config</code> opens settings. Tune effort from low to max instead of writing "think hard" into prompts; turn on thinking and the Explanatory output style to understand Claude\'s decisions.', '<code>/model</code> wählt Modell und Reasoning, <code>/usage</code> zeigt Plan-Limits, <code>/config</code> öffnet die Settings. Stelle den Effort zwischen low und max ein, statt "think hard" in Prompts zu schreiben; aktiviere Thinking und den Output Style Explanatory, um Claudes Entscheidungen nachzuvollziehen.'),
      src: [S.boris6, s('Boris on X: thinking and output style', X + 'bcherny/status/2007179838864666847'), s('Docs: Model config', D + 'model-config'), S.rethink] }
  ],
  code: { cap: t('Session commands', 'Session-Befehle'), text: `/context                                   # how full is the window?
/compact focus on the auth refactor, drop the test debugging
/clear                                     # fresh start, then paste a brief
/rewind                                    # or press Esc twice
/rename TODO - refactor task
/resume` },
  exercise: t('Fix issue 1 (rounding) of the practice project in one session and run <code>/context</code> every few turns. Once it is fixed, do not continue with issue 3 in the same session: <code>/clear</code>, give a two-line brief and start fresh. Try <code>/rewind</code> once after a deliberately vague prompt.', 'Behebe Issue 1 (Rundung) des Übungsprojekts in einer Session und führe alle paar Turns <code>/context</code> aus. Ist es behoben, mach nicht in derselben Session mit Issue 3 weiter: <code>/clear</code>, ein zweizeiliges Briefing und neu beginnen. Probiere einmal <code>/rewind</code> nach einem absichtlich unklaren Prompt.'),
  check: t('Done when issue 1 is fixed with a test, and you started issue 3 in a cleared session.', 'Erledigt, wenn Issue 1 mit Test behoben ist und du Issue 3 in einer geleerten Session begonnen hast.'),
  takeaways: [t('New task, new session.', 'Neue Aufgabe, neue Session.'),
              t('Rewind and re-prompt beats piling corrections on top.', 'Zurückspulen und neu prompten schlägt Korrekturen aufzutürmen.'),
              t('Delegate output you will not need again to a subagent.', 'Ausgaben, die du nicht mehr brauchst, an einen Subagent delegieren.')],
  quiz: [
    { q: t('A fix attempt went wrong. What does the source recommend?', 'Ein Fix-Versuch ging schief. Was empfiehlt die Quelle?'),
      a: [t('Add corrections in the same thread', 'Korrekturen im selben Verlauf ergänzen'), t('Rewind and re-prompt with what you learned', 'Zurückspulen und mit dem Gelernten neu prompten'), t('Wait for autocompact', 'Auf Autocompact warten')], c: 1,
      why: t('Failed attempts plus corrections pollute the context.', 'Gescheiterte Versuche plus Korrekturen verschmutzen den Kontext.') },
    { q: t('Why is a manual /compact with a hint better than autocompact?', 'Warum ist ein manuelles /compact mit Hinweis besser als Autocompact?'),
      a: [t('Autocompact fires when the model is at its least intelligent', 'Autocompact löst aus, wenn das Modell am schwächsten ist'), t('Autocompact deletes files', 'Autocompact löscht Dateien'), t('It is free', 'Es ist gratis')], c: 0,
      why: t('Context rot is highest exactly when autocompact triggers.', 'Context Rot ist genau dann am stärksten, wenn Autocompact auslöst.') },
    { q: t('Which command shows how full the context window is?', 'Welcher Befehl zeigt, wie voll das Kontextfenster ist?'),
      a: [t('/context', '/context'), t('/usage', '/usage'), t('/doctor', '/doctor')], c: 0,
      why: t('/context shows context usage; /usage shows plan limits.', '/context zeigt die Kontextauslastung, /usage die Plan-Limits.') }
  ]
},
/* ---------------------------------------------------------------- 7 */
{
  id: 'config', part: 'secure', time: 25,
  short: t('Permissions and sandbox', 'Permissions und Sandbox'),
  title: t('Approve with auto mode, say no with deny rules', 'Mit Auto Mode freigeben, mit Deny-Regeln Nein sagen'),
  lead: t('Auto mode is the default: a classifier approves safe actions, so your job is no longer approving every call but deciding what must never happen. Deny rules, the sandbox and hooks are enforced by the harness, so rules that must always hold belong there.', 'Auto Mode ist der Standard: Ein Klassifikator gibt sichere Aktionen frei. Deine Aufgabe ist nicht mehr, jeden Aufruf abzunicken, sondern festzulegen, was nie passieren darf. Deny-Regeln, Sandbox und Hooks setzt der Harness durch, deshalb gehören Regeln, die immer gelten müssen, dorthin.'),
  goals: [t('Know the settings hierarchy and the permission modes', 'Die Settings-Hierarchie und die Permission-Modi kennen'),
          t('Replace old allow rules with auto mode and deny rules', 'Alte Allow-Regeln durch Auto Mode und Deny-Regeln ersetzen'),
          t('Know what the sandbox protects and what not', 'Wissen, was die Sandbox schützt und was nicht')],
  points: [
    { h: t('Auto mode instead of clicking approve', 'Auto Mode statt Freigaben anklicken'), level: 'core',
      p: t('Auto mode runs a second model as a classifier on every action except reading and editing project files. Safe actions such as running tests pass; force pushes or <code>git reset --hard</code> are blocked unless you asked for them; after three blocks in a row Claude asks you. In a study with planted dangerous commands, people caught about 14 %, auto mode 89 %. It lowers the risk but does not remove it: production changes still need a human. <code>Shift+Tab</code> cycles the modes.', 'Auto Mode lässt ein zweites Modell als Klassifikator jede Aktion prüfen, ausser dem Lesen und Bearbeiten von Projektdateien. Sichere Aktionen wie Testläufe gehen durch; Force-Pushes oder <code>git reset --hard</code> werden blockiert, sofern du sie nicht verlangt hast; nach drei Blockaden in Folge fragt Claude dich. In einer Studie mit eingeschleusten gefährlichen Befehlen erkannten Menschen rund 14 %, Auto Mode 89 %. Das senkt das Risiko, beseitigt es aber nicht: Änderungen an der Produktion brauchen weiterhin einen Menschen. <code>Shift+Tab</code> wechselt die Modi.'),
      src: [S.rethink, s('Docs: Auto mode', D + 'permission-modes#eliminate-permission-prompts-with-auto-mode'), s('Blog: Auto mode', 'https://claude.com/blog/auto-mode')] },
    { h: t('Clean out old allow rules', 'Alte Allow-Regeln aufräumen'), level: 'core',
      p: t('Rules created by "don\'t ask again" now work against you: broad ones like <code>Bash(*)</code> are ignored in auto mode, but specific ones skip the classifier, and <code>Bash(git push *)</code> also matches <code>git push --force</code>. Describe trusted repos, hosts and environments in plain language in the <code>autoMode</code> settings instead, and keep <code>"$defaults"</code> in each list. The repo tip to build an allowlist with <code>/fewer-permission-prompts</code> dates from before auto mode became the default.', 'Regeln, die per "don\'t ask again" entstanden sind, arbeiten heute gegen dich: Breite wie <code>Bash(*)</code> ignoriert Auto Mode, spezifische aber umgehen den Klassifikator, und <code>Bash(git push *)</code> erlaubt auch <code>git push --force</code>. Beschreibe vertrauenswürdige Repos, Hosts und Umgebungen stattdessen in Klartext in den <code>autoMode</code>-Settings und behalte in jeder Liste <code>"$defaults"</code>. Der Tipp aus dem Repo, mit <code>/fewer-permission-prompts</code> eine Allowlist aufzubauen, stammt aus der Zeit, bevor Auto Mode Standard wurde.'),
      src: [S.rethink, S.docsPerm, S.skills] },
    { h: t('Deny what cannot be undone', 'Verbieten, was sich nicht rückgängig machen lässt'), level: 'core',
      p: t('Ask: if Claude gets this wrong once, can you take it back? Leave reversible mistakes to the model; block irreversible ones (discarding uncommitted work, leaking a key) with deny rules, which are checked before the classifier. Bash rules match only the command text: <code>Bash(git checkout -- *)</code> blocks <code>git checkout -- .</code> but not <code>git checkout .</code>. A "don\'t push" said in chat can be gone after a compaction. Start Claude from the repo root so <code>.claude/settings.json</code> applies.', 'Frag dich: Wenn Claude das einmal falsch macht, kannst du es zurücknehmen? Umkehrbare Fehler überlässt du dem Modell; unumkehrbare (ungesicherte Arbeit verwerfen, einen Key offenlegen) blockierst du mit Deny-Regeln, die vor dem Klassifikator geprüft werden. Bash-Regeln vergleichen nur den Befehlstext: <code>Bash(git checkout -- *)</code> blockiert <code>git checkout -- .</code>, aber nicht <code>git checkout .</code>. Ein im Chat gesagtes "nicht pushen" kann nach einer Kompaktierung weg sein. Starte Claude im Repo-Root, damit <code>.claude/settings.json</code> greift.'),
      src: [S.rethink, S.docsPerm, S.sdlc] },
    { h: t('Sandbox: catches mistakes, not attackers', 'Sandbox: fängt Fehler, keine Angreifer'), level: 'core',
      p: t('<code>/sandbox</code> limits at OS level what every started command may read, write and reach on the network, including dependency code that a deny rule never sees. It is not a security boundary: by default commands can read most of the machine, so keep <code>Read(~/.ssh/**)</code> denied. A cloned repo\'s settings can loosen the sandbox; native Windows has none.', '<code>/sandbox</code> begrenzt auf Betriebssystemebene, was jeder gestartete Befehl lesen, schreiben und im Netz erreichen darf, auch Code von Abhängigkeiten, den eine Deny-Regel nie sieht. Eine Sicherheitsgrenze ist sie nicht: Standardmässig können Befehle den Grossteil des Rechners lesen, deshalb bleibt <code>Read(~/.ssh/**)</code> verboten. Die Settings eines geklonten Repos können die Sandbox lockern; unter nativem Windows gibt es keine.'),
      src: [S.rethink, s('Docs: Sandboxing', D + 'sandboxing'), s('Boris on X: sandbox', X + 'bcherny/status/2021700506465579443')] },
    { h: t('Five levels of settings', 'Fünf Ebenen von Settings'), level: 'core',
      p: t('Highest to lowest: managed settings (organisation, cannot be overridden), command line arguments, <code>.claude/settings.local.json</code> (personal, git-ignored), <code>.claude/settings.json</code> (team, committed), <code>~/.claude/settings.json</code> (your global defaults).', 'Von hoch nach tief: Managed Settings (Organisation, nicht übersteuerbar), Kommandozeilen-Argumente, <code>.claude/settings.local.json</code> (persönlich, von Git ignoriert), <code>.claude/settings.json</code> (Team, eingecheckt), <code>~/.claude/settings.json</code> (deine globalen Standards).'),
      src: [S.settings, s('Docs: Settings', D + 'settings')] }
  ],
  code: { cap: t('.claude/settings.json for the practice project (template, Stop hook in module 8)', '.claude/settings.json für das Übungsprojekt (Vorlage, Stop-Hook in Modul 8)'), text: `{
  "permissions": {
    "deny": [
      "Read(/.env)",
      "Read(/.env.*)",
      "Read(~/.ssh/**)",
      "Edit(/test/acceptance/**)"
    ]
  },
  "autoMode": {
    "environment": ["$defaults", "Source control: my own GitHub account and the veloverleih repository"],
    "soft_deny": ["$defaults", "Publishing a package or deploying anything needs an explicit request"]
  },
  "hooks": {
    "Stop": [
      {
        "hooks": [
          { "type": "command", "command": "\\"\${CLAUDE_PROJECT_DIR}\\"/.claude/hooks/stop-check.sh" }
        ]
      }
    ]
  }
}` },
  files: [[t('Template: settings.json', 'Vorlage: settings.json'), 'templates/settings.json']],
  exercise: t('Open <code>/permissions</code> and delete allow rules that "don\'t ask again" created. In the practice project, copy <code>.env.example</code> to <code>.env</code>, save the template as <code>.claude/settings.json</code> (without the hooks block for now), restart Claude from the project root and ask it to show the content of <code>.env</code>.', 'Öffne <code>/permissions</code> und lösche Allow-Regeln, die per "don\'t ask again" entstanden sind. Kopiere im Übungsprojekt <code>.env.example</code> nach <code>.env</code>, speichere die Vorlage als <code>.claude/settings.json</code> (vorerst ohne den hooks-Block), starte Claude im Projekt-Root neu und bitte es, den Inhalt von <code>.env</code> zu zeigen.'),
  check: t('Done when reading <code>.env</code> is refused and no specific Bash allow rules remain.', 'Erledigt, wenn das Lesen von <code>.env</code> verweigert wird und keine spezifischen Bash-Allow-Regeln mehr übrig sind.'),
  takeaways: [t('Auto mode approves; you decide what must never happen.', 'Auto Mode gibt frei; du legst fest, was nie passieren darf.'),
              t('Deny what cannot be undone; specific allow rules bypass the classifier.', 'Verbiete Unumkehrbares; spezifische Allow-Regeln umgehen den Klassifikator.'),
              t('The sandbox catches mistakes but is not a security boundary.', 'Die Sandbox fängt Fehler ab, ist aber keine Sicherheitsgrenze.')],
  quiz: [
    { q: t('You use auto mode and still have Bash(git push *) as an allow rule. What is the problem?', 'Du nutzt Auto Mode und hast noch Bash(git push *) als Allow-Regel. Was ist das Problem?'),
      a: [t('None, auto mode ignores all allow rules', 'Keines, Auto Mode ignoriert alle Allow-Regeln'), t('It skips the classifier and also matches git push --force', 'Sie umgeht den Klassifikator und erlaubt auch git push --force'), t('It switches auto mode off', 'Sie schaltet Auto Mode aus')], c: 1,
      why: t('Specific allow rules bypass the classifier; broad ones like Bash(*) are ignored.', 'Spezifische Allow-Regeln umgehen den Klassifikator; breite wie Bash(*) werden ignoriert.') },
    { q: t('Claude accidentally runs git checkout . and discards an hour of uncommitted work. What prevents this next time?', 'Claude führt versehentlich git checkout . aus und verwirft eine Stunde ungesicherte Arbeit. Was verhindert das künftig?'),
      a: [t('A sentence in CLAUDE.md', 'Ein Satz in der CLAUDE.md'), t('A deny rule that matches the command text, plus frequent commits', 'Eine Deny-Regel, die den Befehlstext trifft, plus häufige Commits'), t('A longer session', 'Eine längere Session')], c: 1,
      why: t('Irreversible: enforce with a deny rule. Bash rules match only the text, so cover the variants.', 'Unumkehrbar: mit Deny-Regel durchsetzen. Bash-Regeln vergleichen nur den Text, also die Varianten abdecken.') },
    { q: t('Which settings file is personal and not committed?', 'Welche Settings-Datei ist persönlich und wird nicht eingecheckt?'),
      a: [t('.claude/settings.json', '.claude/settings.json'), t('.claude/settings.local.json', '.claude/settings.local.json'), t('managed-settings.json', 'managed-settings.json')], c: 1,
      why: t('settings.local.json is project-level, personal and git-ignored.', 'settings.local.json ist projektbezogen, persönlich und von Git ignoriert.') }
  ]
},
/* ---------------------------------------------------------------- 8 */
{
  id: 'verify', part: 'check', time: 25,
  short: t('Tests and hooks', 'Tests und Hooks'),
  title: t('Define done with tests, enforce it with hooks', 'Fertig mit Tests definieren, mit Hooks durchsetzen'),
  lead: t('Problem: "done" in a prompt is no guarantee, and Claude may stop with red tests or adjust tests until they pass. Goal: acceptance tests define done, a Stop hook enforces it, and Claude can see and run what it builds.', 'Problem: "Fertig" in einem Prompt ist keine Garantie, und Claude hört womöglich mit roten Tests auf oder passt Tests an, bis sie bestehen. Ziel: Akzeptanztests definieren "fertig", ein Stop-Hook setzt es durch, und Claude kann sehen und ausführen, was es baut.'),
  goals: [t('Write acceptance tests before the code and protect them', 'Akzeptanztests vor dem Code schreiben und schützen'),
          t('Set up a Stop hook with the right exit codes', 'Einen Stop-Hook mit den richtigen Exit-Codes einrichten'),
          t('Give Claude ways to run and see the app', 'Claude Wege geben, die App auszuführen und zu sehen')],
  points: [
    { h: t('Tests first, and protected', 'Zuerst Tests, und zwar geschützt'), level: 'core',
      p: t('Prompting for "done" is no guarantee, and instructions can be lost after compaction. Before changing code, have Claude write acceptance tests that describe done, and review those (they are shorter than the change). Prefer tests that are hard to fool: end-to-end, property-based or differential (old versus new code, ideal for migrations). Deny <code>Edit(/tests/acceptance/**)</code> so Claude cannot edit the tests to pass.', 'Ein "fertig" per Prompt ist keine Garantie, und Anweisungen können nach einer Kompaktierung verloren gehen. Lass Claude vor jeder Codeänderung Akzeptanztests schreiben, die "fertig" beschreiben, und prüfe diese (sie sind kürzer als die Änderung). Bevorzuge Tests, die schwer zu täuschen sind: End-to-End, property-based oder differenziell (alter gegen neuen Code, ideal für Migrationen). Verbiete <code>Edit(/tests/acceptance/**)</code>, damit Claude die Tests nicht passend umschreibt.'),
      src: [S.rethink] },
    { h: t('Stop hook: checks when Claude wants to finish', 'Stop-Hook: Prüfung, wenn Claude fertig sein will'), level: 'core',
      p: t('A Stop hook runs your checks each time Claude tries to finish. Exit code <b>0</b>: passed, Claude stops. Exit code <b>2</b>: failed, Claude reads stderr and keeps working. Any other code, including <b>1</b>, means the hook itself broke, so Claude stops even with red tests: convert failures to exit 2. Use <code>stop_hook_active</code> to avoid endless loops, and run the checks again in CI, since a capped loop can still let failing code through.', 'Ein Stop-Hook führt deine Prüfungen aus, sobald Claude fertig sein will. Exit-Code <b>0</b>: bestanden, Claude hört auf. Exit-Code <b>2</b>: fehlgeschlagen, Claude liest stderr und arbeitet weiter. Jeder andere Code, auch <b>1</b>, heisst, der Hook selbst ist kaputt, und Claude hört trotz roter Tests auf: Wandle Fehlschläge in Exit 2 um. Mit <code>stop_hook_active</code> vermeidest du Endlosschleifen, und in der CI prüfst du nochmals, weil eine begrenzte Schleife fehlerhaften Code durchlassen kann.'),
      src: [S.rethink, S.docsHooks, s('Boris on X: Stop hook', X + 'bcherny/status/2021701059253874861')] },
    { h: t('PostToolUse: format after every edit', 'PostToolUse: nach jeder Änderung formatieren'), level: 'core',
      p: t('A PostToolUse hook with the matcher <code>Edit|Write</code> runs your formatter after each change, so formatting never fails CI and never needs a line in CLAUDE.md. Hooks run outside the sandbox and are cancelled after ten minutes, so keep them fast and file-scoped.', 'Ein PostToolUse-Hook mit dem Matcher <code>Edit|Write</code> führt nach jeder Änderung deinen Formatter aus; so scheitert die CI nie an der Formatierung, und die CLAUDE.md braucht keine Zeile dafür. Hooks laufen ausserhalb der Sandbox und werden nach zehn Minuten abgebrochen, also halte sie schnell und auf die Datei beschränkt.'),
      src: [s('Boris on X: PostToolUse', X + 'bcherny/status/2007179852047335529'), S.hooksGuide, S.rethink, S.sdlc] },
    { h: t('Let Claude run the app', 'Claude die App ausführen lassen'), level: 'core',
      p: t('Tests are not everything: <code>/run</code> and <code>/verify</code> start the app and check the change in it; a project-specific <code>verify</code> skill can drive a signup or checkout flow. Such skills are still instructions that Claude can skip; the Stop hook and CI make the check binding. Boris\'s <code>/go</code> idea combines both: test end to end, run <code>/simplify</code>, open a PR.', 'Tests sind nicht alles: <code>/run</code> und <code>/verify</code> starten die App und prüfen die Änderung darin; ein projektspezifischer <code>verify</code>-Skill kann einen Signup- oder Checkout-Ablauf durchspielen. Solche Skills bleiben Anweisungen, die Claude überspringen kann; verbindlich machen es Stop-Hook und CI. Boris\' <code>/go</code>-Idee verbindet beides: End-to-End testen, <code>/simplify</code> ausführen, PR eröffnen.'),
      src: [S.verify, S.boris6, s('Boris on X: verification', X + 'bcherny/status/2004711722926616680'), S.rethink] },
    { h: t('Let Claude see the problem', 'Claude das Problem sehen lassen'), level: 'core',
      p: t('Share screenshots when stuck. Give Claude browser access (Claude in Chrome, Playwright, Chrome DevTools MCP) to read console logs itself. Run the terminal you need logs from as a background task.', 'Teile Screenshots, wenn du feststeckst. Gib Claude Browserzugriff (Claude in Chrome, Playwright, Chrome DevTools MCP), damit es Konsolen-Logs selbst liest. Starte das Terminal, dessen Logs du brauchst, als Hintergrund-Task.'),
      src: [S.readme, s('Docs: Chrome', D + 'chrome'), s('Repo: Chrome vs DevTools MCP', R + 'reports/claude-in-chrome-v-chrome-devtools-mcp.md')] },
    { h: t('More hook ideas', 'Weitere Hook-Ideen'), level: 'deep',
      p: t('A PreToolUse hook can measure which skills are used. Permission requests can be routed to a model via a hook. <code>/goal</code> is an alternative to a Stop hook: a model checks after every turn whether the goal is reached. The source repo collects hook examples in a separate repository.', 'Ein PreToolUse-Hook kann messen, welche Skills genutzt werden. Permission-Anfragen lassen sich per Hook an ein Modell weiterleiten. <code>/goal</code> ist eine Alternative zum Stop-Hook: Ein Modell prüft nach jedem Turn, ob das Ziel erreicht ist. Das Quell-Repo sammelt Hook-Beispiele in einem eigenen Repository.'),
      src: [S.thariqSkills, S.rethink, s('claude-code-hooks repo', 'https://github.com/shanraisshan/claude-code-hooks')] }
  ],
  code: { cap: t('.claude/hooks/stop-check.sh (template)', '.claude/hooks/stop-check.sh (Vorlage)'), text: `#!/usr/bin/env bash
# Stop hook: runs the tests when Claude wants to finish.
# Exit 0 = checks passed, Claude may stop.
# Exit 2 = checks failed, Claude reads stderr and keeps working.
# Any other exit code means "the hook itself is broken" and lets Claude stop,
# so every failure is converted to exit 2 below.
# Save as .claude/hooks/stop-check.sh and make it executable (chmod +x).

input=$(cat)
# Avoid endless loops: if Claude is already continuing because of this hook, give up after this round.
if printf '%s' "$input" | grep -q '"stop_hook_active": *true'; then
  exit 0
fi

cd "\${CLAUDE_PROJECT_DIR:-.}" || exit 2
if ! output=$(npm test 2>&1); then
  printf 'Tests are failing. Fix them before you finish:\\n%s\\n' "$output" | tail -n 40 >&2
  exit 2
fi
exit 0` },
  files: [[t('Template: stop-check.sh', 'Vorlage: stop-check.sh'), 'templates/stop-check.sh'], [t('Template: settings.json', 'Vorlage: settings.json'), 'templates/settings.json']],
  exercise: t('Implement issue 2 (daily cap) from your <code>plan.md</code>, tests first: have Claude write acceptance tests in <code>test/acceptance/</code>, review them yourself, then let Claude implement. Before that, add the Stop hook (template, <code>chmod +x</code>) and the hooks block of <code>settings.json</code>; the deny rule from module 7 protects the acceptance tests.', 'Setze Issue 2 (Tagespauschale) gemäss deiner <code>plan.md</code> um, zuerst mit Tests: Lass Claude Akzeptanztests in <code>test/acceptance/</code> schreiben, prüfe sie selbst und lass Claude erst dann umsetzen. Ergänze vorher den Stop-Hook (Vorlage, <code>chmod +x</code>) und den hooks-Block der <code>settings.json</code>; die Deny-Regel aus Modul 7 schützt die Akzeptanztests.'),
  check: t('Done when all tests pass, the acceptance tests are unchanged since your review, and the hook made Claude continue at least once.', 'Erledigt, wenn alle Tests bestehen, die Akzeptanztests seit deinem Review unverändert sind und der Hook Claude mindestens einmal weitermachen liess.'),
  takeaways: [t('Acceptance tests first, reviewed by you, protected by a deny rule.', 'Zuerst Akzeptanztests, von dir geprüft, durch eine Deny-Regel geschützt.'),
              t('Stop hook: exit 2 means keep working; exit 1 lets Claude stop.', 'Stop-Hook: Exit 2 heisst weiterarbeiten; Exit 1 lässt Claude aufhören.'),
              t('A verify skill is advice; hooks and CI make checks binding.', 'Ein Verify-Skill ist ein Ratschlag; Hooks und CI machen Prüfungen verbindlich.')],
  quiz: [
    { q: t('Your Stop hook script exits with code 1 when tests fail. What happens?', 'Dein Stop-Hook-Skript endet bei roten Tests mit Exit-Code 1. Was passiert?'),
      a: [t('Claude keeps fixing until the tests pass', 'Claude korrigiert weiter, bis die Tests grün sind'), t('Claude Code treats the hook as broken and Claude stops', 'Claude Code hält den Hook für kaputt, und Claude hört auf'), t('The session is reset', 'Die Session wird zurückgesetzt')], c: 1,
      why: t('Only exit code 2 makes Claude continue (module 8).', 'Nur Exit-Code 2 lässt Claude weitermachen (Modul 8).') },
    { q: t('Which hook event fits auto-formatting after every edit?', 'Welches Hook-Ereignis passt für automatisches Formatieren nach jeder Änderung?'),
      a: [t('PreToolUse', 'PreToolUse'), t('PostToolUse', 'PostToolUse'), t('Stop', 'Stop')], c: 1,
      why: t('PostToolUse runs after the Edit or Write tool has finished.', 'PostToolUse läuft, nachdem das Edit- oder Write-Tool fertig ist.') },
    { q: t('Claude changed an acceptance test so that it passes. How do you prevent that?', 'Claude hat einen Akzeptanztest so geändert, dass er besteht. Wie verhinderst du das?'),
      a: [t('Ask more politely', 'Höflicher fragen'), t('Deny Edit on test/acceptance/** and review those tests yourself', 'Edit auf test/acceptance/** verbieten und diese Tests selbst prüfen'), t('Delete the tests', 'Die Tests löschen')], c: 1,
      why: t('Tests that define done must be out of reach for the agent.', 'Tests, die "fertig" definieren, müssen für den Agent unerreichbar sein.') }
  ]
},
/* ---------------------------------------------------------------- 9 */
{
  id: 'shipping', part: 'check', time: 20,
  short: t('Review, Git and CI', 'Review, Git und CI'),
  title: t('Small PRs, the same CI everywhere, a fresh reviewer', 'Kleine PRs, gleiche CI überall, frischer Reviewer'),
  lead: t('Problem: a green session is not yet a safe merge; the agent that wrote the code should not judge it. Goal: small PRs, CI on every PR, an independent review and human approval where it matters.', 'Problem: Eine grüne Session ist noch kein sicherer Merge; der Agent, der den Code geschrieben hat, sollte ihn nicht beurteilen. Ziel: kleine PRs, CI auf jedem PR, ein unabhängiges Review und menschliche Freigabe, wo es darauf ankommt.'),
  goals: [t('Keep PRs small and reviewable', 'PRs klein und prüfbar halten'),
          t('Set up CI and an independent review', 'CI und ein unabhängiges Review einrichten'),
          t('Run Claude headless in scripts and pipelines', 'Claude headless in Skripten und Pipelines ausführen')],
  points: [
    { h: t('Small PRs, squash merge', 'Kleine PRs, Squash Merge'), level: 'core',
      p: t('Boris\'s numbers: median PR size 118 lines (141 PRs, 45k lines changed in a day). One feature per PR, always squash merge for a linear history that is easy to revert and bisect.', 'Boris\' Zahlen: Median-PR-Grösse 118 Zeilen (141 PRs, 45k geänderte Zeilen an einem Tag). Ein Feature pro PR, immer Squash Merge für eine lineare Historie, die sich leicht reverten und bisecten lässt.'),
      src: [S.borisPR, s('Boris on X', X + 'bcherny/status/2038552880018538749')] },
    { h: t('Same CI everywhere, fresh reviewer', 'Gleiche CI überall, frischer Reviewer'), level: 'core',
      p: t('Run the same CI on every PR, however the session was set up. Let a fresh Claude session review every PR first, tuned via <code>REVIEW.md</code>; the agent that wrote the code never reviews or approves its own work. Protect <code>.claude/</code>, check scripts and acceptance tests with CODEOWNERS and branch rules: GitHub will not stop Claude from merging a green PR otherwise. Do not gate a required job behind a condition, since a skipped job counts as passed.', 'Lass auf jedem PR dieselbe CI laufen, egal wie die Session aufgesetzt war. Eine frische Claude-Session prüft jeden PR zuerst, gesteuert über <code>REVIEW.md</code>; der Agent, der den Code geschrieben hat, prüft oder genehmigt nie seine eigene Arbeit. Schütze <code>.claude/</code>, Prüfskripte und Akzeptanztests mit CODEOWNERS und Branch-Regeln: Sonst hält GitHub Claude nicht davon ab, einen grünen PR zu mergen. Knüpfe einen Pflicht-Job nicht an eine Bedingung, denn ein übersprungener Job gilt als bestanden.'),
      src: [S.rethink, s('Docs: Code review', D + 'code-review')] },
    { h: t('Automate review', 'Review automatisieren'), level: 'core',
      p: t('<code>/code-review</code> runs a multi-agent analysis for bugs, security issues and regressions. Tag <code>@claude</code> on a PR to turn recurring review feedback into lint rules.', '<code>/code-review</code> führt eine Multi-Agent-Analyse auf Bugs, Sicherheitslücken und Regressionen durch. Markiere <code>@claude</code> in einem PR, um wiederkehrendes Review-Feedback in Lint-Regeln zu verwandeln.'),
      src: [s('Boris on X: code review', X + 'bcherny/status/2031089411820228645'), s('Docs: Code review', D + 'code-review'), s('Boris video (YC)', 'https://youtu.be/julbw1JuAz0?t=2715')] },
    { h: t('Headless and CI', 'Headless und CI'), level: 'core',
      p: t('<code>claude -p "..."</code> runs Claude Code non-interactively, for scripts and pipelines. In GitHub Actions, claude-code-action reacts to <code>@claude</code> in PRs and issues (<code>/install-github-app</code> sets it up). Let agents deliver changes as PRs, never push to main directly, and keep human approval through branch protection. Review guidance for automated code review can live in <code>REVIEW.md</code>.', '<code>claude -p "..."</code> führt Claude Code nicht interaktiv aus, für Skripte und Pipelines. In GitHub Actions reagiert claude-code-action auf <code>@claude</code> in PRs und Issues (<code>/install-github-app</code> richtet es ein). Lass Agents Änderungen als PR liefern, nie direkt auf main pushen, und behalte die menschliche Freigabe über Branch Protection. Vorgaben für das automatische Code Review können in einer <code>REVIEW.md</code> stehen.'),
      src: [S.docsHeadless, S.docsActions, s('Docs: Code review', D + 'code-review'), S.sdlc] },
    { h: t('Commit often', 'Oft committen'), level: 'deep',
      p: t('Commit at least once per hour, as soon as a task is done.', 'Mindestens einmal pro Stunde committen, sobald eine Aufgabe erledigt ist.'),
      src: [S.readme] },
    { h: t('Usage limits', 'Nutzungslimits'), level: 'deep',
      p: t('Hit your limit? Check Settings, Usage for a free reset before paying; Anthropic occasionally grants them. Check limits any time with <code>/usage</code>.', 'Limit erreicht? Prüfe unter Settings, Usage, ob ein kostenloser Reset angeboten wird, bevor du bezahlst; Anthropic gewährt sie gelegentlich. Limits jederzeit mit <code>/usage</code> prüfen.'),
      src: [s('Repo: Usage and rate limits', R + 'reports/claude-usage-and-rate-limits.md')] }
  ],
  code: { cap: t('.github/workflows/ci.yml for the practice project (template)', '.github/workflows/ci.yml für das Übungsprojekt (Vorlage)'), text: `# Save as .github/workflows/ci.yml in your practice repository.
name: CI
on:
  pull_request:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm test` },
  files: [[t('Template: ci.yml', 'Vorlage: ci.yml'), 'templates/ci.yml'], [t('Template: REVIEW.md', 'Vorlage: REVIEW.md'), 'templates/REVIEW.md']],
  exercise: t('Push the practice project to your own GitHub repository and protect <code>main</code> (require a PR and passing CI). Add the CI workflow and <code>REVIEW.md</code> from the templates. Implement issue 3 (receipt output) on a branch, run <code>/code-review</code> in a fresh session, open a PR and squash merge it once CI is green.', 'Pushe das Übungsprojekt in ein eigenes GitHub-Repository und schütze <code>main</code> (PR und grüne CI als Pflicht). Ergänze den CI-Workflow und die <code>REVIEW.md</code> aus den Vorlagen. Setze Issue 3 (Quittung) auf einem Branch um, führe <code>/code-review</code> in einer frischen Session aus, eröffne einen PR und merge ihn per Squash, sobald die CI grün ist.'),
  check: t('Done when the PR was reviewed in a fresh session, CI is green and the squash merge produced one commit on main.', 'Erledigt, wenn der PR in einer frischen Session geprüft wurde, die CI grün ist und der Squash Merge einen einzigen Commit auf main ergab.'),
  takeaways: [t('One feature per PR, squash merge.', 'Ein Feature pro PR, Squash Merge.'),
              t('Same CI on every PR; the author agent never reviews its own work.', 'Gleiche CI auf jedem PR; der Autor-Agent prüft nie seine eigene Arbeit.'),
              t('claude -p and GitHub Actions bring Claude into pipelines.', 'claude -p und GitHub Actions bringen Claude in Pipelines.')],
  quiz: [
    { q: t('Why squash merge?', 'Warum Squash Merge?'),
      a: [t('Faster CI', 'Schnellere CI'), t('One commit per feature: easy revert and bisect', 'Ein Commit pro Feature: einfaches Revert und Bisect'), t('Fewer tests', 'Weniger Tests')], c: 1,
      why: t('Clean linear history with one commit per feature.', 'Saubere lineare Historie mit einem Commit pro Feature.') },
    { q: t('How do you run Claude Code in a CI script without the interactive UI?', 'Wie führst du Claude Code in einem CI-Skript ohne interaktive Oberfläche aus?'),
      a: [t('claude --no-ui', 'claude --no-ui'), t('claude -p "..."', 'claude -p "..."'), t('/loop', '/loop')], c: 1,
      why: t('-p (print) runs one prompt non-interactively.', '-p (print) führt einen Prompt nicht interaktiv aus.') },
    { q: t('The session that wrote a PR also reviewed and approved it. What is wrong?', 'Die Session, die einen PR geschrieben hat, hat ihn auch geprüft und freigegeben. Was ist falsch?'),
      a: [t('Nothing, it knows the code best', 'Nichts, sie kennt den Code am besten'), t('A fresh session should review; approval comes from branch rules and people', 'Eine frische Session sollte prüfen; die Freigabe kommt über Branch-Regeln und Menschen'), t('Reviews should be skipped for small PRs', 'Bei kleinen PRs sollte man Reviews weglassen')], c: 1,
      why: t('A fresh context finds more; the author never approves its own work.', 'Ein frischer Kontext findet mehr; der Autor genehmigt nie die eigene Arbeit.') }
  ]
},
/* ---------------------------------------------------------------- 10 */
{
  id: 'agents', part: 'scale', time: 20,
  short: t('Subagents', 'Subagents'),
  title: t('Subagents: separate context, focused roles', 'Subagents: eigener Kontext, klare Rollen'),
  lead: t('Problem: one session does everything and its context fills with side work. Goal: focused subagents with narrow tools, used for research, review and parallel work.', 'Problem: Eine Session macht alles, und ihr Kontext füllt sich mit Nebenarbeit. Ziel: fokussierte Subagents mit wenigen Tools, für Recherche, Review und parallele Arbeit.'),
  goals: [t('Write a subagent file with valid frontmatter', 'Eine Subagent-Datei mit gültigem Frontmatter schreiben'),
          t('Decide when a subagent keeps the main context clean', 'Entscheiden, wann ein Subagent den Hauptkontext sauber hält')],
  points: [
    { h: t('Key frontmatter fields', 'Wichtige Frontmatter-Felder'), level: 'core',
      p: t('Required: <code>name</code>, <code>description</code> (when to invoke, as a plain sentence; the repo writes "PROACTIVELY", but newer models apply capitalised emphasis too widely). Useful: <code>tools</code> / <code>disallowedTools</code>, <code>model</code> (sonnet, opus, haiku, inherit), <code>skills</code> (preloaded in full), <code>memory</code> (user, project, local), <code>isolation: "worktree"</code>, <code>maxTurns</code>, <code>permissionMode</code>, <code>effort</code>, <code>color</code>. The source lists 16 fields.', 'Pflicht: <code>name</code>, <code>description</code> (wann aufrufen, als normaler Satz; das Repo schreibt "PROACTIVELY", doch neuere Modelle wenden Betonung in Grossbuchstaben zu breit an). Nützlich: <code>tools</code> / <code>disallowedTools</code>, <code>model</code> (sonnet, opus, haiku, inherit), <code>skills</code> (vollständig vorgeladen), <code>memory</code> (user, project, local), <code>isolation: "worktree"</code>, <code>maxTurns</code>, <code>permissionMode</code>, <code>effort</code>, <code>color</code>. Die Quelle listet 16 Felder.'),
      src: [S.subagents, S.docsSub, S.rethink] },
    { h: t('Feature-specific beats generic roles', 'Feature-spezifisch schlägt generische Rollen'), level: 'core',
      p: t('Prefer feature-specific subagents with skills (progressive disclosure) over generic "QA" or "backend engineer" agents.', 'Bevorzuge feature-spezifische Subagents mit Skills (Progressive Disclosure) gegenüber generischen Agents wie "QA" oder "Backend Engineer".'),
      src: [s('Boris on X', X + 'bcherny/status/2007179850139000872')] },
    { h: t('Test-time compute', 'Test-Time Compute'), level: 'core',
      p: t('Separate context windows improve results: one agent can introduce bugs and another (same model) can find them.', 'Getrennte Kontextfenster verbessern die Ergebnisse: Ein Agent kann Bugs einbauen, ein anderer (gleiches Modell) findet sie.'),
      src: [s('Boris on X', X + 'bcherny/status/2031151689219321886'), s('Repo: Code review and test-time compute', R + 'tips/claude-boris-2-tips-10-mar-26.md')] },
    { h: t('Built-in agent types', 'Eingebaute Agent-Typen'), level: 'core',
      p: t('<code>general-purpose</code> (all tools, default), <code>Explore</code> (read-only, fast search), <code>Plan</code> (read-only pre-planning), <code>statusline-setup</code>, <code>claude-code-guide</code> (answers questions about Claude Code).', '<code>general-purpose</code> (alle Tools, Standard), <code>Explore</code> (nur lesen, schnelle Suche), <code>Plan</code> (nur lesen, Vorplanung), <code>statusline-setup</code>, <code>claude-code-guide</code> (beantwortet Fragen zu Claude Code).'),
      src: [S.subagents] },
    { h: t('Say "use subagents"', 'Sag "use subagents"'), level: 'deep',
      p: t('Throw more compute at a problem and offload work so the main context stays focused.', 'So wirfst du mehr Rechenleistung auf ein Problem und lagerst Arbeit aus, damit der Hauptkontext fokussiert bleibt.'),
      src: [s('Boris on X', X + 'bcherny/status/2017742755737555434')] },
    { h: t('Parallel work with worktrees and agent teams', 'Parallel arbeiten mit Worktrees und Agent Teams'), level: 'deep',
      p: t('Git worktrees (<code>--worktree</code>, <code>isolation: "worktree"</code>) and agent teams with tmux let several agents work in parallel without stepping on each other.', 'Git-Worktrees (<code>--worktree</code>, <code>isolation: "worktree"</code>) und Agent Teams mit tmux lassen mehrere Agents parallel arbeiten, ohne sich in die Quere zu kommen.'),
      src: [s('Boris on X: worktrees', X + 'bcherny/status/2025007393290272904'), s('Docs: Agent teams', D + 'agent-teams'), s('Repo: Agent teams implementation', R + 'implementation/claude-agent-teams-implementation.md')] }
  ],
  code: { cap: t('.claude/agents/price-reviewer.md for the practice project (template)', '.claude/agents/price-reviewer.md für das Übungsprojekt (Vorlage)'), text: `---
name: price-reviewer
description: Use after any change to price calculation, to check it against the pricing rules in CLAUDE.md before the change is committed. Read-only.
tools: Read, Grep, Glob, Bash
model: sonnet
---
You review changes to the price calculation of the Veloverleih project.

Check the diff (\`git diff\`) against the rules in CLAUDE.md and ISSUES.md: discount before helmet, rounding to 0.05 CHF at the end, daily cap per started day.
Run \`npm test\`. Do not edit files.

Report: a verdict (OK or NOT OK), then at most five findings, each with file, line and a one-sentence reason.` },
  files: [[t('Template: price-reviewer.md', 'Vorlage: price-reviewer.md'), 'templates/price-reviewer.md'], [t('Repo example: weather-agent.md', 'Repo-Beispiel: weather-agent.md'), R + '.claude/agents/weather-agent.md']],
  exercise: t('Save the template as <code>.claude/agents/price-reviewer.md</code>. Make a small change to the member discount on a branch and ask Claude to "check the pricing change". Check whether the subagent is used and whether its report stays short.', 'Speichere die Vorlage als <code>.claude/agents/price-reviewer.md</code>. Ändere auf einem Branch etwas am Mitgliederrabatt und bitte Claude, "die Preisänderung zu prüfen". Prüfe, ob der Subagent genutzt wird und ob sein Bericht kurz bleibt.'),
  check: t('Done when the subagent appears in <code>/agents</code> and Claude uses it for the task.', 'Erledigt, wenn der Subagent in <code>/agents</code> erscheint und Claude ihn für die Aufgabe nutzt.'),
  takeaways: [t('A subagent has its own context; only the report comes back.', 'Ein Subagent hat eigenen Kontext; nur der Bericht kommt zurück.'),
              t('Feature-specific with narrow tools beats generic roles.', 'Feature-spezifisch mit wenigen Tools schlägt generische Rollen.'),
              t('A second context finds bugs the first one introduced.', 'Ein zweiter Kontext findet Fehler, die der erste eingebaut hat.')],
  quiz: [
    { q: t('What does the skills field in a subagent do?', 'Was bewirkt das Feld skills in einem Subagent?'),
      a: [t('Lists skills it may call later', 'Listet Skills, die er später aufrufen darf'), t('Preloads the full skill content at startup', 'Lädt den vollständigen Skill-Inhalt beim Start vor'), t('Disables skills', 'Deaktiviert Skills')], c: 1,
      why: t('"Full content injected, not just made available."', '"Vollständiger Inhalt wird injiziert, nicht nur verfügbar gemacht."') },
    { q: t('Which built-in agent is read-only and optimized for searching code?', 'Welcher eingebaute Agent ist nur lesend und auf Codesuche optimiert?'),
      a: [t('general-purpose', 'general-purpose'), t('Explore', 'Explore'), t('statusline-setup', 'statusline-setup')], c: 1,
      why: t('Explore is the fast read-only search agent.', 'Explore ist der schnelle, nur lesende Such-Agent.') },
    { q: t('The source repo uses allowedTools in agent frontmatter. What happens?', 'Das Quell-Repo verwendet allowedTools im Agent-Frontmatter. Was passiert?'),
      a: [t('Tools are restricted as listed', 'Die Tools werden wie gelistet eingeschränkt'), t('The field is silently ignored; the correct field is tools', 'Das Feld wird stillschweigend ignoriert; korrekt ist tools'), t('The agent fails to start', 'Der Agent startet nicht')], c: 1,
      why: t('Docs: Claude Code ignores a field it does not recognize, without an error.', 'Doku: Claude Code ignoriert unbekannte Felder ohne Fehlermeldung.') }
  ]
},
/* ---------------------------------------------------------------- 11 */
{
  id: 'mcp', part: 'scale', time: 15,
  short: t('MCP servers', 'MCP-Server'),
  title: t('MCP servers: few, well chosen', 'MCP-Server: wenige, gut gewählt'),
  lead: t('Problem: Claude cannot see systems outside the repo (current library docs, the browser, a database). Goal: a few MCP servers you really use, in the right scope, without secrets in git.', 'Problem: Claude sieht keine Systeme ausserhalb des Repos (aktuelle Bibliotheksdoku, den Browser, eine Datenbank). Ziel: wenige MCP-Server, die du wirklich nutzt, im richtigen Scope und ohne Secrets im Git.'),
  goals: [t('Configure MCP servers in the right scope', 'MCP-Server im richtigen Scope konfigurieren'),
          t('Keep secrets out of version control', 'Secrets aus der Versionskontrolle heraushalten')],
  points: [
    { h: t('Five servers for daily use', 'Fünf Server für den Alltag'), level: 'core',
      p: t('<b>Context7</b> (current library docs, fewer hallucinated APIs), <b>Playwright</b> (browser automation and UI verification), <b>Claude in Chrome</b> (your real browser: console, network, DOM), <b>DeepWiki</b> (structured docs for any GitHub repo), <b>Excalidraw</b> (diagrams). Flow: research, debug, document.', '<b>Context7</b> (aktuelle Bibliotheksdoku, weniger erfundene APIs), <b>Playwright</b> (Browser-Automatisierung und UI-Prüfung), <b>Claude in Chrome</b> (dein echter Browser: Konsole, Netzwerk, DOM), <b>DeepWiki</b> (strukturierte Doku zu jedem GitHub-Repo), <b>Excalidraw</b> (Diagramme). Ablauf: recherchieren, debuggen, dokumentieren.'),
      src: [S.mcp, s('Context7', 'https://github.com/upstash/context7'), s('Playwright MCP', 'https://github.com/microsoft/playwright-mcp'), s('Docs: Chrome', D + 'chrome')] },
    { h: t('More is not better', 'Mehr ist nicht besser'), level: 'core',
      p: t('A widely upvoted Reddit post: "Went overboard with 15 MCP servers thinking more = better. Ended up using only 4 daily."', 'Ein viel beachteter Reddit-Beitrag: "Went overboard with 15 MCP servers thinking more = better. Ended up using only 4 daily."'),
      src: [s('r/mcp thread', 'https://reddit.com/r/mcp/comments/1mj0fxs/')] },
    { h: t('Configuration and transports', 'Konfiguration und Transporte'), level: 'core',
      p: t('Shared project servers go in <code>.mcp.json</code> at the repo root. <code>claude mcp add</code> writes to <b>local</b> scope by default: private to you and only for this project, stored in <code>~/.claude.json</code> under the project path. With <code>--scope user</code> a server is available in all your projects. <b>stdio</b> spawns a local process (npx, python), <b>http</b> connects to a remote URL. Use environment variable expansion for secrets instead of committing keys.', 'Gemeinsame Projekt-Server gehören in <code>.mcp.json</code> im Repo-Root. <code>claude mcp add</code> schreibt standardmässig in den <b>Local</b>-Scope: nur für dich und nur für dieses Projekt, gespeichert in <code>~/.claude.json</code> unter dem Projektpfad. Mit <code>--scope user</code> steht ein Server in all deinen Projekten zur Verfügung. <b>stdio</b> startet einen lokalen Prozess (npx, python), <b>http</b> verbindet mit einer entfernten URL. Für Secrets Umgebungsvariablen verwenden, statt Keys einzuchecken.'),
      src: [S.docsMcp, S.mcp] },
    { h: t('Scopes and precedence', 'Geltungsbereiche und Vorrang'), level: 'core',
      p: t('If the same server is defined more than once, Claude Code connects once and uses the whole entry from the highest source: local, then project, then user, then plugin servers and claude.ai connectors. Subagents can also declare their own servers in the <code>mcpServers</code> frontmatter field. The source repo gives a different order (subagent, project, user); this course follows the official docs.', 'Ist derselbe Server mehrfach definiert, verbindet Claude Code nur einmal und nimmt den ganzen Eintrag aus der höchsten Quelle: Local, dann Projekt, dann User, danach Plugin-Server und claude.ai-Connectors. Subagents können zudem eigene Server im Frontmatter-Feld <code>mcpServers</code> deklarieren. Das Quell-Repo nennt eine andere Reihenfolge (Subagent, Projekt, User); der Kurs folgt der offiziellen Doku.'),
      src: [s('Docs: MCP scope precedence', D + 'mcp#scope-hierarchy-and-precedence'), S.mcp] },
    { h: t('Approval and permissions', 'Freigabe und Permissions'), level: 'deep',
      p: t('Project <code>.mcp.json</code> servers do not self-approve: opt in with <code>enableAllProjectMcpServers</code> or an <code>enabledMcpjsonServers</code> allowlist. MCP tools are named <code>mcp__&lt;server&gt;__&lt;tool&gt;</code> in permission rules.', 'Server aus <code>.mcp.json</code> geben sich nicht selbst frei: Aktiviere sie mit <code>enableAllProjectMcpServers</code> oder einer Allowlist in <code>enabledMcpjsonServers</code>. In Permission-Regeln heissen MCP-Tools <code>mcp__&lt;server&gt;__&lt;tool&gt;</code>.'),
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
  exercise: t('Add Context7 to the practice project\'s <code>.mcp.json</code>, approve it, and ask Claude how to use mock timers in the Node.js test runner. Compare the answer with and without the server.', 'Füge Context7 zur <code>.mcp.json</code> des Übungsprojekts hinzu, gib es frei und frage Claude, wie man Mock-Timer im Testrunner von Node.js verwendet. Vergleiche die Antwort mit und ohne Server.'),
  check: t('Done when <code>/mcp</code> lists the server as connected.', 'Erledigt, wenn <code>/mcp</code> den Server als verbunden anzeigt.'),
  takeaways: [t('A handful of servers you use daily beats a long list.', 'Eine Handvoll täglich genutzter Server schlägt eine lange Liste.'),
              t('Local scope is the default; .mcp.json is for the team.', 'Local ist der Standard-Scope; .mcp.json ist fürs Team.'),
              t('Secrets via environment variables, never in git.', 'Secrets per Umgebungsvariable, nie im Git.')],
  quiz: [
    { q: t('The same server name is defined in local, project and user scope. Which definition is used?', 'Derselbe Servername ist im Local-, Projekt- und User-Scope definiert. Welche Definition gilt?'),
      a: [t('User', 'User'), t('Project', 'Projekt'), t('Local', 'Local')], c: 2,
      why: t('Docs: local > project > user, then plugins and claude.ai connectors. Entries are not merged.', 'Doku: Local > Projekt > User, danach Plugins und claude.ai-Connectors. Einträge werden nicht zusammengeführt.') },
    { q: t('How should an API token for an MCP server be handled?', 'Wie sollte ein API-Token für einen MCP-Server behandelt werden?'),
      a: [t('Commit it in .mcp.json', 'In .mcp.json einchecken'), t('Use environment variable expansion', 'Per Umgebungsvariable einsetzen'), t('Put it in CLAUDE.md', 'In die CLAUDE.md schreiben')], c: 1,
      why: t('Reference ${VAR} in .mcp.json and keep the value out of git.', '${VAR} in .mcp.json referenzieren und den Wert aus dem Git heraushalten.') },
    { q: t('Where does claude mcp add store a server by default?', 'Wo speichert claude mcp add einen Server standardmässig?'),
      a: [t('In .mcp.json (project scope)', 'In .mcp.json (Projekt-Scope)'), t('Local scope: ~/.claude.json, only for this project', 'Local-Scope: ~/.claude.json, nur für dieses Projekt'), t('In CLAUDE.md', 'In der CLAUDE.md')], c: 1,
      why: t('Local is the default; use --scope project for .mcp.json.', 'Local ist der Standard; für .mcp.json braucht es --scope project.') }
  ]
},
/* ---------------------------------------------------------------- 12 */
{
  id: 'workflows', part: 'scale', time: 20,
  short: t('Workflows and cloud', 'Workflows und Cloud'),
  title: t('Orchestration and development workflows', 'Orchestrierung und Entwicklungs-Workflows'),
  lead: t('Problem: larger tasks need several steps, roles and hours of runtime. Goal: you combine command, agent and skill into a workflow and know when to move work into cloud sessions and a coordinating session.', 'Problem: Grössere Aufgaben brauchen mehrere Schritte, Rollen und Stunden Laufzeit. Ziel: Du verbindest Command, Agent und Skill zu einem Workflow und weisst, wann Arbeit in Cloud-Sessions und eine koordinierende Session gehört.'),
  goals: [t('Combine command, agent and skill into one workflow', 'Command, Agent und Skill zu einem Workflow verbinden'),
          t('Choose a setup for recurring and long-running tasks', 'Ein Setup für wiederkehrende und lange Aufgaben wählen')],
  points: [
    { h: t('Command, agent, skill', 'Command, Agent, Skill'), level: 'core',
      p: t('The weather demo: the command <code>/weather-orchestrator</code> asks Celsius or Fahrenheit, calls <code>weather-agent</code> (with the preloaded skill <code>weather-fetcher</code>) via the Agent tool, then calls the skill <code>weather-svg-creator</code> via the Skill tool, which writes an SVG card and a summary.', 'Die Wetter-Demo: Der Command <code>/weather-orchestrator</code> fragt nach Celsius oder Fahrenheit, ruft per Agent-Tool <code>weather-agent</code> auf (mit vorgeladenem Skill <code>weather-fetcher</code>) und danach per Skill-Tool den Skill <code>weather-svg-creator</code>, der eine SVG-Karte und eine Zusammenfassung schreibt.'),
      src: [S.orch, s('Repo: weather-orchestrator.md', R + '.claude/commands/weather-orchestrator.md')] },
    { h: t('Cloud sessions and a coordinating session', 'Cloud-Sessions und eine koordinierende Session'), level: 'core',
      p: t('Run long sessions in the cloud: <code>claude --cloud "..."</code> starts a session on its own machine with a fresh copy of the repo, without your <code>.env</code>, SSH keys or GitHub token, and it keeps running when the laptop is closed (requires a Pro, Max, Ultra, Team or Enterprise plan). In Claude Code Projects, one main session splits the work and starts a thread per task; cloud threads read CLAUDE.md but not <code>.claude/settings.json</code>, so CI is the backstop. Protect the default branch before you start.', 'Lange Sessions laufen besser in der Cloud: <code>claude --cloud "..."</code> startet eine Session auf eigener Maschine mit frischer Kopie des Repos, ohne deine <code>.env</code>, SSH-Keys oder dein GitHub-Token, und sie läuft weiter, wenn der Laptop zu ist (setzt einen Pro-, Max-, Ultra-, Team- oder Enterprise-Plan voraus). In Claude Code Projects verteilt eine Hauptsession die Arbeit und startet pro Aufgabe einen Thread; Cloud-Threads lesen die CLAUDE.md, aber nicht <code>.claude/settings.json</code>, deshalb ist die CI das Sicherheitsnetz. Schütze vorher den Default-Branch.'),
      src: [S.rethink, S.cloud] },
    { h: t('Recurring and long-running work', 'Wiederkehrende und lange Aufgaben'), level: 'core',
      p: t('<code>/loop</code> for local recurring monitoring, <code>/schedule</code> (routines) for cloud tasks that run while your machine is off. The Ralph Wiggum plugin handles long autonomous runs.', '<code>/loop</code> für lokales, wiederkehrendes Monitoring, <code>/schedule</code> (Routines) für Cloud-Aufgaben, die laufen, auch wenn dein Rechner aus ist. Das Ralph-Wiggum-Plugin übernimmt lange autonome Läufe.'),
      src: [s('Boris on X: loop and schedule', X + 'bcherny/status/2038454341884154269'), s('Docs: Scheduled tasks', D + 'scheduled-tasks'), s('Docs: Routines', D + 'routines'), s('Ralph Wiggum loop', 'https://github.com/shanraisshan/ralph-wiggum-self-evolving-loop')] },
    { h: t('RPI: research, plan, implement', 'RPI: Research, Plan, Implement'), level: 'deep',
      p: t('<code>/rpi:research</code> produces a GO or NO-GO verdict, <code>/rpi:plan</code> writes PM, UX and engineering plans plus a phased PLAN.md, <code>/rpi:implement</code> works phase by phase with validation gates. Everything lives in <code>rpi/&lt;feature&gt;/</code>.', '<code>/rpi:research</code> liefert ein GO- oder NO-GO-Urteil, <code>/rpi:plan</code> schreibt PM-, UX- und Engineering-Pläne plus eine PLAN.md in Phasen, <code>/rpi:implement</code> arbeitet Phase für Phase mit Validierungs-Gates. Alles liegt in <code>rpi/&lt;feature&gt;/</code>.'),
      src: [S.rpi] },
    { h: t('Community workflows', 'Workflows aus der Community'), level: 'deep',
      p: t('Ready-made methodologies listed in the repo include <a href="https://github.com/obra/superpowers">Superpowers</a>, <a href="https://github.com/mattpocock/skills">Matt Pocock Skills</a>, <a href="https://github.com/github/spec-kit">Spec Kit</a>, <a href="https://github.com/garrytan/gstack">gstack</a>, <a href="https://github.com/Fission-AI/OpenSpec">OpenSpec</a>, <a href="https://github.com/bmad-code-org/BMAD-METHOD">BMAD-METHOD</a> and <a href="https://github.com/humanlayer/humanlayer">HumanLayer</a>.', 'Fertige Methoden, die das Repo listet, sind unter anderem <a href="https://github.com/obra/superpowers">Superpowers</a>, <a href="https://github.com/mattpocock/skills">Matt Pocock Skills</a>, <a href="https://github.com/github/spec-kit">Spec Kit</a>, <a href="https://github.com/garrytan/gstack">gstack</a>, <a href="https://github.com/Fission-AI/OpenSpec">OpenSpec</a>, <a href="https://github.com/bmad-code-org/BMAD-METHOD">BMAD-METHOD</a> und <a href="https://github.com/humanlayer/humanlayer">HumanLayer</a>.'),
      src: [s('Repo README: Development workflows', R + 'README.md#%EF%B8%8F-development-workflows')] },
    { h: t('Cross-model workflows', 'Cross-Model-Workflows'), level: 'deep',
      p: t('Three mechanisms: a <b>plugin</b> runs another model\'s CLI inside Claude Code (e.g. <code>/codex:review</code>), <b>MCP</b> calls another model as a tool, a <b>router</b> swaps Claude Code\'s API endpoint. The repo\'s method: plan in Claude, QA review in Codex.', 'Drei Mechanismen: Ein <b>Plugin</b> lässt die CLI eines anderen Modells in Claude Code laufen (z. B. <code>/codex:review</code>), <b>MCP</b> ruft ein anderes Modell als Tool auf, ein <b>Router</b> tauscht den API-Endpunkt von Claude Code aus. Die Methode des Repos: planen in Claude, QA-Review in Codex.'),
      src: [S.cross, s('openai/codex-plugin-cc', 'https://github.com/openai/codex-plugin-cc')] },
    { h: t('Use ASCII diagrams', 'ASCII-Diagramme nutzen'), level: 'deep',
      p: t('Ask Claude for ASCII diagrams a lot to understand your architecture.', 'Lass dir von Claude oft ASCII-Diagramme zeichnen, um deine Architektur zu verstehen.'),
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
  exercise: t('Sketch a workflow "price change" for the practice project: a command <code>/price-change</code> asks for the new rate, the <code>price-reviewer</code> agent checks the diff, the <code>release-notes</code> skill writes the note. If you have a subscription plan, run one issue as a cloud session with <code>claude --cloud</code> and compare it with your local runs.', 'Skizziere für das Übungsprojekt einen Workflow "Preisänderung": Ein Command <code>/price-change</code> fragt nach dem neuen Tarif, der Agent <code>price-reviewer</code> prüft den Diff, der Skill <code>release-notes</code> schreibt die Notiz. Wenn du ein Abo hast, führe ein Issue als Cloud-Session mit <code>claude --cloud</code> aus und vergleiche mit deinen lokalen Läufen.'),
  check: t('Done when your sketch names the entry command, the agent and the skill of your own workflow.', 'Erledigt, wenn deine Skizze Einstiegs-Command, Agent und Skill deines eigenen Workflows benennt.'),
  takeaways: [t('Command, agent and skill combine into workflows.', 'Command, Agent und Skill verbinden sich zu Workflows.'),
              t('Long runs belong in the cloud; CI is the backstop there.', 'Lange Läufe gehören in die Cloud; dort ist die CI das Sicherheitsnetz.'),
              t('A coordinating session lets you talk to one session instead of eight.', 'Eine koordinierende Session: mit einer reden statt mit acht.')],
  quiz: [
    { q: t('In the weather demo, what invokes weather-svg-creator?', 'Was ruft in der Wetter-Demo weather-svg-creator auf?'),
      a: [t('The agent, via its preloaded skill', 'Der Agent über seinen vorgeladenen Skill'), t('The command, via the Skill tool', 'Der Command über das Skill-Tool'), t('A hook', 'Ein Hook')], c: 1,
      why: t('Step 3: the command calls the independent skill via the Skill tool.', 'Schritt 3: Der Command ruft den unabhängigen Skill über das Skill-Tool auf.') },
    { q: t('Which task keeps running when your laptop is off?', 'Welche Aufgabe läuft weiter, wenn dein Laptop aus ist?'),
      a: [t('/loop', '/loop'), t('/schedule (routine)', '/schedule (Routine)'), t('/compact', '/compact')], c: 1,
      why: t('/schedule runs in the cloud; /loop is local.', '/schedule läuft in der Cloud, /loop lokal.') },
    { q: t('Your cloud thread ignores the deny rules from .claude/settings.json. Why, and what catches mistakes?', 'Dein Cloud-Thread ignoriert die Deny-Regeln aus .claude/settings.json. Warum, und was fängt Fehler ab?'),
      a: [t('A bug; reinstall Claude Code', 'Ein Bug; Claude Code neu installieren'), t('Cloud threads do not read settings.json; CI and branch protection are the backstop', 'Cloud-Threads lesen settings.json nicht; CI und Branch-Schutz sind das Sicherheitsnetz'), t('Deny rules only work on Windows', 'Deny-Regeln wirken nur unter Windows')], c: 1,
      why: t('Cloud threads read CLAUDE.md but not .claude/settings.json.', 'Cloud-Threads lesen die CLAUDE.md, aber nicht .claude/settings.json.') }
  ]
}
];

/* Final test: scenario questions across all modules (written for this course). */
const FINAL = [
  { q: t('Your session is at 55 % context and the next task is unrelated. Best move?', 'Deine Session steht bei 55 % Kontext, und die nächste Aufgabe hat nichts damit zu tun. Was tust du?'),
    a: [t('Keep going in the same session', 'In derselben Session weitermachen'), t('/clear and start with a short brief', '/clear und mit einem kurzen Briefing neu starten'), t('Wait for autocompact', 'Auf Autocompact warten')], c: 1,
    why: t('New task, new session (module 6).', 'Neue Aufgabe, neue Session (Modul 6).') },
  { q: t('A rule must hold every time: Claude must never read .env files. Where does it belong?', 'Eine Regel muss immer gelten: Claude darf nie .env-Dateien lesen. Wohin gehört sie?'),
    a: [t('Into CLAUDE.md', 'In die CLAUDE.md'), t('A permission deny rule or a hook', 'In eine Deny-Regel oder einen Hook'), t('Into a skill description', 'In eine Skill-Beschreibung')], c: 1,
    why: t('Settings and hooks are enforced by the harness; CLAUDE.md is guidance (modules 4 and 7).', 'Settings und Hooks setzt der Harness durch, die CLAUDE.md ist nur eine Empfehlung (Module 4 und 7).') },
  { q: t('Finding one answer takes twenty file reads, but you only need the conclusion. What do you do?', 'Für eine Antwort braucht es zwanzig Dateilesungen, du brauchst aber nur das Ergebnis. Was tust du?'),
    a: [t('Read everything in the main session', 'Alles in der Hauptsession lesen'), t('Delegate the search to a subagent', 'Die Suche an einen Subagent delegieren'), t('Copy the files into CLAUDE.md', 'Die Dateien in die CLAUDE.md kopieren')], c: 1,
    why: t('Subagents act as a context firewall (modules 6 and 10).', 'Subagents wirken als Kontext-Firewall (Module 6 und 10).') },
  { q: t('A new teammate starts Claude, says "run the tests" and it fails. What is missing?', 'Ein neues Teammitglied startet Claude, sagt "run the tests", und es scheitert. Was fehlt?'),
    a: [t('Setup and test commands in CLAUDE.md', 'Setup- und Testbefehle in der CLAUDE.md'), t('More MCP servers', 'Mehr MCP-Server'), t('Auto mode', 'Der Auto Mode')], c: 0,
    why: t('The "run the tests" check from module 4.', 'Der "run the tests"-Test aus Modul 4.') },
  { q: t('You type the same release-notes prompt every day. What should you build?', 'Du tippst jeden Tag denselben Release-Notes-Prompt. Was solltest du bauen?'),
    a: [t('A skill or command', 'Einen Skill oder Command'), t('A new subagent per day', 'Jeden Tag einen neuen Subagent'), t('A PostToolUse hook', 'Einen PostToolUse-Hook')], c: 0,
    why: t('More than once a day: make it a skill or command (module 5).', 'Öfter als einmal am Tag: daraus einen Skill oder Command machen (Modul 5).') },
  { q: t('After long debugging, Claude delivers a mediocre fix. What helps most?', 'Nach langem Debugging liefert Claude einen mittelmässigen Fix. Was hilft am meisten?'),
    a: [t('Pile more corrections on top', 'Weitere Korrekturen nachschieben'), t('Rewind, or ask it to scrap the fix and implement the elegant solution', 'Zurückspulen oder den Fix verwerfen und die elegante Lösung umsetzen lassen'), t('Switch to a smaller model', 'Auf ein kleineres Modell wechseln')], c: 1,
    why: t('Modules 3 and 6: rewind beats correcting.', 'Module 3 und 6: Zurückspulen schlägt Korrigieren.') },
  { q: t('Claude keeps inventing APIs of a library released after its training. What do you add?', 'Claude erfindet APIs einer Bibliothek, die nach seinem Training erschienen ist. Was ergänzt du?'),
    a: [t('The Context7 MCP server', 'Den MCP-Server Context7'), t('A CLAUDE.local.md', 'Eine CLAUDE.local.md'), t('/doctor', '/doctor')], c: 0,
    why: t('Context7 supplies current library docs (module 11).', 'Context7 liefert aktuelle Bibliotheksdoku (Modul 11).') },
  { q: t('A feature touches the database, the API and the UI. How do you plan it?', 'Ein Feature betrifft Datenbank, API und UI. Wie planst du es?'),
    a: [t('Layer by layer, UI last', 'Schicht für Schicht, UI zuletzt'), t('As vertical slices that cross all layers', 'In vertikalen Schnitten durch alle Schichten'), t('As one large PR', 'Als einen grossen PR')], c: 1,
    why: t('Vertical slices give end-to-end feedback early (module 3).', 'Vertikale Schnitte liefern früh End-to-End-Feedback (Modul 3).') },
  { q: t('A second repository should get the same skills, hooks and MCP servers as the first. What do you build?', 'Ein zweites Repository soll dieselben Skills, Hooks und MCP-Server bekommen wie das erste. Was baust du?'),
    a: [t('Copy CLAUDE.md', 'Die CLAUDE.md kopieren'), t('A plugin', 'Ein Plugin'), t('A subagent', 'Einen Subagent')], c: 1,
    why: t('Plugins bundle a setup into one install (modules 2 and 5).', 'Plugins bündeln ein Setup zu einer Installation (Module 2 und 5).') },
  { q: t('A session should run for hours on a refactor while your laptop is closed. Where and with what safety net?', 'Eine Session soll stundenlang an einem Refactoring arbeiten, während dein Laptop zu ist. Wo und mit welchem Sicherheitsnetz?'),
    a: [t('Locally with bypassPermissions', 'Lokal mit bypassPermissions'), t('As a cloud session, with protected main branch and CI', 'Als Cloud-Session, mit geschütztem main-Branch und CI'), t('Locally with a longer CLAUDE.md', 'Lokal mit einer längeren CLAUDE.md')], c: 1,
    why: t('Cloud sessions run without your secrets; CI and branch rules catch mistakes (modules 9 and 12).', 'Cloud-Sessions laufen ohne deine Secrets; CI und Branch-Regeln fangen Fehler ab (Module 9 und 12).') }
];
