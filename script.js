// GE Lab 2 - GeoJSON Spatial Construction
// GeoJSON coordinate order is [longitude, latitude].

const initialCenter = [11.2436072, 125.0034435];
const map = L.map("map").setView(initialCenter, 14);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19
}).addTo(map);

// Capture coordinates when the user clicks the map.
map.on("click", (event) => {
  const lat = event.latlng.lat.toFixed(6);
  const lng = event.latlng.lng.toFixed(6);
  document.querySelector("#coordinate-display code").textContent = `${lng}, ${lat}`;
  L.popup()
    .setLatLng(event.latlng)
    .setContent(`<strong>GeoJSON coordinates</strong><br>[${lng}, ${lat}]<br><small>[Longitude, Latitude]</small>`)
    .openOn(map);
});

// TASK 1: POINT FEATURE - EVSU
const pointFeature = {
  type: "Feature",
  properties: {
    name: "EVSU",
    station_id: "CP-01",
    elevation_m: 0,
    description: "Eastern Visayas State University"
  },
  geometry: {
    type: "Point",
    coordinates: [124.997667, 11.240389]
  }
};

// TASK 2: LINESTRING FEATURE - ROAD ALIGNMENT
const roadCoordinates = [
  [124.998912, 11.242915],
  [124.998971, 11.243036],
  [125.004276, 11.238758],
  [125.004330, 11.238842]
];

function haversineDistanceMeters(a, b) {
  const toRad = (degrees) => degrees * Math.PI / 180;
  const [lon1, lat1] = a;
  const [lon2, lat2] = b;
  const earthRadius = 6371008.8;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const h = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * earthRadius * Math.asin(Math.sqrt(h));
}

const roadLength = roadCoordinates.slice(1).reduce(
  (total, coordinate, index) =>
    total + haversineDistanceMeters(roadCoordinates[index], coordinate),
  0
);

const lineFeature = {
  type: "Feature",
  properties: {
    name: "Road Alignment",
    type: "Primary Alignment",
    length_est_m: Number(roadLength.toFixed(2)),
    description: "Primary road alignment with four sequential vertices."
  },
  geometry: {
    type: "LineString",
    coordinates: roadCoordinates
  }
};

// TASK 3: POLYGON FEATURE - CADASTRAL LOT
const polygonFeature = {
  type: "Feature",
  properties: {
    name: "LOT-001",
    lot_number: "LOT-001",
    owner: "Not specified",
    zoning_type: "Not verified",
    description: "Cadastral boundary survey lot."
  },
  geometry: {
    type: "Polygon",
    coordinates: [[
      [124.996047, 11.239058],
      [124.996696, 11.237906],
      [124.997345, 11.237117],
      [124.998225, 11.237422],
      [124.999035, 11.238216],
      [124.998252, 11.239195],
      [124.997630, 11.240500],
      [124.997715, 11.240747],
      [124.996895, 11.241126],
      [124.996857, 11.240600],
      [124.996047, 11.239058]
    ]]
  }
};

// Combine the three features into one GeoJSON FeatureCollection.
const geojsonFeatureCollection = {
  type: "FeatureCollection",
  features: [pointFeature, lineFeature, polygonFeature]
};

// Render point, line, and polygon with separate symbology.
const geojsonLayer = L.geoJSON(geojsonFeatureCollection, {
  pointToLayer: (_feature, latlng) => L.circleMarker(latlng, {
    radius: 8,
    fillColor: "#2B6CB0",
    color: "#FFFFFF",
    weight: 2,
    fillOpacity: 1
  }),
  style: (feature) => {
    if (feature.geometry.type === "LineString") {
      return { color: "#E53E3E", weight: 4, dashArray: "6, 6" };
    }
    if (feature.geometry.type === "Polygon") {
      return { color: "#2B6CB0", weight: 2, fillColor: "#63B3ED", fillOpacity: 0.4 };
    }
    return {};
  },
  onEachFeature: (feature, layer) => {
    const properties = feature.properties || {};
    const title = properties.name || properties.lot_number || "Map feature";
    const details = Object.entries(properties)
      .filter(([key]) => key !== "name")
      .map(([key, value]) => `<div><strong>${key.replaceAll("_", " ")}:</strong> ${String(value)}</div>`)
      .join("");
    layer.bindPopup(`<strong>${title}</strong>${details}`);
  }
}).addTo(map);

// Zoom to the extent of all three features.
if (geojsonLayer.getBounds().isValid()) {
  map.fitBounds(geojsonLayer.getBounds().pad(0.15));
}

document.querySelector("#reset-view").addEventListener("click", () => {
  if (geojsonLayer.getBounds().isValid()) {
    map.fitBounds(geojsonLayer.getBounds().pad(0.15));
  } else {
    map.setView(initialCenter, 14);
  }
});

console.info("GeoJSON features successfully loaded.");
console.info("Estimated road length:", roadLength.toFixed(2), "meters");
