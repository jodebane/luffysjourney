import { Island, ArcKey, ArcInfo, StatTag } from "./types";
import { ARCS } from "./data";

/** Returns a guaranteed non-null element or throws. */
export function getElement<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id) as T | null;
  if (!el) throw new Error(`Element #${id} not found`);
  return el;
}

/** Renders the HTML string for the detail card of a given island. */
export function renderDetailCard(island: Island): string {
  const arc: ArcInfo = ARCS[island.arc];

  const chips: string = island.tags
    .map(
      ([label, val]: StatTag) => `
        <div class="stat-chip">
          <span>${label}:</span>
          <span>${val}</span>
        </div>`
    )
    .join("");

  return `
    <div class="detail-card">
      <div class="detail-icon">${island.icon}</div>
      <div class="detail-meta">
        <h2>${island.name}</h2>
        <span class="saga-tag ${arc.cls}"
          style="background:${arc.color}44; color:${arc.text}; border:1px solid ${arc.color}66">
          ${arc.label} · ${island.ep}
        </span>
        <p>${island.desc}</p>
        <div class="detail-stats">${chips}</div>
      </div>
    </div>`;
}

/** Populates the arc legend element. */
export function buildLegend(legendEl: HTMLElement): void {
  (Object.entries(ARCS) as [ArcKey, ArcInfo][]).forEach(([, arc]) => {
    const item = document.createElement("div");
    item.className = "legend-item";
    item.style.background = `${arc.color}33`;
    item.style.color = arc.text;
    item.style.border = `1px solid ${arc.color}66`;
    item.innerHTML = `<span class="legend-dot" style="background:${arc.text}"></span>${arc.label}`;
    legendEl.appendChild(item);
  });
}

/** Builds the island timeline and wires up click handlers. */
export function buildTimeline(
  timelineEl: HTMLElement,
  detailPanelEl: HTMLElement,
  islands: Island[]
): void {
  let activeNode: HTMLElement | null = null;

  function selectIsland(index: number, nodeEl: HTMLElement): void {
    activeNode?.classList.remove("active");
    activeNode = nodeEl;
    nodeEl.classList.add("active");
    nodeEl.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    detailPanelEl.innerHTML = renderDetailCard(islands[index]);
  }

  islands.forEach((island: Island, i: number) => {
    const arc: ArcInfo = ARCS[island.arc];
    const node = document.createElement("div");
    node.className = "island-node";
    node.innerHTML = `
      <div class="node-dot">${island.icon}</div>
      <span class="arc-badge ${arc.cls}">${island.arc === "Marineford" ? "War" : island.arc}</span>
      <span class="node-label">${island.name}</span>`;
    node.addEventListener("click", () => selectIsland(i, node));
    timelineEl.appendChild(node);
  });

  // Auto-select the first island
  selectIsland(0, timelineEl.children[0] as HTMLElement);
}
