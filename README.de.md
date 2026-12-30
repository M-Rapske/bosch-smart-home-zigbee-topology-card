<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/dark_logo.png">
    <img src="images/logo.png" alt="Bosch Smart Home ZigBee Topology Card" width="530">
  </picture>
</p>

<p align="center">
  <a href="https://hacs.xyz"><img src="https://img.shields.io/badge/HACS-Default-41BDF5.svg" alt="HACS"></a>
  <a href="https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/releases"><img src="https://img.shields.io/github/v/release/M-Rapske/bosch-smart-home-zigbee-topology-card" alt="Release"></a>
  <a href="https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/actions/workflows/validate.yml"><img src="https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/actions/workflows/validate.yml/badge.svg" alt="Validate"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="MIT"></a>
</p>

**Deutsch** · [English](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.md)

Auch verfügbar auf: [Français](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.fr.md) · [Nederlands](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.nl.md) · [Italiano](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.it.md) · [Español](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.es.md) · [Polski](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pl.md) · [Português](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pt.md)

# Bosch Smart Home ZigBee Topology Card

Zeigt für **Bosch Smart Home**, welches Gerät über welches funkt und wie gut das Signal ist. Die Karte ist für die Integration **[Bosch Smart Home Controller (boschshc-hass)](https://github.com/tschamm/boschshc-hass)** von tschamm und mosandlt gemacht. Für Zigbee2MQTT oder ZHA ist sie nicht gedacht.

> Inoffizielles Community-Projekt. Nicht mit Bosch verbunden und nicht von Bosch unterstützt.

![Funkwege](images/de/funkwege.png)

![Räume](images/de/raeume.png)

Alle Bilder zeigen erfundene Beispieldaten.

## Installation über HACS

[![In HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=bosch-smart-home-zigbee-topology-card&category=plugin)

1. **HACS** öffnen und nach **Bosch Smart Home ZigBee Topology Card** suchen.
2. Den Eintrag öffnen und **Herunterladen** wählen.
3. Die Seite neu laden.

Noch nicht in der Suche? Lade die HACS-Daten neu oder füge `https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card` unter **HACS → ⋮ → Benutzerdefinierte Repositories** mit Typ **Dashboard** hinzu.

Falls HACS die Ressource nicht selbst einträgt, füge sie unter **Einstellungen → Dashboards → ⋮ → Ressourcen** als **JavaScript-Modul** hinzu:

```text
/hacsfiles/bosch-smart-home-zigbee-topology-card/bosch-smart-home-zigbee-topology-card.js
```

### Ohne HACS

`bosch-smart-home-zigbee-topology-card.js` nach `/config/www/` kopieren und `/local/bosch-smart-home-zigbee-topology-card.js` als **JavaScript-Modul** eintragen. Wer später zu HACS wechselt, entfernt diesen Eintrag, sonst kann die alte Version aktiv bleiben.

## Voraussetzungen

- Home Assistant 2023.7 oder neuer
- [boschshc-hass](https://github.com/tschamm/boschshc-hass) ab 0.10.15 (empfohlen: aktuelle Version). Die in Home Assistant eingebaute Bosch-Integration reicht nicht aus.

## Funktionen

- Umschaltbar zwischen **Funkwege** (wer funkt über wen) und **Räume** (was ist wo)
- Baumansicht von der Zentrale über die Verteiler bis zum Gerät, auf schmalen Karten und Handys als Liste
- Raum und Gerätetyp kommen automatisch aus Home Assistant
- Licht-/Rollladensteuerung II: Beide Kanäle stehen unter ihrem Modul
- Geräte hinter einem Verteiler einzeln oder alle auf einmal einklappen. Eingeklappt zeigt der Verteiler weiter, wie viele Geräte dahinter auffällig sind
- Gerät antippen: kompletter Weg zur Zentrale mit Signal je Abschnitt und schwächster Stelle
- Vorher/Nachher: zeigt nach einer Messung, welches Signal und welcher Weg sich geändert hat
- Hinweise auf schwache Batterien und nicht erreichbare Geräte
- Vorsichtige Tipps bei schwachem Signal
- Filter nach Signal, Suche nach Gerät oder Raum, Übersicht „Nur Verteiler“
- Bewegte Punkte zeigen die Funkrichtung: je langsamer, desto schwächer das Signal
- Hell und dunkel, visueller Editor
- Acht Sprachen: Deutsch, Englisch, Französisch, Niederländisch, Italienisch, Spanisch, Polnisch und Portugiesisch

## Konfiguration

```yaml
type: custom:bosch-smart-home-zigbee-topology-card
```

Mehr ist nicht nötig. Alle Optionen:

| Option | Standard | Bedeutung |
|---|---|---|
| `title` | `Zigbee-Netz` | Überschrift |
| `language` | `auto` | `auto`, `de`, `en`, `fr`, `nl`, `it`, `es`, `pl`, `pt`. `auto` richtet sich nach Home Assistant |
| `view` | `routes` | Startansicht: `routes` (Funkwege) oder `rooms` (Räume) |
| `layout` | `auto` | Funkwege: `auto` oder `list` (immer als Liste) |
| `animation` | `all` | `all`, `selection` (nur ausgewähltes Gerät) oder `off` |
| `controller` | – | Name des Bosch-Eintrags, nur bei mehreren Controllern |
| `source` | – | Pfad zu einer JSON-Datei statt der direkten Abfrage |
| `refresh_seconds` | aus, mit `source` 60 | Anzeige regelmäßig neu laden |

**Umstieg von 1.0 oder 1.1.0:** Der Kartentyp hieß früher `custom:zigbee-topology-card`. Ändere ihn in der Karte auf `custom:bosch-smart-home-zigbee-topology-card`. `source` funktioniert weiter. Auch Repository und Datei heißen seit 1.1.2 anders: Entferne die Karte in HACS und installiere sie neu.

### Regelmäßig messen (optional)

Häufiger als einmal pro Woche ist wegen der Batterien nicht zu empfehlen. Benötigt Home Assistant 2024.10 oder neuer:

```yaml
alias: Zigbee-Netz neu messen
triggers:
  - trigger: time
    at: "03:00:00"
conditions:
  - condition: time
    weekday: [sun]
actions:
  - action: bosch_shc.refresh_zigbee_routing
```

### JSON-Format für `source`

```json
{
  "nodes": [{ "id": "controller", "name": "Zentrale" }, { "id": "a", "name": "Fenster Bad" }],
  "edges": [{ "from": "a", "to": "controller", "quality": "good" }]
}
```

`quality` ist `good`, `medium` oder `bad`. Alles andere gilt als unbekannt.

## Gut zu wissen

- **Neue Messwerte:** Die Integration misst nur beim Start von Home Assistant. Über den Knopf oben rechts startest du eine neue Messung. Sie funkt jedes Gerät einzeln an und kostet Batteriegeräte etwas Energie, deshalb passiert das nie automatisch.
- **Messzeit:** „Zuletzt hier gemessen“ steht nur bei Messungen, die über die Karte gestartet wurden. Die Integration liefert selbst keinen Zeitpunkt. Findet die Karte Werte aus einer anderen Messung, zeigt sie die Änderungen und wieder die Ladezeit.
- **Gemerkter Stand:** Den letzten bekannten Weg jedes Geräts speichert die Karte in deinem Home-Assistant-Benutzer. So siehst du ihn auch, wenn ein Gerät einmal nicht antwortet.
- **Räume:** Die Raumansicht erscheint, sobald Geräten in Home Assistant Räume zugewiesen sind.
- **Tipps sind Vermutungen:** Bosch meldet nur gut, mittel oder schwach, keine genauen Funkwerte.
- **Kanäle:** Die Ausgänge einer Licht-/Rollladensteuerung II funken nicht selbst. Die Karte zeigt sie unter ihrem Modul und zählt sie nicht als eigene Geräte.
- **„Unbekannt“ ist nicht gleich defekt:** Schlafende Batteriegeräte antworten oft nicht auf die Abfrage.
- **Nur Zigbee:** Ältere 868-MHz-Geräte melden keinen Funkweg und erscheinen deshalb nicht.
- **Datenschutz:** Die Integration legt bei jedem Laden eine Kopie unter `/local/bosch_shc/` ab. Dateien unter `/local/` sind in Home Assistant ohne Anmeldung abrufbar, auch die Gerätenamen darin.

## Vorschau ohne Home Assistant

`index.html` zeigt die Karte mit Beispieldaten. Dafür den Ordner über einen lokalen Webserver öffnen, zum Beispiel mit `python3 -m http.server`.

## Übersetzungen

Alle Texte stehen in der Kartendatei `bosch-smart-home-zigbee-topology-card.js`. Die Anleitungen in den übrigen Sprachen liegen im Ordner `docs`. Verbesserungen sind willkommen.

## Lizenz

[MIT](LICENSE)
