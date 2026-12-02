# Adventskalender 2026

- `html/` – die Website, also das, was veröffentlicht wird
- `html-2025/` – der Kalender vom letzten Jahr (Backup)
- `KONZEPT-2026.md` – spoilerfreies Konzept der True-Crime-Staffel
- `api/` – Push-Funktionen für Vercel (Anmelden, Testnachricht, täglicher Versand)

## Lokal testen
```bash
docker compose up -d
```
Danach läuft die Seite auf http://localhost:8080. Mit `?preview=1` am Ende der Adresse sind alle Türchen offen.
Push-Mitteilungen funktionieren lokal nicht. Dafür ist die Vercel-Version nötig. Mit `vercel dev` lassen sich die Funktionen lokal starten.

## Aufbau der Website
- `index.html` ist der Adventskalender mit 24 Türchen über alle vier Fälle. Jedes Türchen führt zur Fallseite und öffnet dort direkt die Akte des Tages.
- `season.js` ist das Register der Fälle mit den Dezembertagen und `ready`. Ist ein neuer Fall fertig, dort `ready: true` setzen.
- `fall1.html` … `fall4.html` sind die Fallseiten. `test.html` ist der Testfall.

## Testfall (Erlebnis ausprobieren)
`html/test.html` enthält einen Mini-Fall in 5 Türchen: „Der Hauptmann von Köpenick“. Alle Türchen sind offen, „Zurücksetzen“ startet neu.

## Fälle bauen
- Die Quelldateien mit Klartext-Lösungen liegen in `faelle-quelle/`. **Nicht veröffentlichen**, das ist der Ordner für die Testperson.
- `node tools/build-case.mjs faelle-quelle/<fall>.mjs` erzeugt daraus `html/cases/<fall>.js`. Dort sind die Lösungen nur verschlüsselt enthalten und lassen sich erst mit der richtigen Antwort lesen.
- Nachträgliche Änderungen ohne Neubau stehen in `html/cases/<fall>-extra.js` (z. B. ein Hinweis unter einem Tag oder ein neuer Gutschein). Einen neuen Gutschein verschlüsselt `node tools/voucher-patch.mjs <fall> "<Finalantwort>" <gutschein.json>`. Die `gutschein.json` in `faelle-quelle/` ablegen, nicht veröffentlichen.

## Veröffentlichen mit GitHub Pages (gewählter Weg)
Bei jedem `git push` auf `main` veröffentlicht der Workflow `.github/workflows/pages.yml` den Ordner `html/` automatisch.
Auf GitHub Pages gibt es **keine Push-Mitteilungen**, der Knopf dafür wird automatisch ausgeblendet. Die tägliche Erinnerung um 9 Uhr läuft über die Kalendertermine auf der Startseite.

**Das Repository ist öffentlich.** Die `.gitignore` hält Geheimes und Privates heraus: `faelle-quelle/` (Lösungen), `KONZEPT-2026.md` (verrät die Gutscheine), `html-2025/` und `.env.local`. Private Ordner, deren Namen nicht öffentlich sein sollen, stehen in `.git/info/exclude`. Vor jedem Push kurz `git status` ansehen.

**Einmalig einrichten**
1. Auf https://github.com/new ein Repository anlegen. Am besten einen unauffälligen Namen wählen, zum Beispiel `akte-dezember`. Ohne README, ohne .gitignore.
2. Im Projektordner (Git ist schon eingerichtet):
   ```bash
   git commit -m "Adventskalender 2026"
   ```
   ```bash
   git remote add origin https://github.com/DEIN-NAME/akte-dezember.git
   ```
   ```bash
   git push -u origin main
   ```
3. Im Repository unter *Settings → Pages* bei *Source* **GitHub Actions** auswählen.
4. Unter *Actions* warten, bis der Lauf grün ist (ca. 1 Minute). Die Adresse lautet `https://DEIN-NAME.github.io/akte-dezember/`.

**Updates:** Vorher in `html/sw.js` die `VERSION` hochzählen, dann:
```bash
git add -A && git commit -m "Update" && git push
```

**Für die Testperson:** `https://DEIN-NAME.github.io/akte-dezember/index.html?preview=1` öffnet alle Türchen.

## Alternative: Vercel (mit Push-Mitteilungen um 9 Uhr)
Vercel liefert den Ordner `html` aus und betreibt zusätzlich die kleinen Push-Funktionen in `api/`.
Was hochgeladen wird, regelt `.vercelignore`: `faelle-quelle/` (Lösungen), `tools/`, `html-2025/` und `.env.local` bleiben immer lokal.

