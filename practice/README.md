# Veloverleih: practice project / Übungsprojekt

A tiny bike rental price calculator with no dependencies. Every module of the [Claude Code course](https://gcolicig.github.io/claude-course/) has an exercise that builds on it: you add a CLAUDE.md, a skill, deny rules, a Stop hook, CI and a subagent, and fix the issues in [ISSUES.md](ISSUES.md).

Ein kleiner Preisrechner für einen Veloverleih, ohne Abhängigkeiten. Jedes Modul des [Claude-Code-Kurses](https://gcolicig.github.io/claude-course/?lang=de) hat eine Übung, die darauf aufbaut: Du ergänzt eine CLAUDE.md, einen Skill, Deny-Regeln, einen Stop-Hook, CI und einen Subagent und löst die Issues in [ISSUES.md](ISSUES.md).

```bash
git clone https://github.com/gcolicig/claude-course.git
cp -r claude-course/practice veloverleih && cd veloverleih && git init
npm test                       # Node.js 18+
node src/cli.js 90 ebike --member
claude
```

Copy the folder into its own repository (as above), so the course repository stays untouched and you can push it to your own GitHub account later.
Kopiere den Ordner in ein eigenes Repository (wie oben), damit das Kursrepository unverändert bleibt und du es später in dein eigenes GitHub-Konto pushen kannst.
