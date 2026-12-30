const ICONS = Object.freeze({
  homeAssistant: "M21.8 13H20v8h-7v-3.33l2.79-2.79l.71.12a2.1 2.1 0 1 0 0-4.2a2.1 2.1 0 0 0-2.1 2.1l.1.71l-1.5 1.52V9.65c.66-.36 1.1-1.05 1.1-1.85A2.1 2.1 0 0 0 12 5.7a2.1 2.1 0 0 0-2.1 2.1c0 .8.44 1.49 1.1 1.85v5.48l-1.5-1.52l.1-.71a2.1 2.1 0 0 0-2.1-2.1a2.1 2.1 0 0 0-2.1 2.1A2.1 2.1 0 0 0 7.5 15l.71-.12L11 17.67V21H4v-8H2.25c-.42 0-.83 0-.83-.21c.01-.22.43-.64.86-1.07L11 3c.33-.33.67-.67 1-.67s.67.34 1 .67l4 4V6h2v3l2.78 2.78c.4.4.81.81.82 1.02c0 .2-.4.2-.8.2M7.5 12a.9.9 0 0 1 .9.9a.9.9 0 0 1-.9.9a.9.9 0 0 1-.9-.9a.9.9 0 0 1 .9-.9m9 0c.5 0 .9.4.9.9s-.4.9-.9.9a.9.9 0 0 1-.9-.9a.9.9 0 0 1 .9-.9M12 6.9c.5 0 .9.4.9.9s-.4.9-.9.9a.9.9 0 0 1-.9-.9s-.9-.4-.9-.9s.4-.9.9-.9",
  powerPlug: "M16 7V3h-2v4h-4V3H8v4C7 7 6 8 6 9v5.5L9.5 18v3h5v-3l3.5-3.5V9c0-1-1-2-2-2",
  smokeDetector: "M12 18a6 6 0 0 0 6-6c0-3.32-2.69-6-6-6c-3.32 0-6 2.68-6 6a6 6 0 0 0 6 6m7-15a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5c0-1.11.89-2 2-2zM8 12a4 4 0 0 1 4-4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4",
  window: "M21 20V2H3v18H1v3h22v-3M19 4v7h-6V4M5 4h6v7H5m0 9v-7h6v7m2 0v-7h6v7Z",
  door: "M16 11h2v2h-2zm-4-8h7c1.11 0 2 .89 2 2v14h1v2H2v-2h8V5c0-1.11.89-2 2-2m0 2v14h7V5z",
  waterAlert: "M10 3.25S16 10 16 14c0 3.31-2.69 6-6 6s-6-2.69-6-6c0-4 6-10.75 6-10.75M20 7v6h-2V7zm-2 10h2v-2h-2z",
  lightbulb: "M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7M9 21a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9z",
  motionSensor: "M10 .2C9 .2 8.2 1 8.2 2S9 3.8 10 3.8S11.8 3 11.8 2S11 .2 10 .2m5.67.8A7.33 7.33 0 0 0 23 8.33V7a6 6 0 0 1-6-6zm2.66 0c0 2.58 2.09 4.67 4.67 4.67V4.33c-1.84 0-3.33-1.49-3.33-3.33zM21 1a2 2 0 0 0 2 2V1zM7.92 4.03c-.17 0-.34.03-.5.08L2 5.8V11h1.8V7.33l2.11-.66L2 22h1.8l2.87-8.11L9 17v5h1.8v-6.41l-2.49-4.54l.73-2.87L10.12 10H15V8.2h-3.62l-2-3.33c-.3-.5-.84-.84-1.46-.84",
  rollerShade: "M20 19V3H4v16H2v2h20v-2zM6 19v-6h5v1.8c-.4.3-.8.8-.8 1.4c0 1 .8 1.8 1.8 1.8s1.8-.8 1.8-1.8c0-.6-.3-1.1-.8-1.4V13h5v6z",
  remote: "M12 0C8.96 0 6.21 1.23 4.22 3.22l1.41 1.41A8.95 8.95 0 0 1 12 2c2.5 0 4.74 1 6.36 2.64l1.41-1.41C17.79 1.23 15.04 0 12 0M7.05 6.05l1.41 1.41a5.02 5.02 0 0 1 7.08 0l1.41-1.41A6.98 6.98 0 0 0 12 4c-1.93 0-3.68.78-4.95 2.05M12 15a2 2 0 0 1-2-2a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2m3-6H9a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1",
  thermometer: "M15 13V5a3 3 0 0 0-6 0v8a5 5 0 1 0 6 0m-3-9a1 1 0 0 1 1 1v3h-2V5a1 1 0 0 1 1-1",
  bell: "M21 19v1H3v-1l2-2v-6c0-3.1 2.03-5.83 5-6.71V4a2 2 0 0 1 4 0v.29c2.97.88 5 3.61 5 6.71v6zm-7 2a2 2 0 0 1-4 0",
  device: "M12 8a4 4 0 1 1 0 8a4 4 0 0 1 0-8m0-5a9 9 0 1 1 0 18a9 9 0 0 1 0-18m0 2a7 7 0 1 0 0 14a7 7 0 0 0 0-14",
  battery: "M13 14h-2V8h2m0 10h-2v-2h2m3.67-12H15V2H9v2H7.33A1.33 1.33 0 0 0 6 5.33v15.34C6 21.4 6.6 22 7.33 22h9.34A1.33 1.33 0 0 0 18 20.67V5.33C18 4.6 17.4 4 16.67 4",
  offline: "M12 2a10 10 0 1 0 0 20a10 10 0 0 0 0-20m0 2c1.85 0 3.55.63 4.9 1.69L5.69 16.9A8 8 0 0 1 12 4m0 16a7.9 7.9 0 0 1-4.9-1.69L18.31 7.1A8 8 0 0 1 12 20",
  search: "M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5l-1.5 1.5l-5-5v-.79l-.27-.27A6.5 6.5 0 1 1 9.5 3m0 2a4.5 4.5 0 1 0 0 9a4.5 4.5 0 0 0 0-9",
  chevron: "M7.41 8.58L12 13.17l4.59-4.59L18 10l-6 6l-6-6z",
  close: "M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z",
  refresh: "M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4z",
});

const VERSION = "1.3.0";
const CARD_TYPE = "bosch-smart-home-zigbee-topology-card";
const DOMAIN = "bosch_shc";
const QUALITIES = ["good", "medium", "bad", "none"];
const FLAGS = ["battery", "offline"];
/** Output channels of one module (Light/Shutter Control II) share its id plus "#2", "#3" … They have no radio of their own. */
const CHANNEL_ID = /^(.+)#\d+$/;
const LOW_BATTERY = new Set(["low_battery", "critical_low", "critically_low_battery"]);
/** Mains-powered models that can pass on messages for others. */
const RELAY_MODEL = /^(PLUG|MICROMODULE|LEDVANCE|HUE)/;
const NODE_HEIGHT = 66;
const SVG_NS = "http://www.w3.org/2000/svg";

