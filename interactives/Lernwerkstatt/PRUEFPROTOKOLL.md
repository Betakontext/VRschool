# Prüfprotokoll · Lernwerkstatt Version 23

## Automatisierte Szenarien

- Startbild während der Vorbereitungszeit anzeigen. Begrüßung und Schutzausrüstung auf getrennten Seiten prüfen. Erneutes Öffnen der Schutzszene sowie Freigabe der Werkbank prüfen.

- Grund- und Akzentfarbe in Spielständen speichern. Beim Laden älterer Spielstände die neue Akzentfarbe ergänzen und die bisherige Logo-Auswahl als „Erste Hilfe“ wiederherstellen.

- Druck im regulären Spielverlauf starten. Einstellungen, laufenden beziehungsweise pausierten Auftrag und befestigtes Druckteil wiederherstellen. Erneuten Druck mit veränderter Auswahl starten.

- Quinoa-Schulschild auswählen. Vorschau, 14.156 STL-Dreiecke, Ausrichtung, Druck und anschließendes Anbringen prüfen.
- Schleifklotz und Leimflasche nach abgeschlossener Arbeit seitlich neben der markierten Ablage heranführen, Ausrichtung prüfen und per Maus loslassen.
- Brettablage, Sägeauflage, Restholzfach und Nutzholzablage prüfen, bevor das Holz gegriffen wird. Bestätigtes Ziel nach dem Loslassen ausblenden.
- Beim Einstieg nur das Maßband hervorheben. Lichtpause und Wechsel zum Maßbandhaken prüfen. Das Material des Schleifklotzes bleibt im Messschritt unverändert.
- Ablagezonen ihrer Werkzeughälfte zuordnen und den Schraubenhinweis auf der Holzfläche prüfen, bevor eine Schraube eingesetzt ist.
- Drei Werkstücke jeweils mit Hand- und Kappsäge vom Messen bis zum Druckteil durchlaufen.
- Mit simulierten Zeigerereignissen Maßbandgehäuse ablegen, Haken ziehen, Maßband beim Anzeichnen liegen lassen und erst nach dem Zeichnen zurücklegen. Stabilität des Gehäuses beim Ziehen prüfen.
- Holz mit der Maus parken, Kappsäge vorziehen, Holz ohne Führungstaste auflegen und per Schraubzwinge sichern. Auflage, Abstand zum Anschlag und Erreichbarkeit der Maschinenknöpfe geometrisch prüfen.
- Beim Zurücklegen der Zwinge die Sägenansicht aus der Raumansicht wiederherstellen, während das Restholz noch auf der Werkbank liegt.
- Außermittig gegriffenes Holz an allen vier Zielstellen beim Ziehen einrasten lassen. Kleine Zeigerbewegungen innerhalb der Ziele halten das Holz in Position. Das Nutzholz bleibt für das Schleifen an der Ablage.
- Lineal und Stift mit seitlicher Mausbewegung aus dem Becher heben und wieder ablegen. Ein Seitenteil und ein Teil aus dem untersten Fach ohne Höhenkorrektur zur markierten Verbindung bewegen.
- Hammer in der Bildschirmrichtung des Nagelkopfs führen und in der vergrößerten Zone der Hängewand ablegen. Den Abstand zum Display während des Schlags für alle drei Werkstücke prüfen.
- Druckfortschritt und Zeiten einschließlich Pause und Fortsetzen prüfen.
- Handsäge auswählen, vom markierten Griff nehmen und den Schnitt per Maus durchführen.
- Kurztext und Hervorhebung an Werkzeug oder Kontaktfläche prüfen. Beim Schleifen Lage und Tiefentest der Linien auf der tatsächlichen Schnittfläche prüfen.
- Kamera beim Zurücklegen der Handsäge prüfen. Die Zwinge erst nach dem Einrasten der Handsäge lösen und zurücklegen, anschließend Restholz im sichtbaren Regalfach ablegen. Für die Kappsäge auch die Reihenfolge vom Einschalten zum Griff sowie seitliche Spanflugbahnen prüfen.
- Schnelle Mausbewegung beim Anzeichnen und einen einzelnen Schleifzug gegen den gewünschten, allmählichen Fortschritt prüfen.
- Zwinge nach Stillstand lösen und vor dem Zurückschieben beide Holzstücke aus dem Sägebereich räumen.
- Schleifstriche per Maus, Mausradbewegung bis zur Tischgrenze, durchgehende Leimspur und aufrechtes Zurückstellen der Flasche per Maus prüfen.
- Hammer- und Schrauberposition über dem Tisch prüfen sowie Druck vorbereiten, abkühlen lassen und das Teil entnehmen.

Die Entwicklertests laufen mit `npm test` im Ordner `tests`. Der Zeigertest verwendet Three.js und die Werkzeugmodelle. Sein Renderer ist ersetzt.

## Browserprüfung

