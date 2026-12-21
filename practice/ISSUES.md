# Open issues / Offene Issues

Work through these in the course modules. / Bearbeite sie in den Kursmodulen.

## 1. Bug: prices are not rounded to 5 Rappen
EN: `node src/cli.js 90 ebike --member` prints `11.200000000000001`. Swiss cash prices are rounded to the nearest 0.05 CHF and always shown with two decimals.
DE: `node src/cli.js 90 ebike --member` gibt `11.200000000000001` aus. Schweizer Barpreise werden auf 0.05 CHF gerundet und immer mit zwei Nachkommastellen angezeigt.

## 2. Feature: daily cap
EN: No rental may cost more than a daily cap per started day (city 20, ebike 35, cargo 45 CHF, before the member discount). Rentals can span several days.
DE: Keine Miete darf mehr kosten als eine Tagespauschale pro angefangenem Tag (City 20, E-Bike 35, Cargo 45 CHF, vor dem Mitgliederrabatt). Mieten können mehrere Tage dauern.

## 3. Feature: readable CLI output
EN: The CLI should print a short receipt (bike type, duration, discount, helmet, total) instead of a bare number, in German or English depending on `--lang`.
DE: Die CLI soll statt einer nackten Zahl eine kurze Quittung ausgeben (Velotyp, Dauer, Rabatt, Helm, Total), auf Deutsch oder Englisch je nach `--lang`.