const TEXT = {
  de: {
    measured: (time) => `Zuletzt hier gemessen: ${time}`,
    viewLabel: "Ansicht",
    views: { routes: "Funkwege", rooms: "Räume" },
    noRoom: "Ohne Raum",
    viaShort: (name) => `über ${name}`,
    directShort: "direkt zur Zentrale",
    noRouteShort: "kein Weg gemeldet",
    channel: "Kanal",
    channels: "Kanäle",
    channelOf: (name) => `Kanal von ${name}`,
    channelText: (name) => `Kanal von „${name}“. Er funkt nicht selbst, das Signal kommt vom Hauptmodul.`,
    battery: "Batterie schwach",
    offline: "Nicht erreichbar",
    changesTitle: (n) => (n === 1 ? "1 Änderung seit der letzten Messung" : `${n} Änderungen seit der letzten Messung`),
    noChanges: "Fertig gemessen. Nichts hat sich geändert.",
    nowVia: (name) => `jetzt über ${name}`,
    before: (quality, name) => `Vorher: ${quality} über ${name}`,
    lastKnown: (quality, name) => `Zuletzt bekannt: ${quality} über ${name}`,
    ok: "Verstanden",
    tipTitle: "Was helfen könnte",
    tipOffline: "Prüfe, ob das Gerät Strom oder eine volle Batterie hat.",
    tipBattery: "Tausche die Batterie. Eine schwache Batterie kann auch den Funk stören.",
    tipUpstream: (a, b) => `Der Engpass liegt zwischen „${a}“ und „${b}“, nicht bei diesem Gerät.`,
    tipSameRoom: (name) => `„${name}“ steht im selben Raum. Prüfe, ob Metall, ein WLAN-Router oder ein Möbelstück dazwischen liegt.`,
    tipOtherRelay: (name) => `„${name}“ ist im selben Raum und könnte besser weiterleiten. Den Weg wählt das Netz selbst, er kann sich mit der Zeit ändern.`,
    tipAddPlug: (name) => `Ein Zwischenstecker auf halbem Weg zu „${name}“ könnte das Signal verbessern.`,
    title: "Zigbee-Netz",
    loading: "Netz wird geladen …",
    measuring: "Geräte werden abgefragt. Das kann einige Minuten dauern …",
    loaded: (time) => `Geladen um ${time}`,
    allGood: "Alle Geräte sind gut verbunden",
    weak: (n) => (n === 1 ? "1 schwache Verbindung" : `${n} schwache Verbindungen`),
    unknownCount: (n) => (n === 1 ? "1 Gerät ohne Angabe" : `${n} Geräte ohne Angabe`),
    noWeak: "Keine schwache Verbindung",
    filters: { all: "Alle", good: "Gut", medium: "Mittel", bad: "Schwach", none: "Unbekannt" },
    quality: { good: "Signal gut", medium: "Signal mittel", bad: "Signal schwach", none: "Signal unbekannt", no_connection: "Keine Verbindung", channel: "Signal über Hauptmodul" },
    foldAll: "Alle einklappen",
    unfoldAll: "Alle ausklappen",
    fold: "Einklappen",
    unfold: "Ausklappen",
    issues: (n) => (n === 1 ? "1 Hinweis" : `${n} Hinweise`),
    onlyRelays: "Nur Verteiler",
    weakShort: (n) => `${n} schwach`,
    search: "Gerät oder Raum suchen",
    filterLabel: "Nach Signal filtern",
    controller: "Zentrale",
    count: (n) => (n === 1 ? "1 Gerät" : `${n} Geräte`),
    relays: (n) => (n === 1 ? "Verteiler für 1 Gerät" : `Verteiler für ${n} Geräte`),
    unlinkedTitle: "Ohne gemeldete Verbindung",
    unlinkedHint: "Diese Geräte haben bei der letzten Abfrage keinen Weg gemeldet. Bei Batteriegeräten ist das normal, weil sie meist schlafen.",
    viaRoot: (name) => `Funkt direkt mit der Zentrale „${name}“.`,
    via: (name) => `Funkt über „${name}“.`,
    noRoute: "Hat bei der letzten Abfrage keinen Weg zur Zentrale gemeldet.",
    rootText: (n) => (n === 1 ? "1 Gerät ist direkt verbunden." : `${n} Geräte sind direkt verbunden.`),
    path: "Weg zur Zentrale",
    weakest: (a, b) => `Schwächste Stelle: ${a} → ${b}`,
    carries: "Leitet weiter für",
    direct: "Direkt verbunden",
    open: "In Home Assistant öffnen",
    close: "Schließen",
    refresh: "Aktualisieren",
    askTitle: "Verbindungen neu messen?",
    askText: "Dabei wird jedes Gerät einzeln angefunkt. Das kostet Batteriegeräte etwas Energie.",
    askMeasure: "Neu messen",
    askReload: "Nur Anzeige neu laden",
    cancel: "Abbrechen",
    noMatch: "Kein Gerät passt zu dieser Suche.",
    errorTitle: "Netz konnte nicht geladen werden",
    noService: "Die Aktion „bosch_shc.export_zigbee_topology“ wurde nicht gefunden. Installiere die Integration boschshc-hass (ab 0.10.15) über HACS oder gib in der Karte unter „source“ eine JSON-Datei an.",
    noHass: "Ohne Home Assistant wird unter „source“ eine JSON-Datei benötigt.",
    badFormat: "Die Daten enthalten keine Listen „nodes“ und „edges“.",
    empty: "Die Daten enthalten keine Geräte.",
    retry: "Erneut versuchen",
    badSource: "„source“ muss ein Text mit dem Pfad zur JSON-Datei sein.",
    form: {
      language: "Sprache", languageAuto: "Wie Home Assistant",
      title: "Titel", view: "Startansicht", controller: "Name des Controllers (nur bei mehreren)", source: "JSON-Datei (leer = direkt aus Bosch SHC)",
      refresh_seconds: "Neu laden alle … Sekunden", layout: "Darstellung", animation: "Animation",
      options: { view: { routes: "Funkwege", rooms: "Räume" }, layout: { auto: "Automatisch", list: "Immer als Liste" }, animation: { all: "Alle Verbindungen", selection: "Nur ausgewähltes Gerät", off: "Aus" } },
    },
  },
  en: {
    measured: (time) => `Last measured here: ${time}`,
    viewLabel: "View",
    views: { routes: "Routes", rooms: "Rooms" },
    noRoom: "No room",
    viaShort: (name) => `via ${name}`,
    directShort: "direct to controller",
    noRouteShort: "no route reported",
    channel: "Channel",
    channels: "Channels",
    channelOf: (name) => `Channel of ${name}`,
    channelText: (name) => `Channel of “${name}”. It has no radio of its own, the signal comes from the main module.`,
    battery: "Battery low",
    offline: "Unreachable",
    changesTitle: (n) => (n === 1 ? "1 change since the last measurement" : `${n} changes since the last measurement`),
    noChanges: "Measurement finished. Nothing has changed.",
    nowVia: (name) => `now via ${name}`,
    before: (quality, name) => `Before: ${quality} via ${name}`,
    lastKnown: (quality, name) => `Last known: ${quality} via ${name}`,
    ok: "Got it",
    tipTitle: "What might help",
    tipOffline: "Check that the device has power or a fresh battery.",
    tipBattery: "Replace the battery. A low battery can also affect the radio.",
    tipUpstream: (a, b) => `The bottleneck is between “${a}” and “${b}”, not at this device.`,
    tipSameRoom: (name) => `“${name}” is in the same room. Check for metal, a Wi-Fi router or furniture in between.`,
    tipOtherRelay: (name) => `“${name}” is in the same room and might relay better. The network picks the route itself, so it may change over time.`,
    tipAddPlug: (name) => `A smart plug halfway to “${name}” could improve the signal.`,
    title: "Zigbee network",
    loading: "Loading network …",
    measuring: "Querying devices. This can take a few minutes …",
    loaded: (time) => `Loaded at ${time}`,
    allGood: "All devices are well connected",
    weak: (n) => (n === 1 ? "1 weak link" : `${n} weak links`),
    unknownCount: (n) => (n === 1 ? "1 device without data" : `${n} devices without data`),
    noWeak: "No weak links",
    filters: { all: "All", good: "Good", medium: "Medium", bad: "Weak", none: "Unknown" },
    quality: { good: "Good signal", medium: "Medium signal", bad: "Weak signal", none: "Signal unknown", no_connection: "No connection", channel: "Signal from main module" },
    foldAll: "Collapse all",
    unfoldAll: "Expand all",
    fold: "Collapse",
    unfold: "Expand",
    issues: (n) => (n === 1 ? "1 issue" : `${n} issues`),
    onlyRelays: "Relays only",
    weakShort: (n) => `${n} weak`,
    search: "Search device or room",
    filterLabel: "Filter by signal",
    controller: "Controller",
    count: (n) => (n === 1 ? "1 device" : `${n} devices`),
    relays: (n) => (n === 1 ? "Relays 1 device" : `Relays ${n} devices`),
    unlinkedTitle: "No reported connection",
    unlinkedHint: "These devices did not report a route in the last query. That is normal for battery devices, which sleep most of the time.",
    viaRoot: (name) => `Talks directly to the controller “${name}”.`,
    via: (name) => `Connects through “${name}”.`,
    noRoute: "Did not report a route to the controller in the last query.",
    rootText: (n) => (n === 1 ? "1 device is directly connected." : `${n} devices are directly connected.`),
    path: "Route to the controller",
    weakest: (a, b) => `Weakest hop: ${a} → ${b}`,
    carries: "Relays for",
    direct: "Directly connected",
    open: "Open in Home Assistant",
    close: "Close",
    refresh: "Refresh",
    askTitle: "Measure connections again?",
    askText: "This contacts every device by radio, which uses a little battery on battery-powered devices.",
    askMeasure: "Measure again",
    askReload: "Just reload the view",
    cancel: "Cancel",
    noMatch: "No device matches this search.",
    errorTitle: "Could not load the network",
    noService: "The action “bosch_shc.export_zigbee_topology” was not found. Install the boschshc-hass integration (0.10.15 or later) through HACS, or set “source” to a JSON file.",
    noHass: "Without Home Assistant, “source” must point to a JSON file.",
    badFormat: "The data has no “nodes” and “edges” lists.",
    empty: "The data contains no devices.",
    retry: "Try again",
    badSource: "“source” must be a text with the path to the JSON file.",
    form: {
      language: "Language", languageAuto: "Same as Home Assistant",
      title: "Title", view: "Start view", controller: "Controller name (only if you have several)", source: "JSON file (empty = directly from Bosch SHC)",
      refresh_seconds: "Reload every … seconds", layout: "Layout", animation: "Animation",
      options: { view: { routes: "Routes", rooms: "Rooms" }, layout: { auto: "Automatic", list: "Always as a list" }, animation: { all: "All links", selection: "Selected device only", off: "Off" } },
    },
  },
  fr: {
    measured: (time) => `Dernière mesure ici : ${time}`,
    viewLabel: "Vue",
    views: { routes: "Liaisons", rooms: "Pièces" },
    noRoom: "Sans pièce",
    viaShort: (name) => `via ${name}`,
    directShort: "direct au contrôleur",
    noRouteShort: "aucun chemin signalé",
    channel: "Canal",
    channels: "Canaux",
    channelOf: (name) => `Canal de ${name}`,
    channelText: (name) => `Canal de « ${name} ». Il n’a pas de radio propre, le signal vient du module principal.`,
    battery: "Pile faible",
    offline: "Injoignable",
    changesTitle: (n) => (n === 1 ? "1 changement depuis la dernière mesure" : `${n} changements depuis la dernière mesure`),
    noChanges: "Mesure terminée. Rien n’a changé.",
    nowVia: (name) => `maintenant via ${name}`,
    before: (quality, name) => `Avant : ${quality} via ${name}`,
    lastKnown: (quality, name) => `Dernier état connu : ${quality} via ${name}`,
    ok: "Compris",
    tipTitle: "Ce qui pourrait aider",
    tipOffline: "Vérifiez l’alimentation ou la pile de l’appareil.",
    tipBattery: "Remplacez la pile. Une pile faible peut aussi gêner la liaison radio.",
    tipUpstream: (a, b) => `Le point faible se trouve entre « ${a} » et « ${b} », pas sur cet appareil.`,
    tipSameRoom: (name) => `« ${name} » est dans la même pièce. Vérifiez s’il y a du métal, une box Wi-Fi ou un meuble entre les deux.`,
    tipOtherRelay: (name) => `« ${name} » est dans la même pièce et pourrait mieux relayer. Le réseau choisit lui-même le chemin, il peut changer avec le temps.`,
    tipAddPlug: (name) => `Une prise connectée à mi-chemin de « ${name} » pourrait améliorer le signal.`,
    title: "Réseau Zigbee",
    loading: "Chargement du réseau …",
    measuring: "Interrogation des appareils. Cela peut prendre quelques minutes …",
    loaded: (time) => `Chargé à ${time}`,
    allGood: "Tous les appareils sont bien connectés",
    weak: (n) => (n === 1 ? "1 liaison faible" : `${n} liaisons faibles`),
    unknownCount: (n) => (n === 1 ? "1 appareil sans donnée" : `${n} appareils sans donnée`),
    noWeak: "Aucune liaison faible",
    filters: { all: "Tous", good: "Bon", medium: "Moyen", bad: "Faible", none: "Inconnu" },
    quality: { good: "Bon signal", medium: "Signal moyen", bad: "Signal faible", none: "Signal inconnu", no_connection: "Aucune connexion", channel: "Signal via le module principal" },
    foldAll: "Tout replier",
    unfoldAll: "Tout déplier",
    fold: "Replier",
    unfold: "Déplier",
    issues: (n) => (n === 1 ? "1 alerte" : `${n} alertes`),
    onlyRelays: "Relais seulement",
    weakShort: (n) => (n === 1 ? "1 faible" : `${n} faibles`),
    search: "Chercher un appareil ou une pièce",
    filterLabel: "Filtrer par signal",
    controller: "Contrôleur",
    count: (n) => (n === 1 ? "1 appareil" : `${n} appareils`),
    relays: (n) => (n === 1 ? "Relais pour 1 appareil" : `Relais pour ${n} appareils`),
    unlinkedTitle: "Sans liaison signalée",
    unlinkedHint: "Ces appareils n’ont pas signalé de chemin lors de la dernière mesure. C’est normal pour les appareils à pile, qui dorment la plupart du temps.",
    viaRoot: (name) => `Communique directement avec le contrôleur « ${name} ».`,
    via: (name) => `Communique via « ${name} ».`,
    noRoute: "N’a pas signalé de chemin vers le contrôleur lors de la dernière mesure.",
    rootText: (n) => (n === 1 ? "1 appareil est connecté directement." : `${n} appareils sont connectés directement.`),
    path: "Chemin vers le contrôleur",
    weakest: (a, b) => `Point le plus faible : ${a} → ${b}`,
    carries: "Relaie pour",
    direct: "Connectés directement",
    open: "Ouvrir dans Home Assistant",
    close: "Fermer",
    refresh: "Actualiser",
    askTitle: "Mesurer à nouveau les liaisons ?",
    askText: "Chaque appareil est contacté par radio, ce qui consomme un peu de pile.",
    askMeasure: "Mesurer",
    askReload: "Recharger l’affichage seulement",
    cancel: "Annuler",
    noMatch: "Aucun appareil ne correspond à cette recherche.",
    errorTitle: "Impossible de charger le réseau",
    noService: "L’action « bosch_shc.export_zigbee_topology » est introuvable. Installez l’intégration boschshc-hass (0.10.15 ou plus récente) via HACS ou indiquez un fichier JSON dans « source ».",
    noHass: "Sans Home Assistant, « source » doit indiquer un fichier JSON.",
    badFormat: "Les données ne contiennent pas les listes « nodes » et « edges ».",
    empty: "Les données ne contiennent aucun appareil.",
    retry: "Réessayer",
    badSource: "« source » doit être un texte avec le chemin du fichier JSON.",
    form: {
      language: "Langue", languageAuto: "Comme Home Assistant",
      title: "Titre", view: "Vue de départ", controller: "Nom du contrôleur (seulement s’il y en a plusieurs)", source: "Fichier JSON (vide = directement depuis Bosch SHC)",
      refresh_seconds: "Recharger toutes les … secondes", layout: "Présentation", animation: "Animation",
      options: { view: { routes: "Liaisons", rooms: "Pièces" }, layout: { auto: "Automatique", list: "Toujours en liste" }, animation: { all: "Toutes les liaisons", selection: "Appareil sélectionné seulement", off: "Désactivée" } },
    },
  },
  nl: {
    measured: (time) => `Laatst hier gemeten: ${time}`,
    viewLabel: "Weergave",
    views: { routes: "Routes", rooms: "Ruimtes" },
    noRoom: "Geen ruimte",
    viaShort: (name) => `via ${name}`,
    directShort: "direct naar de centrale",
    noRouteShort: "geen route gemeld",
    channel: "Kanaal",
    channels: "Kanalen",
    channelOf: (name) => `Kanaal van ${name}`,
    channelText: (name) => `Kanaal van ‘${name}’. Het heeft geen eigen radio, het signaal komt van de hoofdmodule.`,
    battery: "Batterij bijna leeg",
    offline: "Niet bereikbaar",
    changesTitle: (n) => (n === 1 ? "1 wijziging sinds de laatste meting" : `${n} wijzigingen sinds de laatste meting`),
    noChanges: "Meting klaar. Er is niets veranderd.",
    nowVia: (name) => `nu via ${name}`,
    before: (quality, name) => `Eerder: ${quality} via ${name}`,
    lastKnown: (quality, name) => `Laatst bekend: ${quality} via ${name}`,
    ok: "Begrepen",
    tipTitle: "Wat kan helpen",
    tipOffline: "Controleer of het apparaat stroom of een volle batterij heeft.",
    tipBattery: "Vervang de batterij. Een zwakke batterij kan ook het signaal verstoren.",
    tipUpstream: (a, b) => `Het zwakke punt ligt tussen ‘${a}’ en ‘${b}’, niet bij dit apparaat.`,
    tipSameRoom: (name) => `‘${name}’ staat in dezelfde ruimte. Kijk of er metaal, een wifi-router of een meubel tussen staat.`,
    tipOtherRelay: (name) => `‘${name}’ staat in dezelfde ruimte en kan mogelijk beter doorgeven. Het netwerk kiest de route zelf en kan die later wijzigen.`,
    tipAddPlug: (name) => `Een slimme stekker halverwege ‘${name}’ kan het signaal verbeteren.`,
    title: "Zigbee-netwerk",
    loading: "Netwerk wordt geladen …",
    measuring: "Apparaten worden bevraagd. Dit kan enkele minuten duren …",
    loaded: (time) => `Geladen om ${time}`,
    allGood: "Alle apparaten zijn goed verbonden",
    weak: (n) => (n === 1 ? "1 zwakke verbinding" : `${n} zwakke verbindingen`),
    unknownCount: (n) => (n === 1 ? "1 apparaat zonder gegevens" : `${n} apparaten zonder gegevens`),
    noWeak: "Geen zwakke verbindingen",
    filters: { all: "Alle", good: "Goed", medium: "Matig", bad: "Zwak", none: "Onbekend" },
    quality: { good: "Signaal goed", medium: "Signaal matig", bad: "Signaal zwak", none: "Signaal onbekend", no_connection: "Geen verbinding", channel: "Signaal via hoofdmodule" },
    foldAll: "Alles inklappen",
    unfoldAll: "Alles uitklappen",
    fold: "Inklappen",
    unfold: "Uitklappen",
    issues: (n) => (n === 1 ? "1 melding" : `${n} meldingen`),
    onlyRelays: "Alleen verdelers",
    weakShort: (n) => `${n} zwak`,
    search: "Apparaat of ruimte zoeken",
    filterLabel: "Filteren op signaal",
    controller: "Centrale",
    count: (n) => (n === 1 ? "1 apparaat" : `${n} apparaten`),
    relays: (n) => (n === 1 ? "Verdeler voor 1 apparaat" : `Verdeler voor ${n} apparaten`),
    unlinkedTitle: "Zonder gemelde verbinding",
    unlinkedHint: "Deze apparaten hebben bij de laatste meting geen route gemeld. Dat is normaal voor apparaten op batterijen, die meestal slapen.",
    viaRoot: (name) => `Communiceert direct met de centrale ‘${name}’.`,
    via: (name) => `Communiceert via ‘${name}’.`,
    noRoute: "Heeft bij de laatste meting geen route naar de centrale gemeld.",
    rootText: (n) => (n === 1 ? "1 apparaat is direct verbonden." : `${n} apparaten zijn direct verbonden.`),
    path: "Route naar de centrale",
    weakest: (a, b) => `Zwakste punt: ${a} → ${b}`,
    carries: "Geeft door voor",
    direct: "Direct verbonden",
    open: "Openen in Home Assistant",
    close: "Sluiten",
    refresh: "Vernieuwen",
    askTitle: "Verbindingen opnieuw meten?",
    askText: "Elk apparaat wordt via radio benaderd. Dat kost apparaten op batterijen een beetje energie.",
    askMeasure: "Opnieuw meten",
    askReload: "Alleen weergave herladen",
    cancel: "Annuleren",
    noMatch: "Geen apparaat past bij deze zoekopdracht.",
    errorTitle: "Netwerk kon niet worden geladen",
    noService: "De actie ‘bosch_shc.export_zigbee_topology’ is niet gevonden. Installeer de integratie boschshc-hass (0.10.15 of nieuwer) via HACS of geef bij ‘source’ een JSON-bestand op.",
    noHass: "Zonder Home Assistant moet ‘source’ naar een JSON-bestand verwijzen.",
    badFormat: "De gegevens bevatten geen lijsten ‘nodes’ en ‘edges’.",
    empty: "De gegevens bevatten geen apparaten.",
    retry: "Opnieuw proberen",
    badSource: "‘source’ moet een tekst zijn met het pad naar het JSON-bestand.",
    form: {
      language: "Taal", languageAuto: "Zoals Home Assistant",
      title: "Titel", view: "Startweergave", controller: "Naam van de centrale (alleen bij meerdere)", source: "JSON-bestand (leeg = direct uit Bosch SHC)",
      refresh_seconds: "Herladen elke … seconden", layout: "Indeling", animation: "Animatie",
      options: { view: { routes: "Routes", rooms: "Ruimtes" }, layout: { auto: "Automatisch", list: "Altijd als lijst" }, animation: { all: "Alle verbindingen", selection: "Alleen geselecteerd apparaat", off: "Uit" } },
    },
  },
  it: {
    measured: (time) => `Ultima misura qui: ${time}`,
    viewLabel: "Vista",
    views: { routes: "Percorsi", rooms: "Stanze" },
    noRoom: "Senza stanza",
    viaShort: (name) => `tramite ${name}`,
    directShort: "diretto alla centrale",
    noRouteShort: "nessun percorso",
    channel: "Canale",
    channels: "Canali",
    channelOf: (name) => `Canale di ${name}`,
    channelText: (name) => `Canale di “${name}”. Non ha una radio propria, il segnale arriva dal modulo principale.`,
    battery: "Batteria scarica",
    offline: "Non raggiungibile",
    changesTitle: (n) => (n === 1 ? "1 modifica dall’ultima misura" : `${n} modifiche dall’ultima misura`),
    noChanges: "Misura completata. Nulla è cambiato.",
    nowVia: (name) => `ora tramite ${name}`,
    before: (quality, name) => `Prima: ${quality} tramite ${name}`,
    lastKnown: (quality, name) => `Ultimo stato noto: ${quality} tramite ${name}`,
    ok: "Ho capito",
    tipTitle: "Cosa potrebbe aiutare",
    tipOffline: "Controlla che il dispositivo sia alimentato o abbia una batteria carica.",
    tipBattery: "Sostituisci la batteria. Una batteria scarica può disturbare anche il segnale.",
    tipUpstream: (a, b) => `Il punto debole è tra “${a}” e “${b}”, non su questo dispositivo.`,
    tipSameRoom: (name) => `“${name}” è nella stessa stanza. Controlla se in mezzo ci sono metallo, un router Wi-Fi o mobili.`,
    tipOtherRelay: (name) => `“${name}” è nella stessa stanza e potrebbe fare meglio da ripetitore. La rete sceglie il percorso da sola e può cambiarlo nel tempo.`,
    tipAddPlug: (name) => `Una presa smart a metà strada verso “${name}” potrebbe migliorare il segnale.`,
    title: "Rete Zigbee",
    loading: "Caricamento della rete …",
    measuring: "Interrogazione dei dispositivi. Può richiedere alcuni minuti …",
    loaded: (time) => `Caricato alle ${time}`,
    allGood: "Tutti i dispositivi sono ben collegati",
    weak: (n) => (n === 1 ? "1 collegamento debole" : `${n} collegamenti deboli`),
    unknownCount: (n) => (n === 1 ? "1 dispositivo senza dati" : `${n} dispositivi senza dati`),
    noWeak: "Nessun collegamento debole",
    filters: { all: "Tutti", good: "Buono", medium: "Medio", bad: "Debole", none: "Sconosciuto" },
    quality: { good: "Segnale buono", medium: "Segnale medio", bad: "Segnale debole", none: "Segnale sconosciuto", no_connection: "Nessuna connessione", channel: "Segnale dal modulo principale" },
    foldAll: "Comprimi tutto",
    unfoldAll: "Espandi tutto",
    fold: "Comprimi",
    unfold: "Espandi",
    issues: (n) => (n === 1 ? "1 avviso" : `${n} avvisi`),
    onlyRelays: "Solo ripetitori",
    weakShort: (n) => (n === 1 ? "1 debole" : `${n} deboli`),
    search: "Cerca dispositivo o stanza",
    filterLabel: "Filtra per segnale",
    controller: "Centrale",
    count: (n) => (n === 1 ? "1 dispositivo" : `${n} dispositivi`),
    relays: (n) => (n === 1 ? "Ripetitore per 1 dispositivo" : `Ripetitore per ${n} dispositivi`),
    unlinkedTitle: "Senza collegamento segnalato",
    unlinkedHint: "Questi dispositivi non hanno segnalato un percorso nell’ultima misura. È normale per i dispositivi a batteria, che dormono quasi sempre.",
    viaRoot: (name) => `Comunica direttamente con la centrale “${name}”.`,
    via: (name) => `Comunica tramite “${name}”.`,
    noRoute: "Non ha segnalato un percorso verso la centrale nell’ultima misura.",
    rootText: (n) => (n === 1 ? "1 dispositivo è collegato direttamente." : `${n} dispositivi sono collegati direttamente.`),
    path: "Percorso verso la centrale",
    weakest: (a, b) => `Punto più debole: ${a} → ${b}`,
    carries: "Ripete per",
    direct: "Collegati direttamente",
    open: "Apri in Home Assistant",
    close: "Chiudi",
    refresh: "Aggiorna",
    askTitle: "Misurare di nuovo i collegamenti?",
    askText: "Ogni dispositivo viene contattato via radio. Questo consuma un po’ di batteria.",
    askMeasure: "Misura di nuovo",
    askReload: "Ricarica solo la vista",
    cancel: "Annulla",
    noMatch: "Nessun dispositivo corrisponde alla ricerca.",
    errorTitle: "Impossibile caricare la rete",
    noService: "L’azione “bosch_shc.export_zigbee_topology” non è stata trovata. Installa l’integrazione boschshc-hass (0.10.15 o successiva) tramite HACS oppure indica un file JSON in “source”.",
    noHass: "Senza Home Assistant, “source” deve indicare un file JSON.",
    badFormat: "I dati non contengono gli elenchi “nodes” e “edges”.",
    empty: "I dati non contengono dispositivi.",
    retry: "Riprova",
    badSource: "“source” deve essere un testo con il percorso del file JSON.",
    form: {
      language: "Lingua", languageAuto: "Come Home Assistant",
      title: "Titolo", view: "Vista iniziale", controller: "Nome della centrale (solo se più di una)", source: "File JSON (vuoto = direttamente da Bosch SHC)",
      refresh_seconds: "Ricarica ogni … secondi", layout: "Disposizione", animation: "Animazione",
      options: { view: { routes: "Percorsi", rooms: "Stanze" }, layout: { auto: "Automatica", list: "Sempre come elenco" }, animation: { all: "Tutti i collegamenti", selection: "Solo dispositivo selezionato", off: "Disattivata" } },
    },
  },
  es: {
    measured: (time) => `Última medición aquí: ${time}`,
    viewLabel: "Vista",
    views: { routes: "Rutas", rooms: "Habitaciones" },
    noRoom: "Sin habitación",
    viaShort: (name) => `a través de ${name}`,
    directShort: "directo a la central",
    noRouteShort: "sin ruta comunicada",
    channel: "Canal",
    channels: "Canales",
    channelOf: (name) => `Canal de ${name}`,
    channelText: (name) => `Canal de «${name}». No tiene radio propia, la señal viene del módulo principal.`,
    battery: "Batería baja",
    offline: "Sin conexión",
    changesTitle: (n) => (n === 1 ? "1 cambio desde la última medición" : `${n} cambios desde la última medición`),
    noChanges: "Medición terminada. No ha cambiado nada.",
    nowVia: (name) => `ahora a través de ${name}`,
    before: (quality, name) => `Antes: ${quality} a través de ${name}`,
    lastKnown: (quality, name) => `Último estado conocido: ${quality} a través de ${name}`,
    ok: "Entendido",
    tipTitle: "Qué podría ayudar",
    tipOffline: "Comprueba que el dispositivo tenga corriente o una batería cargada.",
    tipBattery: "Cambia la batería. Una batería baja también puede afectar a la señal.",
    tipUpstream: (a, b) => `El punto débil está entre «${a}» y «${b}», no en este dispositivo.`,
    tipSameRoom: (name) => `«${name}» está en la misma habitación. Comprueba si hay metal, un router wifi o muebles en medio.`,
    tipOtherRelay: (name) => `«${name}» está en la misma habitación y podría retransmitir mejor. La red elige la ruta por sí sola y puede cambiarla con el tiempo.`,
    tipAddPlug: (name) => `Un enchufe inteligente a medio camino de «${name}» podría mejorar la señal.`,
    title: "Red Zigbee",
    loading: "Cargando la red …",
    measuring: "Consultando los dispositivos. Puede tardar unos minutos …",
    loaded: (time) => `Cargado a las ${time}`,
    allGood: "Todos los dispositivos están bien conectados",
    weak: (n) => (n === 1 ? "1 conexión débil" : `${n} conexiones débiles`),
    unknownCount: (n) => (n === 1 ? "1 dispositivo sin datos" : `${n} dispositivos sin datos`),
    noWeak: "Ninguna conexión débil",
    filters: { all: "Todos", good: "Buena", medium: "Media", bad: "Débil", none: "Desconocida" },
    quality: { good: "Señal buena", medium: "Señal media", bad: "Señal débil", none: "Señal desconocida", no_connection: "Sin conexión", channel: "Señal del módulo principal" },
    foldAll: "Contraer todo",
    unfoldAll: "Expandir todo",
    fold: "Contraer",
    unfold: "Expandir",
    issues: (n) => (n === 1 ? "1 aviso" : `${n} avisos`),
    onlyRelays: "Solo repetidores",
    weakShort: (n) => (n === 1 ? "1 débil" : `${n} débiles`),
    search: "Buscar dispositivo o habitación",
    filterLabel: "Filtrar por señal",
    controller: "Central",
    count: (n) => (n === 1 ? "1 dispositivo" : `${n} dispositivos`),
    relays: (n) => (n === 1 ? "Repetidor para 1 dispositivo" : `Repetidor para ${n} dispositivos`),
    unlinkedTitle: "Sin conexión comunicada",
    unlinkedHint: "Estos dispositivos no comunicaron una ruta en la última medición. Es normal en los dispositivos con batería, que casi siempre duermen.",
    viaRoot: (name) => `Se comunica directamente con la central «${name}».`,
    via: (name) => `Se comunica a través de «${name}».`,
    noRoute: "No comunicó una ruta hacia la central en la última medición.",
    rootText: (n) => (n === 1 ? "1 dispositivo está conectado directamente." : `${n} dispositivos están conectados directamente.`),
    path: "Ruta hacia la central",
    weakest: (a, b) => `Punto más débil: ${a} → ${b}`,
    carries: "Retransmite para",
    direct: "Conectados directamente",
    open: "Abrir en Home Assistant",
    close: "Cerrar",
    refresh: "Actualizar",
    askTitle: "¿Medir de nuevo las conexiones?",
    askText: "Se contacta con cada dispositivo por radio. Eso gasta un poco de batería.",
    askMeasure: "Medir de nuevo",
    askReload: "Solo recargar la vista",
    cancel: "Cancelar",
    noMatch: "Ningún dispositivo coincide con la búsqueda.",
    errorTitle: "No se pudo cargar la red",
    noService: "No se encontró la acción «bosch_shc.export_zigbee_topology». Instala la integración boschshc-hass (0.10.15 o posterior) con HACS o indica un archivo JSON en «source».",
    noHass: "Sin Home Assistant, «source» debe indicar un archivo JSON.",
    badFormat: "Los datos no contienen las listas «nodes» y «edges».",
    empty: "Los datos no contienen dispositivos.",
    retry: "Reintentar",
    badSource: "«source» debe ser un texto con la ruta del archivo JSON.",
    form: {
      language: "Idioma", languageAuto: "Como Home Assistant",
      title: "Título", view: "Vista inicial", controller: "Nombre de la central (solo si hay varias)", source: "Archivo JSON (vacío = directamente de Bosch SHC)",
      refresh_seconds: "Recargar cada … segundos", layout: "Disposición", animation: "Animación",
      options: { view: { routes: "Rutas", rooms: "Habitaciones" }, layout: { auto: "Automática", list: "Siempre como lista" }, animation: { all: "Todas las conexiones", selection: "Solo el dispositivo seleccionado", off: "Desactivada" } },
    },
  },
  pl: {
    measured: (time) => `Ostatni pomiar tutaj: ${time}`,
    viewLabel: "Widok",
    views: { routes: "Trasy", rooms: "Pokoje" },
    noRoom: "Bez pokoju",
    viaShort: (name) => `przez ${name}`,
    directShort: "bezpośrednio do centrali",
    noRouteShort: "brak zgłoszonej trasy",
    channel: "Kanał",
    channels: "Kanały",
    channelOf: (name) => `Kanał: ${name}`,
    channelText: (name) => `Kanał urządzenia „${name}”. Nie ma własnego radia, sygnał pochodzi z modułu głównego.`,
    battery: "Słaba bateria",
    offline: "Niedostępne",
    changesTitle: (n) => `Zmiany od ostatniego pomiaru: ${n}`,
    noChanges: "Pomiar zakończony. Nic się nie zmieniło.",
    nowVia: (name) => `teraz przez ${name}`,
    before: (quality, name) => `Wcześniej: ${quality} przez ${name}`,
    lastKnown: (quality, name) => `Ostatnio znane: ${quality} przez ${name}`,
    ok: "Rozumiem",
    tipTitle: "Co może pomóc",
    tipOffline: "Sprawdź, czy urządzenie ma zasilanie lub sprawną baterię.",
    tipBattery: "Wymień baterię. Słaba bateria może też pogarszać łączność.",
    tipUpstream: (a, b) => `Słaby punkt jest między „${a}” a „${b}”, a nie przy tym urządzeniu.`,
    tipSameRoom: (name) => `„${name}” jest w tym samym pokoju. Sprawdź, czy między nimi nie ma metalu, routera Wi-Fi lub mebli.`,
    tipOtherRelay: (name) => `„${name}” jest w tym samym pokoju i może lepiej przekazywać sygnał. Sieć sama wybiera trasę i z czasem może ją zmienić.`,
    tipAddPlug: (name) => `Inteligentna wtyczka w połowie drogi do „${name}” może poprawić sygnał.`,
    title: "Sieć Zigbee",
    loading: "Ładowanie sieci …",
    measuring: "Odpytywanie urządzeń. Może to potrwać kilka minut …",
    loaded: (time) => `Załadowano: ${time}`,
    allGood: "Wszystkie urządzenia mają dobre połączenie",
    weak: (n) => `Słabe połączenia: ${n}`,
    unknownCount: (n) => `Urządzenia bez danych: ${n}`,
    noWeak: "Brak słabych połączeń",
    filters: { all: "Wszystkie", good: "Dobry", medium: "Średni", bad: "Słaby", none: "Nieznany" },
    quality: { good: "Sygnał dobry", medium: "Sygnał średni", bad: "Sygnał słaby", none: "Sygnał nieznany", no_connection: "Brak połączenia", channel: "Sygnał z modułu głównego" },
    foldAll: "Zwiń wszystko",
    unfoldAll: "Rozwiń wszystko",
    fold: "Zwiń",
    unfold: "Rozwiń",
    issues: (n) => `uwagi: ${n}`,
    onlyRelays: "Tylko pośredniczące",
    weakShort: (n) => `słabe: ${n}`,
    search: "Szukaj urządzenia lub pokoju",
    filterLabel: "Filtruj według sygnału",
    controller: "Centrala",
    count: (n) => `Urządzenia: ${n}`,
    relays: (n) => `Przekazuje dla urządzeń: ${n}`,
    unlinkedTitle: "Bez zgłoszonego połączenia",
    unlinkedHint: "Te urządzenia nie zgłosiły trasy podczas ostatniego pomiaru. To normalne w przypadku urządzeń na baterie, które przez większość czasu śpią.",
    viaRoot: (name) => `Łączy się bezpośrednio z centralą „${name}”.`,
    via: (name) => `Łączy się przez „${name}”.`,
    noRoute: "Podczas ostatniego pomiaru nie zgłoszono trasy do centrali.",
    rootText: (n) => `Urządzenia połączone bezpośrednio: ${n}.`,
    path: "Trasa do centrali",
    weakest: (a, b) => `Najsłabszy odcinek: ${a} → ${b}`,
    carries: "Przekazuje dla",
    direct: "Połączone bezpośrednio",
    open: "Otwórz w Home Assistant",
    close: "Zamknij",
    refresh: "Odśwież",
    askTitle: "Zmierzyć połączenia ponownie?",
    askText: "Każde urządzenie zostanie odpytane drogą radiową. Zużywa to trochę energii z baterii.",
    askMeasure: "Zmierz ponownie",
    askReload: "Tylko odśwież widok",
    cancel: "Anuluj",
    noMatch: "Żadne urządzenie nie pasuje do wyszukiwania.",
    errorTitle: "Nie udało się załadować sieci",
    noService: "Nie znaleziono akcji „bosch_shc.export_zigbee_topology”. Zainstaluj integrację boschshc-hass (od wersji 0.10.15) przez HACS albo podaj plik JSON w polu „source”.",
    noHass: "Bez Home Assistant pole „source” musi wskazywać plik JSON.",
    badFormat: "Dane nie zawierają list „nodes” i „edges”.",
    empty: "Dane nie zawierają żadnych urządzeń.",
    retry: "Spróbuj ponownie",
    badSource: "Pole „source” musi być tekstem ze ścieżką do pliku JSON.",
    form: {
      language: "Język", languageAuto: "Jak w Home Assistant",
      title: "Tytuł", view: "Widok początkowy", controller: "Nazwa centrali (tylko gdy jest ich kilka)", source: "Plik JSON (puste = bezpośrednio z Bosch SHC)",
      refresh_seconds: "Odświeżaj co … sekund", layout: "Układ", animation: "Animacja",
      options: { view: { routes: "Trasy", rooms: "Pokoje" }, layout: { auto: "Automatyczny", list: "Zawsze jako lista" }, animation: { all: "Wszystkie połączenia", selection: "Tylko wybrane urządzenie", off: "Wyłączona" } },
    },
  },
  pt: {
    measured: (time) => `Última medição aqui: ${time}`,
    viewLabel: "Vista",
    views: { routes: "Rotas", rooms: "Divisões" },
    noRoom: "Sem divisão",
    viaShort: (name) => `através de ${name}`,
    directShort: "direto à central",
    noRouteShort: "sem rota comunicada",
    channel: "Canal",
    channels: "Canais",
    channelOf: (name) => `Canal de ${name}`,
    channelText: (name) => `Canal de “${name}”. Não tem rádio próprio, o sinal vem do módulo principal.`,
    battery: "Bateria fraca",
    offline: "Inacessível",
    changesTitle: (n) => (n === 1 ? "1 alteração desde a última medição" : `${n} alterações desde a última medição`),
    noChanges: "Medição concluída. Nada mudou.",
    nowVia: (name) => `agora através de ${name}`,
    before: (quality, name) => `Antes: ${quality} através de ${name}`,
    lastKnown: (quality, name) => `Último estado conhecido: ${quality} através de ${name}`,
    ok: "Entendido",
    tipTitle: "O que pode ajudar",
    tipOffline: "Verifique se o dispositivo tem corrente ou uma bateria carregada.",
    tipBattery: "Troque a bateria. Uma bateria fraca também pode afetar o sinal.",
    tipUpstream: (a, b) => `O ponto fraco está entre “${a}” e “${b}”, não neste dispositivo.`,
    tipSameRoom: (name) => `“${name}” está na mesma divisão. Verifique se há metal, um router Wi-Fi ou móveis pelo meio.`,
    tipOtherRelay: (name) => `“${name}” está na mesma divisão e poderá retransmitir melhor. A rede escolhe a rota sozinha e pode alterá-la com o tempo.`,
    tipAddPlug: (name) => `Uma tomada inteligente a meio caminho de “${name}” pode melhorar o sinal.`,
    title: "Rede Zigbee",
    loading: "A carregar a rede …",
    measuring: "A consultar os dispositivos. Pode demorar alguns minutos …",
    loaded: (time) => `Carregado às ${time}`,
    allGood: "Todos os dispositivos estão bem ligados",
    weak: (n) => (n === 1 ? "1 ligação fraca" : `${n} ligações fracas`),
    unknownCount: (n) => (n === 1 ? "1 dispositivo sem dados" : `${n} dispositivos sem dados`),
    noWeak: "Nenhuma ligação fraca",
    filters: { all: "Todos", good: "Bom", medium: "Médio", bad: "Fraco", none: "Desconhecido" },
    quality: { good: "Sinal bom", medium: "Sinal médio", bad: "Sinal fraco", none: "Sinal desconhecido", no_connection: "Sem ligação", channel: "Sinal do módulo principal" },
    foldAll: "Recolher tudo",
    unfoldAll: "Expandir tudo",
    fold: "Recolher",
    unfold: "Expandir",
    issues: (n) => (n === 1 ? "1 aviso" : `${n} avisos`),
    onlyRelays: "Só repetidores",
    weakShort: (n) => (n === 1 ? "1 fraca" : `${n} fracas`),
    search: "Procurar dispositivo ou divisão",
    filterLabel: "Filtrar por sinal",
    controller: "Central",
    count: (n) => (n === 1 ? "1 dispositivo" : `${n} dispositivos`),
    relays: (n) => (n === 1 ? "Repetidor para 1 dispositivo" : `Repetidor para ${n} dispositivos`),
    unlinkedTitle: "Sem ligação comunicada",
    unlinkedHint: "Estes dispositivos não comunicaram uma rota na última medição. É normal em dispositivos a bateria, que dormem quase sempre.",
    viaRoot: (name) => `Comunica diretamente com a central “${name}”.`,
    via: (name) => `Comunica através de “${name}”.`,
    noRoute: "Não comunicou uma rota até à central na última medição.",
    rootText: (n) => (n === 1 ? "1 dispositivo está ligado diretamente." : `${n} dispositivos estão ligados diretamente.`),
    path: "Rota até à central",
    weakest: (a, b) => `Ponto mais fraco: ${a} → ${b}`,
    carries: "Retransmite para",
    direct: "Ligados diretamente",
    open: "Abrir no Home Assistant",
    close: "Fechar",
    refresh: "Atualizar",
    askTitle: "Medir novamente as ligações?",
    askText: "Cada dispositivo é contactado por rádio. Isso gasta um pouco de bateria.",
    askMeasure: "Medir novamente",
    askReload: "Recarregar só a vista",
    cancel: "Cancelar",
    noMatch: "Nenhum dispositivo corresponde à pesquisa.",
    errorTitle: "Não foi possível carregar a rede",
    noService: "A ação “bosch_shc.export_zigbee_topology” não foi encontrada. Instale a integração boschshc-hass (0.10.15 ou posterior) através do HACS ou indique um ficheiro JSON em “source”.",
    noHass: "Sem o Home Assistant, “source” tem de indicar um ficheiro JSON.",
    badFormat: "Os dados não contêm as listas “nodes” e “edges”.",
    empty: "Os dados não contêm dispositivos.",
    retry: "Tentar novamente",
    badSource: "“source” tem de ser um texto com o caminho do ficheiro JSON.",
    form: {
      language: "Idioma", languageAuto: "Como no Home Assistant",
      title: "Título", view: "Vista inicial", controller: "Nome da central (só se houver várias)", source: "Ficheiro JSON (vazio = diretamente do Bosch SHC)",
      refresh_seconds: "Recarregar a cada … segundos", layout: "Disposição", animation: "Animação",
      options: { view: { routes: "Rotas", rooms: "Divisões" }, layout: { auto: "Automática", list: "Sempre como lista" }, animation: { all: "Todas as ligações", selection: "Só o dispositivo selecionado", off: "Desligada" } },
    },
  },
};

