export type LatLon = [number, number];

// Service area polygon vertices, [latitude, longitude]. Coastal towns sit on the beach.
export const CALAIS: LatLon = [50.9655, 1.84];
export const SAINT_OMER: LatLon = [50.75, 2.2522];
export const BERCK: LatLon = [50.4005, 1.5615];
export const BOULOGNE_SUR_MER: LatLon = [50.73, 1.5965]; // Next to Nausicaá
export const SAMER: LatLon = [50.638, 1.7447];

// Silent vertices (no marker on the map) following the coastline, south to north
const COAST_BERCK_TO_BOULOGNE: LatLon[] = [
    [50.477, 1.58], // Stella-Plage
    [50.52, 1.585], // Le Touquet
    [50.553, 1.585], // Pointe du Touquet
    [50.572, 1.596], // Sainte-Cécile
    [50.633, 1.577], // Hardelot
    [50.677, 1.565], // Équihen-Plage
    [50.6983, 1.5625], // Cap d'Alprech
    [50.711, 1.569], // Le Portel
];
const COAST_BOULOGNE_TO_CALAIS: LatLon[] = [
    [50.77, 1.605], // Wimereux
    [50.808, 1.6], // Ambleteuse
    [50.824, 1.592], // Audresselles
    [50.8697, 1.5839], // Cap Gris-Nez
    [50.878, 1.625], // Tardinghen
    [50.8875, 1.66], // Wissant
    [50.927, 1.713], // Cap Blanc-Nez
    [50.9465, 1.748], // Sangatte
    [50.96, 1.8], // Blériot-Plage
];

// Clockwise: inland edge Calais > Saint-Omer > Berck, then up the coast back to Calais
export const SERVICE_AREA: LatLon[] = [CALAIS, SAINT_OMER, BERCK, ...COAST_BERCK_TO_BOULOGNE, BOULOGNE_SUR_MER, ...COAST_BOULOGNE_TO_CALAIS];

// A municipality further than this from the area is out of reach
export const MAX_DISTANCE_KM = 50;

// Local flat projection in km, accurate enough at this scale (a few hundred km around the area)
const REFERENCE_LATITUDE = 50.7;
const toKm = ([lat, lon]: LatLon): [number, number] => [lon * 111.32 * Math.cos((REFERENCE_LATITUDE * Math.PI) / 180), lat * 110.57];

const distanceToSegment = (p: [number, number], a: [number, number], b: [number, number]): number => {
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
};

// Ray casting, works for any simple polygon (convex or not)
const isInsidePolygon = (p: [number, number], vertices: [number, number][]): boolean => {
    let inside = false;
    for (let i = 0, j = vertices.length - 1; i < vertices.length; j = i++) {
        const [xi, yi] = vertices[i];
        const [xj, yj] = vertices[j];
        if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
};

/**
 * Distance in km between a point and the service area (0 when the point is inside the area).
 */
export const distanceToServiceArea = (point: LatLon): number => {
    const p = toKm(point);
    const vertices = SERVICE_AREA.map(toKm);
    if (isInsidePolygon(p, vertices)) return 0;
    return Math.min(...vertices.map((vertex, index) => distanceToSegment(p, vertex, vertices[(index + 1) % vertices.length])));
};
