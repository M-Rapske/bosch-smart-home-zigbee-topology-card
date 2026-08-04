# Zigbee Topology Card

Eine interaktive Lovelace-Karte für Zigbee-Topologie-JSON-Dateien mit Clustern, Signalqualität, Gerätesuche, Zoom und passenden Home-Assistant-MDI-Icons.

## Installation über HACS

1. Dieses Projekt in ein **öffentliches GitHub-Repository** mit dem Namen `zigbee-topology-card` hochladen.
2. In Home Assistant: **HACS → Dashboard → ⋮ → Benutzerdefiniertes Repository**.
3. Die GitHub-URL einfügen und als Kategorie **Dashboard** auswählen.
4. Karte installieren und Home Assistant neu laden. Falls HACS die Ressource nicht automatisch registriert, unter **Einstellungen → Dashboards → Ressourcen** hinzufügen:

   ```text
   /hacsfiles/zigbee-topology-card/zigbee-topology-card.js
   ```

   Typ: **JavaScript-Modul**.

## Karten-Konfiguration

```yaml
type: custom:zigbee-topology-card
title: Zigbee-Topologie
source: /local/bosch_shc/shc430a23_01KHS69W_zigbee_topology.json
refresh_seconds: 60
```

`source` ist erforderlich und kann auf jede per Home Assistant erreichbare JSON-Datei zeigen. Der Inhalt wird automatisch im angegebenen Intervall und ohne Cache neu geladen.

## Bedienung

- Mausrad: zoomen
- Leere Fläche ziehen: verschieben
- Knoten anklicken: Verbindung und direkte Nachbarn anzeigen
- Suche: Geräte hervorheben
- Bei wenig Platz reduziert sich die Karte auf die Topologieansicht.

## Veröffentlichung

Die HACS-Struktur erfüllt die Anforderungen für ein Dashboard-Plugin: Die Datei `zigbee-topology-card.js` liegt im Repository-Stamm und stimmt mit dem Repository-Namen überein. Für die tatsächliche HACS-Installation muss das Repository öffentlich auf GitHub verfügbar sein.
