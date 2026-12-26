# Website der Calvary Chapel Sinsheim

Die Website: **[grails.de/ccsnh](https://grails.de/ccsnh/)**

Alle Texte und Bilder liegen im Ordner **[Seiten](Seiten)**. Jede Seite hat einen eigenen Ordner. Darin liegen der Text (`.md`) und die Bilder der Seite.

| Ordner | Seite |
| --- | --- |
| [Startseite](Seiten/Startseite) | Startseite |
| [Wer-wir-sind](Seiten/Wer-wir-sind) | Über uns |
| [Predigten](Seiten/Predigten) | Predigten |
| [Musical](Seiten/Musical) | Musical (nicht im Menü) |
| [Impressum](Seiten/Impressum) | Kontakt und Impressum |
| [Datenschutz](Seiten/Datenschutz) | Datenschutz |
| [Menue.yml](Seiten/Menue.yml) | Das Menü oben auf der Website |
| [Termine.yml](Seiten/Termine.yml) | Die Termine im Kalender |

## Einen Text ändern

Du brauchst ein GitHub-Konto und eine Einladung zu diesem Projekt.

1. Öffne die Seite auf der Website. Klicke ganz unten auf **Diese Seite bearbeiten**.
2. Ändere den Text. Der Reiter **Preview** zeigt eine einfache Ansicht.
3. Klicke oben rechts auf **Commit changes…**
4. Schreibe kurz, was du geändert hast.
5. Wähle **Create a new branch for this commit and start a pull request**. Klicke auf **Propose changes**.
6. Klicke auf **Create pull request**. Damit schlägst du deine Änderung vor.
7. Warte etwa 2 Minuten. Dann erscheint ein Kommentar mit dem Link zur **Vorschau**. Dort siehst du die ganze Website mit deiner Änderung.
8. Wenn alles stimmt, klicke auf **Merge pull request**. Kurz danach ist die Änderung auf der Website.

Wenn statt der Vorschau ein rotes ✗ erscheint, stimmt meist ein Link, ein Bildname oder ein Termin nicht. Selten ist das Predigten-Archiv nicht erreichbar. Die echte Website bleibt dabei unverändert.

Wenn die Vorschau erscheint und trotzdem ein rotes ✗ da ist, führt ein Link zu einer anderen Website ins Leere. Klicke auf das ✗: Dort stehen der Link und die Seite. Korrigiere oder entferne den Link.

## Ein Bild einfügen

1. Öffne den Ordner der Seite, zum Beispiel [Startseite](Seiten/Startseite).
2. Klicke auf **Add file → Upload files**. Ziehe das Bild in das Fenster.
3. Wähle wieder **Create a new branch…** und klicke auf **Propose changes**. Erstelle den Pull Request.
4. Öffne im Pull Request den neuen Branch: Klicke oben auf seinen Namen. Öffne dort die Textdatei und klicke auf den Stift.
5. Füge diese Zeile ein: `![Beschreibung des Bildes](Sommerfest.jpg)`
6. Speichere mit **Commit changes** direkt in diesen Branch.

Der Bildname darf keine Leerzeichen haben. Groß- und Kleinschreibung müssen genau stimmen. Zeige Personen nur mit ihrer Zustimmung: Alle Dateien hier sind öffentlich.

## So schreibst du Texte

| Du schreibst | Ergebnis |
| --- | --- |
| `## Überschrift` | Überschrift |
| `**fett**` | **fett** |
| `- Punkt` | Aufzählung |
| `[Text](https://example.org)` | Link |
| `[Kontakt](../Impressum/Impressum.md)` | Link zu einer anderen Seite |
| `<kalender></kalender>` | Kalender mit den Terminen |
| `<karte></karte>` | Karte |
| `<predigten></predigten>` | Die zehn neuesten Predigten |

Die Position bestimmt, wie ein Bild aussieht:

- Direkt unter dem Seitentitel (`#`) ist es ein breites Titelbild.
- Direkt unter einer kleinen Überschrift (`###`) steht es neben dem Text.
- Mehrere Bilder in Zeilen direkt untereinander werden zur Galerie.

Ein Link, der allein in einem Absatz steht, wird ein Knopf.

Die Startseite hat zusätzliche Regeln:

- Der Text vor der ersten Überschrift (`##`) steht auf dem Titelbild.
- Die ersten zwei Abschnitte (`##`) stehen nebeneinander.
- Kleine Überschriften (`###`) mit einem Bild werden Bildkarten.
- Ein fetter Satz direkt unter einer Überschrift (`##`) erscheint groß.

## Einen Termin ändern

Öffne [Termine.yml](Seiten/Termine.yml) und klicke auf den Stift. Jede Zeile ist ein Termin:

| Du schreibst | Ergebnis |
| --- | --- |
| `- Gottesdienst: jeden Sonntag 10:30-12:00` | jede Woche |
| `- Weihnachtsgottesdienst: 24.12. 16:00-17:30` | jedes Jahr |
| `- Sommerfest: 04.07.2027 14:00-18:00` | einmal |
| `- Gottesdienst: entfällt 04.07.2027` | fällt an diesem Tag aus |

Der Name bei `entfällt` muss genau so geschrieben sein wie beim Termin selbst.

## Eine neue Seite anlegen

1. Öffne den Ordner [Seiten](Seiten). Klicke auf **Add file → Create new file**.
2. Schreibe als Namen `Sommerfest/Sommerfest.md`. Der Schrägstrich legt den Ordner an.
3. Beginne den Text mit `# Sommerfest`.
4. Die Seite hat dann die Adresse `/sommerfest/`. Trage sie bei Bedarf in [Menue.yml](Seiten/Menue.yml) ein.

## Offline bearbeiten

Dafür eignen sich zwei kostenlose Programme:

- [GitHub Desktop](https://desktop.github.com) holt die Dateien auf deinen Computer und schickt Änderungen zurück.
- [Obsidian](https://obsidian.md) ist der Editor. Er zeigt den Text fast so, wie er später aussieht.

1. Öffne in GitHub Desktop **File → Clone repository** und wähle `cgrail/ccsnh`.
2. Klicke in Obsidian auf **Ordner als Vault öffnen** und wähle den Ordner `Seiten`.
3. Bearbeite die Texte. Eingefügte Bilder landen automatisch neben dem Text.
4. Wenn du wieder online bist: Lege in GitHub Desktop einen neuen Branch an. Klicke auf **Commit**, dann auf **Publish branch** und **Create Pull Request**.

## Für Techniker

Die Technik liegt in `.site` ([Docusaurus](https://docusaurus.io)) und in `.github/workflows`.

```sh
cd .site
npm install    # installiert die Pakete
npm start      # startet die Website lokal, mit automatischer Aktualisierung
npm test       # führt die Tests aus
npm run build  # baut die Website nach .site/build
npm run links  # prüft danach alle Links zu anderen Websites
```

Die Predigten kommen beim Bauen aus dem [Podcast-Feed](https://predigten.ccsnh.de/podcast_feed.php) des Archivs. Darum brauchen `npm start` und `npm run build` eine Internetverbindung. GitHub baut die Website jeden Abend neu. Für eine sofortige Aktualisierung: **Actions → Website → Run workflow**.

Jeder Push auf `main` veröffentlicht die Website im Branch `gh-pages`. Pull Requests erscheinen unter `/ccsnh/pr-preview/pr-<Nummer>/`. Pull Requests aus Forks bekommen nur die Prüfung, keine Vorschau.

Einmalige Einrichtung auf GitHub:

1. **Settings → Pages**: „Deploy from a branch“, Branch `gh-pages`, Ordner `/ (root)`. Trage keine eigene Domain ein: `grails.de` kommt vom Repo `cgrail.github.io`.
2. **Settings → Collaborators**: Lade die Autoren ein.
3. **Settings → Rules**: Verlange für `main` einen Pull Request.
