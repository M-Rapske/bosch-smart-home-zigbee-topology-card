# Bosch Smart Home ZigBee Topology Card

[Deutsch](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.de.md) · [English](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.md) · [Français](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.fr.md) · **Nederlands** · [Italiano](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.it.md) · [Español](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.es.md) · [Polski](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pl.md) · [Português](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pt.md)

![Bosch Smart Home ZigBee Topology Card](../images/en/routes.png)

Toont voor **Bosch Smart Home** welk apparaat via welk ander apparaat communiceert en hoe goed het signaal is. De kaart is gemaakt voor de integratie **[Bosch Smart Home Controller (boschshc-hass)](https://github.com/tschamm/boschshc-hass)** van tschamm en mosandlt. Ze is niet bedoeld voor Zigbee2MQTT of ZHA.

> Onofficieel communityproject, niet verbonden met of ondersteund door Bosch.

## Installatie via HACS

[![HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=bosch-smart-home-zigbee-topology-card&category=plugin)

1. Open **HACS** en zoek naar **Bosch Smart Home ZigBee Topology Card**.
2. Open het resultaat en kies **Downloaden**.
3. Herlaad de pagina.

Nog niet in de zoekresultaten? Herlaad de HACS-gegevens of voeg `https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card` toe onder **HACS → ⋮ → Aangepaste repositories** met type **Dashboard**.

Handmatig: kopieer `bosch-smart-home-zigbee-topology-card.js` naar `/config/www/` en voeg `/local/bosch-smart-home-zigbee-topology-card.js` als **JavaScript-module** toe aan de dashboardbronnen.

## Functies

- Twee weergaven: **Routes** (wie communiceert via wie) en **Ruimtes** (wat is waar)
- Boomstructuur van centrale tot apparaat, op telefoons als lijst
- Ruimte en apparaattype komen uit Home Assistant
- Klap de apparaten achter een verdeler afzonderlijk of allemaal tegelijk in
- Tik op een apparaat voor de volledige route en het zwakste punt
- Voor/na: lijst met wijzigingen na een meting
- Meldt zwakke batterijen en onbereikbare apparaten
- Voorzichtige tips bij een zwak signaal
- Filteren op signaal, zoeken, overzicht ‘Alleen verdelers’
- Licht en donker, visuele editor, acht talen

## Vereisten

- Home Assistant 2023.7 of nieuwer
- [boschshc-hass](https://github.com/tschamm/boschshc-hass) 0.10.15 of nieuwer. De ingebouwde Bosch-integratie van Home Assistant is niet voldoende.

## Configuratie

```yaml
type: custom:bosch-smart-home-zigbee-topology-card
```

Meer is niet nodig. Alle opties:

| Optie | Standaard | Betekenis |
|---|---|---|
| `title` | `Zigbee-netwerk` | Titel |
| `language` | `auto` | `auto`, `de`, `en`, `fr`, `nl`, `it`, `es`, `pl`, `pt`. `auto` volgt Home Assistant |
| `view` | `routes` | Startweergave: `routes` of `rooms` (ruimtes) |
| `layout` | `auto` | Routes: `auto` of `list` (altijd als lijst) |
| `animation` | `all` | `all`, `selection` (alleen geselecteerd apparaat) of `off` |
| `controller` | – | Naam van de Bosch-vermelding, alleen bij meerdere centrales |
| `source` | – | Pad naar een JSON-bestand in plaats van de directe opvraging |
| `refresh_seconds` | uit, met `source` 60 | Weergave regelmatig herladen |

## Goed om te weten

- **Nieuwe waarden:** de integratie meet alleen bij het starten van Home Assistant. De knop rechtsboven start een nieuwe meting. Die benadert elk apparaat via radio en kost wat batterij, daarom gebeurt dat nooit automatisch.
- **Meettijd:** verschijnt alleen bij metingen die via de kaart zijn gestart.
- **Onthouden stand:** de laatst bekende route wordt opgeslagen bij je Home Assistant-gebruiker.
- **Ruimtes:** de weergave verschijnt zodra apparaten een ruimte hebben.
- **Tips:** dit zijn vermoedens, Bosch meldt alleen goed, matig of zwak.
- **Kanalen:** de uitgangen van een Light/Shutter Control II hebben geen eigen radio. De kaart toont ze onder hun module.
- **‘Onbekend’ is niet defect:** apparaten op batterijen slapen vaak.
- **Alleen Zigbee:** oudere 868 MHz-apparaten verschijnen niet.
- **Privacy:** bij elke keer laden bewaart de integratie een kopie onder `/local/bosch_shc/`. Die bestanden zijn zonder inloggen bereikbaar, inclusief apparaatnamen.

## Regelmatig meten (optioneel)

Vaker dan één keer per week is vanwege de batterijen niet aan te raden. Vereist Home Assistant 2024.10 of nieuwer:

```yaml
alias: Zigbee-netwerk meten
triggers:
  - trigger: time
    at: "03:00:00"
conditions:
  - condition: time
    weekday: [sun]
actions:
  - action: bosch_shc.refresh_zigbee_routing
```

## JSON-formaat voor `source`

```json
{
  "nodes": [{ "id": "controller", "name": "Centrale" }, { "id": "a", "name": "Raam badkamer" }],
  "edges": [{ "from": "a", "to": "controller", "quality": "good" }]
}
```

`quality` is `good`, `medium` of `bad`. Al het andere geldt als onbekend.

[MIT](../LICENSE)
