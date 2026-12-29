# Changelog

## 1.1.0

### Neu
- Komplett neue Ansicht: Baum von der Zentrale bis zum Gerät, auf schmalen Karten als Liste
- Daten kommen direkt aus der Bosch-Integration, ohne JSON-Pfad
- Raum, Gerätetyp und Link zur Geräteseite aus Home Assistant
- Weg zur Zentrale mit Signal je Abschnitt und schwächster Stelle
- Filter nach Signal, Suche nach Raum, Übersicht „Nur Verteiler“
- Neue Messung auf Knopfdruck
- Neue Animationen; „Bewegung reduzieren“ des Geräts wird beachtet
- Englisch, helles Design, visueller Editor

### Behoben
- Geräte ohne gemeldeten Weg wurden gezählt, aber nicht angezeigt
- `no_connection` und unbekannte Werte erschienen als „mittel“
- Beim Start waren die meisten Geräte ausgegraut
- Die Aktualisierung setzte Auswahl und Ansicht zurück
- Auf dem Handy fehlten Suche, Details und Legende

### Geändert
- Mausrad-Zoom und Verschieben entfallen, die Karte passt sich der Breite an
- `index.html` nutzt dieselbe Karte; `app.js` und `styles.css` entfallen
