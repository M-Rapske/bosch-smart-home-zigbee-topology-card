# Bosch Smart Home ZigBee Topology Card

[Deutsch](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.de.md) · [English](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/README.md) · **Français** · [Nederlands](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.nl.md) · [Italiano](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.it.md) · [Español](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.es.md) · [Polski](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pl.md) · [Português](https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card/blob/main/docs/README.pt.md)

![Bosch Smart Home ZigBee Topology Card](../images/en/routes.png)

Montre pour **Bosch Smart Home** quel appareil communique via quel autre et la qualité du signal. La carte est faite pour l’intégration **[Bosch Smart Home Controller (boschshc-hass)](https://github.com/tschamm/boschshc-hass)** de tschamm et mosandlt. Elle n’est pas prévue pour Zigbee2MQTT ou ZHA.

> Projet communautaire non officiel, sans lien avec Bosch et non soutenu par Bosch.

## Installation avec HACS

[![HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=bosch-smart-home-zigbee-topology-card&category=plugin)

1. Ouvrez **HACS** et cherchez **Bosch Smart Home ZigBee Topology Card**.
2. Ouvrez l’entrée et choisissez **Télécharger**.
3. Rechargez la page.

Pas encore dans la recherche ? Rechargez les données de HACS ou ajoutez `https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card` sous **HACS → ⋮ → Dépôts personnalisés** avec le type **Dashboard** (tableau de bord).

Manuellement : copiez `bosch-smart-home-zigbee-topology-card.js` dans `/config/www/` et ajoutez `/local/bosch-smart-home-zigbee-topology-card.js` comme **module JavaScript** dans les ressources du tableau de bord.

## Fonctions

- Deux vues : **Liaisons** (qui communique via qui) et **Pièces** (quoi est où)
- Arborescence du contrôleur jusqu’à l’appareil, en liste sur téléphone
- Pièce et type d’appareil repris de Home Assistant
- Repliez les appareils derrière un relais, un par un ou tous à la fois
- Touchez un appareil pour voir tout son chemin et le point le plus faible
- Avant/après : liste des changements après une mesure
- Piles faibles et appareils injoignables signalés
- Conseils prudents en cas de signal faible
- Filtre par signal, recherche, vue « Relais seulement »
- Clair et sombre, éditeur visuel, huit langues

## Prérequis

- Home Assistant 2023.7 ou plus récent
- [boschshc-hass](https://github.com/tschamm/boschshc-hass) 0.10.15 ou plus récent. L’intégration Bosch fournie avec Home Assistant ne suffit pas.

## Configuration

```yaml
type: custom:bosch-smart-home-zigbee-topology-card
```

Rien d’autre n’est nécessaire. Toutes les options :

| Option | Par défaut | Signification |
|---|---|---|
| `title` | `Réseau Zigbee` | Titre |
| `language` | `auto` | `auto`, `de`, `en`, `fr`, `nl`, `it`, `es`, `pl`, `pt`. `auto` suit Home Assistant |
| `view` | `routes` | Vue de départ : `routes` (liaisons) ou `rooms` (pièces) |
| `layout` | `auto` | Liaisons : `auto` ou `list` (toujours en liste) |
| `animation` | `all` | `all`, `selection` (appareil sélectionné seulement) ou `off` |
| `controller` | – | Nom de l’entrée Bosch, seulement avec plusieurs contrôleurs |
| `source` | – | Chemin d’un fichier JSON au lieu de la requête directe |
| `refresh_seconds` | désactivé, 60 avec `source` | Recharger régulièrement l’affichage |

## Bon à savoir

- **Nouvelles valeurs :** l’intégration ne mesure qu’au démarrage de Home Assistant. Le bouton en haut à droite lance une nouvelle mesure. Elle contacte chaque appareil par radio et consomme un peu de pile, elle n’est donc jamais automatique.
- **Heure de mesure :** elle n’apparaît que pour les mesures lancées depuis la carte.
- **État mémorisé :** le dernier chemin connu est enregistré dans votre utilisateur Home Assistant.
- **Pièces :** la vue apparaît dès que des pièces sont attribuées aux appareils.
- **Conseils :** ce sont des suppositions, Bosch n’indique que bon, moyen ou faible.
- **Canaux :** les sorties d’un module Light/Shutter Control II n’ont pas de radio propre. La carte les affiche sous leur module.
- **« Inconnu » ne veut pas dire en panne :** les appareils à pile dorment souvent.
- **Zigbee uniquement :** les anciens appareils 868 MHz n’apparaissent pas.
- **Confidentialité :** à chaque chargement, l’intégration enregistre une copie dans `/local/bosch_shc/`. Ces fichiers sont accessibles sans connexion, noms des appareils compris.

## Mesurer régulièrement (facultatif)

Plus d’une fois par semaine est déconseillé à cause des piles. Nécessite Home Assistant 2024.10 ou plus récent :

```yaml
alias: Mesurer le réseau Zigbee
triggers:
  - trigger: time
    at: "03:00:00"
conditions:
  - condition: time
    weekday: [sun]
actions:
  - action: bosch_shc.refresh_zigbee_routing
```

## Format JSON pour `source`

```json
{
  "nodes": [{ "id": "controller", "name": "Contrôleur" }, { "id": "a", "name": "Fenêtre salle de bain" }],
  "edges": [{ "from": "a", "to": "controller", "quality": "good" }]
}
```

`quality` vaut `good`, `medium` ou `bad`. Toute autre valeur compte comme inconnue.

[MIT](../LICENSE)
