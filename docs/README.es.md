# Bosch Smart Home ZigBee Topology Card

[Deutsch](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.de.md) · [English](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.md) · [Français](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.fr.md) · [Nederlands](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.nl.md) · [Italiano](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.it.md) · **Español** · [Polski](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pl.md) · [Português](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pt.md)

![Bosch Smart Home ZigBee Topology Card](../images/en/routes.png)

Muestra para **Bosch Smart Home** qué dispositivo se comunica a través de cuál y la calidad de la señal. La tarjeta está hecha para la integración **[Bosch Smart Home Controller (boschshc-hass)](https://github.com/tschamm/boschshc-hass)** de tschamm y mosandlt. No está pensada para Zigbee2MQTT ni ZHA.

> Proyecto no oficial de la comunidad, sin relación con Bosch ni respaldo de Bosch.

## Instalación con HACS

[![HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=bosch-smart-home-zigbee-topology-card&category=plugin)

1. Abre **HACS** y busca **Bosch Smart Home ZigBee Topology Card**.
2. Abre la entrada y elige **Descargar**.
3. Recarga la página.

¿Aún no aparece en la búsqueda? Recarga los datos de HACS o añade `https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card` en **HACS → ⋮ → Repositorios personalizados** con el tipo **Dashboard** (panel).

Manualmente: copia `bosch-smart-home-zigbee-topology-card.js` en `/config/www/` y añade `/local/bosch-smart-home-zigbee-topology-card.js` como **módulo de JavaScript** en los recursos del panel.

## Funciones

- Dos vistas: **Rutas** (quién se comunica a través de quién) y **Habitaciones** (qué está dónde)
- Árbol desde la central hasta el dispositivo, como lista en el móvil
- Habitación y tipo de dispositivo tomados de Home Assistant
- Contrae los dispositivos detrás de un repetidor, uno a uno o todos a la vez
- Toca un dispositivo para ver toda su ruta y el punto más débil
- Antes/después: lista de cambios tras una medición
- Avisa de baterías bajas y dispositivos sin conexión
- Consejos prudentes si la señal es débil
- Filtro por señal, búsqueda, vista «Solo repetidores»
- Claro y oscuro, editor visual, ocho idiomas

## Requisitos

- Home Assistant 2023.7 o posterior
- [boschshc-hass](https://github.com/tschamm/boschshc-hass) 0.10.15 o posterior. La integración de Bosch incluida en Home Assistant no es suficiente.

## Configuración

```yaml
type: custom:bosch-smart-home-zigbee-topology-card
```

No hace falta nada más. Todas las opciones:

| Opción | Por defecto | Significado |
|---|---|---|
| `title` | `Red Zigbee` | Título |
| `language` | `auto` | `auto`, `de`, `en`, `fr`, `nl`, `it`, `es`, `pl`, `pt`. `auto` sigue a Home Assistant |
| `view` | `routes` | Vista inicial: `routes` (rutas) o `rooms` (habitaciones) |
| `layout` | `auto` | Rutas: `auto` o `list` (siempre como lista) |
| `animation` | `all` | `all`, `selection` (solo el dispositivo seleccionado) u `off` |
| `controller` | – | Nombre de la entrada de Bosch, solo con varias centrales |
| `source` | – | Ruta de un archivo JSON en lugar de la consulta directa |
| `refresh_seconds` | desactivado, 60 con `source` | Recargar la vista con regularidad |

## Conviene saber

- **Valores nuevos:** la integración solo mide al iniciar Home Assistant. El botón de arriba a la derecha inicia una nueva medición. Contacta con cada dispositivo por radio y gasta algo de batería, por eso nunca es automática.
- **Hora de la medición:** solo aparece en las mediciones iniciadas desde la tarjeta.
- **Estado guardado:** la última ruta conocida se guarda en tu usuario de Home Assistant.
- **Habitaciones:** la vista aparece cuando los dispositivos tienen un área asignada.
- **Consejos:** son suposiciones, Bosch solo indica buena, media o débil.
- **Canales:** las salidas de un módulo Light/Shutter Control II no tienen radio propia. La tarjeta las muestra debajo de su módulo.
- **«Desconocida» no significa averiado:** los dispositivos con batería suelen dormir.
- **Solo Zigbee:** los dispositivos antiguos de 868 MHz no aparecen.
- **Privacidad:** en cada carga la integración guarda una copia en `/local/bosch_shc/`. Esos archivos son accesibles sin iniciar sesión, incluidos los nombres de los dispositivos.

## Medir con regularidad (opcional)

No se recomienda más de una vez por semana por las baterías. Requiere Home Assistant 2024.10 o posterior:

```yaml
alias: Medir red Zigbee
triggers:
  - trigger: time
    at: "03:00:00"
conditions:
  - condition: time
    weekday: [sun]
actions:
  - action: bosch_shc.refresh_zigbee_routing
```

## Formato JSON para `source`

```json
{
  "nodes": [{ "id": "controller", "name": "Central" }, { "id": "a", "name": "Ventana del baño" }],
  "edges": [{ "from": "a", "to": "controller", "quality": "good" }]
}
```

`quality` es `good`, `medium` o `bad`. Cualquier otro valor cuenta como desconocido.

[MIT](../LICENSE)
