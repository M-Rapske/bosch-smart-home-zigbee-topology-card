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
  search: "M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5l-1.5 1.5l-5-5v-.79l-.27-.27A6.5 6.5 0 1 1 9.5 3m0 2a4.5 4.5 0 1 0 0 9a4.5 4.5 0 0 0 0-9",
  close: "M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z",
  refresh: "M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4z",
});

const VERSION = "1.1.0";
const DOMAIN = "bosch_shc";
const QUALITIES = ["good", "medium", "bad", "none"];
const NODE_HEIGHT = 66;
const SVG_NS = "http://www.w3.org/2000/svg";

const TEXT = {
  de: {
    title: "Zigbee-Netz",
    loading: "Netz wird geladen …",
    measuring: "Geräte werden abgefragt. Das kann einige Minuten dauern …",
    loaded: (time) => `Geladen um ${time}`,
    allGood: "Alle Geräte sind gut verbunden",
    weak: (n) => (n === 1 ? "1 schwache Verbindung" : `${n} schwache Verbindungen`),
    unknownCount: (n) => (n === 1 ? "1 Gerät ohne Angabe" : `${n} Geräte ohne Angabe`),
    noWeak: "Keine schwache Verbindung",
    filters: { all: "Alle", good: "Gut", medium: "Mittel", bad: "Schwach", none: "Unbekannt" },
    quality: { good: "Signal gut", medium: "Signal mittel", bad: "Signal schwach", none: "Signal unbekannt", no_connection: "Keine Verbindung" },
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
      title: "Titel", controller: "Name des Controllers (nur bei mehreren)", source: "JSON-Datei (leer = direkt aus Bosch SHC)",
      refresh_seconds: "Neu laden alle … Sekunden", layout: "Darstellung", animation: "Animation",
      options: { layout: { auto: "Automatisch", list: "Immer als Liste" }, animation: { all: "Alle Verbindungen", selection: "Nur ausgewähltes Gerät", off: "Aus" } },
    },
  },
  en: {
    title: "Zigbee network",
    loading: "Loading network …",
    measuring: "Querying devices. This can take a few minutes …",
    loaded: (time) => `Loaded at ${time}`,
    allGood: "All devices are well connected",
    weak: (n) => (n === 1 ? "1 weak link" : `${n} weak links`),
    unknownCount: (n) => (n === 1 ? "1 device without data" : `${n} devices without data`),
    noWeak: "No weak links",
    filters: { all: "All", good: "Good", medium: "Medium", bad: "Weak", none: "Unknown" },
    quality: { good: "Good signal", medium: "Medium signal", bad: "Weak signal", none: "Signal unknown", no_connection: "No connection" },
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
      title: "Title", controller: "Controller name (only if you have several)", source: "JSON file (empty = directly from Bosch SHC)",
      refresh_seconds: "Reload every … seconds", layout: "Layout", animation: "Animation",
      options: { layout: { auto: "Automatic", list: "Always as a list" }, animation: { all: "All links", selection: "Selected device only", off: "Off" } },
    },
  },
};

const textFor = (language) => (String(language || "de").toLowerCase().startsWith("de") ? TEXT.de : TEXT.en);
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

