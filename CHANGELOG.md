# Changelog

## 1.3.0

- Neu: Geräte hinter einem Verteiler lassen sich mit dem Pfeil am Verteiler ein- und ausklappen
- Neu: Knopf „Alle einklappen“ / „Alle ausklappen“
- Eingeklappte Verteiler zeigen, wie viele Geräte dahinter auffällig sind (schwaches Signal, schwache Batterie, nicht erreichbar)
- Der Zustand bleibt gespeichert. Suche und Filter zeigen weiterhin alle Geräte

**English:** Devices behind a relay can now be collapsed one by one or all at once. Collapsed relays show how many of their devices need attention. The state is remembered, and search and filters still cover every device.

## 1.2.2

- Behoben: Eine ungültige Angabe bei `language` (zum Beispiel `de_DE`) ließ die Karte bei „Netz wird geladen …“ stehen. `de_DE` wird jetzt als Deutsch erkannt, Unbekanntes fällt auf Englisch zurück

**English:** Fixed: an invalid `language` value (for example `de_DE`) left the card stuck at “Loading network …”. `de_DE` is now read as German, unknown values fall back to English.

## 1.2.1

- Licht-/Rollladensteuerung II: Die Kanäle stehen jetzt unter ihrem Hauptmodul und nicht mehr unter „Ohne gemeldete Verbindung“
- Kanäle zählen nicht mehr als unbekannte Geräte
- Anleitung: Installation über die HACS-Suche steht an erster Stelle

**English:** Light/Shutter Control II channels are now shown under their module instead of “No reported connection”, and no longer count as unknown devices.

## 1.2.0

- Sprache in der Karte wählbar (`language`), Standard ist die Sprache von Home Assistant
- Neu: Polnisch und Portugiesisch, damit acht Sprachen
- Vollständige Anleitung auf Deutsch und Englisch, dazu Anleitungen auf Französisch, Niederländisch, Italienisch, Spanisch, Polnisch und Portugiesisch

**English:** Card language can be selected (`language`), added Polish and Portuguese, full documentation in German and English plus six more languages.

## 1.1.2

- Repository und Datei heißen jetzt `bosch-smart-home-zigbee-topology-card`. In HACS die alte Karte entfernen und das Repository unter der neuen Adresse hinzufügen

## 1.1.1

- Neuer Name: „Bosch Smart Home ZigBee Topology Card“. Repository und Dateiname blieben in dieser Version gleich
- **Kartentyp geändert:** `custom:bosch-smart-home-zigbee-topology-card` statt `custom:zigbee-topology-card`. Bestehende Karten müssen einmal angepasst werden
- Anleitung nennt die benötigte Integration jetzt am Anfang

## 1.1.0

### Neu
- Komplett neue Ansicht: Baum von der Zentrale bis zum Gerät, auf schmalen Karten als Liste
- Daten kommen direkt aus der Bosch-Integration, ohne JSON-Pfad
- Raum, Gerätetyp und Link zur Geräteseite aus Home Assistant
- Weg zur Zentrale mit Signal je Abschnitt und schwächster Stelle
- Filter nach Signal, Suche nach Raum, Übersicht „Nur Verteiler“
- Umschalter zwischen Funkwegen und Räumen
- Neue Messung auf Knopfdruck, mit Messzeit und Vorher/Nachher-Vergleich
- Letzter bekannter Weg bei Geräten, die nicht geantwortet haben
- Hinweise auf schwache Batterien und nicht erreichbare Geräte
- Tipps bei schwachem Signal
- Neue Animationen; „Bewegung reduzieren“ des Geräts wird beachtet
- Englisch, Französisch, Niederländisch, Italienisch und Spanisch
- Helles Design, visueller Editor

### Behoben
- Geräte ohne gemeldeten Weg wurden gezählt, aber nicht angezeigt
- `no_connection` und unbekannte Werte erschienen als „mittel“
- Beim Start waren die meisten Geräte ausgegraut
- Die Aktualisierung setzte Auswahl und Ansicht zurück
- Auf dem Handy fehlten Suche, Details und Legende

### Geändert
- Mausrad-Zoom und Verschieben entfallen, die Karte passt sich der Breite an
- `index.html` nutzt dieselbe Karte; `app.js` und `styles.css` entfallen
