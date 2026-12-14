# Lernwerkstatt · Version 23

## Sicher übernehmen

1. Deinen bisherigen Lernwerkstatt-Ordner sichern.
2. Diese ZIP vollständig entpacken. Den gesamten gleichnamigen Ordner ersetzen,
   nicht nur eine einzelne JavaScript-Datei. Neue Module und Bilder gehören dazu.
3. Euren lokalen Server und die Schultour wie bisher starten. Dann Strg+F5 drücken.
4. Die Haupt-index.html und die anderen Räume NICHT ersetzen.

Die ursprünglichen Einbindungsdateien, werkstatt.html und werkstatt.css bleiben
byteidentisch. Die neuen Ansichten werden aus werkstatt.js geladen.

Separater Windows-Test: START-WINDOWS.bat öffnen. Python 3 wird benötigt.
Der Starter wählt einen freien Port und öffnet direkt die Spielseite.
Das schwarze Serverfenster während des Spielens geöffnet lassen.

Alternativ im Terminal in diesem Lernwerkstatt-Ordner:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Dann http://localhost:8000/werkstatt/werkstatt.html öffnen.
Windows ggf. py -3, macOS/Linux ggf. python3 statt python verwenden.
Nicht mit file:// durch Doppelklick auf die HTML-Datei starten.

## 3D-Druck

- Nach dem Abkühlen „Nochmal drucken“ wählen, um Modell, Material, beide Farben und Schichthöhe erneut einzustellen. Der neue Auftrag beginnt mit „Druck starten“. Nach dem Befestigen zeigt die Kamera jedes Druckmodell aus der Nähe.

## Kurze Bedienung

- Auf dem Startbild erklären zwei Grafiken die blaue Werkzeugmarkierung und das Mausrad. Beim Greifen schiebt Hochrollen das Werkzeug weiter weg, Runterrollen zieht es näher.
- Oben im Bild steht die nächste Handlung. Das aktuell benötigte Werkzeug oder der Knopf blinkt türkis in seiner eigenen Form, mit einer kurzen Pause zwischen den Lichtimpulsen. Die nächste Auflage leuchtet bereits vor dem Greifen dauerhaft goldfarben. Beim Einrasten wird der Rand grün und der Hinweis zeigt „Loslassen“.
- Werkzeug greifen und mit der Maus ziehen: Bewegung in der Bildebene, ohne
  einen Sprung zu einer vorgegebenen Arbeitshöhe. Mausrad beim Tragen verändert
  die Tiefe; R dreht das Werkzeug in 15°-Schritten.
- Freie Fläche ziehen: Kamera drehen. Mausrad ohne Werkzeug: zoomen.
- Lineal und Stift greifen und zur Werkbank ziehen. Sie heben sich aus dem Becher. Beim Zurückziehen bis zum Becher richten sie sich zur Ablage aus.
- Zum Zurücklegen in die Nähe des Bechers, der Ablageschale oder des passenden Stellplatzes ziehen und loslassen. Bei Hammer und Leimflasche zeigt die Vorschau die richtige Lage an. Eine
  beschriftete Ablagetaste ist als direkte Hilfe vorhanden. Kein zusätzlicher
  Flugweg wird nach dem Loslassen abgespielt.
- Die Führungstaste ist eine bewusst ausgelöste Hilfe. Sie legt fertige
  Werkzeuge nicht automatisch weg. Umräumen bleibt eine eigene Handlung.

## Durch den Ablauf

1. Beim Öffnen bleibt „Deine Werkbank wird vorbereitet“ mindestens 2,8 Sekunden
   sichtbar. Auf der Begrüßungsseite führt „Weiter zur Schutzausrüstung“ zu einer
   eigenen Szene. Dort zuerst die Schutzbrille und dann den Gehörschutz anklicken.
   Die KI-generierte Bildfolge zeigt dieselbe Person in drei Ausrüstungsstufen.
