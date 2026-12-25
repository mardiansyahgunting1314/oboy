export const TILE_SIZE = 256;
export const MIN_ZOOM = 10;
export const MAX_ZOOM = 17;

// Web Mercator: position in pixels on the whole world map at this zoom.
export const toWorld = ({lat, lng}, zoom) => {
  const size = TILE_SIZE * 2 ** zoom;
  const sin = Math.sin((lat * Math.PI) / 180);
  return {
    x: ((lng + 180) / 360) * size,
    y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * size,
  };
};

export const fitZoom = (from, to, width, height, padding = 45) => {
  for (let zoom = MAX_ZOOM; zoom > MIN_ZOOM; zoom--) {
    const a = toWorld(from, zoom);
    const b = toWorld(to, zoom);
    if (
      Math.abs(a.x - b.x) <= width - padding * 2 &&
      Math.abs(a.y - b.y) <= height - padding * 2
    ) {
      return zoom;
    }
  }
  return MIN_ZOOM;
};

// Only the tiles on screen: the OSM tile policy forbids bulk downloading.
export const visibleTiles = (origin, zoom, width, height) => {
  const tiles = [];
  const last = 2 ** zoom - 1;
  const first = value => Math.max(0, Math.floor(value / TILE_SIZE));
  const end = value => Math.min(last, Math.floor((value - 1) / TILE_SIZE));
  for (let x = first(origin.x); x <= end(origin.x + width); x++) {
    for (let y = first(origin.y); y <= end(origin.y + height); y++) {
      tiles.push({
        key: `${zoom}/${x}/${y}`,
        left: x * TILE_SIZE - origin.x,
        top: y * TILE_SIZE - origin.y,
      });
    }
  }
  return tiles;
};
