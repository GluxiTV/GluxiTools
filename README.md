# GluxiTools

**Listen bereinigen** ist das erste Werkzeug in GluxiTools. Es verarbeitet Text direkt im Browser und braucht weder Installation noch Server.

## Ausprobieren

1. Lade das Repository über **Code → Download ZIP** herunter und entpacke es.
2. Öffne `index.html` im Browser und klicke auf **Beispiel laden**.
3. Aktiviere **Gross-/Kleinschreibung ignorieren** und **A–Z sortieren**.
4. Kopiere das Ergebnis oder speichere es als `liste.txt`.

Aus den sechs Beispielzeilen werden drei Einträge.

```text
Basel
Bern
Zürich
```

## Verhalten

- Jede Zeile ist ein Eintrag. Leerzeilen und Leerzeichen an beiden Enden werden entfernt.
- Bei Duplikaten bleibt die erste Schreibweise erhalten. Deaktiviere die Option, wenn Wiederholungen wichtig sind.
- Ohne Sortierung bleibt die Reihenfolge erhalten. Bei der Sortierung steht beispielsweise «Zug 2» vor «Zug 10».

## Tests

Mit Node.js im Projektordner `node test.cjs` ausführen. Die Tests prüfen die Textverarbeitung ohne zusätzliche Pakete.

## Mitwirken

Fehler oder Vorschläge sind in den [Issues](https://github.com/GluxiTV/GluxiTools/issues) willkommen. Bitte gib Browser, gewählte Optionen, erwartetes Ergebnis und ein kurzes Beispiel mit erfundenen Daten an. Issues sind öffentlich.

## Lizenz

[MIT](LICENSE)
