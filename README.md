# TestDaF Schreibtraining

A static, browser-based writing practice website built from the user's authorized PDF material.

## Contents
- 50 exercises: Aufgabentyp 1, Teil I
- 50 exercises: Aufgabentyp 1, Teil II
- 50 exercises: Aufgabentyp 2 (Textwiedergabe)
- Original source-page images are included so charts and diagrams remain visible.
- Writing editor, word counter, local autosave, completion tracking, self-assessment checklist, timer for Aufgabentyp 2, TXT export and a copyable ChatGPT evaluation prompt.

## Run locally
For the most reliable experience, serve the folder with a static server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish for free with GitHub Pages
1. Create a public GitHub repository.
2. Upload the contents of this folder to the repository root.
3. Go to Settings → Pages.
4. Choose Deploy from a branch, select `main` and `/ (root)`.
5. Save and wait for GitHub Pages to publish the site.

## Important notes
- This is an independent practice tool, not an official TestDaF product.
- User answers and progress are stored in the browser's LocalStorage on that device. They do not automatically sync between devices or users.
- The 30-minute timer is applied to Aufgabentyp 2 because the source material specifies that duration. The source does not specify a time limit for Aufgabentyp 1, so no fixed timer is imposed there.
- The evaluation prompt asks ChatGPT for formative feedback. It does not claim to reproduce official TestDaF scoring.
- No API key or backend is used.


## Detaillierte KI-Bewertung

Im Schreibbereich kann der Lernende „Bewertung mit ChatGPT starten“ wählen. Die Website erstellt einen auf den jeweiligen Aufgabentyp zugeschnittenen Bewertungsauftrag und kopiert ihn in die Zwischenablage. Anschließend wird ChatGPT geöffnet; dort wird der Auftrag eingefügt und abgesendet. Falls das automatische Kopieren nicht funktioniert, kann der vollständige Auftrag in der aufklappbaren Vorschau manuell kopiert werden.

Die Rückmeldung fordert eine Satz-für-Satz-Korrektur, verständliche Grammatik-Erklärungen, Wortschatzalternativen, Prüfung der Aufgabenabdeckung, Strukturfeedback, eine transparente pädagogische 1-bis-5-Selbsteinschätzung und eine vorsichtige Sprachniveau-Einschätzung. Bei Aufgabentyp 2 wird zusätzlich die inhaltliche und zahlenmäßige Wiedergabe von Text und Grafik geprüft. Das ist keine offizielle TestDaF-Bewertung.

**Wichtig:** Die Website überträgt keine Texte automatisch an einen KI-Dienst und enthält keinen API-Schlüssel. Der Nutzer muss den kopierten Auftrag selbst in ChatGPT einfügen. Für eine automatische KI-Bewertung direkt in der Website wäre ein sicherer Backend-Dienst mit API-Anbindung erforderlich; ein privater API-Schlüssel darf nicht in die öffentlichen GitHub-Dateien eingebaut werden.
