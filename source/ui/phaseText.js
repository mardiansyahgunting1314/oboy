import {PHASE} from '../domain/Trip';

const TEXT = {
  [PHASE.SEARCHING]: {
    title: 'Mencari driver',
    body: 'Sebentar, kami carikan driver terdekat.',
  },
  [PHASE.TO_PICKUP]: {
    title: 'Driver menuju lokasi jemput',
    body: 'Siap-siap di titik jemput, ya.',
  },
  [PHASE.ARRIVED]: {
    title: 'Driver sudah tiba',
    body: 'Cocokkan pelat nomor sebelum berangkat.',
  },
  [PHASE.ON_TRIP]: {
    title: 'Dalam perjalanan',
    body: 'Selamat menikmati perjalanan.',
  },
  [PHASE.COMPLETED]: {
    title: 'Sampai di tujuan',
    body: 'Terima kasih sudah memakai Oboy.',
  },
  [PHASE.CANCELLED]: {
    title: 'Dibatalkan',
    body: 'Pesanan dibatalkan tanpa biaya.',
  },
};

export const phaseText = phase => TEXT[phase];
