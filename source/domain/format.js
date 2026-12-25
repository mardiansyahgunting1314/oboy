const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const pad = value => String(value).padStart(2, '0');

export const formatNumber = value =>
  String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const formatRupiah = value =>
  `${value < 0 ? '-' : ''}Rp ${formatNumber(Math.abs(value))}`;

export const formatDistance = km => `${km.toFixed(1).replace('.', ',')} km`;

export const formatDateTime = timestamp => {
  const date = new Date(timestamp);
  return `${date.getDate()} ${
    MONTHS[date.getMonth()]
  } ${date.getFullYear()}, ${pad(date.getHours())}.${pad(date.getMinutes())}`;
};

export const greetingFor = date => {
  const hour = date.getHours();
  if (hour >= 4 && hour < 11) {
    return 'Selamat pagi';
  }
  if (hour >= 11 && hour < 15) {
    return 'Selamat siang';
  }
  if (hour >= 15 && hour < 19) {
    return 'Selamat sore';
  }
  return 'Selamat malam';
};
