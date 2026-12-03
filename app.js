(() => {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const VIEW = { width: 2400, height: 2000, minZoom: 0.45, maxZoom: 2.8 };
  const COLORS = ["#4be5ca", "#7bd6ff", "#c0a4ff", "#ffb871", "#ee9ee5", "#a4dc78", "#f4d56c", "#78d5be"];
  const DEFAULT_SOURCE = "./zigbee_topology.json";
  const MDI_PATHS = Object.freeze({
    homeAssistant: "M21.8 13H20v8h-7v-3.33l2.79-2.79l.71.12a2.1 2.1 0 1 0 0-4.2a2.1 2.1 0 0 0-2.1 2.1l.1.71l-1.5 1.52V9.65c.66-.36 1.1-1.05 1.1-1.85A2.1 2.1 0 0 0 12 5.7a2.1 2.1 0 0 0-2.1 2.1c0 .8.44 1.49 1.1 1.85v5.48l-1.5-1.52l.1-.71a2.1 2.1 0 0 0-2.1-2.1a2.1 2.1 0 0 0-2.1 2.1A2.1 2.1 0 0 0 7.5 15l.71-.12L11 17.67V21H4v-8H2.25c-.42 0-.83 0-.83-.21c.01-.22.43-.64.86-1.07L11 3c.33-.33.67-.67 1-.67s.67.34 1 .67l4 4V6h2v3l2.78 2.78c.4.4.81.81.82 1.02c0 .2-.4.2-.8.2M7.5 12a.9.9 0 0 1 .9.9a.9.9 0 0 1-.9.9a.9.9 0 0 1-.9-.9a.9.9 0 0 1 .9-.9m9 0c.5 0 .9.4.9.9s-.4.9-.9.9a.9.9 0 0 1-.9-.9a.9.9 0 0 1 .9-.9M12 6.9c.5 0 .9.4.9.9s-.4.9-.9.9s-.9-.4-.9-.9s.4-.9.9-.9",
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
  const els = {
    svg: document.querySelector("#topology"),
    graph: document.querySelector("#graph-content"),
    empty: document.querySelector("#empty-state"),
    sourceForm: document.querySelector("#source-form"),
    sourceUrl: document.querySelector("#source-url"),
    fileInput: document.querySelector("#file-input"),
    sourceStatus: document.querySelector("#source-status"),
    search: document.querySelector("#search-input"),
    reset: document.querySelector("#reset-view"),
    details: document.querySelector("#device-details"),
    stats: {
      nodes: document.querySelector("#stat-nodes"), edges: document.querySelector("#stat-edges"),
      clusters: document.querySelector("#stat-clusters"), alerts: document.querySelector("#stat-alerts"),
      alertsDetail: document.querySelector("#stat-alerts-detail")
    }
  };
  let model = null;
  let selectedId = null;
  let searchQuery = "";
  let currentView = { x: 0, y: 0, width: VIEW.width, height: VIEW.height };
  let drag = null;

  const svg = (tag, attrs = {}) => {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, String(value)));
    return el;
  };
  const escapeHtml = (text) => String(text).replace(/[&<>'"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[c]);
  const setStatus = (message, type = "") => { els.sourceStatus.textContent = message; els.sourceStatus.className = `source-status ${type}`; };
  const setView = (view) => {
    currentView = view;
    els.svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.width} ${view.height}`);
  };
  const resetView = () => setView({ x: 0, y: 0, width: VIEW.width, height: VIEW.height });
  const qualityLabel = (quality) => ({ good: "gut", medium: "mittel", bad: "schlecht" }[quality] || quality || "unbekannt");

  function validate(data) {
    if (!data || !Array.isArray(data.nodes) || !Array.isArray(data.edges)) throw new Error("Erwartet werden die Felder ‚nodes‘ und ‚edges‘ als Listen.");
    if (!data.nodes.length) throw new Error("Die Datei enthält keine Geräte.");
    const ids = new Set();
    data.nodes.forEach((node, index) => {
      if (!node || typeof node.id !== "string" || !node.id.trim()) throw new Error(`Gerät ${index + 1} besitzt keine gültige ID.`);
      if (ids.has(node.id)) throw new Error(`Die ID „${node.id}“ ist doppelt vorhanden.`);
      ids.add(node.id);
    });
    return data;
  }

  function buildModel(raw) {
    const data = validate(raw);
    const nodes = new Map(data.nodes.map((node) => [node.id, { ...node, name: node.name || node.id, children: [], parent: null, depth: null, branch: null }]));
    const edges = data.edges.filter((edge) => nodes.has(edge.from) && nodes.has(edge.to)).map((edge) => ({ ...edge, quality: ["good", "medium", "bad"].includes(edge.quality) ? edge.quality : "medium" }));
    const fromIds = new Set(edges.map((edge) => edge.from));
    const root = nodes.get("controller") || [...nodes.values()].find((node) => !fromIds.has(node.id)) || [...nodes.values()][0];
    const edgeByChild = new Map();
    edges.forEach((edge) => { if (!edgeByChild.has(edge.from)) edgeByChild.set(edge.from, edge); });
    nodes.forEach((node) => {
      const parentEdge = edgeByChild.get(node.id);
      if (parentEdge && node.id !== root.id) {
        node.parent = parentEdge.to;
        nodes.get(parentEdge.to)?.children.push(node.id);
      }
    });
    const setDepth = (id, depth, branch, visited = new Set()) => {
      if (visited.has(id)) return;
      visited.add(id);
      const node = nodes.get(id); if (!node) return;
      node.depth = depth; node.branch = branch;
      node.children.forEach((childId) => setDepth(childId, depth + 1, branch || childId, visited));
    };
    setDepth(root.id, 0, null);
    let extraDepth = 1;
    nodes.forEach((node) => { if (node.depth === null) { node.depth = extraDepth++; node.branch = node.id; } });
    const clusters = root.children.length ? root.children : [...nodes.values()].filter((node) => node.id !== root.id && !node.parent).map((node) => node.id);
    return { nodes, edges, root, clusters, positions: new Map(), sectors: new Map(), edgeByChild };
  }

  function leafCount(node, nodes, visited = new Set()) {
    if (visited.has(node.id)) return 1;
    visited.add(node.id);
    return node.children.length ? node.children.reduce((total, childId) => total + leafCount(nodes.get(childId), nodes, new Set(visited)), 0) : 1;
  }

  function layoutGraph(graph) {
    const { root, nodes } = graph;
    const maxDepth = Math.max(...[...nodes.values()].map((node) => node.depth || 0));
    const rootPosition = { x: VIEW.width / 2, y: VIEW.height / 2, angle: -Math.PI / 2, branch: root.id };
    const branchRadius = maxDepth > 3 ? 365 : 420;
    const depthStep = maxDepth > 3 ? 210 : 255;
    const clusters = graph.clusters.length ? graph.clusters : root.children;
    const sectorWeights = clusters.map((id) => Math.sqrt(leafCount(nodes.get(id), nodes)));
    const totalWeight = sectorWeights.reduce((total, weight) => total + weight, 0) || 1;
    let sectorStart = -Math.PI / 2;
    graph.positions.clear();
    graph.sectors.clear();
    graph.positions.set(root.id, rootPosition);

    const placeSubtree = (id, depth, start, end, branch) => {
      const angle = (start + end) / 2;
      const radius = branchRadius + (depth - 1) * depthStep;
      graph.positions.set(id, { x: rootPosition.x + Math.cos(angle) * radius, y: rootPosition.y + Math.sin(angle) * radius, angle, branch });
      const children = nodes.get(id).children;
      if (!children.length) return;
      const childWeight = children.reduce((total, childId) => total + leafCount(nodes.get(childId), nodes), 0);
      let childStart = start;
      children.forEach((childId) => {
        const childSpan = (end - start) * leafCount(nodes.get(childId), nodes) / childWeight;
        const childPadding = Math.min(.035, childSpan * .12);
        placeSubtree(childId, depth + 1, childStart + childPadding, childStart + childSpan - childPadding, branch);
        childStart += childSpan;
      });
    };

    clusters.forEach((clusterId, index) => {
      const sectorSpan = Math.PI * 2 * sectorWeights[index] / totalWeight;
      const padding = Math.min(.085, sectorSpan * .1);
      const visualGap = Math.min(.026, sectorSpan * .06);
      graph.sectors.set(clusterId, { start: sectorStart + visualGap, end: sectorStart + sectorSpan - visualGap, innerRadius: 160, outerRadius: branchRadius + Math.max(1, maxDepth - 1) * depthStep + 125 });
      placeSubtree(clusterId, 1, sectorStart + padding, sectorStart + sectorSpan - padding, clusterId);
      sectorStart += sectorSpan;
    });
    const disconnected = [...nodes.values()].filter((node) => !graph.positions.has(node.id));
    disconnected.forEach((node, index) => {
      const angle = (index / Math.max(1, disconnected.length)) * Math.PI * 2;
      graph.positions.set(node.id, { x: VIEW.width / 2 + Math.cos(angle) * 500, y: VIEW.height / 2 + Math.sin(angle) * 500, angle, branch: node.id });
    });
  }

  function hull(points) {
    if (points.length <= 1) return points;
    const sorted = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
    const cross = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    const lower = [];
    sorted.forEach((point) => { while (lower.length >= 2 && cross(lower.at(-2), lower.at(-1), point) <= 0) lower.pop(); lower.push(point); });
    const upper = [];
    [...sorted].reverse().forEach((point) => { while (upper.length >= 2 && cross(upper.at(-2), upper.at(-1), point) <= 0) upper.pop(); upper.push(point); });
    return lower.slice(0, -1).concat(upper.slice(0, -1));
  }

  function nodeRadius(node) { return node.id === model.root.id ? 56 : node.children.length ? 47 : 36; }
  function getIcon(name, isRoot) {
    if (isRoot) return "homeAssistant";
    const value = name.toLocaleLowerCase("de-DE");
    if (value.includes("rauch") || value.includes("twinguard")) return "smokeDetector";
    if (value.includes("fenster")) return "window";
    if (value.includes("tür")) return "door";
    if (value.includes("wasser")) return "waterAlert";
    if (value.includes("rollladen") || value.includes("jalousie")) return "rollerShade";
    if (value.includes("licht") || value.includes("lampe")) return "lightbulb";
    if (value.includes("stecker") || value.includes("steckdose")) return "powerPlug";
    if (value.includes("bewegung")) return "motionSensor";
    return "remote";
  }
  function labelLines(text) {
    const words = String(text).split(/\s+/);
    if (text.length <= 20) return [text];
    let first = ""; let second = "";
    words.forEach((word) => { if (`${first} ${word}`.trim().length <= 18 || !first) first = `${first} ${word}`.trim(); else second = `${second} ${word}`.trim(); });
    return [first, second || ""];
  }

  function renderClusters(graph, container) {
    graph.clusters.forEach((clusterId, index) => {
      const members = [...graph.nodes.values()].filter((node) => node.branch === clusterId);
      const sector = graph.sectors.get(clusterId);
      if (!sector) return;
      const point = (radius, angle) => ({ x: VIEW.width / 2 + Math.cos(angle) * radius, y: VIEW.height / 2 + Math.sin(angle) * radius });
      const innerStart = point(sector.innerRadius, sector.start); const innerEnd = point(sector.innerRadius, sector.end);
      const outerStart = point(sector.outerRadius, sector.start); const outerEnd = point(sector.outerRadius, sector.end);
      const arcFlag = sector.end - sector.start > Math.PI ? 1 : 0;
      const d = `M ${innerStart.x} ${innerStart.y} A ${sector.innerRadius} ${sector.innerRadius} 0 ${arcFlag} 1 ${innerEnd.x} ${innerEnd.y} L ${outerEnd.x} ${outerEnd.y} A ${sector.outerRadius} ${sector.outerRadius} 0 ${arcFlag} 0 ${outerStart.x} ${outerStart.y} Z`;
      const path = svg("path", { class: "cluster", d, stroke: COLORS[index % COLORS.length] });
      path.style.fill = `${COLORS[index % COLORS.length]}0d`;
      container.append(path);
      const titleAngle = (sector.start + sector.end) / 2;
      const titlePosition = point(sector.innerRadius + 70, titleAngle);
      const title = svg("text", { class: "cluster-label", x: titlePosition.x, y: titlePosition.y, fill: COLORS[index % COLORS.length], "text-anchor": "middle" });
      title.textContent = `${members.length} Geräte`;
      container.append(title);
    });
  }

  function renderGraph() {
    els.graph.replaceChildren();
    if (!model) return;
    layoutGraph(model);
    const clusterLayer = svg("g", { class: "clusters" });
    const edgeLayer = svg("g", { class: "edges" });
    const nodeLayer = svg("g", { class: "nodes" });
    renderClusters(model, clusterLayer);
    model.edges.forEach((edge) => {
      const from = model.positions.get(edge.from); const to = model.positions.get(edge.to); if (!from || !to) return;
      const line = svg("path", { class: `edge ${edge.quality}`, "data-from": edge.from, "data-to": edge.to, d: `M ${from.x} ${from.y} L ${to.x} ${to.y}` });
      const title = svg("title"); title.textContent = `${model.nodes.get(edge.from).name} → ${model.nodes.get(edge.to).name}: ${qualityLabel(edge.quality)}`; line.append(title); edgeLayer.append(line);
    });
    model.nodes.forEach((node) => {
      const pos = model.positions.get(node.id); const root = node.id === model.root.id; const router = node.children.length > 0;
      const radius = nodeRadius(node); const group = svg("g", { class: `node ${root ? "root" : router ? "router" : "leaf"}`, transform: `translate(${pos.x} ${pos.y})`, tabindex: "0", role: "button", "aria-label": `${node.name} auswählen`, "data-id": node.id });
      group.append(svg("circle", { class: "node-halo", r: radius + 9 }));
      group.append(svg("circle", { class: "node-core", r: radius }));
      const iconName = getIcon(node.name, root);
      const iconSize = root ? 60 : router ? 49 : 39;
      const icon = svg("path", { class: "node-icon", d: MDI_PATHS[iconName], transform: `translate(${-iconSize / 2} ${-iconSize / 2}) scale(${iconSize / 24})` });
      group.append(icon);
      const label = svg("text", { class: "node-label", y: radius + 23 });
      labelLines(node.name).forEach((line, index) => { const span = svg("tspan", { x: 0, dy: index ? 17 : 0, class: index ? "secondary" : "" }); span.textContent = line; label.append(span); });
      group.append(label);
      group.addEventListener("click", () => selectNode(node.id));
      group.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); selectNode(node.id); } });
      nodeLayer.append(group);
    });
    els.graph.append(clusterLayer, edgeLayer, nodeLayer);
    applyFocus();
  }

  function neighbours(nodeId) {
    const outgoing = model.edges.filter((edge) => edge.from === nodeId).map((edge) => ({ id: edge.to, direction: "Verbindung zu", quality: edge.quality }));
    const incoming = model.edges.filter((edge) => edge.to === nodeId).map((edge) => ({ id: edge.from, direction: "Erreicht", quality: edge.quality }));
    return [...outgoing, ...incoming];
  }
  function deviceType(node) {
    if (node.id === model.root.id) return "Controller";
    return node.children.length ? `Router · ${node.children.length} Untergerät${node.children.length === 1 ? "" : "e"}` : "Endgerät";
  }
  function selectNode(id) { selectedId = id; renderDetails(); applyFocus(); }
  function renderDetails() {
    const node = model?.nodes.get(selectedId); if (!node) return;
    const related = neighbours(node.id);
    const childCount = node.children.length;
    const mainLink = model.edgeByChild.get(node.id);
    const linkHtml = mainLink ? `<div class="detail-section"><h3>Signal zum übergeordneten Gerät</h3><div class="detail-badge quality-${mainLink.quality}">${qualityLabel(mainLink.quality)}</div></div>` : "";
    const list = related.length ? related.map((item) => `<li><button type="button" data-select="${escapeHtml(item.id)}">${escapeHtml(model.nodes.get(item.id)?.name || item.id)}<small>${item.direction} · Signal ${qualityLabel(item.quality)}</small></button></li>`).join("") : "<li>Keine gemeldeten Verbindungen</li>";
    els.details.innerHTML = `<p class="eyebrow">${escapeHtml(deviceType(node))}</p><h2 class="detail-name">${escapeHtml(node.name)}</h2><p class="detail-id">${escapeHtml(node.id)}</p><span class="detail-badge">${childCount ? `${childCount} weiterleitende Verbindung${childCount === 1 ? "" : "en"}` : "Endpunkt"}</span>${linkHtml}<div class="detail-section"><h3>Direkte Nachbarn (${related.length})</h3><ul class="detail-list">${list}</ul></div>`;
    els.details.querySelectorAll("[data-select]").forEach((button) => button.addEventListener("click", () => selectNode(button.dataset.select)));
  }
  function applyFocus() {
    if (!model) return;
    const query = searchQuery.trim().toLocaleLowerCase("de-DE");
    const connected = selectedId ? new Set([selectedId, ...neighbours(selectedId).map((item) => item.id)]) : null;
    els.graph.querySelectorAll(".node").forEach((el) => {
      const node = model.nodes.get(el.dataset.id); const isMatch = !query || node.name.toLocaleLowerCase("de-DE").includes(query) || node.id.toLocaleLowerCase("de-DE").includes(query);
      el.classList.toggle("selected", el.dataset.id === selectedId); el.classList.toggle("search-match", Boolean(query && isMatch));
      el.classList.toggle("dimmed", Boolean((query && !isMatch) || (connected && !connected.has(el.dataset.id))));
    });
    els.graph.querySelectorAll(".edge").forEach((el) => {
      const related = !selectedId || el.dataset.from === selectedId || el.dataset.to === selectedId;
      const match = !query || [el.dataset.from, el.dataset.to].some((id) => { const node = model.nodes.get(id); return node.name.toLocaleLowerCase("de-DE").includes(query) || id.toLocaleLowerCase("de-DE").includes(query); });
      el.classList.toggle("focused", Boolean(selectedId && related)); el.classList.toggle("dimmed", Boolean((selectedId && !related) || (query && !match)));
    });
  }

  async function loadFromUrl(url) {
    setStatus("Topologie wird geladen …");
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      useData(await response.json(), url);
    } catch (error) {
      els.empty.classList.remove("is-hidden");
      els.empty.innerHTML = "<strong>Topologie konnte nicht geladen werden</strong><span>Wähle die JSON-Datei oben direkt aus oder prüfe den Pfad.</span>";
      setStatus(`Laden fehlgeschlagen: ${error.message}`, "error");
    }
  }
  function useData(data, sourceLabel) {
    try {
      model = buildModel(data); selectedId = model.root.id; searchQuery = ""; els.search.value = "";
      renderGraph(); renderDetails(); resetView();
      const badPaths = model.edges.filter((edge) => edge.quality === "bad");
      els.stats.nodes.textContent = model.nodes.size; els.stats.edges.textContent = model.edges.length; els.stats.clusters.textContent = model.clusters.length; els.stats.alerts.textContent = badPaths.length;
      els.stats.alertsDetail.replaceChildren();
      if (badPaths.length) {
        badPaths.forEach((edge) => {
          const item = document.createElement("li");
          const from = model.nodes.get(edge.from)?.name || edge.from;
          const to = model.nodes.get(edge.to)?.name || edge.to;
          item.textContent = `${from} → ${to}`;
          els.stats.alertsDetail.append(item);
        });
      } else {
        const item = document.createElement("li");
        item.className = "no-bad-path";
        item.textContent = "Keine schlechten Verbindungen";
        els.stats.alertsDetail.append(item);
      }
      els.empty.classList.add("is-hidden"); setStatus(`Geladen: ${sourceLabel}`, "success");
    } catch (error) {
      setStatus(`Ungültige Datei: ${error.message}`, "error");
    }
  }

  els.sourceForm.addEventListener("submit", (event) => { event.preventDefault(); const url = els.sourceUrl.value.trim(); if (url) loadFromUrl(url); });
  els.fileInput.addEventListener("change", async () => {
    const [file] = els.fileInput.files; if (!file) return;
    try { useData(JSON.parse(await file.text()), file.name); } catch (error) { setStatus(`Ungültige Datei: ${error.message}`, "error"); }
  });
  els.search.addEventListener("input", () => { searchQuery = els.search.value; applyFocus(); });
  els.reset.addEventListener("click", resetView);
  els.svg.addEventListener("wheel", (event) => {
    event.preventDefault(); const scale = event.deltaY > 0 ? 1.13 : .88; const width = Math.max(VIEW.width / VIEW.maxZoom, Math.min(VIEW.width / VIEW.minZoom, currentView.width * scale)); const height = width * (currentView.height / currentView.width); const bounds = els.svg.getBoundingClientRect(); const px = (event.clientX - bounds.left) / bounds.width; const py = (event.clientY - bounds.top) / bounds.height; setView({ x: currentView.x + (currentView.width - width) * px, y: currentView.y + (currentView.height - height) * py, width, height });
  }, { passive: false });
  els.svg.addEventListener("pointerdown", (event) => { if (event.target.closest(".node")) return; drag = { x: event.clientX, y: event.clientY, view: { ...currentView } }; els.svg.setPointerCapture(event.pointerId); });
  els.svg.addEventListener("pointermove", (event) => { if (!drag) return; const bounds = els.svg.getBoundingClientRect(); setView({ ...drag.view, x: drag.view.x - (event.clientX - drag.x) / bounds.width * drag.view.width, y: drag.view.y - (event.clientY - drag.y) / bounds.height * drag.view.height }); });
  els.svg.addEventListener("pointerup", () => { drag = null; });

  const querySource = new URLSearchParams(window.location.search).get("source");
  if (querySource) { els.sourceUrl.value = querySource; loadFromUrl(querySource); } else { loadFromUrl(DEFAULT_SOURCE); }
})();
