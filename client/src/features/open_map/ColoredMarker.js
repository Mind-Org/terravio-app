import L from "leaflet";

export const markerColors = [
  "#e6194b",
  "#3cb44b",
  "#ffe119",
  "#4363d8",
  "#f58231",
  "#911eb4",
  "#46f0f0",
  "#f032e6",
  "#bcf60c",
  "#fabebe",
  "#008080",
  "#e6beff",
  "#9a6324",
  "#fffac8",
  "#800000",
  "#aaffc3",
  "#808000",
  "#ffd8b1",
  "#000075",
  "#808080",
];

export const createColoredMarkerIcon = (color, index = null) =>
  L.divIcon({
    className: "custom-div-icon",
    html: `
      <svg width="28" height="40" viewBox="0 0 28 42" xmlns="http://www.w3.org/2000/svg">
        <path fill="${color}" stroke="black" stroke-width="1"
           d="M14 0C6.268 0 0 6.268 0 14c0 11 14 28 14 28s14-17 14-28C28 6.268 21.732 0 14 0z"/>
           ${
             index !== null
               ? `<text x="14" y="16" font-size="14" font-weight="bold" fill="white" text-anchor="middle" dy=".3em">${index}</text>`
               : ""
           }
      </svg>
    `,
    iconSize: [28, 40],
    iconAnchor: [14, 42],
    popupAnchor: [0, -35],
  });
