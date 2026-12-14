# So pflegst du die Lernkarten

Alle Inhalte sind einfache Textdateien. Auf github.com öffnest du eine Datei, tippst auf das Stift-Symbol, änderst den Text und speicherst mit „Commit changes“. Nach etwa einer Minute ist die Änderung online.

## Ordner

```
lernen/
  index.html                    ← die Seite selbst, nicht ändern
  kurse.md                      ← Liste aller Kurse
  glossar/physik.md             ← Glossar je Fach
  kurse/physik-q1/liste.md      ← die Ich-kann-Liste des Kurses
  kurse/physik-q1/karten/45.md  ← Lernkarte zu Ich-kann-Punkt 45
  kurse/physik-q1/bilder/       ← Bilder für die Infotafeln
```

## Neuen Kurs anlegen

1. In `kurse.md` eine Zeile ergänzen: `Chemie | EF | chemie-ef | chemie`
   (Fach | Stufe | Ordnername | Glossar)
2. Ordner `kurse/chemie-ef/` mit einer `liste.md` anlegen.
3. Datei `glossar/chemie.md` anlegen.

Bei „Chemie“ färbt sich die Seite automatisch orange, bei „Physik“ grün.

## Ich-kann-Liste (liste.md)

```
Titel: Ich-kann-Liste zur 2. Klausur

# Coulomb’sches Gesetz und Superposition
Nachlesen: Kap. 4.2 ; Was bisher geschah, Abschn. 4
22. mit dem Coulomb’schen Gesetz die Kraft … berechnen.
23. …
```

- `#` beginnt einen neuen Abschnitt.
- `Nachlesen:` gilt für alle Punkte des Abschnitts. Mehrere Orte trennst du mit ` ; `.
- Die Nummer vor dem Punkt ist zugleich der Dateiname der Karte (`22.md`).
- „Ich kann“ wird automatisch davorgesetzt.
- Ein Punkt ohne Kartendatei erscheint als „in Arbeit“.

## Formeln schreiben

| Du schreibst | Ergebnis |
|---|---|
| `U_B` oder `F_{el}` | U mit tiefgestelltem B, F mit tiefgestelltem el |
| `r^2` oder `10^{-19}` | hochgestellt |
| `H_3O^+`, `OH^−`, `SO_4^{2−}` | Ionenformeln (Zahl tief, Ladung hoch) |
| `**fett**` | **fett** |

## Lernkarte (z. B. 45.md)

```
# Infotafel
Normaler Text. Leerzeile = neuer Absatz.
- Aufzählung
Formel: v = √(2 · e · U_B / m_e)
Merke: Vierfache Spannung → doppelte Geschwindigkeit.
Achtung: Gilt nur für v ≪ c.
Bild: bilder/elektronenkanone.svg
Simulation: Elektronenkanone | https://classen.contagged.info/…
Material: AB 1 als PDF | material/AB1.pdf

# Begriffe
Glühkathode, Anode, Beschleunigungsspannung
```

Begriffe aus dem Glossar werden auf der Infotafel automatisch antippbar.

## Übungen

Jede Übung beginnt mit `# Übung <Typ> AFB <I|II|III>`. Bei allen Typen außer „offen“ kannst du optional `Hinweis:` (erscheint nach einem Fehlversuch) und `Erklärung:` (erscheint nach der Lösung) ergänzen.

**Multiple Choice** – `[x]` markiert richtige Antworten. Mehrere `[x]` sind erlaubt.
```
# Übung mc AFB I
Frage: Welche Einheit hat die Feldstärke?
- [x] N/C
- [ ] N·C
- [ ] C/N
Hinweis: E = F/q
Erklärung: Kraft geteilt durch Ladung.
```

**Zuordnen**
```
# Übung zuordnen AFB I
Frage: Ordne zu.
- e = Elementarladung
- U_B = Beschleunigungsspannung
```

**Lückentext** – Lücken in `[[ ]]`, Alternativen mit `|`. Groß-/Kleinschreibung ist egal.
```
# Übung lücke AFB I
Text: Feldlinien zeigen von [[plus|+|positiv]] nach [[minus|-|negativ]].
```

**Rechnen** – Zehnerpotenzen als `9,38 · 10^6`. Toleranz in Prozent (ohne Angabe: 1 %).
```
# Übung rechnen AFB II
Frage: Berechne v für U_B = 250 V.
Lösung: 9,38 · 10^6
Einheit: m/s
Toleranz: 2 %
```

**Reihenfolge** – in der richtigen Reihenfolge aufschreiben, die Seite mischt.
```
# Übung reihenfolge AFB II
Frage: Ordne die Schritte.
1. Zustände festlegen
2. Ansatz
3. Umstellen
```

**Offene Aufgabe** – Musterlösung zum Aufklappen und Selbstbewertung.
```
# Übung offen AFB III
Frage: Beurteile …
Musterlösung: …
(darf über mehrere Zeilen gehen)
```

## Glossar (glossar/physik.md)

Eine Zeile pro Begriff:
```
Elektrische Feldstärke (auch: Feldstärke): Kraft pro Probeladung: E = F/q.
```

## Regeln der Übungen

- Nach einer falschen Antwort ist die Aufgabe 10 Sekunden gesperrt. Neuladen hilft nicht.
- Danach werden die Antworten bei Multiple Choice, Zuordnen und Reihenfolge neu gemischt.
- Nach 3 Fehlversuchen erscheint „Lösung anzeigen“. Die Aufgabe zählt dann als „mit Lösung“, nicht als „gelöst“.

## Arbeitsblätter einbinden

- `Bild: material/ab1-1.jpg` zeigt eine Seite des Arbeitsblatts direkt auf der Infotafel.
- `Material: AB 1 als PDF | material/AB1.pdf` erzeugt einen Knopf, der die Datei in einem neuen Tab öffnet (zum Ausdrucken oder Herunterladen).
- Bilder und PDFs legst du im Kursordner ab, z. B. `kurse/thermodynamik/material/`.
