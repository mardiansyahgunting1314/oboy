export const formatIDR = amount =>
  `IDR ${String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;

export const formatDecimal = (value, language) =>
  value.toFixed(1).replace('.', language === 'id' ? ',' : '.');

// Returns a dictionary key.
export const greeting = hour => {
  if (hour >= 4 && hour < 11) {
    return 'morning';
  }
  if (hour >= 11 && hour < 15) {
    return 'afternoon';
  }
  if (hour >= 15 && hour < 18) {
    return 'evening';
  }
  return 'night';
};
