# Bosch Smart Home ZigBee Topology Card

[Deutsch](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.de.md) · [English](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.md) · [Français](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.fr.md) · [Nederlands](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.nl.md) · **Italiano** · [Español](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.es.md) · [Polski](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pl.md) · [Português](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pt.md)

![Bosch Smart Home ZigBee Topology Card](../images/en/routes.png)

Mostra per **Bosch Smart Home** quale dispositivo comunica tramite quale altro e la qualità del segnale. La scheda è fatta per l’integrazione **[Bosch Smart Home Controller (boschshc-hass)](https://github.com/tschamm/boschshc-hass)** di tschamm e mosandlt. Non è pensata per Zigbee2MQTT o ZHA.

> Progetto non ufficiale della community, non collegato a Bosch né supportato da Bosch.

## Installazione con HACS

[![HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=bosch-smart-home-zigbee-topology-card&category=plugin)

1. Apri **HACS** e cerca **Bosch Smart Home ZigBee Topology Card**.
2. Apri la voce e scegli **Scarica**.
3. Ricarica la pagina.

Non compare ancora nella ricerca? Ricarica i dati di HACS o aggiungi `https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card` in **HACS → ⋮ → Repository personalizzati** con tipo **Dashboard** (plancia).

Manualmente: copia `bosch-smart-home-zigbee-topology-card.js` in `/config/www/` e aggiungi `/local/bosch-smart-home-zigbee-topology-card.js` come **modulo JavaScript** nelle risorse della plancia.

## Funzioni

- Due viste: **Percorsi** (chi comunica tramite chi) e **Stanze** (cosa si trova dove)
- Albero dalla centrale al dispositivo, come elenco sul telefono
- Stanza e tipo di dispositivo presi da Home Assistant
- Comprimi i dispositivi dietro un ripetitore, uno alla volta o tutti insieme
- Tocca un dispositivo per vedere tutto il percorso e il punto più debole
- Prima/dopo: elenco delle modifiche dopo una misura
- Segnala batterie scariche e dispositivi non raggiungibili
- Consigli prudenti in caso di segnale debole
- Filtro per segnale, ricerca, vista “Solo ripetitori”
- Chiaro e scuro, editor visuale, otto lingue

## Requisiti

- Home Assistant 2023.7 o successivo
- [boschshc-hass](https://github.com/tschamm/boschshc-hass) 0.10.15 o successiva. L’integrazione Bosch inclusa in Home Assistant non basta.

## Configurazione

```yaml
type: custom:bosch-smart-home-zigbee-topology-card
```

Non serve altro. Tutte le opzioni:

| Opzione | Predefinito | Significato |
|---|---|---|
| `title` | `Rete Zigbee` | Titolo |
| `language` | `auto` | `auto`, `de`, `en`, `fr`, `nl`, `it`, `es`, `pl`, `pt`. `auto` segue Home Assistant |
| `view` | `routes` | Vista iniziale: `routes` (percorsi) o `rooms` (stanze) |
| `layout` | `auto` | Percorsi: `auto` o `list` (sempre come elenco) |
| `animation` | `all` | `all`, `selection` (solo dispositivo selezionato) o `off` |
| `controller` | – | Nome della voce Bosch, solo con più centrali |
| `source` | – | Percorso di un file JSON al posto della richiesta diretta |
| `refresh_seconds` | disattivato, 60 con `source` | Ricarica regolarmente la vista |

## Buono a sapersi

- **Nuovi valori:** l’integrazione misura solo all’avvio di Home Assistant. Il pulsante in alto a destra avvia una nuova misura. Contatta ogni dispositivo via radio e consuma un po’ di batteria, quindi non parte mai da sola.
- **Ora della misura:** compare solo per le misure avviate dalla scheda.
- **Stato memorizzato:** l’ultimo percorso noto viene salvato nel tuo utente di Home Assistant.
- **Stanze:** la vista compare quando i dispositivi hanno una stanza assegnata.
- **Consigli:** sono ipotesi, Bosch indica solo buono, medio o debole.
- **Canali:** le uscite di un modulo Light/Shutter Control II non hanno una radio propria. La scheda le mostra sotto il loro modulo.
- **“Sconosciuto” non significa guasto:** i dispositivi a batteria spesso dormono.
- **Solo Zigbee:** i vecchi dispositivi a 868 MHz non compaiono.
- **Privacy:** a ogni caricamento l’integrazione salva una copia in `/local/bosch_shc/`. Questi file sono accessibili senza login, compresi i nomi dei dispositivi.

## Misurare regolarmente (facoltativo)

Più di una volta a settimana è sconsigliato per via delle batterie. Richiede Home Assistant 2024.10 o successivo:

```yaml
alias: Misura rete Zigbee
triggers:
  - trigger: time
    at: "03:00:00"
conditions:
  - condition: time
    weekday: [sun]
actions:
  - action: bosch_shc.refresh_zigbee_routing
```

## Formato JSON per `source`

```json
{
  "nodes": [{ "id": "controller", "name": "Centrale" }, { "id": "a", "name": "Finestra bagno" }],
  "edges": [{ "from": "a", "to": "controller", "quality": "good" }]
}
```

`quality` è `good`, `medium` o `bad`. Ogni altro valore vale come sconosciuto.

[MIT](../LICENSE)