**Einmalig einrichten**
1. Kostenlosen Account auf https://vercel.com anlegen.
2. Vercel-Programm installieren und anmelden:
   ```bash
   npm install -g vercel
   ```
   ```bash
   vercel login
   ```
3. Im Projektordner das erste Mal hochladen. Bei den Fragen einen schwer erratbaren Projektnamen wählen, z. B. `akte-dezember-7k3q`. Die übrigen Fragen mit Enter bestätigen:
   ```bash
   vercel deploy --prod
   ```
4. **Datenbank:** Im Vercel-Dashboard im Projekt unter *Storage → Create Database → Upstash (Redis)* eine kostenlose Datenbank anlegen und mit dem Projekt verbinden. Die Zugangsdaten trägt Vercel selbst ein.
5. **Schlüssel:** Die Datei `.env.local` enthält bereits die erzeugten Push-Schlüssel und ein Cron-Passwort. Die vier Werte unter *Settings → Environment Variables* eintragen (Umgebung *Production*):
   `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `CRON_SECRET` und `VAPID_SUBJECT`. Für `VAPID_SUBJECT` die echte Adresse eintragen, z. B. `https://akte-dezember-7k3q.vercel.app`.
   Die Datei `.env.local` niemandem schicken.
6. Noch einmal hochladen, damit die Werte greifen:
   ```bash
   vercel deploy --prod
   ```

**Pünktlich um 9:00 (empfohlen)**
Vercel Cron (in `vercel.json`, täglich vom 1. bis 24.12.) feuert im kostenlosen Tarif irgendwann zwischen 9:00 und 9:59 Uhr. Für genau 9:00:
- Bei https://cron-job.org einen kostenlosen Job anlegen: Adresse `https://DEIN-PROJEKT.vercel.app/api/send-daily?key=<CRON_SECRET>`, täglich 9:00, Zeitzone Europe/Berlin.
- Beide dürfen laufen. Die Datenbank merkt sich, ob heute schon gesendet wurde, es kommt also nur eine Nachricht.
- In Edinburgh kommt die Nachricht um 8:00 Ortszeit (9:00 deutscher Zeit).

**Auf den Handys aktivieren** (iPhone ab iOS 16.4)
1. Kalender in Safari öffnen → Teilen → *Zum Home-Bildschirm*.
2. Die App **vom Home-Bildschirm** öffnen. Nur dort kann das iPhone Mitteilungen erlauben.
3. Auf der Startseite *Mitteilungen aktivieren* → *Erlauben*, dann *Testnachricht* antippen.
4. Beide Handys (Lea und Anton) einzeln aktivieren.

**Prüfen, ohne auf den 1. Dezember zu warten**
Im Browser öffnen, schickt sofort die Nachricht von Tag 1 an alle aktivierten Handys:
`https://DEIN-PROJEKT.vercel.app/api/send-daily?key=<CRON_SECRET>&day=1`

**Updates:** Vorher in `html/sw.js` die `VERSION` hochzählen, dann `vercel deploy --prod`.

## Alternative ohne Push: Netlify
Ordner `html` auf https://app.netlify.com/drop ziehen. Alles außer den Push-Mitteilungen funktioniert, und die Kalender-Erinnerung bleibt als Ersatz.

## Aufs Handy holen (wichtig vor der Reise nach Edinburgh)
- **iPhone (Safari):** Seite öffnen → Teilen → *Zum Home-Bildschirm*.
- **Android (Chrome):** Menü ⋮ → *App installieren* oder *Zum Startbildschirm hinzufügen*.
- **Vor dem Abflug einmal im WLAN öffnen.** Danach funktioniert der Kalender auch ohne Netz, zum Beispiel im Flugzeug oder ohne Roaming in Großbritannien.

## Hinweise
- Neue Bilder oder Audiodateien in `html/sw.js` in die Liste `PRECACHE` eintragen. Sonst sind sie offline erst verfügbar, nachdem man sie einmal online geöffnet hat.
- Eingebettete Inhalte wie Spotify funktionieren nur mit Internet.

## Kalender und Erinnerungen
- **Gutscheine:** Nach dem Lösen eines Falls trägt „In den Kalender eintragen“ den Gutschein als Termin ein. Datum und Uhrzeit lassen sich vorher in der App und danach im Kalender ändern. Die vorgeschlagenen Termine stehen in `faelle-quelle/gutscheine-kalender.mjs`. Nach einer Änderung dort die Fälle neu bauen.
- **Tägliche Erinnerung:** Auf der Startseite trägt „Erinnerungen eintragen“ 24 Termine um 9:00 Uhr mit Hinweis ein. Jeder Termin verlinkt die Akte des Tages. Am besten erst nach dem Upload antippen, damit die Links auf die echte Adresse zeigen und nicht auf localhost.
