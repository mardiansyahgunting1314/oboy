// Fits both points in the middle 60% of the map, as 0..1 coordinates.
export const projectRoute = (from, to) => {
  const span = Math.max(
    Math.abs(from.lng - to.lng),
    Math.abs(from.lat - to.lat),
    1e-6,
  );
  const midLng = (from.lng + to.lng) / 2;
  const midLat = (from.lat + to.lat) / 2;
  const project = place => ({
    x: 0.5 + ((place.lng - midLng) / span) * 0.6,
    y: 0.5 - ((place.lat - midLat) / span) * 0.6,
  });
  return {start: project(from), end: project(to)};
};

// Position on an L-shaped street route: horizontal first, then vertical.
export const pointOnRoute = (start, end, progress) => {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const travelled = (Math.abs(dx) + Math.abs(dy)) * progress;
  const alongX = Math.min(travelled, Math.abs(dx));
  const alongY = travelled - alongX;
  return {
    x: start.x + Math.sign(dx) * alongX,
    y: start.y + Math.sign(dy) * alongY,
  };
};