/** Turn {nodes, edges} into a tree. Throws an Error whose message is a TEXT key. */
function buildModel(data) {
  if (!Array.isArray(data?.nodes) || !Array.isArray(data?.edges)) throw new Error("badFormat");
  const nodes = new Map();
  data.nodes.forEach((raw) => {
    if (typeof raw?.id !== "string" || !raw.id) return;
    nodes.set(raw.id, { id: raw.id, name: String(raw.name || raw.id), children: [], parent: null, depth: null, quality: "none", rawQuality: null });
  });
  if (!nodes.size) throw new Error("empty");
  const edges = new Map(); // one outgoing link per device, like the integration exports it
  data.edges.forEach((edge) => {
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
  // Breadth-first from the controller; anything not reached (no route, or a loop) is "unlinked".
  root.depth = 0;
  const queue = [root];
  for (const node of queue) {
    node.children.forEach((id) => { const child = nodes.get(id); child.depth = node.depth + 1; queue.push(child); });
  }
  const size = (node) => 1 + node.children.reduce((sum, id) => sum + size(nodes.get(id)), 0);
  queue.forEach((node) => node.children.sort((a, b) => {
    const [first, second] = [nodes.get(a), nodes.get(b)];
    return Number(second.children.length > 0) - Number(first.children.length > 0) || size(second) - size(first) || first.name.localeCompare(second.name);
  }));
  const unlinked = [...nodes.values()].filter((node) => node.depth === null).sort((a, b) => a.name.localeCompare(b.name));
  return { nodes, root, unlinked };
}

/** Children to draw: all of them, or in the overview only those that relay for others. */
function visibleChildren(model, id, onlyRelays) {
  const { children } = model.nodes.get(id);
  return onlyRelays ? children.filter((child) => model.nodes.get(child).children.length) : children;
}

/** Compute positions. Names stay readable: the shape adapts to the width, the text never shrinks. */
function layoutModel(model, width, forceList, onlyRelays) {
  const { nodes, root } = model;
  const unlinked = onlyRelays ? [] : model.unlinked;
  const kids = (id) => visibleChildren(model, id, onlyRelays);
  const positions = new Map();
  const linked = [...nodes.values()].filter((node) => node.depth !== null && (!onlyRelays || node === root || node.children.length));
  const maxDepth = Math.max(...linked.map((node) => node.depth));
  const leaves = (id) => { const children = kids(id); return children.length ? children.reduce((sum, child) => sum + leaves(child), 0) : 1; };
  const depthOf = (id) => { const children = kids(id); return 1 + (children.length ? Math.max(...children.map(depthOf)) : 0); };
  const MIN = 226, MAX = 260, GAP = 48, ROW = NODE_HEIGHT + 12;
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

function linkPaths(mode, child, parent) {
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
[data-q=good] { --q:var(--good); } [data-q=medium] { --q:var(--medium); } [data-q=bad] { --q:var(--bad); } [data-q=none] { --q:var(--none); }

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
.link.on .wire { stroke:var(--q); stroke-width:3.5; opacity:.85; } .only .link.on:not([data-q=none]) .flow { display:block; }
.link.off { opacity:.12; } .link.off .flow { display:none; }
.link.enter .wire { stroke-dasharray:1; animation:draw .5s var(--ease) both; animation-delay:var(--delay); }
.link.enter .flow,.link.enter .stub { opacity:0; }
.paused .flow { animation-play-state:paused; }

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
.node.off { opacity:.25; }
.node.picked { z-index:2; } .node.picked .body { border-color:var(--accent); box-shadow:0 0 0 2px var(--accent); }
.node.root.picked .body { box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--accent); }
.node.enter .body { animation:pop .45s var(--ease) both; animation-delay:var(--delay); }
.node.changed .badge { animation:ping 1.1s ease-out 2; }
.unlinked { position:absolute; top:0; left:0; right:0; padding-top:16px; border-top:1px solid var(--line); transition:transform .5s var(--ease); }
.unlinked strong { font-size:14px; font-weight:600; } .unlinked p { margin:2px 0 0; font-size:13px; line-height:18px; color:var(--muted); }
.message { padding:36px 20px 44px; text-align:center; font-size:14px; line-height:1.5; color:var(--muted); overflow-wrap:anywhere; }
.message strong { display:block; margin-bottom:4px; font-size:16px; font-weight:600; color:var(--ink); } .message p { max-width:52ch; margin:0 auto 16px; }
[hidden] { display:none !important; }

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
.sheet .btn { margin-top:16px; }

@container (max-width:560px) {
  .head { padding:16px 16px 0; } .tools { padding:14px 16px 0; } .stage { padding:18px 14px 16px; } .sheet { padding:14px 16px 18px; } .ask { margin:14px 16px 0; }
  .search { max-width:none; flex-basis:100%; min-height:42px; } .search input { font-size:16px; } .chip { padding:0 11px; }
}
@keyframes flow { from { stroke-dashoffset:44; } to { stroke-dashoffset:0; } }
@keyframes draw { from { stroke-dashoffset:-1; } to { stroke-dashoffset:0; } }
@keyframes pop { from { opacity:0; transform:scale(.86); } to { opacity:1; transform:none; } }
@keyframes ping { from { box-shadow:0 0 0 0 color-mix(in srgb,var(--q) 70%,transparent); } to { box-shadow:0 0 0 16px transparent; } }
@keyframes rise { from { opacity:0; transform:translateY(-6px); } }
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
        select("layout", ["auto", "list"]),
        select("animation", ["all", "selection", "off"]),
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
    this._filter = "all";
    this._onlyRelays = false;
    this._query = "";
    this._request = 0;
    this._nodeEls = new Map();
    this._linkEls = new Map();
    this._t = textFor(pageLanguage());
    this._colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    this._onScheme = () => this._applyTheme();
  }

  setConfig(config) {
    if (config?.source !== undefined && config.source !== null && typeof config.source !== "string") throw new Error(this._t.badSource);
    const before = this._config;
    this._config = { layout: "auto", animation: "all", ...config };
    if (!this.isConnected) return;
    this._renderFrame();
    if (before?.source !== this._config.source || before?.controller !== this._config.controller) this._load(); else if (this._model) this._renderMap();
    this._startTimer();
  }

  set hass(hass) {
    const before = this._hass;
    this._hass = hass;
    const language = hass?.locale?.language || hass?.language;
    const text = language ? textFor(language) : this._t;
    const languageChanged = text !== this._t;
    this._t = text;
    if (!this._els) return;
    if (before?.themes !== hass?.themes) this._applyTheme();
    if (languageChanged) this._renderFrame();
    if (languageChanged || before?.devices !== hass?.devices || before?.areas !== hass?.areas) this._renderMap();
    const hadService = Boolean(before?.services?.[DOMAIN]?.export_zigbee_topology);
    if (!this._config?.source && !hadService && this._hasService("export_zigbee_topology")) this._load();
    else if (!before && !this._model) this._load();
  }

  get hass() { return this._hass; }

  connectedCallback() {
    if (!this._config) this._config = { layout: "auto", animation: "all" };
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
      if (request !== this._request) return;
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
    this._renderFrame();
    this._renderMap();
  }

  /** Room, model and device page come from Home Assistant's own registry. */
  _registry() {
    const byId = new Map();
    Object.values(this._hass?.devices || {}).forEach((device) => (device.identifiers || []).forEach(([domain, id]) => { if (domain === DOMAIN) byId.set(id, device); }));
    this._model.nodes.forEach((node) => {
      const device = byId.get(node.id);
      if (device && node.depth !== 0) { node.device = device; if (device.via_device_id) this._model.root.device ||= this._hass.devices[device.via_device_id]; }
    });
    this._model.nodes.forEach((node) => { node.room = this._hass?.areas?.[node.device?.area_id]?.name || null; });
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
    els.relays = h("button", { type: "button", class: "chip", "aria-pressed": "false", onclick: () => {
      if (!this._onlyRelays) { this._filter = "all"; this._query = ""; els.search.value = ""; }
      this._toggleRelays();
      this._renderFrame();
    } });
    els.search = h("input", { type: "search", oninput: () => { this._query = els.search.value.trim().toLowerCase(); this._showAll(); this._applyFocus(); } });
    els.tools = h("div", { class: "tools" }, els.chips, els.relays, h("label", { class: "search" }, icon("search"), els.search));
    els.ask = h("div", { class: "ask", hidden: true });
    els.links = s("svg", { class: "links", "aria-hidden": "true" });
    els.unlinked = h("div", { class: "unlinked", hidden: true });
    els.map = h("div", { class: "map" }, els.links, els.unlinked);
    els.message = h("div", { class: "message", hidden: true });
    els.stage = h("div", { class: "stage", onclick: (event) => { if (!event.target.closest(".node")) this._select(null); } }, els.map);
    els.sheet = h("section", { class: "sheet", hidden: true });
    els.card = h("ha-card", { onkeydown: (event) => { if (event.key === "Escape" && this._selected) this._select(null, true); } },
      h("div", { class: "head" }, h("div", {}, els.title, els.status), els.refresh), els.tools, els.ask, els.message, els.stage, els.sheet);
    this._els = els;
    this.shadowRoot.append(h("style", {}, STYLE), els.card);
  }

  _renderFrame() {
    const { _els: els, _t: t, _model: model } = this;
    els.title.textContent = this._config.title || t.title;
    els.refresh.setAttribute("aria-label", t.refresh);
    els.refresh.title = t.refresh;
    els.search.placeholder = t.search;
    els.search.setAttribute("aria-label", t.search);
    els.chips.setAttribute("aria-label", t.filterLabel);
    els.relays.textContent = t.onlyRelays;
    els.relays.hidden = !model || model.nodes.size < 12 || ![...model.nodes.values()].some((node) => node.depth && node.children.length);
    if (els.relays.hidden) this._onlyRelays = false;
    els.tools.hidden = !model;
    els.stage.hidden = !model;
    els.message.hidden = Boolean(model) || !this._error;
    if (!els.message.hidden) els.message.replaceChildren(h("strong", {}, t.errorTitle), h("p", {}, this._error), h("button", { type: "button", class: "btn", onclick: () => this._load() }, t.retry));

    if (!model) { this._setStatus(this._error ? "" : t.loading); return; }
    const counts = { all: model.nodes.size - 1, good: 0, medium: 0, bad: 0, none: 0 };
    model.nodes.forEach((node) => { if (node !== model.root) counts[node.quality] += 1; });
    const parts = [counts.bad ? t.weak(counts.bad) : counts.none || counts.medium ? t.noWeak : t.allGood];
    if (counts.none) parts.push(t.unknownCount(counts.none));
    const time = this._loadedAt.toLocaleTimeString(this._hass?.locale?.language || document.documentElement.lang || undefined, { hour: "2-digit", minute: "2-digit" });
    this._setStatus(this._error || `${parts.join(" · ")} · ${t.loaded(time)}`, Boolean(this._error));

    if (this._filter !== "all" && !counts[this._filter]) this._filter = "all";
    els.chips.replaceChildren(...["all", ...QUALITIES].filter((key) => key === "all" || counts[key]).map((key) => h("button", {
      type: "button", class: "chip", "data-q": key === "all" ? null : key, "aria-pressed": this._filter === key ? "true" : "false",
      onclick: (event) => {
        this._filter = this._filter === key ? "all" : key;
        this._showAll();
        els.chips.querySelectorAll(".chip").forEach((chip) => chip.setAttribute("aria-pressed", String(chip === event.currentTarget ? this._filter === key : this._filter === "all" && !chip.dataset.q)));
        this._applyFocus();
      },
    }, key === "all" ? null : bars(key), t.filters[key], h("b", {}, String(counts[key])))));
  }

  _renderMap() {
    const model = this._model;
    const map = this._els?.map;
    if (!model || !map?.clientWidth) return;
    this._width = map.clientWidth;
    this._registry();
    const t = this._t;
    const layout = layoutModel(model, this._width, this._config.layout === "list", this._onlyRelays);
    this._layoutResult = layout;
    this._height = layout.height;
    map.style.height = `${layout.height}px`;
    map.classList.toggle("list", layout.mode === "list");
    map.classList.toggle("still", this._config.animation === "off");
    const first = !this._nodeEls.size;
    let order = 0;
    const seen = new Set();

    const ordered = [];
    const walk = (id) => { ordered.push(model.nodes.get(id)); visibleChildren(model, id, this._onlyRelays).forEach(walk); };
    walk(model.root.id);
    if (!this._onlyRelays) ordered.push(...model.unlinked);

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
      const relay = node.children.length > 0;
      el.className = `node ${isRoot ? "root" : relay ? "relay" : ""} ${el.classList.contains("enter") ? "enter" : ""}`;
      if (!isRoot) el.dataset.q = node.quality;
      el.style.width = `${position.w}px`;
      el.style.transform = `translate(${position.x}px,${position.y}px)`;
      const role = isRoot ? t.controller : relay ? t.relays(node.children.length) : null;
      const weak = this._onlyRelays && !isRoot ? node.children.filter((id) => model.nodes.get(id).quality === "bad").length : 0;
      const sub = isRoot ? role : weak ? `${t.count(node.children.length)} · ${t.weakShort(weak)}` : [node.room, relay && node.room ? t.count(node.children.length) : role].filter(Boolean).join(" · ") || this._qualityText(node);
      el.title = node.name;
      el.setAttribute("aria-label", [node.name, isRoot ? role : null, node.room, relay && !isRoot ? role : null, isRoot ? null : this._linkText(node), isRoot ? null : this._qualityText(node)].filter(Boolean).join(", "));
      el.replaceChildren(h("span", { class: "body" }, h("span", { class: "badge" }, icon(iconFor(node.name, node.device?.model, isRoot))), h("span", { class: "label" }, h("span", { class: "name" }, node.name), h("span", { class: "sub" }, sub)), isRoot ? null : bars(node.quality)));
      const old = this._previous?.nodes.get(node.id);
      if (old && (old.quality !== node.quality || old.parent !== node.parent)) el.classList.add("changed");

      if (node.depth) this._renderLink(node, linkPaths(layout.mode, position, layout.positions.get(node.parent)), delay);
      else { this._linkEls.get(node.id)?.group.remove(); this._linkEls.delete(node.id); }
    });
    this._previous = null;
    this._nodeEls.forEach((el, id) => { if (!seen.has(id)) { el.remove(); this._nodeEls.delete(id); this._linkEls.get(id)?.group.remove(); this._linkEls.delete(id); } });

    const { unlinked } = this._els;
    unlinked.hidden = layout.unlinkedTop === null;
    if (!unlinked.hidden) {
      unlinked.style.transform = `translateY(${layout.unlinkedTop}px)`;
      unlinked.replaceChildren(h("strong", {}, t.unlinkedTitle), h("p", {}, t.unlinkedHint));
    }
    this._renderSheet();
    this._applyFocus();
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
  _toggleRelays() {
    this._onlyRelays = !this._onlyRelays;
    this._els.relays.setAttribute("aria-pressed", String(this._onlyRelays));
    if (this._onlyRelays && this._selected && !this._model.nodes.get(this._selected).children.length) this._selected = null;
    this._renderMap();
  }

  _select(id, keepFocus = false) {
    if (id === this._selected) return;
    if (id && this._onlyRelays && !this._model.nodes.get(id).children.length) this._showAll();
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
    const matches = (node) => (this._filter === "all" || (node !== model.root && node.quality === this._filter)) && (!this._query || `${node.name} ${node.room || ""} ${node.id}`.toLowerCase().includes(this._query));
    let hits = 0;
    model.nodes.forEach((node) => {
      const hit = matches(node);
      if (hit) hits += 1;
      const active = path ? onPath.has(node.id) || below.has(node.id) : !filtering || hit;
      const el = this._nodeEls.get(node.id);
      el?.classList.toggle("off", !active);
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
      h("div", {}, h("h3", {}, node.name), h("p", {}, [isRoot ? t.controller : null, node.room, isRoot ? t.rootText(node.children.length) : this._linkText(node)].filter(Boolean).join(" · "))),
      h("button", { type: "button", class: "round", "aria-label": t.close, title: t.close, onclick: () => this._select(null, true) }, icon("close")))];

    if (node.depth) {
      const path = this._pathOf(node.id);
      const hops = path.slice(0, -1);
      parts.push(h("h4", {}, t.path), h("ol", { class: "route" }, ...path.map((step, index) => h("li", {}, pill(step, !index), index < path.length - 1 ? h("span", { class: "hop", "data-q": step.quality }, bars(step.quality), this._qualityText(step)) : null))));
      const rank = { bad: 0, medium: 1 };
      const weakest = hops.filter((step) => step.quality in rank).sort((a, b) => rank[a.quality] - rank[b.quality])[0];
      if (weakest && hops.length > 1) parts.push(h("p", { class: "weakest" }, t.weakest(weakest.name, model.nodes.get(weakest.parent).name)));
    }
    if (node.children.length) {
      parts.push(h("h4", {}, `${isRoot ? t.direct : t.carries} (${node.children.length})`), h("div", { class: "row" }, ...node.children.map((id) => {
        const child = model.nodes.get(id);
        const button = pill(child);
        button.prepend(bars(child.quality));
        button.setAttribute("aria-label", `${child.name}, ${this._qualityText(child)}`);
        return button;
      })));
    }
    if (node.device?.id) parts.push(h("button", { type: "button", class: "btn", onclick: () => {
      window.history.pushState(null, "", `/config/devices/device/${node.device.id}`);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    } }, t.open));
    sheet.replaceChildren(...parts);
    if (wasHidden) sheet.scrollTop = 0;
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

if (!customElements.get("zigbee-topology-card")) {
  customElements.define("zigbee-topology-card", ZigbeeTopologyCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "zigbee-topology-card",
    name: "Zigbee Topology Card",
    description: textFor(navigator.language) === TEXT.de ? "Zeigt, welches Bosch-Smart-Home-Gerät über welches funkt und wie gut das Signal ist" : "Shows which Bosch Smart Home device connects through which, and how good the signal is",
    preview: true,
    documentationURL: "https://github.com/M-Rapske/zigbee-topology-card",
  });
  console.info(`%c Zigbee Topology Card %c ${VERSION} `, "background:#0288d1;color:#fff;border-radius:4px 0 0 4px", "background:#37474f;color:#fff;border-radius:0 4px 4px 0");
}