/** Names for the language option, each in its own language. */
const LANGUAGES = { de: "Deutsch", en: "English", fr: "Français", nl: "Nederlands", it: "Italiano", es: "Español", pl: "Polski", pt: "Português" };
const textFor = (language) => TEXT[String(language || "de").toLowerCase().slice(0, 2)] || TEXT.en;
/** "de_DE" becomes "de-DE"; anything the browser would reject falls back to the plain language, or English. */
function validLocale(value) {
  const tag = String(value || "en").trim().replace(/_/g, "-");
  try { return Intl.getCanonicalLocales(tag)[0]; } catch { /* not a valid language tag */ }
  const short = tag.slice(0, 2).toLowerCase();
  return LANGUAGES[short] ? short : "en";
}
const pageLanguage = () => document.querySelector("home-assistant")?.hass?.language || document.documentElement.lang || navigator.language;

/** Small DOM helper. Text is always set as text, never as HTML. */
function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  Object.entries(props).forEach(([key, value]) => {
    if (value === undefined || value === null || value === false) return;
    if (key.startsWith("on")) el.addEventListener(key.slice(2), value);
    else el.setAttribute(key, value === true ? "" : String(value));
  });
  el.append(...children.filter((child) => child !== null && child !== undefined && child !== false));
  return el;
}
function s(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, String(value)));
  return el;
}
function icon(name) {
  const svg = s("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
  svg.append(s("path", { d: ICONS[name] }));
  return svg;
}
/** Signal bars: readable without relying on colour. */
function bars(quality) {
  const level = { good: 3, medium: 2, bad: 1 }[quality] || 0;
  const svg = s("svg", { viewBox: "0 0 18 16", class: "bars", "aria-hidden": "true" });
  [6, 10, 14].forEach((height, index) => svg.append(s("rect", { x: 1 + index * 6, y: 15 - height, width: 4, height, rx: 1.5, class: index < level ? "on" : "off" })));
  return svg;
}

const MODEL_ICONS = [
  [/^SWD/, "window"], [/^(MD|MD2)$/, "motionSensor"], [/^(TWINGUARD|SD|SMOKE)/, "smokeDetector"], [/^WLS/, "waterAlert"],
  [/^(PSM|PLUG)/, "powerPlug"], [/^(BBL|MICROMODULE_(SHUTTER|BLINDS|AWNING))/, "rollerShade"],
  [/^(BSM|HUE|LEDVANCE|MICROMODULE_(LIGHT|DIMMER))/, "lightbulb"], [/^(TRV|THB|BWTH|RTH)/, "thermometer"],
  [/^(WRC2|SWITCH2)/, "remote"], [/SIREN/, "bell"],
];
const NAME_ICONS = [
  [/rauch|twinguard|smoke/, "smokeDetector"], [/fenster|window/, "window"], [/tür|tuer|door/, "door"], [/wasser|water|leak/, "waterAlert"],
  [/rollladen|rolladen|jalousie|markise|shutter|blind|awning/, "rollerShade"], [/bewegung|motion/, "motionSensor"],
  [/thermostat|heizung|heating|climate|klima/, "thermometer"], [/licht|lampe|light|lamp|leuchte/, "lightbulb"],
  [/stecker|steckdose|plug|outlet/, "powerPlug"], [/sirene|siren/, "bell"], [/schalter|taster|switch|remote|fernbedienung/, "remote"],
];
function iconFor(name, model, isRoot) {
  if (isRoot) return "homeAssistant";
  const lower = name.toLowerCase();
  const byModel = MODEL_ICONS.find(([pattern]) => pattern.test(String(model || "").toUpperCase()))?.[1];
  if (byModel === "window" && /tür|tuer|door/.test(lower)) return "door";
  return byModel || NAME_ICONS.find(([pattern]) => pattern.test(lower))?.[1] || "device";
}

/** Put channels right after their module when both are in the list. */
function withChannels(list) {
  const ids = new Set(list.map((node) => node.id));
  const attached = list.filter((node) => node.channel && ids.has(node.parent));
  return list.filter((node) => !attached.includes(node)).flatMap((node) => [node, ...attached.filter((channel) => channel.parent === node.id)]);
}

/** Turn {nodes, edges} into a tree. Throws an Error whose message is a TEXT key. */
function buildModel(data) {
  if (!Array.isArray(data?.nodes) || !Array.isArray(data?.edges)) throw new Error("badFormat");
  const nodes = new Map();
  data.nodes.forEach((raw) => {
    if (typeof raw?.id !== "string" || !raw.id) return;
    nodes.set(raw.id, { id: raw.id, name: String(raw.name || raw.id), children: [], parent: null, depth: null, quality: "none", rawQuality: null, channel: false, relays: 0 });
  });
  if (!nodes.size) throw new Error("empty");
  const moduleOf = (id) => { const base = CHANNEL_ID.exec(id ?? "")?.[1]; return nodes.has(base) ? base : null; };
  const edges = new Map(); // one outgoing link per device, like the integration exports it
  data.edges.forEach((raw) => {
    const edge = { ...raw, to: moduleOf(raw?.to) || raw?.to };
    if (moduleOf(edge.from)) return; // a channel belongs to its module, see below
    if (!nodes.has(edge?.from) || !nodes.has(edge?.to) || edge.from === edge.to || edges.has(edge.from)) return;
    edges.set(edge.from, edge);
  });
  const targets = new Set([...edges.values()].map((edge) => edge.to));
  const root = nodes.get("controller") || [...nodes.values()].find((node) => !edges.has(node.id) && targets.has(node.id)) || nodes.values().next().value;
  edges.delete(root.id);
  edges.forEach((edge, id) => {
    const node = nodes.get(id);
    const value = String(edge.quality ?? "").toLowerCase();
    node.parent = edge.to;
    node.rawQuality = value;
    node.quality = QUALITIES.includes(value) ? value : "none";
    nodes.get(edge.to).children.push(id);
  });
  nodes.forEach((node) => { node.relays = node.children.length; });
  nodes.forEach((node) => {
    const base = moduleOf(node.id);
    if (!base || node === root) return;
    Object.assign(node, { channel: true, parent: base, quality: "channel" });
    nodes.get(base).children.push(node.id);
  });
  // Breadth-first from the controller; anything not reached (no route, or a loop) is "unlinked".
  root.depth = 0;
  const queue = [root];
  for (const node of queue) {
    node.children.forEach((id) => { const child = nodes.get(id); child.depth = node.depth + 1; queue.push(child); });
  }
  const size = (node) => 1 + node.children.reduce((sum, id) => sum + size(nodes.get(id)), 0);
  queue.forEach((node) => node.children.sort((a, b) => {
    const [first, second] = [nodes.get(a), nodes.get(b)];
    return Number(second.channel) - Number(first.channel) || Number(second.children.length > 0) - Number(first.children.length > 0) || size(second) - size(first) || first.name.localeCompare(second.name);
  }));
  const unlinked = withChannels([...nodes.values()].filter((node) => node.depth === null).sort((a, b) => a.name.localeCompare(b.name)));
  return { nodes, root, unlinked };
}

/** Children to draw: none if the device is folded, in the overview only those that relay for others. */
function visibleChildren(model, id, onlyRelays, folded) {
  if (folded.has(id)) return [];
  const { children } = model.nodes.get(id);
  return onlyRelays ? children.filter((child) => model.nodes.get(child).relays) : children;
}

/** Compute positions. Names stay readable: the shape adapts to the width, the text never shrinks. */
function layoutModel(model, width, forceList, onlyRelays, folded) {
  const { nodes, root } = model;
  const unlinked = onlyRelays ? [] : model.unlinked;
  const kids = (id) => visibleChildren(model, id, onlyRelays, folded);
  const positions = new Map();
  const leaves = (id) => { const children = kids(id); return children.length ? children.reduce((sum, child) => sum + leaves(child), 0) : 1; };
  const depthOf = (id) => { const children = kids(id); return 1 + (children.length ? Math.max(...children.map(depthOf)) : 0); };
  const maxDepth = depthOf(root.id) - 1;
  const MIN = 226, MAX = 290, GAP = 48, ROW = NODE_HEIGHT + 12;
  const fits = (columns) => (width - (columns - 1) * GAP) / columns;
  let mode = "list";
  let left = [], right = kids(root.id);

  if (!forceList && fits(maxDepth + 1) >= MIN) mode = "tree";
  if (mode === "tree" && right.length > 1 && leaves(root.id) > 7) {
    const split = { left: [], right: [], l: 0, r: 0 };
    [...right].sort((a, b) => leaves(b) - leaves(a)).forEach((id) => {
      if (split.r <= split.l) { split.right.push(id); split.r += leaves(id); } else { split.left.push(id); split.l += leaves(id); }
    });
    const columns = 1 + Math.max(...split.left.map(depthOf)) + Math.max(...split.right.map(depthOf));
    if (fits(columns) >= MIN) { mode = "both"; left = split.left; right = split.right; }
  }

  let bottom = 0;
  if (mode === "list") {
    const indent = maxDepth ? Math.min(34, Math.max(14, (width - 200) / maxDepth)) : 0;
    let y = 0;
    const place = (id) => {
      const node = nodes.get(id);
      const x = node.depth * indent;
      positions.set(id, { x, y, w: Math.min(width - x, 520), side: 1 });
      y += NODE_HEIGHT + 10;
      kids(id).forEach(place);
    };
    place(root.id);
    bottom = y;
  } else {
    const leftDepth = left.length ? Math.max(...left.map(depthOf)) : 0;
    const rightDepth = right.length ? Math.max(...right.map(depthOf)) : 0;
    const columns = 1 + leftDepth + rightDepth;
    const w = Math.min(MAX, fits(columns));
    const gap = columns > 1 ? Math.min(120, (width - columns * w) / (columns - 1)) : 0;
    const offset = (width - columns * w - (columns - 1) * gap) / 2;
    const xAt = (column) => offset + (column + leftDepth) * (w + gap);
    const placeSide = (ids, side) => {
      let y = 0;
      const place = (id, depth) => {
        const children = kids(id);
        let top;
        if (children.length) {
          const tops = children.map((child) => place(child, depth + 1));
          top = (tops[0] + tops[tops.length - 1]) / 2;
          y += 14;
        } else { top = y; y += ROW; }
        positions.set(id, { x: xAt(side * depth), y: top, w, side });
        return top;
      };
      ids.forEach((id) => place(id, 1));
      return y;
    };
    const heights = [placeSide(left, -1), placeSide(right, 1)];
    bottom = Math.max(...heights, ROW);
    [left, right].forEach((ids, index) => {
      const shift = (bottom - heights[index]) / 2;
      const visit = (id) => { positions.get(id).y += shift; kids(id).forEach(visit); };
      ids.forEach(visit);
    });
    // Keep the controller in view on tall maps instead of centring it far down the page.
    positions.set(root.id, { x: xAt(0), y: Math.min((bottom - ROW) / 2, 230), w, side: 1 });
  }

  let unlinkedTop = null;
  if (unlinked.length) {
    unlinkedTop = bottom + 18;
    const columns = Math.max(1, Math.floor((width + 12) / (252)));
    const w = (width - (columns - 1) * 12) / columns;
    // Room for the heading and its explanation, which wraps on narrow cards.
    const top = unlinkedTop + 48 + 18 * Math.ceil(135 / Math.max(30, width / 6.2));
    unlinked.forEach((node, index) => positions.set(node.id, { x: (index % columns) * (w + 12), y: top + Math.floor(index / columns) * ROW, w: Math.min(w, 460), side: 1 }));
    bottom = top + Math.ceil(unlinked.length / columns) * ROW;
  }
  return { mode, positions, height: bottom, unlinkedTop };
}

/** Same devices, grouped by room. Rooms fill the shortest column. */
function layoutRooms(model, width, noRoom, controller) {
  const HUB = "\u0000"; // own block, first, if the controller has no room
  const { nodes, root } = model;
  const GAP = 14, PAD = 10, HEAD = 40, STEP = NODE_HEIGHT + 8;
  const rooms = new Map();
  [...nodes.values()].forEach((node) => { const key = node.room || (node === root ? HUB : ""); rooms.set(key, [...(rooms.get(key) || []), node]); });
  const count = Math.min(rooms.size, Math.max(1, Math.floor((width + GAP) / (290 + GAP))));
  const w = (width - (count - 1) * GAP) / count;
  const columns = Array(count).fill(0);
  const positions = new Map();
  const blocks = [];
  const order = [];
  [...rooms.keys()].sort((a, b) => Number(b === HUB) - Number(a === HUB) || Number(!a) - Number(!b) || a.localeCompare(b)).forEach((key) => {
    const members = withChannels(rooms.get(key).sort((a, b) => Number(b === root) - Number(a === root) || Number(b.relays > 0) - Number(a.relays > 0) || a.name.localeCompare(b.name)));
    const column = columns.indexOf(Math.min(...columns));
    const x = column * (w + GAP);
    const y = columns[column];
    members.forEach((node, index) => { positions.set(node.id, { x: x + PAD, y: y + HEAD + index * STEP, w: w - 2 * PAD, side: 1 }); order.push(node); });
    const height = HEAD + members.length * STEP - 8 + PAD;
    blocks.push({ name: key === HUB ? controller : key || noRoom, count: members.filter((node) => node !== root).length, x, y, w, height });
    columns[column] += height + GAP;
  });
  return { mode: "rooms", positions, height: Math.max(...columns) - GAP, unlinkedTop: null, blocks, order };
}

function linkPaths(mode, child, parent) {
  if (mode === "rooms") {
    const [y1, y2] = [child.y + NODE_HEIGHT / 2, parent.y + NODE_HEIGHT / 2];
    let full;
    if (Math.abs(child.x - parent.x) < 1) {
      const x = child.x + child.w;
      full = `M${x} ${y1}C${x + 24} ${y1} ${x + 24} ${y2} ${x} ${y2}`;
    } else {
      const right = parent.x > child.x;
      const [x1, x2] = right ? [child.x + child.w, parent.x] : [child.x, parent.x + parent.w];
      const reach = Math.max(24, Math.abs(x2 - x1) / 2) * (right ? 1 : -1);
      full = `M${x1} ${y1}C${x1 + reach} ${y1} ${x2 - reach} ${y2} ${x2} ${y2}`;
    }
    return { full, stub: full };
  }
  const y1 = child.y + NODE_HEIGHT / 2;
  if (mode === "list") {
    const x = parent.x + 12;
    const radius = Math.min(10, Math.max(0, child.x - x));
    const start = child.x > x ? child.x : x;
    return { full: `M${start} ${y1}L${x + radius} ${y1}Q${x} ${y1} ${x} ${y1 - radius}L${x} ${parent.y + NODE_HEIGHT}`, stub: `M${start} ${y1}L${x + radius} ${y1}` };
  }
  const y2 = parent.y + NODE_HEIGHT / 2;
  const x1 = child.side > 0 ? child.x : child.x + child.w;
  const x2 = child.side > 0 ? parent.x + parent.w : parent.x;
  const middle = (x1 + x2) / 2;
  const full = `M${x1} ${y1}C${middle} ${y1} ${middle} ${y2} ${x2} ${y2}`;
  return { full, stub: full };
}

const STYLE = `
:host { display:block; --good:#0a8a69; --medium:#b87400; --bad:#d3352d; --none:#7c868d;
  --ink:var(--primary-text-color,#16242b); --muted:var(--secondary-text-color,#5b6a72); --surface:var(--ha-card-background,var(--card-background-color,#fff));
  --accent:var(--primary-color,#0288d1); --line:color-mix(in srgb,var(--ink) 13%,transparent); --tint:color-mix(in srgb,var(--ink) 5%,var(--surface));
  --ease:cubic-bezier(.22,.8,.3,1); }
:host([dark]) { --good:#37d3ab; --medium:#ffc04a; --bad:#ff7169; --none:#8f9ba2; }
* { box-sizing:border-box; }
ha-card { display:block; overflow:clip; color:var(--ink); background:var(--surface); border-radius:var(--ha-card-border-radius,12px); font-family:var(--ha-font-family-body,var(--primary-font-family,system-ui,sans-serif)); container-type:inline-size; }
button,input { font:inherit; color:inherit; }
button { cursor:pointer; }
button:focus-visible,input:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
svg { fill:currentColor; }
[data-q=good] { --q:var(--good); } [data-q=medium] { --q:var(--medium); } [data-q=bad] { --q:var(--bad); } [data-q=none],[data-q=channel] { --q:var(--none); }

.head { display:flex; align-items:flex-start; gap:12px; padding:20px 20px 0; }
.head div { flex:1; min-width:0; }
h2 { margin:0; font-size:20px; font-weight:600; line-height:1.25; }
.status { margin:3px 0 0; font-size:14px; line-height:1.4; color:var(--muted); }
.status.error { color:var(--bad); }
.round { flex:none; display:grid; place-items:center; width:40px; height:40px; padding:0; border:0; border-radius:50%; background:var(--tint); transition:background .2s; }
.round:hover { background:color-mix(in srgb,var(--ink) 11%,var(--surface)); }
.round svg { width:20px; height:20px; }
.busy .refresh svg { animation:spin 1.1s linear infinite; }

.tools { display:flex; flex-wrap:wrap; gap:10px 16px; padding:16px 20px 0; }
.chips { display:flex; flex-wrap:wrap; gap:6px; }
.chip { display:inline-flex; align-items:center; gap:7px; min-height:36px; padding:0 13px; border:1px solid var(--line); border-radius:18px; background:none; font-size:14px; transition:background .2s,border-color .2s; }
.chip:hover { background:var(--tint); }
.chip b { font-weight:600; font-variant-numeric:tabular-nums; }
.chip[aria-pressed=true] { border-color:var(--accent); background:color-mix(in srgb,var(--accent) 15%,var(--surface)); }
.bars { flex:none; width:18px; height:16px; }
.bars .on { fill:var(--q,var(--ink)); } .bars .off { fill:color-mix(in srgb,var(--ink) 17%,transparent); }
.search { flex:1 1 190px; max-width:320px; display:flex; align-items:center; gap:8px; min-height:36px; margin-left:auto; padding:0 12px; border-radius:18px; background:var(--tint); }
.search:focus-within { box-shadow:0 0 0 2px var(--accent); }
.search svg { flex:none; width:18px; height:18px; color:var(--muted); }
.search input { flex:1; min-width:0; border:0; outline:0; background:none; font-size:14px; }
.search input::placeholder { color:var(--muted); opacity:1; }

.segments { display:inline-flex; padding:3px; border-radius:18px; background:var(--tint); }
.segments button { min-height:30px; padding:0 14px; border:0; border-radius:15px; background:none; font-size:14px; transition:background .2s; }
.segments button[aria-pressed=true] { background:var(--surface); box-shadow:0 1px 3px rgba(0,0,0,.25); font-weight:600; }
.flag { flex:none; width:18px; height:18px; } .flag.battery { color:var(--medium); } .flag.offline { color:var(--bad); }
.changes { margin:16px 20px 0; padding:14px 16px; border-radius:12px; background:var(--tint); font-size:14px; line-height:1.45; animation:rise .25s var(--ease); }
.changes strong { font-weight:600; }
.changes ul { max-height:230px; overflow:auto; margin:6px 0 12px; padding:0; list-style:none; }
.changes li button { display:block; width:100%; padding:7px 0; border:0; border-top:1px solid var(--line); background:none; text-align:left; } .changes li:first-child button { border-top:0; }
.changes li b { display:block; font-weight:600; overflow-wrap:anywhere; } .changes li button:hover b { text-decoration:underline; }
.changes li span span { color:var(--q); font-weight:600; }
.ask { margin:16px 20px 0; padding:14px 16px; border-radius:12px; background:var(--tint); font-size:14px; line-height:1.45; animation:rise .25s var(--ease); }
.ask strong { display:block; font-weight:600; } .ask p { margin:2px 0 12px; color:var(--muted); }
.row { display:flex; flex-wrap:wrap; gap:8px; }
.btn { min-height:36px; padding:0 14px; border:1px solid var(--line); border-radius:18px; background:none; font-size:14px; }
.btn.primary { border-color:transparent; background:var(--accent); color:var(--text-primary-color,#fff); }

.stage { padding:22px 20px 20px; }
.map { position:relative; transition:height .5s var(--ease); }
.links { position:absolute; inset:0; width:100%; height:100%; overflow:visible; pointer-events:none; }
.link { transition:opacity .25s; }
.link path { fill:none; stroke:var(--q); stroke-linecap:round; transition:d .55s var(--ease),stroke .4s; }
.link .wire { stroke-width:2.5; opacity:.5; }
.link[data-q=bad] .wire { stroke-dasharray:7 6; } .link[data-q=none] .wire { stroke-dasharray:2 7; }
.link .stub { display:none; stroke-width:2.5; }
.list .link .wire { stroke:color-mix(in srgb,var(--ink) 24%,var(--surface)); stroke-dasharray:none; opacity:1; stroke-width:2; }
.list .link .stub { display:block; }
.link .flow { stroke-width:6; stroke-dasharray:.1 43.9; animation:flow 2.2s linear infinite; }
.link[data-q=medium] .flow { animation-duration:3.8s; } .link[data-q=bad] .flow { animation-duration:6.5s; }
.link[data-q=none] .flow,.still .flow,.only .flow { display:none; }
.rooms .link:not(.on) { display:none; }
.link.on .wire { stroke:var(--q); stroke-width:3.5; opacity:.85; } .only .link.on:not([data-q=none]) .flow { display:block; }
.map .link[data-q=channel] .flow,.map .link.on[data-q=channel] .flow { display:none; }
.link.off { opacity:.12; } .link.off .flow { display:none; }
.link.enter .wire { stroke-dasharray:1; animation:draw .5s var(--ease) both; animation-delay:var(--delay); }
.link.enter .flow,.link.enter .stub { opacity:0; }
.paused .flow { animation-play-state:paused; }

.room { position:absolute; top:0; left:0; border-radius:16px; background:var(--tint); transition:transform .5s var(--ease); animation:fade .4s; }
.room h3 { display:flex; justify-content:space-between; gap:10px; margin:0; padding:11px 14px 0; font-size:14px; font-weight:600; line-height:20px; } .room h3 span:first-child { overflow:hidden; white-space:nowrap; text-overflow:ellipsis; } .room h3 span:last-child { flex:none; font-weight:400; color:var(--muted); }
.node { position:absolute; top:0; left:0; height:${NODE_HEIGHT}px; padding:0; border:0; border-radius:14px; background:none; text-align:left; transition:transform .55s var(--ease),width .55s var(--ease),opacity .25s; }
.body { display:flex; align-items:center; gap:10px; height:100%; padding:0 12px 0 10px; border:1px solid var(--line); border-radius:14px; background:var(--surface); transition:border-color .2s,background .2s,box-shadow .2s; }
.node:hover .body { border-color:color-mix(in srgb,var(--ink) 38%,transparent); }
.badge { flex:none; display:grid; place-items:center; width:34px; height:34px; border-radius:50%; background:color-mix(in srgb,var(--ink) 8%,var(--surface)); }
.badge svg { width:20px; height:20px; }
.relay .badge { background:color-mix(in srgb,var(--accent) 20%,var(--surface)); }
.root .body { border-color:transparent; background:var(--accent); color:var(--text-primary-color,#fff); }
.root .badge { background:rgba(255,255,255,.2); } .root .sub { color:inherit; }
.label { flex:1; min-width:0; }
.name { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; overflow:hidden; overflow-wrap:anywhere; hyphens:auto; font-size:14px; font-weight:600; line-height:1.2; }
.sub { display:block; overflow:hidden; margin-top:2px; font-size:12px; line-height:1.25; color:var(--muted); white-space:nowrap; text-overflow:ellipsis; }
.sub.warn { color:var(--ink); font-weight:600; }
.node.foldable .body { padding-right:46px; }
.fold { position:absolute; z-index:1; top:0; left:0; display:grid; place-items:center; width:44px; height:${NODE_HEIGHT}px; padding:0; border:0; border-radius:14px; background:none; color:var(--muted); transition:transform .55s var(--ease),opacity .25s,color .2s; }
.fold:hover { color:var(--ink); }
.fold svg { width:26px; height:26px; padding:2px; border-radius:50%; background:var(--tint); transition:transform .3s var(--ease); }
.fold[aria-expanded=false] svg { transform:rotate(-90deg); }
.fold.off { opacity:.25; }
.node.folded .body { box-shadow:0 5px 0 -1px var(--surface),0 5px 0 0 var(--line); }
.node.folded.picked .body { box-shadow:0 0 0 2px var(--accent); }
.node.leaving { z-index:-1; opacity:0; pointer-events:none; }
.node.off { opacity:.25; }
.node.picked { z-index:2; } .node.picked .body { border-color:var(--accent); box-shadow:0 0 0 2px var(--accent); }
.node.root.picked .body { box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--accent); }
.node.enter .body { animation:pop .45s var(--ease) both; animation-delay:var(--delay); }
.node.changed .badge { animation:ping 1.1s ease-out 2; }
.unlinked { position:absolute; top:0; left:0; right:0; padding-top:16px; border-top:1px solid var(--line); transition:transform .5s var(--ease); }
.unlinked strong { font-size:14px; font-weight:600; } .unlinked p { margin:2px 0 0; font-size:13px; line-height:18px; color:var(--muted); }
.message { padding:36px 20px 44px; text-align:center; font-size:14px; line-height:1.5; color:var(--muted); overflow-wrap:anywhere; }
.message strong { display:block; margin-bottom:4px; font-size:16px; font-weight:600; color:var(--ink); } .message p { max-width:52ch; margin:0 auto 16px; }
[hidden],.gone { display:none !important; }

.sheet { position:sticky; z-index:3; bottom:0; max-height:min(52vh,420px); overflow:auto; padding:16px 20px 20px; border-top:1px solid var(--line); background:var(--surface); box-shadow:0 -10px 28px rgba(0,0,0,.13); animation:sheet .32s var(--ease); }
.sheet header { display:flex; align-items:flex-start; gap:12px; } .sheet header div { flex:1; min-width:0; }
.sheet h3 { margin:0; font-size:17px; font-weight:600; line-height:1.3; overflow-wrap:anywhere; }
.sheet p { margin:2px 0 0; font-size:14px; line-height:1.45; color:var(--muted); }
.sheet h4 { margin:14px 0 7px; font-size:13px; font-weight:600; color:var(--muted); }
.route { display:flex; flex-wrap:wrap; align-items:center; gap:7px 4px; margin:0; padding:0; list-style:none; }
.route li { display:flex; align-items:center; gap:4px; max-width:100%; }
.hop { display:inline-flex; align-items:center; gap:6px; padding:0 5px; font-size:12px; font-weight:600; color:var(--q); white-space:nowrap; }
.hop::before,.hop::after { content:""; width:12px; border-top:2px solid var(--q); }
.pill { display:inline-flex; align-items:center; gap:7px; max-width:100%; min-height:34px; padding:4px 12px; border:1px solid var(--line); border-radius:17px; background:none; font-size:14px; text-align:left; overflow-wrap:anywhere; }
.pill:hover { background:var(--tint); } .pill.here { border-color:var(--accent); }
.weakest { color:var(--ink) !important; margin-top:9px !important; }
.tips { margin:0; padding:0 0 0 18px; font-size:14px; line-height:1.5; } .tips li + li { margin-top:4px; }
.state { display:flex; align-items:center; gap:7px; color:var(--ink) !important; font-weight:600; }
.sheet .btn { margin-top:16px; }

@container (max-width:560px) {
  .head { padding:16px 16px 0; } .tools { padding:14px 16px 0; } .stage { padding:18px 14px 16px; } .sheet { padding:14px 16px 18px; } .ask,.changes { margin:14px 16px 0; }
  .search { max-width:none; flex-basis:100%; min-height:42px; } .search input { font-size:16px; } .chip { padding:0 11px; }
}
@keyframes flow { from { stroke-dashoffset:44; } to { stroke-dashoffset:0; } }
@keyframes draw { from { stroke-dashoffset:-1; } to { stroke-dashoffset:0; } }
@keyframes pop { from { opacity:0; transform:scale(.86); } to { opacity:1; transform:none; } }
@keyframes ping { from { box-shadow:0 0 0 0 color-mix(in srgb,var(--q) 70%,transparent); } to { box-shadow:0 0 0 16px transparent; } }
@keyframes rise { from { opacity:0; transform:translateY(-6px); } }
@keyframes fade { from { opacity:0; } }
@keyframes sheet { from { opacity:0; transform:translateY(24px); } }
@keyframes spin { to { transform:rotate(360deg); } }
@media (prefers-reduced-motion:reduce) { *,*::before,*::after { animation:none !important; transition:none !important; } .flow { display:none !important; } }
`;

class ZigbeeTopologyCard extends HTMLElement {
  static getStubConfig() { return {}; }

  static getConfigForm() {
    const form = textFor(pageLanguage()).form;
    const select = (name, values) => ({ name, selector: { select: { mode: "dropdown", options: values.map((value) => ({ value, label: form.options[name][value] })) } } });
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        select("view", ["routes", "rooms"]),
        select("layout", ["auto", "list"]),
        select("animation", ["all", "selection", "off"]),
        { name: "language", selector: { select: { mode: "dropdown", options: [{ value: "auto", label: form.languageAuto }, ...Object.entries(LANGUAGES).map(([value, label]) => ({ value, label }))] } } },
        { name: "controller", selector: { text: {} } },
        { name: "source", selector: { text: {} } },
        { name: "refresh_seconds", selector: { number: { min: 10, mode: "box" } } },
      ],
      computeLabel: (item) => form[item.name],
    };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._model = null;
    this._selected = null;
    this._view = "routes";
    this._memory = null;
    this._watched = [];
    this._filter = "all";
    this._onlyRelays = false;
    this._folded = new Set();
    this._foldEls = new Map();
    this._query = "";
    this._request = 0;
    this._nodeEls = new Map();
    this._linkEls = new Map();
    this._t = textFor(pageLanguage());
    this._colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    this._onScheme = () => this._applyTheme();
  }

  /** The configured language wins, otherwise the card follows Home Assistant. */
  get _language() {
    const chosen = this._config?.language;
    return validLocale(chosen && chosen !== "auto" ? chosen : this._hass?.locale?.language || this._hass?.language || pageLanguage());
  }

  setConfig(config) {
    if (config?.source !== undefined && config.source !== null && typeof config.source !== "string") throw new Error(this._t.badSource);
    const before = this._config;
    this._config = { view: "routes", layout: "auto", animation: "all", ...config };
    this._t = textFor(this._language);
    if (!before || before.view !== this._config.view) this._view = this._config.view === "rooms" ? "rooms" : "routes";
    if (before && (before.source !== this._config.source || before.controller !== this._config.controller)) this._memory = null;
    if (!this.isConnected) return;
    this._renderFrame();
    if (before?.source !== this._config.source || before?.controller !== this._config.controller) this._load(); else if (this._model) this._renderMap();
    this._startTimer();
  }

  set hass(hass) {
    const before = this._hass;
    this._hass = hass;
    const text = textFor(this._language);
    const languageChanged = text !== this._t;
    this._t = text;
    if (!this._els) return;
    if (before?.themes !== hass?.themes) this._applyTheme();
    if (languageChanged) this._renderFrame();
    if (languageChanged || before?.devices !== hass?.devices || before?.areas !== hass?.areas) this._renderMap();
    else if (this._model && before?.states !== hass?.states && this._watched.some((id) => before?.states?.[id] !== hass?.states?.[id])) {
      const old = this._flagKey;
      this._registry();
      if (old !== this._flagKey) { this._renderFrame(); this._renderMap(); }
    }
    const hadService = Boolean(before?.services?.[DOMAIN]?.export_zigbee_topology);
    if (!this._config?.source && !hadService && this._hasService("export_zigbee_topology")) this._load();
    else if (!before && !this._model) this._load();
  }

  get hass() { return this._hass; }

  connectedCallback() {
    if (!this._config) this._config = { view: "routes", layout: "auto", animation: "all" };
    if (!this._els) this._createShell();
    this._colorScheme.addEventListener("change", this._onScheme);
    this._applyTheme();
    this._renderFrame();
    this._resize = new ResizeObserver(() => { if (Math.abs(this._els.map.clientWidth - (this._width || 0)) > 1) this._renderMap(); });
    this._resize.observe(this._els.map);
    this._visible = new IntersectionObserver(([entry]) => this._els.map.classList.toggle("paused", !entry.isIntersecting));
    this._visible.observe(this._els.map);
    this._startTimer();
    if (this._hass || this._config.source) this._load();
  }

  disconnectedCallback() {
    window.clearInterval(this._timer);
    this._resize?.disconnect();
    this._visible?.disconnect();
    this._colorScheme.removeEventListener("change", this._onScheme);
  }

  getCardSize() { return Math.max(6, Math.ceil(((this._height || 400) + 180) / 50)); }
  getGridOptions() { return { columns: "full", min_columns: 6 }; }

  // ── Data ──────────────────────────────────────────────────────────────

  _hasService(name) { return Boolean(this._hass?.services?.[DOMAIN]?.[name]); }
  _callService(service, withResponse) {
    const controller = this._config.controller;
    return this._hass.callWS({ type: "call_service", domain: DOMAIN, service, service_data: controller ? { title: controller } : {}, ...(withResponse ? { return_response: true } : {}) });
  }

  _startTimer() {
    window.clearInterval(this._timer);
    // Reading straight from the integration only yields new data after a new measurement, so there is no polling by default.
    const seconds = Number(this._config.refresh_seconds) || (this._config.source ? 60 : 0);
    if (seconds) this._timer = window.setInterval(() => { if (!document.hidden && !this._measuring) this._load(); }, Math.max(this._config.source ? 10 : 60, seconds) * 1000);
  }

  async _fetchGraph() {
    if (this._config.source) {
      const url = new URL(this._config.source, window.location.href);
      if (url.protocol.startsWith("http")) url.searchParams.set("_zt", Date.now());
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    }
    if (!this._hass) throw new Error("noHass");
    if (!this._hasService("export_zigbee_topology")) throw new Error("noService");
    return (await this._callService("export_zigbee_topology", true))?.response?.graph;
  }

  async _load(measure = false) {
    const request = ++this._request;
    this._measuring = measure;
    this._els.card.classList.add("busy");
    if (measure || !this._model) this._setStatus(measure ? this._t.measuring : this._t.loading);
    try {
      if (measure) await this._callService("refresh_zigbee_routing");
      const model = buildModel(await this._fetchGraph());
      const memory = await this._compare(model, measure);
      if (request !== this._request) return;
      const changed = JSON.stringify(memory) !== JSON.stringify(this._memory);
      if (this._memory) memory.folded = this._memory.folded; // may have changed while loading
      this._memory = memory;
      this._folded = new Set(memory.folded || []);
      if (changed) this._writeMemory();
      this._previous = this._model;
      this._model = model;
      this._error = null;
      this._loadedAt = new Date();
      if (!model.nodes.has(this._selected)) this._selected = null;
    } catch (error) {
      if (request !== this._request) return;
      const message = error?.message || String(error);
      this._error = typeof this._t[message] === "string" ? this._t[message] : message;
    }
    this._measuring = false;
    this._els.card.classList.remove("busy");
    if (this._model) this._registry();
    this._renderFrame();
    this._renderMap();
  }

  // ── Memory: last known links, so changes and lost routes can be shown ──

  get _memoryKey() { return `zigbee-topology-card:${this._config.controller || this._config.source || "default"}`; }

  /** Stored per Home Assistant user, so it is the same on phone and desktop. Falls back to the browser. */
  async _readMemory() {
    try { const stored = await this._hass.callWS({ type: "frontend/get_user_data", key: this._memoryKey }); if (stored?.value) return stored.value; } catch { /* older or no Home Assistant */ }
    try { return JSON.parse(window.localStorage.getItem(this._memoryKey)) || {}; } catch { return {}; }
  }
  async _writeMemory() {
    const value = this._memory;
    try { await this._hass.callWS({ type: "frontend/set_user_data", key: this._memoryKey, value }); return; } catch { /* fall through */ }
    try { window.localStorage.setItem(this._memoryKey, JSON.stringify(value)); } catch { /* memory is optional */ }
  }

  async _compare(model, measured) {
    const memory = { links: {}, changes: [], ...(this._memory || await this._readMemory()) };
    const links = { ...memory.links };
    const changes = [];
    model.nodes.forEach((node) => {
      if (!node.depth || node.channel) return; // no answer this time: keep what was last known
      const old = links[node.id];
      if (old && (old[0] !== node.parent || old[1] !== node.quality)) changes.push({ id: node.id, from: old, to: [node.parent, node.quality] });
      links[node.id] = [node.parent, node.quality];
    });
    Object.keys(links).forEach((id) => { if (!model.nodes.has(id)) delete links[id]; });
    const next = { ...memory, links };
    if (measured) Object.assign(next, { measuredAt: Date.now(), changes, showChanges: true });
    else if (changes.length) Object.assign(next, { measuredAt: null, changes, showChanges: true });
    return next;
  }

  /** Room, model and device page come from Home Assistant's own registry. */
  _registry() {
    const byId = new Map();
    Object.values(this._hass?.devices || {}).forEach((device) => (device.identifiers || []).forEach(([domain, id]) => { if (domain === DOMAIN) byId.set(id, device); }));
    this._model.nodes.forEach((node) => {
      const device = byId.get(node.id);
      if (device && node.depth !== 0) { node.device = device; if (device.via_device_id) this._model.root.device ||= this._hass.devices[device.via_device_id]; }
    });
    const entities = new Map();
    Object.entries(this._hass?.entities || {}).forEach(([id, entry]) => {
      if (entry.platform && entry.platform !== DOMAIN) return;
      entities.set(entry.device_id, [...(entities.get(entry.device_id) || []), id]);
    });
    this._watched = [];
    this._model.nodes.forEach((node) => {
      node.room = this._hass?.areas?.[node.device?.area_id]?.name || null;
      const ids = node === this._model.root ? [] : entities.get(node.device?.id) || [];
      const states = ids.map((id) => [id, this._hass.states?.[id]]).filter(([id, state]) => state && !state.attributes?.restored && !/^(button|event|update|scene)\./.test(id));
      this._watched.push(...ids);
      node.offline = states.length > 0 && states.every(([, state]) => state.state === "unavailable");
      node.battery = states.some(([id, state]) => LOW_BATTERY.has(state.state) || (state.attributes?.device_class === "battery" && (id.startsWith("binary_sensor.") ? state.state === "on" : state.state !== "" && Number(state.state) < 20)));
    });
    this._flagKey = [...this._model.nodes.values()].map((node) => `${Number(node.offline)}${Number(node.battery)}`).join();
  }

  // ── Rendering ─────────────────────────────────────────────────────────

  _applyTheme() { this.toggleAttribute("dark", this._hass?.themes?.darkMode ?? this._colorScheme.matches); }
  _setStatus(message, error = false) { this._els.status.textContent = message; this._els.status.classList.toggle("error", error); }

  _createShell() {
    const els = {};
    els.title = h("h2");
    els.status = h("p", { class: "status", role: "status" });
    els.refresh = h("button", { type: "button", class: "round refresh", onclick: () => this._askRefresh() }, icon("refresh"));
    els.chips = h("div", { class: "chips", role: "group" });
    els.views = h("div", { class: "segments", role: "group" });
    els.changes = h("div", { class: "changes", hidden: true });
    els.rooms = h("div");
    els.relays = h("button", { type: "button", class: "chip", "aria-pressed": "false", onclick: () => {
      if (!this._onlyRelays) { this._filter = "all"; this._query = ""; els.search.value = ""; }
      this._toggleRelays();
      this._renderFrame();
    } });
    els.foldAll = h("button", { type: "button", class: "chip", onclick: () => this._toggleAllFolds() });
    els.search = h("input", { type: "search", oninput: () => { this._query = els.search.value.trim().toLowerCase(); this._showAll(); this._refreshFolds(); this._applyFocus(); } });
    els.tools = h("div", { class: "tools" }, els.views, els.chips, els.foldAll, els.relays, h("label", { class: "search" }, icon("search"), els.search));
    els.ask = h("div", { class: "ask", hidden: true });
    els.links = s("svg", { class: "links", "aria-hidden": "true" });
    els.unlinked = h("div", { class: "unlinked", hidden: true });
    els.map = h("div", { class: "map" }, els.rooms, els.links, els.unlinked);
    els.message = h("div", { class: "message", hidden: true });
    els.stage = h("div", { class: "stage", onclick: (event) => { if (!event.target.closest(".node,.fold")) this._select(null); } }, els.map);
    els.sheet = h("section", { class: "sheet", hidden: true });
    els.card = h("ha-card", { onkeydown: (event) => { if (event.key === "Escape" && this._selected) this._select(null, true); } },
      h("div", { class: "head" }, h("div", {}, els.title, els.status), els.refresh), els.tools, els.ask, els.changes, els.message, els.stage, els.sheet);
    this._els = els;
    this.shadowRoot.append(h("style", {}, STYLE), els.card);
  }

  _renderFrame() {
    const { _els: els, _t: t, _model: model } = this;
    els.card.setAttribute("lang", this._language); // enables correct hyphenation of long names
    els.title.textContent = this._config.title || t.title;
    els.refresh.setAttribute("aria-label", t.refresh);
    els.refresh.title = t.refresh;
    els.search.placeholder = t.search;
    els.search.setAttribute("aria-label", t.search);
    els.chips.setAttribute("aria-label", t.filterLabel);
    els.foldAll.hidden = !this._foldable().length;
    els.relays.textContent = t.onlyRelays;
    els.relays.hidden = !model || model.nodes.size < 12 || ![...model.nodes.values()].some((node) => node.depth && node.relays);
    if (els.relays.hidden) this._onlyRelays = false;
    els.tools.hidden = !model;
    const hasRooms = Boolean(model) && [...model.nodes.values()].some((node) => node.room);
    els.views.hidden = !hasRooms;
    els.views.setAttribute("aria-label", t.viewLabel);
    els.views.replaceChildren(...["routes", "rooms"].map((view) => h("button", { type: "button", "aria-pressed": String(this._view === view), onclick: (event) => {
      this._view = view;
      this._onlyRelays = false;
      els.views.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(button === event.currentTarget)));
      els.relays.setAttribute("aria-pressed", "false");
      els.relays.classList.toggle("gone", view === "rooms");
      els.foldAll.classList.toggle("gone", view === "rooms");
      this._renderMap();
    } }, t.views[view])));
    els.foldAll.classList.toggle("gone", hasRooms && this._view === "rooms");
    els.relays.classList.toggle("gone", hasRooms && this._view === "rooms");
    els.stage.hidden = !model;
    els.message.hidden = Boolean(model) || !this._error;
    if (!els.message.hidden) els.message.replaceChildren(h("strong", {}, t.errorTitle), h("p", {}, this._error), h("button", { type: "button", class: "btn", onclick: () => this._load() }, t.retry));

    if (!model) { this._setStatus(this._error ? "" : t.loading); return; }
    const counts = { all: 0, good: 0, medium: 0, bad: 0, none: 0, battery: 0, offline: 0 };
    model.nodes.forEach((node) => { if (node !== model.root) { if (!node.channel) { counts.all += 1; counts[node.quality] += 1; } FLAGS.forEach((flag) => { counts[flag] += Number(node[flag]); }); } });
    const parts = [counts.bad ? t.weak(counts.bad) : counts.none || counts.medium ? t.noWeak : t.allGood];
    if (counts.none) parts.push(t.unknownCount(counts.none));
    const locale = this._language;
    const format = (date) => date.toLocaleString(LANGUAGES[locale.slice(0, 2)] ? locale : "en", { ...(date.toDateString() === new Date().toDateString() ? {} : { day: "2-digit", month: "2-digit" }), hour: "2-digit", minute: "2-digit" });
    const time = this._memory?.measuredAt ? t.measured(format(new Date(this._memory.measuredAt))) : t.loaded(format(this._loadedAt));
    this._setStatus(this._error || `${parts.join(" · ")} · ${time}`, Boolean(this._error));

    if (this._filter !== "all" && !counts[this._filter]) this._filter = "all";
    els.chips.replaceChildren(...["all", ...QUALITIES, ...FLAGS].filter((key) => key === "all" || counts[key]).map((key) => h("button", {
      type: "button", class: "chip", "data-q": QUALITIES.includes(key) ? key : null, "data-key": key, "aria-pressed": this._filter === key ? "true" : "false",
      onclick: (event) => {
        this._filter = this._filter === key ? "all" : key;
        this._showAll();
        this._refreshFolds();
        els.chips.querySelectorAll(".chip").forEach((chip) => chip.setAttribute("aria-pressed", String(chip === event.currentTarget ? this._filter === key : this._filter === "all" && chip.dataset.key === "all")));
        this._applyFocus();
      },
    }, key === "all" ? null : FLAGS.includes(key) ? this._flag(key) : bars(key), t.filters[key] || t[key], h("b", {}, String(counts[key])))));
    this._renderChanges();
  }

  _flag(name) { const svg = icon(name); svg.setAttribute("class", `flag ${name}`); return svg; }
  _nameOf(id) { return this._model.nodes.get(id)?.name || id; }

  _renderChanges() {
    const { _t: t, _memory: memory } = this;
    const { changes } = this._els;
    changes.hidden = !memory?.showChanges;
    if (changes.hidden) return;
    const items = memory.changes.filter((change) => this._model.nodes.has(change.id));
    const signal = (quality) => h("span", { "data-q": quality }, t.quality[quality]);
    changes.replaceChildren(
      h("strong", {}, items.length ? t.changesTitle(items.length) : t.noChanges),
      h("ul", {}, ...items.map(({ id, from, to }) => h("li", {}, h("button", { type: "button", onclick: () => this._select(id) },
        h("b", {}, this._nameOf(id)),
        h("span", {}, ...(from[1] === to[1] ? [signal(to[1])] : [signal(from[1]), " → ", signal(to[1])]), from[0] === to[0] ? "" : ` · ${t.nowVia(this._nameOf(to[0]))}`))))),
      h("button", { type: "button", class: "btn", onclick: () => { memory.showChanges = false; changes.hidden = true; this._writeMemory(); } }, t.ok));
  }

  _renderMap() {
    const model = this._model;
    const map = this._els?.map;
    if (!model || !map?.clientWidth) return;
    this._width = map.clientWidth;
    this._registry();
    const t = this._t;
    const byRoom = this._view === "rooms" && [...model.nodes.values()].some((node) => node.room);
    const folded = byRoom ? new Set() : this._activeFolds();
    const focused = this.shadowRoot.activeElement;
    const layout = byRoom ? layoutRooms(model, this._width, t.noRoom, t.controller) : layoutModel(model, this._width, this._config.layout === "list", this._onlyRelays, folded);
    this._layoutResult = layout;
    this._height = layout.height;
    map.style.height = `${layout.height}px`;
    map.classList.toggle("list", layout.mode === "list");
    map.classList.toggle("rooms", byRoom);
    this._els.rooms.replaceChildren(...(layout.blocks || []).map((room) => {
      const el = h("section", { class: "room" }, h("h3", {}, h("span", {}, room.name), h("span", {}, room.count ? t.count(room.count) : "")));
      Object.assign(el.style, { width: `${room.w}px`, height: `${room.height}px`, transform: `translate(${room.x}px,${room.y}px)` });
      return el;
    }));
    map.classList.toggle("still", this._config.animation === "off");
    const first = !this._nodeEls.size;
    let order = 0;
    const seen = new Set();

    const ordered = layout.order ? [...layout.order] : [];
    const walk = (id) => { ordered.push(model.nodes.get(id)); visibleChildren(model, id, this._onlyRelays, folded).forEach(walk); };
    if (!layout.order) walk(model.root.id);
    if (!layout.order && !this._onlyRelays) ordered.push(...model.unlinked);

    ordered.forEach((node) => {
      seen.add(node.id);
      const isRoot = node === model.root;
      const position = layout.positions.get(node.id);
      const delay = first ? `${Math.min(1500, (node.depth ?? 3) * 200 + order * 14)}ms` : "0ms";
      order += 1;
      let el = this._nodeEls.get(node.id);
      if (!el) {
        el = h("button", { type: "button", class: "enter", onclick: () => this._select(this._selected === node.id ? null : node.id) });
        el.style.setProperty("--delay", delay);
        el.addEventListener("animationend", (event) => { if (event.animationName === "pop") el.classList.remove("enter"); if (event.animationName === "ping") el.classList.remove("changed"); });
        this._nodeEls.set(node.id, el);
      }
      map.append(el); // keeps tab order in step with the tree
      const relay = node.relays > 0;
      const isFolded = folded.has(node.id);
      const canFold = !byRoom && node.depth > 0 && visibleChildren(model, node.id, this._onlyRelays, new Set()).length > 0;
      el.className = `node ${isRoot ? "root" : relay ? "relay" : ""} ${canFold ? "foldable" : ""} ${isFolded ? "folded" : ""} ${el.classList.contains("enter") ? "enter" : ""}`;
      if (!isRoot) el.dataset.q = node.quality;
      el.style.width = `${position.w}px`;
      el.style.transform = `translate(${position.x}px,${position.y}px)`;
      const role = isRoot ? t.controller : relay ? t.relays(node.relays) : null;
      const weak = this._onlyRelays && !isRoot ? node.children.filter((id) => model.nodes.get(id).quality === "bad").length : 0;
      const hidden = isFolded ? this._issuesBelow(node.id) : 0;
      const flags = isRoot ? [] : FLAGS.filter((flag) => node[flag]);
      const route = node.channel ? t.channelOf(this._nameOf(node.parent)) : !node.depth ? t.noRouteShort : node.parent === model.root.id ? t.directShort : t.viaShort(this._nameOf(node.parent));
      const sub = isRoot ? role : flags.length ? t[flags.includes("offline") ? "offline" : "battery"] : byRoom ? route : node.channel ? (node.room && node.room !== model.nodes.get(node.parent).room ? `${node.room} · ${t.channel}` : `${t.channel} · ${this._qualityText(node)}`) : hidden ? [relay ? t.count(node.relays) : node.room, t.issues(hidden)].filter(Boolean).join(" · ") : weak ? `${t.count(node.relays)} · ${t.weakShort(weak)}` : (relay && node.room ? `${t.count(node.relays)} · ${node.room}` : role || node.room) || this._qualityText(node);
      el.title = node.name;
      el.setAttribute("aria-label", [node.name, isRoot ? role : null, node.room, relay && !isRoot ? role : null, isRoot ? null : this._linkText(node), isRoot || node.channel ? null : this._qualityText(node), ...flags.map((flag) => t[flag]), hidden ? t.issues(hidden) : null].filter(Boolean).join(", "));
      el.replaceChildren(h("span", { class: "body" }, h("span", { class: "badge" }, icon(iconFor(node.name, node.device?.model, isRoot))), h("span", { class: "label" }, h("span", { class: "name" }, node.name.replace(/\//g, "/\u200b")), h("span", { class: `sub ${flags.length ? "warn" : ""}` }, sub)), ...flags.map((flag) => this._flag(flag)), isRoot || node.channel ? null : bars(node.quality)));
      this._renderFold(node, canFold ? position : null, isFolded);
      const old = this._previous?.nodes.get(node.id);
      if (old && (old.quality !== node.quality || old.parent !== node.parent)) el.classList.add("changed");

      if (node.depth) this._renderLink(node, linkPaths(layout.mode, position, layout.positions.get(node.parent)), delay);
      else { this._linkEls.get(node.id)?.group.remove(); this._linkEls.delete(node.id); }
    });
    this._previous = null;
    this._nodeEls.forEach((el, id) => { if (!seen.has(id)) { this._removeNode(id, el, layout); this._renderFold({ id }, null); this._linkEls.get(id)?.group.remove(); this._linkEls.delete(id); } });

    const { unlinked } = this._els;
    unlinked.hidden = layout.unlinkedTop === null;
    if (!unlinked.hidden) {
      unlinked.style.transform = `translateY(${layout.unlinkedTop}px)`;
      unlinked.replaceChildren(h("strong", {}, t.unlinkedTitle), h("p", {}, t.unlinkedHint));
    }
    const open = this._foldable().some((id) => !this._folded.has(id));
    this._els.foldAll.textContent = open ? t.foldAll : t.unfoldAll;
    if (focused?.isConnected && this.shadowRoot.activeElement !== focused) focused.focus({ preventScroll: true });
    this._renderSheet();
    this._applyFocus();
  }

  // ── Folding: hide the devices behind a relay ──

  /** Search and filters always look at every device, so folds rest while one is active. */
  _activeFolds() { return this._filter !== "all" || this._query ? new Set() : this._folded; }
  _foldable() { return [...(this._model?.nodes.values() || [])].filter((node) => node.depth > 0 && node.children.length).map((node) => node.id); }

  _saveFolds() {
    if (this._memory) { this._memory.folded = [...this._folded].filter((id) => this._model.nodes.has(id)); this._writeMemory(); }
    this._renderMap();
  }
  _toggleFold(id) {
    if (this._activeFolds() !== this._folded) this._clearFilter();
    if (!this._folded.delete(id)) {
      this._folded.add(id);
      if (this._selected !== id && this._selected && this._pathOf(this._selected).some((node) => node.id === id)) this._selected = null;
    }
    this._saveFolds();
  }
  _toggleAllFolds() {
    const ids = this._foldable();
    const fold = ids.some((id) => !this._folded.has(id));
    this._clearFilter();
    this._folded = new Set(fold ? ids : []);
    if (fold && this._selected && this._model.nodes.get(this._selected).depth > 1) this._selected = null;
    this._saveFolds();
  }
  _clearFilter() {
    if (this._filter === "all" && !this._query) return;
    this._filter = "all";
    this._query = "";
    this._els.search.value = "";
    this._renderFrame();
  }
  /** Redraw when a filter or search starts or ends while something is folded. */
  _refreshFolds() { if (this._folded.size && this._view !== "rooms") this._renderMap(); }

  /** Weak links, low batteries and unreachable devices hidden behind a folded relay. */
  _issuesBelow(id) {
    return this._model.nodes.get(id).children.reduce((sum, childId) => {
      const child = this._model.nodes.get(childId);
      return sum + Number(child.quality === "bad" || child.rawQuality === "no_connection" || child.battery || child.offline) + this._issuesBelow(childId);
    }, 0);
  }

  _renderFold(node, position, folded) {
    let button = this._foldEls.get(node.id);
    if (!position) { button?.remove(); this._foldEls.delete(node.id); return; }
    if (!button) {
      button = h("button", { type: "button", class: "fold", onclick: () => this._toggleFold(node.id) }, icon("chevron"));
      this._foldEls.set(node.id, button);
    }
    this._els.map.append(button);
    button.style.transform = `translate(${position.x + position.w - 45}px,${position.y}px)`;
    button.setAttribute("aria-expanded", String(!folded));
    button.title = folded ? this._t.unfold : this._t.fold;
    button.setAttribute("aria-label", `${button.title}: ${node.name}`);
  }

  /** Folded devices slide back into the relay they belong to. */
  _removeNode(id, el, layout) {
    this._nodeEls.delete(id);
    let parent = this._model.nodes.get(id)?.parent;
    while (parent && !layout.positions.has(parent)) parent = this._model.nodes.get(parent)?.parent;
    const target = parent && layout.positions.get(parent);
    if (!target) { el.remove(); return; }
    el.classList.add("leaving");
    el.inert = true;
    el.style.transform = `translate(${target.x}px,${target.y}px)`;
    window.setTimeout(() => el.remove(), 350);
  }

  _renderLink(node, paths, delay) {
    let link = this._linkEls.get(node.id);
    if (!link) {
      const group = s("g", { class: "link enter" });
      const wire = s("path", { class: "wire", pathLength: 1 });
      const stub = s("path", { class: "stub" });
      const flow = s("path", { class: "flow" });
      group.style.setProperty("--delay", delay);
      const finish = () => { group.classList.remove("enter"); wire.removeAttribute("pathLength"); };
      wire.addEventListener("animationend", finish, { once: true });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) finish();
      group.append(wire, stub, flow);
      this._els.links.append(group);
      link = { group, wire, stub, flow };
      this._linkEls.set(node.id, link);
    }
    link.paths = paths;
    link.group.dataset.q = node.quality;
    link.wire.setAttribute("d", paths.full);
    link.stub.setAttribute("d", paths.stub);
  }

  _qualityText(node) { return node.rawQuality === "no_connection" ? this._t.quality.no_connection : this._t.quality[node.quality]; }
  _linkText(node) {
    if (node.channel) return this._t.channelText(this._nameOf(node.parent));
    if (!node.depth) return this._t.noRoute;
    const parent = this._model.nodes.get(node.parent);
    return parent === this._model.root ? this._t.viaRoot(parent.name) : this._t.via(parent.name);
  }
  _pathOf(id) {
    const path = [];
    for (let node = this._model.nodes.get(id); node; node = node.parent && node.depth ? this._model.nodes.get(node.parent) : null) path.push(node);
    return path;
  }

  /** Leave the relay overview, e.g. because a search or filter needs every device. */
  _showAll() {
    if (this._onlyRelays) this._toggleRelays();
  }
  /** Open every folded relay on the way to a device that is about to be shown. */
  _unfoldTo(id) {
    const closed = this._pathOf(id).slice(1).filter((node) => this._folded.has(node.id));
    if (!closed.length) return;
    closed.forEach((node) => this._folded.delete(node.id));
    this._saveFolds();
  }
  _toggleRelays() {
    this._onlyRelays = !this._onlyRelays;
    this._els.relays.setAttribute("aria-pressed", String(this._onlyRelays));
    if (this._onlyRelays && this._selected && !this._model.nodes.get(this._selected).relays) this._selected = null;
    this._renderMap();
  }

  _select(id, keepFocus = false) {
    if (id === this._selected) return;
    if (id && this._onlyRelays && !this._model.nodes.get(id).relays) this._showAll();
    if (id) this._unfoldTo(id);
    const last = this._selected;
    this._selected = id;
    this._renderSheet();
    this._applyFocus();
    if (keepFocus) this._nodeEls.get(last)?.focus();
    if (!id) return;
    // Bring the device out from under the sheet if it is covered.
    requestAnimationFrame(() => {
      const el = this._nodeEls.get(id);
      const box = el?.getBoundingClientRect();
      if (box && (box.bottom > this._els.sheet.getBoundingClientRect().top || box.top < 60)) {
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.style.scrollMarginTop = "80px";
        el.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
      }
    });
  }

  /** Highlight the selected route, or everything matching filter and search. */
  _applyFocus() {
    const model = this._model;
    if (!model || !this._layoutResult) return;
    const path = this._selected ? this._pathOf(this._selected) : null;
    const onPath = new Set(path?.map((node) => node.id));
    const below = new Set();
    if (this._selected) {
      const add = (id) => model.nodes.get(id).children.forEach((child) => { if (!below.has(child) && child !== this._selected) { below.add(child); add(child); } });
      add(this._selected);
    }
    const filtering = this._filter !== "all" || this._query;
    const matches = (node) => (this._filter === "all" || (node !== model.root && (node[this._filter] === true || node.quality === this._filter))) && (!this._query || `${node.name} ${node.room || ""} ${node.id}`.toLowerCase().includes(this._query));
    let hits = 0;
    model.nodes.forEach((node) => {
      const hit = matches(node);
      if (hit) hits += 1;
      const active = path ? onPath.has(node.id) || below.has(node.id) : !filtering || hit;
      const el = this._nodeEls.get(node.id);
      el?.classList.toggle("off", !active);
      this._foldEls.get(node.id)?.classList.toggle("off", !active);
      el?.classList.toggle("picked", node.id === this._selected);
      el?.setAttribute("aria-pressed", String(node.id === this._selected));
      const link = this._linkEls.get(node.id);
      if (!link) return;
      const strong = Boolean(path) && onPath.has(node.id);
      link.group.classList.toggle("on", strong);
      link.group.classList.toggle("off", !active);
      link.flow.setAttribute("d", strong ? link.paths.full : link.paths.stub);
    });
    this._els.map.classList.toggle("only", Boolean(path) || this._config.animation === "selection");
    if (!path) {
      if (filtering && !hits) { this._setStatus(this._t.noMatch); this._noMatch = true; }
      else if (this._noMatch) { this._noMatch = false; this._renderFrame(); }
    }
  }

  _renderSheet() {
    const { _t: t, _model: model } = this;
    const { sheet } = this._els;
    const node = model?.nodes.get(this._selected);
    const wasHidden = sheet.hidden;
    sheet.hidden = !node;
    if (!node) return;
    const isRoot = node === model.root;
    const pill = (target, here) => h("button", { type: "button", class: `pill ${here ? "here" : ""}`, "data-q": target === model.root ? null : target.quality, onclick: () => this._select(target.id) }, target.name);
    const parts = [h("header", {},
      h("div", {}, h("h3", {}, node.name), h("p", {}, [isRoot ? t.controller : null, node.room, isRoot ? t.rootText(node.relays) : this._linkText(node)].filter(Boolean).join(" · "))),
      h("button", { type: "button", class: "round", "aria-label": t.close, title: t.close, onclick: () => this._select(null, true) }, icon("close")))];

    if (!isRoot) FLAGS.filter((flag) => node[flag]).forEach((flag) => parts.push(h("p", { class: "state" }, this._flag(flag), t[flag])));
    const change = node.depth ? this._memory?.changes.find((item) => item.id === node.id) : null;
    const known = !isRoot && !node.depth && !node.channel ? this._memory?.links[node.id] : null;
    if (change) parts.push(h("p", {}, t.before(t.quality[change.from[1]], this._nameOf(change.from[0]))));
    if (known) parts.push(h("p", {}, t.lastKnown(t.quality[known[1]], this._nameOf(known[0]))));
    if (node.depth) {
      const path = this._pathOf(node.id);
      const hops = path.slice(0, -1);
      parts.push(h("h4", {}, t.path), h("ol", { class: "route" }, ...path.map((step, index) => h("li", {}, pill(step, !index), index < path.length - 1 ? h("span", { class: "hop", "data-q": step.quality }, step.channel ? t.channel : bars(step.quality), step.channel ? null : this._qualityText(step)) : null))));
      const rank = { bad: 0, medium: 1 };
      const weakest = hops.filter((step) => step.quality in rank).sort((a, b) => rank[a.quality] - rank[b.quality])[0];
      if (weakest && hops.length > 1) parts.push(h("p", { class: "weakest" }, t.weakest(weakest.name, model.nodes.get(weakest.parent).name)));
    }
    const tips = isRoot ? [] : this._tips(node);
    if (tips.length) parts.push(h("h4", {}, t.tipTitle), h("ul", { class: "tips" }, ...tips.map((tip) => h("li", {}, tip))));
    const children = node.children.map((id) => model.nodes.get(id));
    const channels = children.filter((child) => child.channel);
    if (channels.length) parts.push(h("h4", {}, t.channels), h("div", { class: "row" }, ...channels.map((child) => pill(child))));
    if (node.relays) {
      parts.push(h("h4", {}, `${isRoot ? t.direct : t.carries} (${node.relays})`), h("div", { class: "row" }, ...children.filter((child) => !child.channel).map((child) => {
        const button = pill(child);
        button.prepend(bars(child.quality));
        button.setAttribute("aria-label", `${child.name}, ${this._qualityText(child)}`);
        return button;
      })));
    }
    if (node.device?.id && document.querySelector("home-assistant")) parts.push(h("button", { type: "button", class: "btn", onclick: () => {
      window.history.pushState(null, "", `/config/devices/device/${node.device.id}`);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    } }, t.open));
    sheet.replaceChildren(...parts);
    if (wasHidden) sheet.scrollTop = 0;
  }

  /** Careful suggestions: the controller only reports good/medium/bad, so these stay hints. */
  _tips(node) {
    const { _t: t, _model: model } = this;
    const tips = [];
    if (node.offline) tips.push(t.tipOffline);
    if (node.battery) tips.push(t.tipBattery);
    if (!node.depth || node.offline) return tips;
    const isWeak = (item) => item.quality === "bad" || item.rawQuality === "no_connection";
    if (isWeak(node)) {
      const parent = model.nodes.get(node.parent);
      const below = new Set();
      const collect = (id) => model.nodes.get(id).children.forEach((child) => { below.add(child); collect(child); });
      collect(node.id);
      const relay = node.room && [...model.nodes.values()].find((item) => item !== node && item !== parent && item !== model.root && item.depth && !below.has(item.id) && item.room === node.room && item.quality === "good" && !item.offline && (item.relays || RELAY_MODEL.test(String(item.device?.model || "").toUpperCase())));
      if (node.room && parent.room === node.room) tips.push(t.tipSameRoom(parent.name));
      if (relay) tips.push(t.tipOtherRelay(relay.name));
      else if (parent.room !== node.room || !node.room) tips.push(t.tipAddPlug(parent.name));
    } else {
      const weak = this._pathOf(node.id).slice(1, -1).find(isWeak);
      if (weak) tips.push(t.tipUpstream(weak.name, this._nameOf(weak.parent)));
    }
    return tips;
  }

  _askRefresh() {
    const { ask } = this._els;
    if (this._measuring) return;
    if (this._config.source || !this._hasService("refresh_zigbee_routing")) { this._load(); return; }
    if (!ask.hidden) { ask.hidden = true; return; }
    const t = this._t;
    const act = (label, run, primary) => h("button", { type: "button", class: `btn ${primary ? "primary" : ""}`, onclick: () => { ask.hidden = true; run?.(); } }, label);
    ask.replaceChildren(h("strong", {}, t.askTitle), h("p", {}, t.askText), h("div", { class: "row" }, act(t.askMeasure, () => this._load(true), true), act(t.askReload, () => this._load()), act(t.cancel)));
    ask.hidden = false;
  }
}

if (!customElements.get(CARD_TYPE)) {
  customElements.define(CARD_TYPE, ZigbeeTopologyCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: CARD_TYPE,
    name: "Bosch Smart Home ZigBee Topology Card",
    description: textFor(navigator.language) === TEXT.de ? "Zeigt, welches Bosch-Smart-Home-Gerät über welches funkt und wie gut das Signal ist" : "Shows which Bosch Smart Home device connects through which, and how good the signal is",
    preview: true,
    documentationURL: "https://github.com/M-Rapske/bosch-smart-home-zigbee-topology-card",
  });
  console.info(`%c Bosch Smart Home ZigBee Topology Card %c ${VERSION} `, "background:#0288d1;color:#fff;border-radius:4px 0 0 4px", "background:#37474f;color:#fff;border-radius:0 4px 4px 0");
}
