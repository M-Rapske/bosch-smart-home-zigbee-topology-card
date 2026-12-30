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

[Deutsch](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.de.md) · **English**

Also available in: [Français](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.fr.md) · [Nederlands](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.nl.md) · [Italiano](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.it.md) · [Español](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.es.md) · [Polski](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pl.md) · [Português](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pt.md)

# Bosch Smart Home ZigBee Topology Card

Shows for **Bosch Smart Home** which device connects through which, and how good the signal is. The card is made for the **[Bosch Smart Home Controller (boschshc-hass)](https://github.com/tschamm/boschshc-hass)** integration by tschamm and mosandlt. It is not meant for Zigbee2MQTT or ZHA.

> Unofficial community project, not affiliated with or endorsed by Bosch.

![Routes](images/en/routes.png)

![Rooms](images/en/rooms.png)

All images show made-up sample data.

## Installation with HACS

[![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=bosch-smart-home-zigbee-topology-card&category=plugin)

1. Open **HACS** and search for **Bosch Smart Home ZigBee Topology Card**.
2. Open the entry and select **Download**.
3. Reload the page.

Not in the search results yet? Reload the HACS data, or add `https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card` under **HACS → ⋮ → Custom repositories** with type **Dashboard**.

If HACS does not register the resource itself, add it under **Settings → Dashboards → ⋮ → Resources** as a **JavaScript module**:

```text
/hacsfiles/bosch-smart-home-zigbee-topology-card/bosch-smart-home-zigbee-topology-card.js
```

### Without HACS

Copy `bosch-smart-home-zigbee-topology-card.js` to `/config/www/` and add `/local/bosch-smart-home-zigbee-topology-card.js` as a **JavaScript module**. If you switch to HACS later, remove that entry. Otherwise the old version may stay active.

## Requirements

- Home Assistant 2023.7 or later
- [boschshc-hass](https://github.com/tschamm/boschshc-hass) 0.10.15 or later (latest recommended). The Bosch integration built into Home Assistant is not sufficient.

## Features

- Switch between **Routes** (who connects through whom) and **Rooms** (what is where)
- Tree from the controller through the relays to each device, shown as a list on phones and narrow cards
- Room and device type come from Home Assistant automatically
- Light/Shutter Control II: both channels are shown under their module
- Collapse the devices behind a relay one by one or all at once. A collapsed relay still shows how many of its devices need attention
- Tap a device to see its full route, the signal of each hop and the weakest point
- Before/after: lists what changed after a measurement
- Shows low batteries and unreachable devices
- Careful tips for weak signals
- Filter by signal, search by device or room, “Relays only” overview
- Moving dots show the radio direction: the slower, the weaker the signal
- Light and dark, visual editor
- Eight languages: German, English, French, Dutch, Italian, Spanish, Polish and Portuguese

## Configuration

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

**Upgrading from 1.0 or 1.1.0:** The card type used to be `custom:zigbee-topology-card`. Change it in your card to `custom:bosch-smart-home-zigbee-topology-card`. `source` still works. The repository and file also have new names since 1.1.2: remove the card in HACS and install it again.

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

## Good to know

- **New values:** The integration only measures when Home Assistant starts. The button at the top right starts a new measurement. It contacts every device by radio, which uses a little battery, so it never runs automatically.
- **Time of measurement:** “Last measured here” only appears for measurements started from the card, because the integration does not report a time. If the card finds values from another measurement, it shows the changes and the loading time again.
- **Remembered state:** The last known route of each device is stored in your Home Assistant user, so you still see it when a device does not answer.
- **Rooms:** The rooms view appears once devices have areas in Home Assistant.
- **Tips are hints:** Bosch only reports good, medium or bad, no exact radio values.
- **Channels:** The outputs of a Light/Shutter Control II have no radio of their own. The card shows them under their module and does not count them as separate devices.
- **“Unknown” does not mean broken:** Sleeping battery devices often do not answer.
- **Zigbee only:** Older 868 MHz devices report no route and are not shown.
- **Privacy:** On every load the integration stores a copy under `/local/bosch_shc/`. Home Assistant serves files under `/local/` without a login, including the device names in them.

## Preview without Home Assistant

`index.html` shows the card with sample data. Open the folder through a local web server, for example with `python3 -m http.server`.

## Translations

All texts are in the card file `bosch-smart-home-zigbee-topology-card.js`. The guides in the other languages are in the `docs` folder. Corrections are welcome.

## License

[MIT](LICENSE)