2. Maßbandgehäuse an den Holzanfang legen. Erst dann erscheint der ziehbare
   Haken. Der Live-Wert steht über dem Gehäuse. Das Band folgt der Längsrichtung und rastet nah am Sollmaß ein. Dort loslassen und das Band am Holz lassen.
3. Lineal aus dem Becher heben, anlegen; Bleistift herausnehmen und langsam entlangführen.
   Die dunkle Spur folgt dem Zeichenweg. Am Ende löst sich die Stiftführung,
   ohne dass man für den Rückweg erst neu greifen muss. Nach dem Anzeichnen Stift, Lineal und Maßband zurücklegen.
4. Im Auswahlfenster mit echten Werkzeugfotos zwischen Handsäge und virtueller
   Kappsäge wählen. Mit „Säge neu wählen“ kann man vor Beginn eines Schnitts
   neu einrichten. Eine laufende oder bereits schneidende Maschine sperrt das.
5. Bei Kappsäge: Holz in die türkis markierte Ablage links vorn legen, Maschine
   vorziehen und das Holz in die Nähe der zweiten Markierung ziehen. Das Holz richtet sich schon beim Ziehen aus, beim Loslassen rastet die Ablage ein. Bei Handsäge bleibt die
   Maschine hinten. Zwinge aus dem oberen Regalfach holen, an der vorderen Holzkante ansetzen und den Pfeilgriff
   mit kreisförmiger Mausbewegung im Uhrzeigersinn drehen.
6. Bei der Kappsäge den grünen I-Knopf drücken, dann den Schneidgriff nach unten ziehen. Bei der Handsäge zuerst den Griff an der Werkzeugwand greifen, das Blatt an die Schnittlinie führen und vor und zurück ziehen. Beim Schnitt fliegen kleine Späne seitlich weg. Erst der geometrische
   Blattkontakt vertieft den Schnitt. Ein halb abgesenkter Kopf kann nicht
   durch bloßes Warten die ganze Platte trennen. Der Schutz bleibt vorhanden;
   das untere Blatt ist durch den transparenten Teil besser erkennbar.
7. Nach dem Schnitt mit der Kappsäge den roten O-Knopf drücken und Stillstand abwarten. Bei der Handsäge nach dem Schnitt zuerst die Säge zurück an die Werkzeugwand legen. Die Kamera zeigt die Halterung und schwenkt anschließend zur Werkbank.
   Die Zwinge mit dem Pfeilgriff gegen den Uhrzeigersinn lösen und oben zurücklegen. Restholz in
   das mittlere Fach ziehen und am eingerasteten Platz loslassen. Die Höhenführung hebt das Restholz über die Schiene und setzt es auf Fachhöhe. Das Nutzholz von der Säge zur freien Fläche links vorn führen, bis es an der Markierung anliegt. Dann die Maschine am Schiebegriff zurückschieben.
   Erst danach ist die Montagefläche wieder frei. Diese Reihenfolge ist eine
   vereinfachte Spielsequenz, keine Anleitung für den Aufbau einer echten Maschine.
8. Den Schleifklotz an der rauen Schnittkante ansetzen und in wiederholten Zügen
   entlangführen. Beim Führen leuchtet die Schnittfläche selbst. Beim Zurückziehen in die Nähe der Ablage richtet sich der Schleifklotz flach aus. Beim Sägen mit der Kappsäge bleibt das Nutzholz dafür auf der freien Ablagefläche.
9. Die Düse in die Nähe der Kontaktflächen bringen und entlangziehen. Die Leimspur
   folgt den Kanten. Nach dem Leimen richtet sich die Flasche schon in der größeren Zone um die Ablage wieder auf. Die Flasche hat
   ihren Stellplatz neben dem Becher. Bauteile aus dem Regal zur Markierung ziehen.
   Sie fahren zuerst aus dem Fach und heben sich über Tischkante und Schiene.
   Eingesetzte Teile bleiben an der Verbindung.
