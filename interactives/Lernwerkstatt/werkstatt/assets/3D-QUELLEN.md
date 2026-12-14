# 3D-Modelle, Material und Lichtreferenz

## Version 4 · Bildfolge und Sägewahl

- safety-stages.png: mit dem integrierten Bildgenerator für dieses Projekt
  erstellt. Fotorealistische KI-Lernvisualisierung, keine echte Fotografie und
  keine reale Person eurer Schule. Drei gleich breite Bildfelder werden per CSS
  als Zustände gezeigt: ohne Ausrüstung, mit Schutzbrille, zusätzlich Gehörschutz.
  Keine nachträglich aufgesetzten SVG-Ausrüstungsstücke in dieser Version.
  Generierungsauftrag: „Same full-body adult male carpenter standing straight in
  a warm orderly woodworking workshop, identical camera, framing, face, body,
  clothes and background in each panel. Left: no PPE. Middle: clear wraparound
  safety goggles. Right: goggles plus orange industrial over-ear hearing
  protection. Real photographic textures. No labels, no target circles.“
  Die alte safety-person.jpg ist als vorheriges Ausgangsmaterial noch enthalten,
  wird aber nicht mehr in der aktuellen Begrüßung angezeigt.
- saw-hand-photo.jpg: Hand saw - small.jpg, Mnemosine, getrennt/farblich bearbeitet
  durch Bigforrap; Public Domain laut Dateiseite. Fotobasierte Freistellung eines
  echten Fuchsschwanzes, nicht die Zeichnung Hand-Saw.JPG.
  https://commons.wikimedia.org/wiki/File:Hand_saw_-_small.jpg
  https://upload.wikimedia.org/wikipedia/commons/d/d4/Hand_saw_-_small.jpg
  Unveränderte Datei lokal übernommen, nur CSS-Einpassung in die Auswahlkarte.
- saw-power-photo.jpg: Mitre saw white.jpg; Ewen Roberts, bearbeitet durch
  Luigi Chiesa. CC BY 2.0; unveränderte Datei, nur CSS-Einpassung.
  https://commons.wikimedia.org/wiki/File:Mitre_saw_white.jpg
  https://creativecommons.org/licenses/by/2.0/
  https://upload.wikimedia.org/wikipedia/commons/8/8c/Mitre_saw_white.jpg
- Fachliche Referenz für Werkstücksicherung, Schutz und Stillstand vor Umräumen:
  Bosch Professional, Bedienungsanleitung 1 609 92A 9P1, 09.04.2024.
  https://www.bosch-professional.com/binary/manualsmedia/o469479v21_160992A9P1_202404.pdf
  Die virtuelle Schienen-/Parkstation ist eine Spielvereinfachung, keine von
  Bosch empfohlene Konstruktion oder Anleitung zum Umbauen einer echten Säge.
  Keine Unterstützung oder Empfehlung dieses Projekts durch Bildautoren oder Hersteller.

## Version 3: Fotovorbereitung und zusätzliche Materialtexturen

- safety-person.jpg: Andrea Piacquadio / Pexels, Foto 3817858.
  https://www.pexels.com/photo/photo-of-man-standing-inside-his-workshop-3817858/
  https://www.pexels.com/license/
  Das echte Foto wird über einen SVG-Bildausschnitt als vollständige Person
  gezeigt. Kein KI-Mensch und keine Person eurer Schule. Keine Empfehlung der
  App durch die abgebildete Person. Die aufsetzbare Ausrüstung ist eine grafische
  Überlagerung mit festen Zielpunkten, keine echte Körper-/Kleidungssimulation.
- oak-color.jpg, oak-normal.jpg: Oak Veneer 03 / Poly Haven, CC0.
  https://polyhaven.com/a/oak_veneer_03
  Original-1K-Dateien einschließlich Normalmap, MD5 kontrolliert.
- floor-color.jpg, floor-normal.jpg: Concrete Floor 02, Rob Tuytel / Poly Haven,
  CC0. https://polyhaven.com/a/concrete_floor_02
  Original-1K-Dateien, MD5 kontrolliert. Material auf Werkstattgröße wiederholt.
- Werkzeugwand, Schrank, Ablagen, offener Becher, Beschriftungen, Lineal-Skalen,
  gebogenes Leimetikett und technische Bedienhilfen sind selbst aufgebaut.
- Alle Bild- und Modelldateien liegen lokal bei; keine Stockfoto- oder KI-API
  wird während des Spielens aufgerufen.

## Ergänzungen der Version 2

- hammer.glb: **Wooden Hammer 01**, James Ray Cock / Poly Haven, CC0.
  https://polyhaven.com/a/wooden_hammer_01
