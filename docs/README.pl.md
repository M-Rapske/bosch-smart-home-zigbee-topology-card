# Bosch Smart Home ZigBee Topology Card

[Deutsch](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.de.md) · [English](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.md) · [Français](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.fr.md) · [Nederlands](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.nl.md) · [Italiano](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.it.md) · [Español](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.es.md) · **Polski** · [Português](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pt.md)

![Bosch Smart Home ZigBee Topology Card](../images/en/routes.png)

Pokazuje dla **Bosch Smart Home**, które urządzenie łączy się przez które i jak dobry jest sygnał. Karta powstała dla integracji **[Bosch Smart Home Controller (boschshc-hass)](https://github.com/tschamm/boschshc-hass)** autorstwa tschamm i mosandlt. Nie jest przeznaczona dla Zigbee2MQTT ani ZHA.

> Nieoficjalny projekt społeczności, niepowiązany z firmą Bosch i przez nią niewspierany.

## Instalacja przez HACS

[![HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=bosch-smart-home-zigbee-topology-card&category=plugin)

1. Otwórz **HACS** i wyszukaj **Bosch Smart Home ZigBee Topology Card**.
2. Otwórz wpis i wybierz **Pobierz**.
3. Odśwież stronę.

Nie ma jeszcze karty w wynikach? Odśwież dane HACS lub dodaj `https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card` w **HACS → ⋮ → Niestandardowe repozytoria** z typem **Dashboard**.

Ręcznie: skopiuj `bosch-smart-home-zigbee-topology-card.js` do `/config/www/` i dodaj `/local/bosch-smart-home-zigbee-topology-card.js` jako **moduł JavaScript** w zasobach dashboardu.

## Funkcje

- Dwa widoki: **Trasy** (kto łączy się przez kogo) i **Pokoje** (co gdzie jest)
- Drzewo od centrali do urządzenia, na telefonie jako lista
- Pokój i typ urządzenia pochodzą z Home Assistant
- Zwijaj urządzenia za urządzeniem pośredniczącym pojedynczo lub wszystkie naraz
- Dotknij urządzenia, aby zobaczyć całą trasę i najsłabszy odcinek
- Przed/po: lista zmian po pomiarze
- Informuje o słabych bateriach i niedostępnych urządzeniach
- Ostrożne wskazówki przy słabym sygnale
- Filtr sygnału, wyszukiwanie, widok „Tylko pośredniczące”
- Jasny i ciemny motyw, edytor wizualny, osiem języków

## Wymagania

- Home Assistant 2023.7 lub nowszy
- [boschshc-hass](https://github.com/tschamm/boschshc-hass) 0.10.15 lub nowsza. Integracja Bosch wbudowana w Home Assistant nie wystarczy.

## Konfiguracja

```yaml
type: custom:bosch-smart-home-zigbee-topology-card
```

Nic więcej nie trzeba. Wszystkie opcje:

| Opcja | Domyślnie | Znaczenie |
|---|---|---|
| `title` | `Sieć Zigbee` | Tytuł |
| `language` | `auto` | `auto`, `de`, `en`, `fr`, `nl`, `it`, `es`, `pl`, `pt`. `auto` jak w Home Assistant |
| `view` | `routes` | Widok początkowy: `routes` (trasy) lub `rooms` (pokoje) |
| `layout` | `auto` | Trasy: `auto` lub `list` (zawsze lista) |
| `animation` | `all` | `all`, `selection` (tylko wybrane urządzenie) lub `off` |
| `controller` | – | Nazwa wpisu Bosch, tylko przy kilku centralach |
| `source` | – | Ścieżka do pliku JSON zamiast bezpośredniego zapytania |
| `refresh_seconds` | wyłączone, z `source` 60 | Regularne odświeżanie widoku |

## Warto wiedzieć

- **Nowe wartości:** integracja mierzy tylko przy starcie Home Assistant. Przycisk w prawym górnym rogu uruchamia nowy pomiar. Odpytuje on każde urządzenie drogą radiową i zużywa trochę baterii, dlatego nigdy nie działa automatycznie.
- **Czas pomiaru:** pojawia się tylko przy pomiarach uruchomionych z karty.
- **Zapamiętany stan:** ostatnia znana trasa jest zapisywana w Twoim użytkowniku Home Assistant.
- **Pokoje:** widok pojawia się, gdy urządzenia mają przypisane obszary.
- **Wskazówki:** to przypuszczenia, Bosch podaje tylko sygnał dobry, średni lub słaby.
- **Kanały:** wyjścia modułu Light/Shutter Control II nie mają własnego radia. Karta pokazuje je pod ich modułem.
- **„Nieznany” nie znaczy uszkodzony:** urządzenia na baterie często śpią.
- **Tylko Zigbee:** starsze urządzenia 868 MHz nie są pokazywane.
- **Prywatność:** przy każdym ładowaniu integracja zapisuje kopię w `/local/bosch_shc/`. Te pliki są dostępne bez logowania, łącznie z nazwami urządzeń.

## Regularny pomiar (opcjonalnie)

Ze względu na baterie nie zaleca się pomiaru częściej niż raz w tygodniu. Wymaga Home Assistant 2024.10 lub nowszego:

```yaml
alias: Pomiar sieci Zigbee
triggers:
  - trigger: time
    at: "03:00:00"
conditions:
  - condition: time
    weekday: [sun]
actions:
  - action: bosch_shc.refresh_zigbee_routing
```

## Format JSON dla `source`

```json
{
  "nodes": [{ "id": "controller", "name": "Centrala" }, { "id": "a", "name": "Okno łazienka" }],
  "edges": [{ "from": "a", "to": "controller", "quality": "good" }]
}
```

`quality` to `good`, `medium` lub `bad`. Każda inna wartość oznacza nieznany.

[MIT](../LICENSE)
