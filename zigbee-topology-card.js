/* Zigbee Topology Card - a dependency-free Home Assistant Lovelace card. */
const MDI = Object.freeze({
  homeAssistant: "M21.8 13H20v8h-7v-3.33l2.79-2.79l.71.12a2.1 2.1 0 1 0 0-4.2a2.1 2.1 0 0 0-2.1 2.1l.1.71l-1.5 1.52V9.65c.66-.36 1.1-1.05 1.1-1.85A2.1 2.1 0 0 0 12 5.7a2.1 2.1 0 0 0-2.1 2.1c0 .8.44 1.49 1.1 1.85v5.48l-1.5-1.52l.1-.71a2.1 2.1 0 0 0-2.1-2.1a2.1 2.1 0 0 0-2.1 2.1A2.1 2.1 0 0 0 7.5 15l.71-.12L11 17.67V21H4v-8H2.25c-.42 0-.83 0-.83-.21c.01-.22.43-.64.86-1.07L11 3c.33-.33.67-.67 1-.67s.67.34 1 .67l4 4V6h2v3l2.78 2.78c.4.4.81.81.82 1.02c0 .2-.4.2-.8.2M7.5 12a.9.9 0 0 1 .9.9a.9.9 0 0 1-.9.9a.9.9 0 0 1-.9-.9a.9.9 0 0 1 .9-.9m9 0c.5 0 .9.4.9.9s-.4.9-.9.9a.9.9 0 0 1-.9-.9a.9.9 0 0 1 .9-.9M12 6.9c.5 0 .9.4.9.9s-.4.9-.9.9a.9.9 0 0 1-.9-.9s-.9-.4-.9-.9s.4-.9.9-.9",
  powerPlug: "M16 7V3h-2v4h-4V3H8v4C7 7 6 8 6 9v5.5L9.5 18v3h5v-3l3.5-3.5V9c0-1-1-2-2-2",
  smokeDetector: "M12 18a6 6 0 0 0 6-6c0-3.32-2.69-6-6-6c-3.32 0-6 2.68-6 6a6 6 0 0 0 6 6m7-15a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5c0-1.11.89-2 2-2zM8 12a4 4 0 0 1 4-4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4",
  window: "M21 20V2H3v18H1v3h22v-3M19 4v7h-6V4M5 4h6v7H5m0 9v-7h6v7m2 0v-7h6v7Z",
  door: "M16 11h2v2h-2zm-4-8h7c1.11 0 2 .89 2 2v14h1v2H2v-2h8V5c0-1.11.89-2 2-2m0 2v14h7V5z",
  waterAlert: "M10 3.25S16 10 16 14c0 3.31-2.69 6-6 6s-6-2.69-6-6c0-4 6-10.75 6-10.75M20 7v6h-2V7zm-2 10h2v-2h-2z",
  lightbulb: "M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7M9 21a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9z",
  motionSensor: "M10 .2C9 .2 8.2 1 8.2 2S9 3.8 10 3.8S11.8 3 11.8 2S11 .2 10 .2m5.67.8A7.33 7.33 0 0 0 23 8.33V7a6 6 0 0 1-6-6zm2.66 0c0 2.58 2.09 4.67 4.67 4.67V4.33c-1.84 0-3.33-1.49-3.33-3.33zM21 1a2 2 0 0 0 2 2V1zM7.92 4.03c-.17 0-.34.03-.5.08L2 5.8V11h1.8V7.33l2.11-.66L2 22h1.8l2.87-8.11L9 17v5h1.8v-6.41l-2.49-4.54l.73-2.87L10.12 10H15V8.2h-3.62l-2-3.33c-.3-.5-.84-.84-1.46-.84",
  rollerShade: "M20 19V3H4v16H2v2h20v-2zM6 19v-6h5v1.8c-.4.3-.8.8-.8 1.4c0 1 .8 1.8 1.8 1.8s1.8-.8 1.8-1.8c0-.6-.3-1.1-.8-1.4V13h5v6z",
  remote: "M12 0C8.96 0 6.21 1.23 4.22 3.22l1.41 1.41A8.95 8.95 0 0 1 12 2c2.5 0 4.74 1 6.36 2.64l1.41-1.41C17.79 1.23 15.04 0 12 0M7.05 6.05l1.41 1.41a5.02 5.02 0 0 1 7.08 0l1.41-1.41A6.98 6.98 0 0 0 12 4c-1.93 0-3.68.78-4.95 2.05M12 15a2 2 0 0 1-2-2a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2m3-6H9a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1"
});

