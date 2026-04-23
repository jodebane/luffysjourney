import { ISLANDS } from "./data";
import { getElement, buildLegend, buildTimeline } from "./render";

function main(): void {
  const legendEl      = getElement<HTMLDivElement>("legend");
  const timelineEl    = getElement<HTMLDivElement>("timeline");
  const detailPanelEl = getElement<HTMLDivElement>("detail-panel");

  buildLegend(legendEl);
  buildTimeline(timelineEl, detailPanelEl, ISLANDS);
}

main();