10. Die Kamera zeigt den Anschlagwinkel an der Werkzeugwand. Beim Greifen löst er sich etwas von der Werkzeugwand. Nach der Prüfung zeigt die Kamera die Halterung, und der Winkel richtet sich beim Annähern zur Ablage aus.
    Nägel aus der Schale setzen. Nach dem Ansetzen zeigt die Kamera den Hammer.
    Beim Zug auf den Nagel zu schlägt er, beim Zug weg vom Nagel holt er aus.
    Beim fertigen Nagel loslassen. Der Hammer geht zum nächsten Ziel.
11. Schrauben in einem eigenen Schritt aus ihrer Schale ansetzen. Dann den
    Akkuschrauber aus der gezeigten Ablage greifen und am Kopf halten. Kleine Köpfe bleiben sichtbar.
    Die Kamera richtet sich bei Handbedienung und Führung auf die gewählte Seite aus.
12. Drucken: Modell, Material sowie Grund- und Akzentfarbe wählen. Für einen einfarbigen Druck in beiden Feldern dieselbe Farbe auswählen. Das Quinoa-Schulschild aus dem mitgelieferten STL nutzt die Originalfarben der Vorlage. Bei den übrigen Modellen werden Körper und Akzente getrennt eingefärbt. Beim Schlüsselanhänger ist zum Beispiel die Öse offen und das Motiv erhaben. Die Schichtwege zeigen die Farben der jeweiligen Modellbereiche. Aufheizen, Schichten, Pause und
    Abkühlen sind auf dem Display sichtbar, ebenso Laufzeit, Restzeit, Prozent, Modell, Material, Schichthöhe und beide Farben. Die Druckuhr hält bei einer Pause an. Die Filamentwicklung wird schematisch kleiner,
    eine Zuleitung führt zum Kopf. Das ist keine Verbrauchsberechnung.
13. Das abgekühlte Druckteil mit der Maus entnehmen und auf die Markierung
    ziehen. Beim Tragen hebt es sich automatisch über die Grund- oder Sitzfläche.
    In der Nähe der Markierung setzt es auf und rastet beim Loslassen ein.

## Darstellung und Simulation

Holzstruktur und Boden sind lokale PBR-Texturen. Die echten Werkzeug-GLBs bleiben
erhalten. Das Schild „Lernwerkstatt“ und das Quinoa-Bildung-Logo sind an der Wand befestigt. Die Fenster zeigen Ausschnitte aus den Schulhof- und Schulgarten-Panoramen der Tour. An der Rückwand hängen ein Werkstattplan und ein Regal für Materialboxen. In der Ansicht „Raum“ sind die Werkbank und die Rückwand sichtbar.

Greifen, Materialkontakt, Kollisionen und Einrasten sind begrenzte Lernlogik,
keine allgemeine Starrkörperphysik. Es gibt keine garantierte Kollisionsfreiheit
für jede beliebige Drehung und jede Kamera. Die Schienenstation, Befestigungen,
Leimtrocknung, Druckzeiten und Schnittspäne sind vereinfacht; echte Festigkeit
und Maschinensicherheit werden nicht berechnet. Keine echte Säge anhand dieses
Spiels bedienen oder auf ein Schiebebrett umbauen. Dafür sind Herstelleranleitung,
Unterweisung und Aufsicht erforderlich.

Alle Laufzeitdateien liegen lokal bei. Keine KI-, Foto- oder Modell-API wird
während des Spielens angesprochen. Python 3 und ein Browser mit WebGL 2 werden
benötigt. Leistung und Darstellung auf dem Lehrer-PC konnten hier nicht geprüft
werden. Vor der Vorführung einmal auf dem Zielgerät starten.

## Tests für Lehrkraft / Entwicklung

Ohne Zusatzpakete: node tests/kern-test.mjs

Der optionale Pointer-Test benötigt Node 24 und linkedom:
im tests-Ordner npm install ausführen, dann npm test. Dieses Entwicklerpaket
ist zum Spielen NICHT nötig. GPU und Texturlader sind im Test ersetzt.
Einzelheiten und Grenzen stehen im Prüfprotokoll.
