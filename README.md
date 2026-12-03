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

Eine interaktive Lovelace-Karte für Zigbee-Topologie-JSON-Dateien mit Clustern, Signalqualität, Gerätesuche, Zoom und passenden Home-Assistant-MDI-Icons.

## Installation über HACS

[![In HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=zigbee-topology-card&category=plugin)

1. In Home Assistant: **HACS → ⋮ → Benutzerdefinierte Repositories**.
2. `https://github.com/M-Rapske/zigbee-topology-card` mit Typ **Dashboard** hinzufügen (oder den Button oben verwenden).
3. **Zigbee Topology Card** herunterladen und die Seite neu laden. Falls HACS die Ressource nicht automatisch registriert, unter **Einstellungen → Dashboards → Ressourcen** hinzufügen:

   ```text
   /hacsfiles/zigbee-topology-card/zigbee-topology-card.js
   ```

   Typ: **JavaScript-Modul**.

## Manuelle Installation

`zigbee-topology-card.js` nach `/config/www/` kopieren und als Ressource `/local/zigbee-topology-card.js` (JavaScript-Modul) eintragen.

## Karten-Konfiguration

```yaml
type: custom:zigbee-topology-card
title: Zigbee-Topologie
source: /local/zigbee_topology.json
refresh_seconds: 60
```

`source` ist erforderlich und kann auf jede per Home Assistant erreichbare JSON-Datei zeigen. Der Inhalt wird automatisch im angegebenen Intervall und ohne Cache neu geladen.

## Bedienung

- Mausrad: zoomen
- Leere Fläche ziehen: verschieben
- Knoten anklicken: Verbindung und direkte Nachbarn anzeigen
- Suche: Geräte hervorheben
- Bei wenig Platz reduziert sich die Karte auf die Topologieansicht.

## Vorschau ohne Home Assistant

`index.html` zeigt die Topologie eigenständig im Browser an. Dazu die Seite über einen lokalen Webserver öffnen und eine JSON-Datei laden oder auswählen.

## Lizenz

[MIT](LICENSE)