- tape.glb: **Measuring Tape 01**, Kuutti Siitonen / Poly Haven, CC0.
  https://polyhaven.com/a/measuring_tape_01
- Beide Modelle wurden inklusive 1K-PBR-Texturen aus den offiziellen Dateien
  zu lokalen GLBs gebündelt. Die Download-Prüfsummen wurden kontrolliert.
- Lineal, Anschlagwinkel, Bleistift, PVA-Flasche, Schleifpapier, Nägel,
  Schutzausrüstung und Kappsäge sind eigens aufgebaute 3D-Geometrie, keine
  behaupteten Fotoscans. Die Skalen und Oberflächen werden lokal erzeugt.
- Die aktive App erzeugt keinen Ton und bietet keinen Wechsel zur Altversion.

### Fachliche Referenzen und Grenzen

- Weißleim/PVA: Hersteller beschreibt weiße Flüssigkeit und transluzenten
  Trockenfilm: https://www.titebond.com/print/product/c944de78-f0a8-4180-b75e-026994aba708
  Die sichtbare Änderung in Sekunden ist ausdrücklich Zeitraffer, keine
  Vorhersage von Aushärtung oder Festigkeit eines echten Produkts.
- Säge: Schutz und gesichertes Werkstück bleiben in der Simulation erforderlich.
  Grundlagen: https://www.hse.gov.uk/woodworking/crosscut.htm und
  https://www.hse.gov.uk/woodworking/training.htm
  Die virtuelle Kappsäge ist kein geprüfter Nachbau und keine Einweisung.
- Druck: Geometrie-Schnitte zeigen Schichtwege; keine echte Slicer-Software,
  kein G-Code und keine geprüfte Druckbarkeit/Stützstruktur.

Alle Dateien sind lokal enthalten. Keine KI-Webdienste oder CDNs werden zum Spielen
angesprochen. Die Architektur und die übrigen Werkzeug-Geometrien wurden für die
Lernsimulation aufgebaut; sie sind keine Fotos der tatsächlichen Schulwerkstatt.

## Akkuschrauber

- drill.glb: **Drill 01**, Fernando Quinn / Poly Haven.
- https://polyhaven.com/a/Drill_01
- CC0: https://polyhaven.com/license
- Original glTF mit 1K-PBR-Texturen verlustfrei zu einer GLB gebündelt.

## Handsäge

- handsaw.glb: **Handsaw Wood**, Konrad Szałankiewicz / Poly Haven.
- https://polyhaven.com/a/handsaw_wood
- CC0. Original glTF mit 1K-PBR-Texturen zu einer GLB gebündelt.
- Original-Downloads inklusive Binärdaten und Texturen anhand der im Poly-Haven-
  Dateiverzeichnis angegebenen MD5-Prüfsummen kontrolliert.

## Holz

- wood-color.jpg und wood-normal.jpg: **Wood Table 001**, Poly Haven.
- https://polyhaven.com/a/wood_table_001
- CC0. Fotografisch erfasste Holzoberfläche; Roughness und Farbton im Spiel angepasst.

## Reflexionsumgebung

- studio-light.jpg: **Photo Studio 01**, Sergej Majboroda / Poly Haven.
- https://polyhaven.com/a/photo_studio_01
- CC0. Tonemapped-JPG. Wird nur für Reflexionen/Lichtstimmung verwendet, nicht als
  sichtbares Werkstatt-Panorama und nicht als echte HDR-Datei ausgegeben.
  In Version 2 wird diese Bestandsdatei überhaupt nicht mehr geladen:
  Die aufwendige Start-Verarbeitung des großen Bildes entfällt.

## Rendering

- Three.js r170: three.module.js aus der vom Nutzer gelieferten Küche.
- GLTFLoader.js und BufferGeometryUtils.js aus dem offiziellen Three.js-Repository,
  Tag r170; lediglich Importpfade auf die lokalen Dateien angepasst.
- https://github.com/mrdoob/three.js/tree/r170/examples/jsm
- MIT, vollständige Lizenz in THREE-LICENSE.txt.

Die ursprünglichen Copyright- und MIT-Hinweise des Werkstattprojekts bleiben erhalten.
Fotoreferenzen und deren Herkunft stehen zusätzlich in BILDQUELLEN.md.


## Druckmodelle · Version 20

- Die Formen für alle wählbaren Druckteile wurden als lokale 3D-Geometrie für
  diese Lernsimulation erstellt. Das Quinoa-Schulschild verwendet weiterhin das
  gelieferte STL mit seiner festen Farbpalette.
- Beispiele für modellierte Details sind die offene Öse am Schlüsselanhänger,
  die Aussparungen im Zahnrad, die Würfelaugen und der hohle Pokal.
