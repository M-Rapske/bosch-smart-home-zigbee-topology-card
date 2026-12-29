
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/dark_logo.png">
    <img src="images/logo.png" alt="Zigbee Topology Card" width="530">
  </picture>
</p>

<p align="center">
  <a href="https://hacs.xyz"><img src="https://img.shields.io/badge/HACS-Custom-41BDF5.svg" alt="HACS"></a>
  <a href="https://github.com/M-Rapske/zigbee-topology-card/releases"><img src="https://img.shields.io/github/v/release/M-Rapske/zigbee-topology-card" alt="Release"></a>
  <a href="https://github.com/M-Rapske/zigbee-topology-card/actions/workflows/validate.yml"><img src="https://github.com/M-Rapske/zigbee-topology-card/actions/workflows/validate.yml/badge.svg" alt="Validate"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="MIT"></a>
</p>

# Zigbee Topology Card

**Deutsch** · [English](#english)

Zeigt für **Bosch Smart Home**, welches Gerät über welches funkt und wie gut das Signal ist. Die Karte gehört zur Integration [boschshc-hass](https://github.com/tschamm/boschshc-hass) von tschamm und mosandlt.

![Übersicht](images/screenshot.png)

## Funktionen

- Baumansicht von der Zentrale über die Verteiler bis zum Gerät, auf schmalen Karten und Handys als Liste
- Raum und Gerätetyp kommen automatisch aus Home Assistant
- Gerät antippen: kompletter Weg zur Zentrale mit Signal je Abschnitt und schwächster Stelle
- Filter nach Signal, Suche nach Gerät oder Raum, Übersicht „Nur Verteiler“
- Bewegte Punkte zeigen die Funkrichtung: je langsamer, desto schwächer das Signal
- Hell und dunkel, Deutsch und Englisch, visueller Editor

## Voraussetzungen

- Home Assistant 2023.7 oder neuer
- [boschshc-hass](https://github.com/tschamm/boschshc-hass) ab 0.10.15 (empfohlen: aktuelle Version). Die in Home Assistant eingebaute Bosch-Integration reicht nicht aus.

## Installation über HACS

[![In HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=zigbee-topology-card&category=plugin)

1. **HACS → ⋮ → Benutzerdefinierte Repositories** öffnen.
2. `https://github.com/M-Rapske/zigbee-topology-card` mit Typ **Dashboard** hinzufügen.
3. **Zigbee Topology Card** herunterladen und die Seite neu laden.

Manuell: `zigbee-topology-card.js` nach `/config/www/` kopieren und `/local/zigbee-topology-card.js` als **JavaScript-Modul** unter den Dashboard-Ressourcen eintragen.

## Konfiguration

```yaml
type: custom:zigbee-topology-card
```

Mehr ist nicht nötig. Alle Optionen:

| Option | Standard | Bedeutung |
|---|---|---|
| `title` | `Zigbee-Netz` | Überschrift |
| `layout` | `auto` | `auto` oder `list` (immer als Liste) |
| `animation` | `all` | `all`, `selection` (nur ausgewähltes Gerät) oder `off` |
| `controller` | – | Name des Bosch-Eintrags, nur bei mehreren Controllern |
| `source` | – | Pfad zu einer JSON-Datei statt der direkten Abfrage |
| `refresh_seconds` | aus, mit `source` 60 | Anzeige regelmäßig neu laden |

Konfigurationen aus Version 1.0 mit `source` funktionieren weiter.

## Gut zu wissen

- **Neue Messwerte:** Die Integration misst nur beim Start von Home Assistant. Über den Knopf oben rechts startest du eine neue Messung. Sie funkt jedes Gerät einzeln an und kostet Batteriegeräte etwas Energie, deshalb passiert das nie automatisch.
- **„Unbekannt“ ist nicht gleich defekt:** Schlafende Batteriegeräte antworten oft nicht auf die Abfrage.
- **Nur Zigbee:** Ältere 868-MHz-Geräte melden keinen Funkweg und erscheinen deshalb nicht.
- **Datenschutz:** Die Integration legt bei jedem Laden eine Kopie unter `/local/bosch_shc/` ab. Dateien unter `/local/` sind in Home Assistant ohne Anmeldung abrufbar, auch die Gerätenamen darin.

## JSON-Format für `source`

```json
{
  "nodes": [{ "id": "controller", "name": "Zentrale" }, { "id": "a", "name": "Fenster Bad" }],
  "edges": [{ "from": "a", "to": "controller", "quality": "good" }]
}
```

`quality` ist `good`, `medium` oder `bad`. Alles andere gilt als unbekannt.

## Vorschau ohne Home Assistant

`index.html` zeigt die Karte mit Beispieldaten. Dafür den Ordner über einen lokalen Webserver öffnen, zum Beispiel mit `python3 -m http.server`.

---

## English

Shows for **Bosch Smart Home** which device connects through which, and how good the signal is. The card works with the [boschshc-hass](https://github.com/tschamm/boschshc-hass) integration by tschamm and mosandlt.

**Requirements:** Home Assistant 2023.7 or later and boschshc-hass 0.10.15 or later (latest recommended). The Bosch integration built into Home Assistant is not sufficient.

**Installation:** In HACS open **⋮ → Custom repositories**, add `https://github.com/M-Rapske/zigbee-topology-card` with type **Dashboard**, download the card and reload the page.

```yaml
type: custom:zigbee-topology-card
```

| Option | Default | Meaning |
|---|---|---|
| `title` | `Zigbee network` | Heading |
| `layout` | `auto` | `auto` or `list` (always a list) |
| `animation` | `all` | `all`, `selection` (selected device only) or `off` |
| `controller` | – | Name of the Bosch entry, only with several controllers |
| `source` | – | Path to a JSON file instead of the direct query |
| `refresh_seconds` | off, 60 with `source` | Reload the view regularly |

**Good to know**

- The integration measures only when Home Assistant starts. The button at the top right starts a new measurement. It contacts every device by radio, which uses a little battery, so it never runs automatically.
- “Unknown” does not mean broken: sleeping battery devices often do not answer.
- Older 868 MHz devices report no route and are not shown.
- On every load the integration stores a copy under `/local/bosch_shc/`. Home Assistant serves files under `/local/` without a login, including the device names in them.

## Lizenz / License

[MIT](LICENSE)
