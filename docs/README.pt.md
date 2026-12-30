# Bosch Smart Home ZigBee Topology Card

[Deutsch](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.de.md) · [English](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.md) · [Français](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.fr.md) · [Nederlands](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.nl.md) · [Italiano](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.it.md) · [Español](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.es.md) · [Polski](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pl.md) · **Português**

![Bosch Smart Home ZigBee Topology Card](../images/en/routes.png)

Mostra para o **Bosch Smart Home** que dispositivo comunica através de qual e a qualidade do sinal. O cartão foi feito para a integração **[Bosch Smart Home Controller (boschshc-hass)](https://github.com/tschamm/boschshc-hass)** de tschamm e mosandlt. Não se destina ao Zigbee2MQTT nem ao ZHA.

> Projeto não oficial da comunidade, sem ligação à Bosch nem apoio da Bosch.

## Instalação com o HACS

[![HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=bosch-smart-home-zigbee-topology-card&category=plugin)

1. Abra o **HACS** e procure **Bosch Smart Home ZigBee Topology Card**.
2. Abra a entrada e escolha **Transferir**.
3. Recarregue a página.

Ainda não aparece na pesquisa? Recarregue os dados do HACS ou adicione `https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card` em **HACS → ⋮ → Repositórios personalizados** com o tipo **Dashboard** (painel).

Manualmente: copie `bosch-smart-home-zigbee-topology-card.js` para `/config/www/` e adicione `/local/bosch-smart-home-zigbee-topology-card.js` como **módulo JavaScript** nos recursos do painel.

## Funções

- Duas vistas: **Rotas** (quem comunica através de quem) e **Divisões** (o que está onde)
- Árvore da central até ao dispositivo, em lista no telemóvel
- Divisão e tipo de dispositivo vindos do Home Assistant
- Recolha os dispositivos atrás de um repetidor, um a um ou todos de uma vez
- Toque num dispositivo para ver toda a rota e o ponto mais fraco
- Antes/depois: lista de alterações após uma medição
- Assinala baterias fracas e dispositivos inacessíveis
- Sugestões prudentes quando o sinal é fraco
- Filtro por sinal, pesquisa, vista “Só repetidores”
- Claro e escuro, editor visual, oito idiomas

## Requisitos

- Home Assistant 2023.7 ou posterior
- [boschshc-hass](https://github.com/tschamm/boschshc-hass) 0.10.15 ou posterior. A integração Bosch incluída no Home Assistant não é suficiente.

## Configuração

```yaml
type: custom:bosch-smart-home-zigbee-topology-card
```

Não é preciso mais nada. Todas as opções:

| Opção | Predefinição | Significado |
|---|---|---|
| `title` | `Rede Zigbee` | Título |
| `language` | `auto` | `auto`, `de`, `en`, `fr`, `nl`, `it`, `es`, `pl`, `pt`. `auto` segue o Home Assistant |
| `view` | `routes` | Vista inicial: `routes` (rotas) ou `rooms` (divisões) |
| `layout` | `auto` | Rotas: `auto` ou `list` (sempre em lista) |
| `animation` | `all` | `all`, `selection` (só o dispositivo selecionado) ou `off` |
| `controller` | – | Nome da entrada Bosch, só com várias centrais |
| `source` | – | Caminho de um ficheiro JSON em vez da consulta direta |
| `refresh_seconds` | desligado, 60 com `source` | Recarregar a vista regularmente |

## Bom saber

- **Novos valores:** a integração só mede ao iniciar o Home Assistant. O botão no canto superior direito inicia uma nova medição. Contacta cada dispositivo por rádio e gasta um pouco de bateria, por isso nunca é automática.
- **Hora da medição:** só aparece nas medições iniciadas no cartão.
- **Estado guardado:** a última rota conhecida fica guardada no seu utilizador do Home Assistant.
- **Divisões:** a vista aparece quando os dispositivos têm uma área atribuída.
- **Sugestões:** são suposições, a Bosch só indica bom, médio ou fraco.
- **Canais:** as saídas de um módulo Light/Shutter Control II não têm rádio próprio. O cartão mostra-as por baixo do módulo.
- **“Desconhecido” não significa avariado:** os dispositivos a bateria dormem muitas vezes.
- **Só Zigbee:** os dispositivos antigos de 868 MHz não aparecem.
- **Privacidade:** em cada carregamento a integração guarda uma cópia em `/local/bosch_shc/`. Esses ficheiros são acessíveis sem iniciar sessão, incluindo os nomes dos dispositivos.

## Medir regularmente (opcional)

Mais de uma vez por semana não é recomendado por causa das baterias. Requer o Home Assistant 2024.10 ou posterior:

```yaml
alias: Medir rede Zigbee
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
  "nodes": [{ "id": "controller", "name": "Central" }, { "id": "a", "name": "Janela da casa de banho" }],
  "edges": [{ "from": "a", "to": "controller", "quality": "good" }]
}
```

`quality` é `good`, `medium` ou `bad`. Qualquer outro valor conta como desconhecido.

[MIT](../LICENSE)