class ZigbeeTopologyCard extends HTMLElement {
  static getStubConfig() { return { source: "/local/bosch_shc/shc430a23_01KHS69W_zigbee_topology.json", refresh_seconds: 60 }; }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._model = null;
    this._selectedId = null;
    this._query = "";
    this._view = { x: 0, y: 0, width: 2200, height: 1800 };
    this._timer = null;
    this._drag = null;
  }

  setConfig(config) {
    if (!config?.source || typeof config.source !== "string") throw new Error("Bitte 'source' mit dem Pfad zur Zigbee-JSON angeben.");
    this._config = { title: "Zigbee-Topologie", refresh_seconds: 60, ...config };
    if (this.isConnected) { this._start(); this._load(); }
  }

  set hass(value) { this._hass = value; }

  connectedCallback() {
    if (!this._shellReady) this._renderShell();
    this._start();
    this._load();
  }

  disconnectedCallback() { window.clearInterval(this._timer); }
  getCardSize() { return 8; }

  _renderShell() {
    this._shellReady = true;
    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; --zt-ink:var(--primary-text-color,#eaf6f5); --zt-muted:var(--secondary-text-color,#9aacb0); --zt-card:var(--ha-card-background,rgba(16,35,42,.94)); --zt-line:color-mix(in srgb, var(--zt-ink) 17%, transparent); --zt-good:#4be5ca; --zt-medium:#ffc768; --zt-bad:#ff7475; font-family:var(--primary-font-family,system-ui,sans-serif); }
        ha-card { overflow:hidden; color:var(--zt-ink); background:var(--zt-card); }
        .header { display:flex; justify-content:space-between; gap:16px; align-items:center; padding:18px 20px 14px; }.header h2 { margin:0; font-size:20px; letter-spacing:-.02em; }.status { margin:4px 0 0; color:var(--zt-muted); font-size:12px; }.status.error { color:var(--zt-bad); }.status.good { color:var(--zt-good); }
        button, input { font:inherit; } button { cursor:pointer; color:var(--zt-ink); border:1px solid var(--zt-line); border-radius:8px; background:color-mix(in srgb,var(--zt-card) 88%,#fff); padding:8px 10px; font-size:12px; font-weight:700; }.actions { display:flex; gap:8px; align-items:center; }.actions input { width:165px; color:var(--zt-ink); background:color-mix(in srgb,var(--zt-card) 90%,#000); border:1px solid var(--zt-line); border-radius:8px; padding:8px 10px; outline:0; font-size:12px; }.actions input:focus { border-color:var(--zt-good); }
        .stats { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px; padding:0 20px 14px; }.stat { min-width:0; padding:10px 12px; border:1px solid var(--zt-line); border-radius:10px; background:color-mix(in srgb,var(--zt-card) 90%,#fff); }.stat span { display:block; color:var(--zt-muted); font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.06em; }.stat strong { display:block; margin-top:1px; font-size:23px; line-height:1.1; }.stat.alert { border-color:color-mix(in srgb,var(--zt-bad) 45%,transparent); background:color-mix(in srgb,var(--zt-bad) 10%,var(--zt-card)); }.stat.alert strong { color:var(--zt-bad); }.stat small { display:block; overflow:hidden; margin-top:4px; color:#ffb7b7; font-size:10px; white-space:nowrap; text-overflow:ellipsis; }
        .layout { display:grid; grid-template-columns:minmax(0,1fr) 270px; border-top:1px solid var(--zt-line); }.graph { position:relative; min-width:0; background:#071217; }.legend { position:absolute; z-index:2; top:12px; left:13px; display:flex; flex-wrap:wrap; gap:8px 12px; padding:7px 9px; border:1px solid rgba(191,225,224,.16); border-radius:9px; color:#a7c0c0; background:rgba(7,18,23,.73); backdrop-filter:blur(8px); font-size:10px; }.legend span { display:flex; align-items:center; gap:5px; }.line { width:15px; border-top:3px solid; border-radius:2px; }.line.good{border-color:var(--zt-good)}.line.medium{border-color:var(--zt-medium);border-top-style:dashed}.line.bad{border-color:var(--zt-bad);border-top-style:dashed}
        svg { display:block; width:100%; height:620px; touch-action:none; user-select:none; }.background { fill:#071217; }.grid { fill:rgba(148,192,191,.18); }.cluster { stroke-width:2; stroke-dasharray:7 9; }.cluster-label { font-size:17px; font-weight:750; text-anchor:middle; }.edge { fill:none; stroke-width:5; stroke-linecap:round; opacity:.83; }.edge.good{stroke:var(--zt-good)}.edge.medium{stroke:var(--zt-medium);stroke-dasharray:8 8}.edge.bad{stroke:var(--zt-bad);stroke-dasharray:5 9}.edge.dim{opacity:.08}.edge.focus{opacity:1;stroke-width:8}.node { cursor:pointer; }.halo { fill:rgba(75,229,202,.08); stroke:rgba(102,240,218,.35); stroke-width:2; }.core { fill:#12333a; stroke:#91f0e0; stroke-width:3; }.node.router .core { stroke-width:5; }.node.leaf .core { fill:#123039; stroke:#73bdb8; }.node.root .halo { fill:rgba(255,199,104,.12); stroke:rgba(255,199,104,.65); }.node.root .core { fill:#5c4725; stroke:#ffd17e; }.node-icon { fill:#effffd; pointer-events:none; }.node-label { fill:#d9edeb; font-size:19px; font-weight:700; text-anchor:middle; pointer-events:none; }.node-label .second { fill:#8aa4a8; font-size:14px; font-weight:500; }.node.selected .halo,.node:hover .halo { stroke:#fff; stroke-width:4; }.node.selected .core { fill:#1e5b60; stroke:#fff; }.node.dim { opacity:.13; }.node.match .halo { stroke:#fff; stroke-width:5; }
        .details { padding:18px; border-left:1px solid var(--zt-line); }.details h3 { margin:4px 0 7px; font-size:19px; line-height:1.08; overflow-wrap:anywhere; }.details .eyebrow { color:var(--zt-good); font-size:10px; font-weight:800; letter-spacing:.12em; }.details .id { color:var(--zt-muted); font:10px/1.45 ui-monospace,SFMono-Regular,Consolas,monospace; overflow-wrap:anywhere; }.details h4 { margin:17px 0 8px; padding-top:14px; border-top:1px solid var(--zt-line); color:var(--zt-muted); font-size:10px; letter-spacing:.08em; text-transform:uppercase; }.details ul { display:grid; gap:6px; list-style:none; margin:0; padding:0; }.details li button { width:100%; padding:7px; text-align:left; }.details li small { display:block; color:var(--zt-muted); margin-top:2px; font-size:10px; }.empty { padding-top:80px; color:var(--zt-muted); font-size:13px; }.empty strong { display:block; margin-bottom:7px; color:var(--zt-ink); }
        @media (max-width:760px), (max-height:650px) { ha-card { background:#071217; }.header,.stats,.details,.legend { display:none; }.layout { display:block; border:0; }.graph { min-height:66dvh; } svg { height:70dvh; min-height:510px; }.actions input { display:none; }.header { position:absolute; z-index:3; right:9px; top:9px; padding:0; }.header .title,.header .status { display:none; } }
      </style>
      <ha-card>
        <div class="header"><div class="title"><h2></h2><p class="status" role="status">Bereit.</p></div><div class="actions"><input type="search" placeholder="Gerät suchen …" aria-label="Gerät suchen"><button type="button" class="reset">Zentrieren</button></div></div>
        <div class="stats"><div class="stat"><span>Geräte</span><strong data-stat="nodes">–</strong></div><div class="stat"><span>Verbindungen</span><strong data-stat="edges">–</strong></div><div class="stat"><span>Cluster</span><strong data-stat="clusters">–</strong></div><div class="stat alert"><span>Schlechte Pfade</span><strong data-stat="bad">–</strong><small data-stat="bad-label">–</small></div></div>
        <div class="layout"><div class="graph"><div class="legend"><span><i class="line good"></i>gut</span><span><i class="line medium"></i>mittel</span><span><i class="line bad"></i>schlecht</span></div><svg viewBox="0 0 2200 1800" role="img" aria-label="Zigbee-Topologie"><defs><pattern id="zt-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1"/></pattern></defs><rect class="background" width="2200" height="1800"/><rect class="grid" width="2200" height="1800" fill="url(#zt-grid)"/><g class="content"></g></svg></div><aside class="details"><div class="empty"><strong>Ein Gerät auswählen</strong>Klicke auf einen Knoten für Verbindung und Nachbarn.</div></aside></div>
      </ha-card>`;
    this._els = { svg:this.shadowRoot.querySelector("svg"), content:this.shadowRoot.querySelector(".content"), title:this.shadowRoot.querySelector("h2"), status:this.shadowRoot.querySelector(".status"), search:this.shadowRoot.querySelector("input"), reset:this.shadowRoot.querySelector(".reset"), details:this.shadowRoot.querySelector(".details"), stats:Object.fromEntries([...this.shadowRoot.querySelectorAll("[data-stat]")].map((el) => [el.dataset.stat, el])) };
    this._els.search.addEventListener("input", () => { this._query = this._els.search.value.trim().toLocaleLowerCase("de-DE"); this._applyFocus(); });
    this._els.reset.addEventListener("click", () => this._resetView());
    this._setupPanZoom();
  }

  _start() {
    if (!this._config) return;
    window.clearInterval(this._timer);
    const seconds = Math.max(10, Number(this._config.refresh_seconds) || 60);
    this._timer = window.setInterval(() => this._load(), seconds * 1000);
  }
  _setStatus(message, state = "") { this._els.status.textContent = message; this._els.status.className = `status ${state}`; }
  _svg(tag, attrs = {}) { const el = document.createElementNS("http://www.w3.org/2000/svg", tag); Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, String(value))); return el; }
  _resetView() { this._view = { x:0, y:0, width:2200, height:1800 }; this._els.svg.setAttribute("viewBox", "0 0 2200 1800"); }
  _setView(view) { this._view = view; this._els.svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.width} ${view.height}`); }

  async _load() {
    if (!this._config || !this._els) return;
    this._setStatus("Topologie wird geladen …");
    try {
      const url = new URL(this._config.source, window.location.href);
      url.searchParams.set("_zt", Date.now());
      const response = await fetch(url, { cache:"no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      this._useData(await response.json());
      this._setStatus(`Aktualisiert · ${new Date().toLocaleTimeString([], { hour:"2-digit", minute:"2-digit" })}`, "good");
    } catch (error) { this._setStatus(`JSON konnte nicht geladen werden: ${error.message}`, "error"); }
  }

  _useData(data) {
    if (!Array.isArray(data?.nodes) || !Array.isArray(data?.edges)) throw new Error("Erwartet werden 'nodes' und 'edges'.");
    const nodes = new Map(data.nodes.filter((node) => typeof node?.id === "string").map((node) => [node.id, { ...node, name:node.name || node.id, children:[], parent:null, depth:null, branch:null }]));
    if (!nodes.size) throw new Error("Die Datei enthält keine Geräte.");
    const edges = data.edges.filter((edge) => nodes.has(edge?.from) && nodes.has(edge?.to)).map((edge) => ({ ...edge, quality:["good","medium","bad"].includes(edge.quality) ? edge.quality : "medium" }));
    const fromIds = new Set(edges.map((edge) => edge.from));
    const root = nodes.get("controller") || [...nodes.values()].find((node) => !fromIds.has(node.id)) || nodes.values().next().value;
    const edgeByChild = new Map();
    edges.forEach((edge) => { if (!edgeByChild.has(edge.from)) edgeByChild.set(edge.from, edge); });
    nodes.forEach((node) => { const edge = edgeByChild.get(node.id); if (edge && node.id !== root.id) { node.parent = edge.to; nodes.get(edge.to).children.push(node.id); } });
    const visit = (id, depth, branch, seen = new Set()) => { if (seen.has(id)) return; seen.add(id); const node = nodes.get(id); node.depth = depth; node.branch = branch; node.children.forEach((childId) => visit(childId, depth + 1, branch || childId, new Set(seen))); };
    visit(root.id, 0, null);
    nodes.forEach((node) => { if (node.depth === null) { node.depth = 1; node.branch = node.id; } });
    const clusters = root.children.length ? root.children : [...nodes.values()].filter((node) => node.id !== root.id && !node.parent).map((node) => node.id);
    this._model = { nodes, edges, root, edgeByChild, clusters, positions:new Map(), sectors:new Map() };
    this._selectedId = root.id;
    this._els.title.textContent = this._config.title;
    this._render(); this._resetView();
    const bad = edges.filter((edge) => edge.quality === "bad");
    this._els.stats.nodes.textContent = nodes.size; this._els.stats.edges.textContent = edges.length; this._els.stats.clusters.textContent = clusters.length; this._els.stats.bad.textContent = bad.length;
    this._els.stats["bad-label"].textContent = bad.length ? `${nodes.get(bad[0].from)?.name || bad[0].from} → ${nodes.get(bad[0].to)?.name || bad[0].to}` : "Keine schlechten Verbindungen";
  }

  _leafCount(node, seen = new Set()) { if (seen.has(node.id)) return 1; seen.add(node.id); return node.children.length ? node.children.reduce((sum, id) => sum + this._leafCount(this._model.nodes.get(id), new Set(seen)), 0) : 1; }
  _layout() {
    const graph = this._model; const { nodes, root } = graph; const width = 2200; const height = 1800; const center = { x:width/2, y:height/2 };
    const maxDepth = Math.max(...[...nodes.values()].map((node) => node.depth || 0)); const rootRadius = maxDepth > 3 ? 325 : 380; const step = maxDepth > 3 ? 190 : 225;
    const weights = graph.clusters.map((id) => Math.sqrt(this._leafCount(nodes.get(id)))); const total = weights.reduce((sum, value) => sum + value, 0) || 1; let start = -Math.PI/2;
    graph.positions.clear(); graph.sectors.clear(); graph.positions.set(root.id, { ...center, angle:-Math.PI/2, branch:root.id });
    const place = (id, depth, a, b, branch) => { const angle = (a+b)/2; const radius = rootRadius + (depth-1)*step; graph.positions.set(id, { x:center.x + Math.cos(angle)*radius, y:center.y + Math.sin(angle)*radius, angle, branch }); const children = nodes.get(id).children; if (!children.length) return; const childTotal = children.reduce((sum, childId) => sum + this._leafCount(nodes.get(childId)), 0); let childStart = a; children.forEach((childId) => { const span = (b-a)*this._leafCount(nodes.get(childId))/childTotal; const padding = Math.min(.035, span*.12); place(childId, depth+1, childStart+padding, childStart+span-padding, branch); childStart += span; }); };
    graph.clusters.forEach((id, index) => { const span = Math.PI*2*weights[index]/total; const padding = Math.min(.085, span*.1); const gap = Math.min(.026, span*.06); graph.sectors.set(id, { start:start+gap, end:start+span-gap, inner:150, outer:rootRadius + Math.max(1,maxDepth-1)*step + 110 }); place(id, 1, start+padding, start+span-padding, id); start += span; });
  }
  _icon(name, root) { if (root) return "homeAssistant"; const v = name.toLocaleLowerCase("de-DE"); if (v.includes("rauch") || v.includes("twinguard")) return "smokeDetector"; if (v.includes("fenster")) return "window"; if (v.includes("tür")) return "door"; if (v.includes("wasser")) return "waterAlert"; if (v.includes("rollladen") || v.includes("jalousie")) return "rollerShade"; if (v.includes("licht") || v.includes("lampe")) return "lightbulb"; if (v.includes("stecker") || v.includes("steckdose")) return "powerPlug"; if (v.includes("bewegung")) return "motionSensor"; return "remote"; }
  _radius(node) { return node.id === this._model.root.id ? 52 : node.children.length ? 43 : 33; }
  _lines(name) { if (name.length <= 21) return [name]; const words = name.split(/\s+/); let first="", second=""; words.forEach((word) => { if (!first || `${first} ${word}`.trim().length <= 18) first = `${first} ${word}`.trim(); else second = `${second} ${word}`.trim(); }); return [first, second]; }

  _render() {
    this._layout(); this._els.content.replaceChildren(); const graph = this._model; const layers = [this._svg("g"), this._svg("g"), this._svg("g")];
    graph.clusters.forEach((id, index) => { const sector = graph.sectors.get(id); if (!sector) return; const point = (radius, angle) => ({ x:1100 + Math.cos(angle)*radius, y:900 + Math.sin(angle)*radius }); const a=point(sector.inner,sector.start), b=point(sector.inner,sector.end), c=point(sector.outer,sector.end), d=point(sector.outer,sector.start); const large = sector.end-sector.start > Math.PI ? 1 : 0; const color=["#4be5ca","#7bd6ff","#c0a4ff","#ffb871","#ee9ee5","#a4dc78"][index%6]; const path=this._svg("path", { class:"cluster", d:`M ${a.x} ${a.y} A ${sector.inner} ${sector.inner} 0 ${large} 1 ${b.x} ${b.y} L ${c.x} ${c.y} A ${sector.outer} ${sector.outer} 0 ${large} 0 ${d.x} ${d.y} Z`, stroke:color, fill:`${color}12` }); layers[0].append(path); const label=point(sector.inner+65,(sector.start+sector.end)/2); const text=this._svg("text",{class:"cluster-label",x:label.x,y:label.y,fill:color}); text.textContent=`${[...nodesFor(graph,id)].length} Geräte`; layers[0].append(text); });
    graph.edges.forEach((edge) => { const from=graph.positions.get(edge.from), to=graph.positions.get(edge.to); if (!from || !to) return; const line=this._svg("path",{class:`edge ${edge.quality}`,d:`M ${from.x} ${from.y} L ${to.x} ${to.y}`,"data-from":edge.from,"data-to":edge.to}); const title=this._svg("title"); title.textContent=`${graph.nodes.get(edge.from).name} → ${graph.nodes.get(edge.to).name}: ${edge.quality}`; line.append(title); layers[1].append(line); });
    graph.nodes.forEach((node) => { const pos=graph.positions.get(node.id); if (!pos) return; const root=node.id===graph.root.id, router=node.children.length>0, radius=this._radius(node); const group=this._svg("g",{class:`node ${root?"root":router?"router":"leaf"}`,transform:`translate(${pos.x} ${pos.y})`,tabindex:"0",role:"button","aria-label":`${node.name} auswählen`,"data-id":node.id}); group.append(this._svg("circle",{class:"halo",r:radius+9}),this._svg("circle",{class:"core",r:radius})); const size=root?56:router?45:36, icon=this._svg("path",{class:"node-icon",d:MDI[this._icon(node.name,root)],transform:`translate(${-size/2} ${-size/2}) scale(${size/24})`}); group.append(icon); const label=this._svg("text",{class:"node-label",y:radius+22}); this._lines(node.name).forEach((line,index)=>{const part=this._svg("tspan",{x:0,dy:index?16:0,class:index?"second":""});part.textContent=line;label.append(part);}); group.append(label); group.addEventListener("click",()=>this._select(node.id)); group.addEventListener("keydown",(event)=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();this._select(node.id);}}); layers[2].append(group); });
    this._els.content.append(...layers); this._renderDetails(); this._applyFocus();
  }
  _neighbours(id) { return this._model.edges.filter((edge) => edge.from===id || edge.to===id).map((edge) => ({ id:edge.from===id ? edge.to : edge.from, quality:edge.quality, direction:edge.from===id ? "Verbindung zu" : "Erreicht" })); }
  _select(id) { this._selectedId=id; this._renderDetails(); this._applyFocus(); }
  _renderDetails() { const node=this._model?.nodes.get(this._selectedId); if (!node) return; const neighbours=this._neighbours(node.id); this._els.details.replaceChildren(); const make=(tag,text,cls="")=>{const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;return el;}; this._els.details.append(make("div",node.id===this._model.root.id?"CONTROLLER":node.children.length?`ROUTER · ${node.children.length} UNTERGERÄTE`:"ENDGERÄT","eyebrow"),make("h3",node.name),make("p",node.id,"id"),make("h4",`Direkte Nachbarn (${neighbours.length})`)); const list=document.createElement("ul"); if(!neighbours.length) list.append(make("li","Keine gemeldeten Verbindungen")); neighbours.forEach((item)=>{const li=document.createElement("li"),button=document.createElement("button"),small=document.createElement("small");button.textContent=this._model.nodes.get(item.id)?.name||item.id;small.textContent=`${item.direction} · ${item.quality}`;button.append(small);button.addEventListener("click",()=>this._select(item.id));li.append(button);list.append(li);});this._els.details.append(list); }
  _applyFocus() { if(!this._model)return;const connected=this._selectedId?new Set([this._selectedId,...this._neighbours(this._selectedId).map((item)=>item.id)]):null;const query=this._query;this._els.content.querySelectorAll(".node").forEach((el)=>{const node=this._model.nodes.get(el.dataset.id),match=!query||node.name.toLocaleLowerCase("de-DE").includes(query)||node.id.toLocaleLowerCase("de-DE").includes(query);el.classList.toggle("selected",el.dataset.id===this._selectedId);el.classList.toggle("match",Boolean(query&&match));el.classList.toggle("dim",Boolean((query&&!match)||(connected&&!connected.has(el.dataset.id))));});this._els.content.querySelectorAll(".edge").forEach((el)=>{const relevant=!this._selectedId||el.dataset.from===this._selectedId||el.dataset.to===this._selectedId;const match=!query||[el.dataset.from,el.dataset.to].some((id)=>{const node=this._model.nodes.get(id);return node.name.toLocaleLowerCase("de-DE").includes(query)||id.toLocaleLowerCase("de-DE").includes(query);});el.classList.toggle("focus",Boolean(this._selectedId&&relevant));el.classList.toggle("dim",Boolean((this._selectedId&&!relevant)||(query&&!match)));}); }
  _setupPanZoom() { const svg=this._els.svg;svg.addEventListener("wheel",(event)=>{event.preventDefault();const scale=event.deltaY>0?1.13:.88,width=Math.max(2200/2.8,Math.min(2200/.45,this._view.width*scale)),height=width*(this._view.height/this._view.width),rect=svg.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width,y=(event.clientY-rect.top)/rect.height;this._setView({x:this._view.x+(this._view.width-width)*x,y:this._view.y+(this._view.height-height)*y,width,height});},{passive:false});svg.addEventListener("pointerdown",(event)=>{if(event.target.closest(".node"))return;this._drag={x:event.clientX,y:event.clientY,view:{...this._view}};svg.setPointerCapture(event.pointerId);});svg.addEventListener("pointermove",(event)=>{if(!this._drag)return;const rect=svg.getBoundingClientRect();this._setView({...this._drag.view,x:this._drag.view.x-(event.clientX-this._drag.x)/rect.width*this._drag.view.width,y:this._drag.view.y-(event.clientY-this._drag.y)/rect.height*this._drag.view.height});});svg.addEventListener("pointerup",()=>{this._drag=null;}); }
}

function* nodesFor(graph, branch) { for (const node of graph.nodes.values()) if (node.branch===branch) yield node; }
customElements.define("zigbee-topology-card", ZigbeeTopologyCard);
window.customCards = window.customCards || [];
window.customCards.push({ type:"zigbee-topology-card", name:"Zigbee Topology Card", description:"Interaktive Zigbee-Topologie aus einer JSON-Datei", preview:true });
