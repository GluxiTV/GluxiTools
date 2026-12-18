# GluxiTools auf Deutsch

Acht Werkzeuge für Dateien und Texte. Die Verarbeitung läuft im Browser. Du brauchst kein Konto. Die Online-Version lädt die Programmdateien von GitHub. Für die Offline-Nutzung entpackst du das [gesamte ZIP](https://github.com/GluxiTV/GluxiTools/archive/refs/heads/main.zip) und öffnest `index.html`.

![Beispiel zur Listenbereinigung](preview.png)

## Schnellstart

Unter **Listen** klickst du auf **Beispiel laden**. Aktiviere die Optionen für Gross-/Kleinschreibung und Sortierung. Aus sechs Zeilen werden Basel, Bern und Zürich. Du kannst das Ergebnis kopieren oder speichern. Beim Werkzeugwechsel werden die Eingaben gelöscht.

| Werkzeug | Anwendung |
| --- | --- |
| Listen | Leerzeilen und Duplikate entfernen, sortieren und als TXT speichern. |
| PDF | Dateien wählen, Reihenfolge festlegen und bei Bedarf z. B. `1,3-5` eingeben. Die Auswahl gilt für jede Datei. Maximal 50 MB und 2000 Ausgabeseiten. Nur unverschlüsselte PDFs. Signaturen, Formulare und Lesezeichen gehen verloren. |
| Bilder | JPEG, WebP oder PNG bis 25 MB auswählen, Breite festlegen und konvertieren. Keine Animationen. Bei JPEG wird Transparenz weiss. |
| Tabellen | UTF-8-CSV oder XLSX einlesen, Zellen bearbeiten und exportieren. Nur Textwerte aus dem ersten Blatt. Formeln, weitere Blätter und Formatierungen gehen verloren. CSV-Export setzt vor mögliche Formeln ein Apostroph. |
| QR-Code | Bis zu 1500 UTF-8-Bytes als PNG kodieren. |
| JSON | Syntax prüfen und JSON formatieren oder komprimieren. |
| Passwort | 16 bis 128 Zeichen lokal erzeugen. Das Ergebnis ist sichtbar. |
| Vergleich | Bis zu 1500 Zeilen je Text vergleichen. Plus und Minus zeigen Änderungen. |

Tabellen dürfen höchstens 2 MB, 500 Zeilen, 50 Spalten und 5000 Zellen haben. Mehrzeilige Zellen werden abgelehnt. Originale aufbewahren und Exporte prüfen.

## Mitmachen

Starte die Tests mit `node test.cjs` ab Node.js 22. Melde Fehler mit erfundenen Testdaten über [GitHub Issues](https://github.com/GluxiTV/GluxiTools/issues/new). [Anleitung für Beiträge](CONTRIBUTING.md) · [Lizenz](LICENSE) · [Bibliotheken](THIRD_PARTY.txt)
