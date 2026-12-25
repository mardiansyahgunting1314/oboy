export const formatIDR = amount =>
  `IDR ${String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;

export const formatKm = km => `${km.toFixed(1).replace('.', ',')} km`;

export const greeting = hour => {
  if (hour >= 4 && hour < 11) {
    return 'Selamat Pagi';
  }
  if (hour >= 11 && hour < 15) {
    return 'Selamat Siang';
  }
  if (hour >= 15 && hour < 18) {
    return 'Selamat Sore';
  }
  return 'Selamat Malam';
};
