
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/dark_logo.png">
    <img src="images/logo.png" alt="Bosch Smart Home ZigBee Topology Card" width="530">
  </picture>
</p>

<p align="center">
  <a href="https://hacs.xyz"><img src="https://img.shields.io/badge/HACS-Custom-41BDF5.svg" alt="HACS"></a>
  <a href="https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/releases"><img src="https://img.shields.io/github/v/release/M-Rapske/bosch-smart-home-zigbee-topology-card" alt="Release"></a>
  <a href="https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/actions/workflows/validate.yml"><img src="https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/actions/workflows/validate.yml/badge.svg" alt="Validate"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="MIT"></a>
</p>

# Bosch Smart Home ZigBee Topology Card

[Deutsch](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card#deutsch) · [English](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card#english) · [Français](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.fr.md) · [Nederlands](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.nl.md) · [Italiano](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.it.md) · [Español](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.es.md) · [Polski](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pl.md) · [Português](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pt.md)

## Deutsch

Zeigt für **Bosch Smart Home**, welches Gerät über welches funkt und wie gut das Signal ist. Die Karte ist für die Integration **[Bosch Smart Home Controller (boschshc-hass)](https://github.com/tschamm/boschshc-hass)** von tschamm und mosandlt gemacht. Für Zigbee2MQTT oder ZHA ist sie nicht gedacht.

> Inoffizielles Community-Projekt. Nicht mit Bosch verbunden und nicht von Bosch unterstützt.

![Funkwege](images/screenshot.png)

![Räume](images/screenshot-rooms.png)

### Funktionen

- Umschaltbar zwischen **Funkwege** (wer funkt über wen) und **Räume** (was ist wo)
- Baumansicht von der Zentrale über die Verteiler bis zum Gerät, auf schmalen Karten und Handys als Liste
- Raum und Gerätetyp kommen automatisch aus Home Assistant
- Gerät antippen: kompletter Weg zur Zentrale mit Signal je Abschnitt und schwächster Stelle
- Vorher/Nachher: zeigt nach einer Messung, welches Signal und welcher Weg sich geändert hat
- Hinweise auf schwache Batterien und nicht erreichbare Geräte
- Vorsichtige Tipps bei schwachem Signal
- Filter nach Signal, Suche nach Gerät oder Raum, Übersicht „Nur Verteiler“
- Bewegte Punkte zeigen die Funkrichtung: je langsamer, desto schwächer das Signal
- Hell und dunkel, visueller Editor
- Acht Sprachen: Deutsch, Englisch, Französisch, Niederländisch, Italienisch, Spanisch, Polnisch und Portugiesisch

### Voraussetzungen

- Home Assistant 2023.7 oder neuer
- [boschshc-hass](https://github.com/tschamm/boschshc-hass) ab 0.10.15 (empfohlen: aktuelle Version). Die in Home Assistant eingebaute Bosch-Integration reicht nicht aus.

### Installation über HACS

[![In HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=bosch-smart-home-zigbee-topology-card&category=plugin)

1. **HACS → ⋮ → Benutzerdefinierte Repositories** öffnen.
2. `https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card` mit Typ **Dashboard** hinzufügen.
3. **Bosch Smart Home ZigBee Topology Card** herunterladen und die Seite neu laden.

Manuell: `bosch-smart-home-zigbee-topology-card.js` nach `/config/www/` kopieren und `/local/bosch-smart-home-zigbee-topology-card.js` als **JavaScript-Modul** unter den Dashboard-Ressourcen eintragen.

### Konfiguration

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

**Umstieg von 1.0 oder 1.1.0:** Der Kartentyp hieß früher `custom:zigbee-topology-card`. Ändere ihn in der Karte auf `custom:bosch-smart-home-zigbee-topology-card`. `source` funktioniert weiter. Auch Repository und Datei heißen seit 1.1.2 anders: Entferne die Karte in HACS und füge das Repository unter der neuen Adresse wieder hinzu.

### Gut zu wissen

- **Neue Messwerte:** Die Integration misst nur beim Start von Home Assistant. Über den Knopf oben rechts startest du eine neue Messung. Sie funkt jedes Gerät einzeln an und kostet Batteriegeräte etwas Energie, deshalb passiert das nie automatisch.
- **Messzeit:** „Zuletzt hier gemessen“ steht nur bei Messungen, die über die Karte gestartet wurden. Die Integration liefert selbst keinen Zeitpunkt. Findet die Karte Werte aus einer anderen Messung, zeigt sie die Änderungen und wieder die Ladezeit.
- **Gemerkter Stand:** Den letzten bekannten Weg jedes Geräts speichert die Karte in deinem Home-Assistant-Benutzer. So siehst du ihn auch, wenn ein Gerät einmal nicht antwortet.
- **Räume:** Die Raumansicht erscheint, sobald Geräten in Home Assistant Räume zugewiesen sind.
- **Tipps sind Vermutungen:** Bosch meldet nur gut, mittel oder schwach, keine genauen Funkwerte.
- **„Unbekannt“ ist nicht gleich defekt:** Schlafende Batteriegeräte antworten oft nicht auf die Abfrage.
- **Nur Zigbee:** Ältere 868-MHz-Geräte melden keinen Funkweg und erscheinen deshalb nicht.
- **Datenschutz:** Die Integration legt bei jedem Laden eine Kopie unter `/local/bosch_shc/` ab. Dateien unter `/local/` sind in Home Assistant ohne Anmeldung abrufbar, auch die Gerätenamen darin.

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

### Vorschau ohne Home Assistant

`index.html` zeigt die Karte mit Beispieldaten. Dafür den Ordner über einen lokalen Webserver öffnen, zum Beispiel mit `python3 -m http.server`.

---

## English

Shows for **Bosch Smart Home** which device connects through which, and how good the signal is. The card is made for the **[Bosch Smart Home Controller (boschshc-hass)](https://github.com/tschamm/boschshc-hass)** integration by tschamm and mosandlt. It is not meant for Zigbee2MQTT or ZHA.

> Unofficial community project, not affiliated with or endorsed by Bosch.

### Features

- Switch between **Routes** (who connects through whom) and **Rooms** (what is where)
- Tree from the controller through the relays to each device, shown as a list on phones and narrow cards
- Room and device type come from Home Assistant automatically
- Tap a device to see its full route, the signal of each hop and the weakest point
- Before/after: lists what changed after a measurement
- Shows low batteries and unreachable devices
- Careful tips for weak signals
- Filter by signal, search by device or room, “Relays only” overview
- Moving dots show the radio direction: the slower, the weaker the signal
- Light and dark, visual editor
- Eight languages: German, English, French, Dutch, Italian, Spanish, Polish and Portuguese

### Requirements

- Home Assistant 2023.7 or later
- [boschshc-hass](https://github.com/tschamm/boschshc-hass) 0.10.15 or later (latest recommended). The Bosch integration built into Home Assistant is not sufficient.

### Installation through HACS

[![HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=bosch-smart-home-zigbee-topology-card&category=plugin)

1. Open **HACS → ⋮ → Custom repositories**.
2. Add `https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card` with type **Dashboard**.
3. Download **Bosch Smart Home ZigBee Topology Card** and reload the page.

Manual: copy `bosch-smart-home-zigbee-topology-card.js` to `/config/www/` and add `/local/bosch-smart-home-zigbee-topology-card.js` as a **JavaScript module** in the dashboard resources.

### Configuration

```yaml
type: custom:bosch-smart-home-zigbee-topology-card
```

Nothing else is needed. All options:

| Option | Default | Meaning |
|---|---|---|
| `title` | `Zigbee network` | Heading |
| `language` | `auto` | `auto`, `de`, `en`, `fr`, `nl`, `it`, `es`, `pl`, `pt`. `auto` follows Home Assistant |
| `view` | `routes` | Start view: `routes` or `rooms` |
| `layout` | `auto` | Routes: `auto` or `list` (always a list) |
| `animation` | `all` | `all`, `selection` (selected device only) or `off` |
| `controller` | – | Name of the Bosch entry, only with several controllers |
| `source` | – | Path to a JSON file instead of the direct query |
| `refresh_seconds` | off, 60 with `source` | Reload the view regularly |

### Good to know

- **New values:** The integration only measures when Home Assistant starts. The button at the top right starts a new measurement. It contacts every device by radio, which uses a little battery, so it never runs automatically.
- **Time of measurement:** “Last measured here” only appears for measurements started from the card, because the integration does not report a time.
- **Remembered state:** The last known route of each device is stored in your Home Assistant user, so you still see it when a device does not answer.
- **Rooms:** The rooms view appears once devices have areas in Home Assistant.
- **Tips are hints:** Bosch only reports good, medium or bad, no exact radio values.
- **“Unknown” does not mean broken:** Sleeping battery devices often do not answer.
- **Zigbee only:** Older 868 MHz devices report no route and are not shown.
- **Privacy:** On every load the integration stores a copy under `/local/bosch_shc/`. Home Assistant serves files under `/local/` without a login, including the device names in them.

### Measure regularly (optional)

More than once a week is not recommended because of the batteries. Requires Home Assistant 2024.10 or later:

```yaml
alias: Measure Zigbee network
triggers:
  - trigger: time
    at: "03:00:00"
conditions:
  - condition: time
    weekday: [sun]
actions:
  - action: bosch_shc.refresh_zigbee_routing
```

### JSON format for `source`

```json
{
  "nodes": [{ "id": "controller", "name": "Controller" }, { "id": "a", "name": "Bathroom window" }],
  "edges": [{ "from": "a", "to": "controller", "quality": "good" }]
}
```

`quality` is `good`, `medium` or `bad`. Anything else counts as unknown.

---

## Lizenz / License

[MIT](LICENSE)