In Version 23 wurde in Chromium geprüft, dass die Begrüßung selbst mit einem vorhandenen V22-Spielstand keine Schaltfläche zum Fortsetzen anbietet. Schutzausrüstung und neuer Einstieg beim Messen wurden geprüft.

In Version 22 wurde die Handsäge in Chromium mit Mausbedienung benutzt und bei automatisch sichtbarer Wandhalterung abgelegt. Das Lösen der Zwinge war erst danach möglich. Das flache Quinoa-Schulschild und der hohe Pokal wurden mit automatischer Tragehöhe über die Sitzfläche geführt und eingerastet. Der reguläre Spielstand aus dem vorherigen Speicherformat ließ sich weiterhin laden.

In Version 21 wurden Vorbereitungsbild, Begrüßung und Schutzausrüstung in Chromium über die Tour-Einbindung geprüft. Dazu gehörten der Wechsel zur Werkbank, der direkte Zugang zum Drucktest und das Layout bei 390 Pixel Fensterbreite.

In Version 20 wurden alle 14 Modelle in Chromium mit WebGL gedruckt und mit der Maus auf dem Mini-Hocker befestigt. Geprüft wurden Geometrie, Schichtwege in den Modellfarben, vollständige Sichtbarkeit beim Entnehmen und die Nahansicht nach der Montage. Die offene Öse am Schlüsselanhänger wurde zusätzlich per Strahlschnitt geprüft.

In Version 19 wurde das Quinoa-Schulschild in Chromium mit WebGL gedruckt, mit der Maus vom Druckbett auf den Mini-Hocker gezogen und aus der automatischen Nahansicht geprüft. Nach dem Wiederöffnen wurden Schildgröße, Position und Nahansicht aus dem Spielstand wiederhergestellt.

In Version 18 wurden die fünf festen Farbbereiche des Quinoa-Schulschilds und die Druckpfade in Chromium mit WebGL überprüft. Die Farbfelder wurden beim Quinoa-Schulschild ausgeblendet und erschienen nach dem Modellwechsel wieder mit den vorherigen Einstellungen.

In Version 17 wurden beide Farbbereiche für alle Druckmodelle überprüft. Das Quinoa-Schulschild und das Erste-Hilfe-Schild wurden in Chromium mit WebGL zweifarbig gedruckt. Nach dem Wiederöffnen waren beide Farben und das ausgewählte Modell gespeichert.

In Version 16 wurden der Drucktest, das Fortsetzen eines pausierten Drucks nach Neuladen, der Wiederholungsdruck und der getrennte Werkstattspielstand in Chromium mit WebGL geprüft. Der Test mit dem Tour-Loader hat außerdem den Druckstand nach dem Schließen und Wiederöffnen des Werkstattfensters wiederhergestellt.

In Version 15 wurden die Original-STL und die WebP-Vorschau in Chromium geladen. Das Schulschild wurde ausgewählt, in der gewählten Filamentfarbe gerendert und bis zum Entnahmeschritt geprüft.

In Version 14 wurden Schleifklotz und Leimflasche in Chromium mit WebGL seitlich an ihren Stellplatz geführt und per Maus abgelegt.

Version 13 wurde in Chromium mit WebGL geprüft. Der Start zeigt beide Bildhinweise. Mit der Maus wurden der Anschlagwinkel aufgenommen, angelegt und zurückgelegt sowie das Restholz ohne Mausrad ins Regalfach gezogen.

Chromium mit WebGL zeigte die Brettablage vor dem Greifen, dieselbe Position während des Einrastens und die Sägeauflage vor dem nächsten Greifen.

In Version 11 wurden der sichtbare Lichtimpuls mit anschließender Lichtpause, der unbeleuchtete Schleifklotz beim Start und der Übergang zur Schnittfläche beim Schleifen in Chromium mit WebGL geprüft.

Chromium hat die Werkstatt über den Tour-Loader in einem lokalen Testhost geöffnet, geschlossen und erneut geöffnet. Die Original-GLBs für Hammer und Akkuschrauber waren bei beiden Durchläufen zur Anzeige bereit. Die ergänzte Rückwand und das Display mit ausgewähltem Modell, Material, Schichthöhe und Farbe wurden mit WebGL grafisch geprüft. In Version 9 wurden die Hinweismarkierung, die Handsäge an ihrem Griff, die seitlich fliegenden Späne und der Wechsel vom Einschaltknopf zum Schneidgriff zusätzlich in Chromium geprüft. In Version 10 wurden die objektgebundene Hervorhebung, der Kamerawechsel nach dem Zurücklegen der Handsäge und das Restholzfach im Browser mit Mausbedienung geprüft. In der eigenständig geöffneten Werkstatt wurden Maßband und Lineal mit der Maus bedient. Das Lineal hob sich bei seitlichem Ziehen aus dem Becher und rastete am Holz ein.

Die Gesamttour sowie Desktop-Hardware und VR-Brille der Schule wurden für diese Version vor Ort nicht getestet.
