# Oboy

Aplikasi demo pemesanan ojek dan mobil untuk Android, dibuat dengan React Native. Pilih lokasi jemput dan tujuan, lihat tarifnya, ikuti perjalanan di peta, lalu beri nilai driver.

> **Hanya simulasi.** Pesanan, driver, pergerakan kendaraan, dan saldo tidak sungguhan. Tidak ada driver yang datang dan tidak ada uang yang ditarik.

<p>
  <img src="docs/ponsel.png" alt="Memilih kendaraan di ponsel" height="420">
  <img src="docs/tablet.png" alt="Perjalanan di tablet lanskap, dalam bahasa Inggris" height="420">
</p>

## Fitur

- Pesan Bike atau Car di 10 lokasi di Jakarta, dengan tarif dan diskon otomatis
- Bayar dengan saldo demo atau tunai, dan top up saldo demo
- Ikuti status perjalanan, batalkan sebelum perjalanan dimulai, dan beri nilai driver
- Peta OpenStreetMap yang bisa digeser dan diperbesar
- Riwayat perjalanan dan info pesanan
- Bahasa Indonesia dan Inggris, bisa diganti di intro atau menu Akun
- Tata letak untuk ponsel dan tablet, potret dan lanskap

Food, Delivery, dan layanan lain di beranda belum tersedia.

## Internet dan data

- Tanpa login. Internet hanya dipakai untuk memuat peta; tanpa koneksi, peta ilustrasi yang tampil.
- Aplikasi tidak meminta izin lokasi. Garis rute di peta adalah garis lurus, bukan rute jalan.
- Pilihan bahasa disimpan di perangkat. Pesanan dan saldo kembali ke awal saat aplikasi ditutup.

## Pasang APK

1. Unduh berkas APK dari halaman [Releases](https://github.com/mardiansyahgunting1314/oboy/releases).
2. Buka berkasnya di ponsel atau tablet Android 5.0 ke atas.
3. Izinkan pemasangan dari sumber tersebut bila diminta.

## Build sendiri

Perlu Node.js 16+, JDK 17, dan Android SDK (platform 33, build-tools 34.0.0).

```bash
npm install
```

Mode pengembangan, dengan emulator atau ponsel tersambung:

```bash
npm run android
```

APK release:

```bash
cd android && ./gradlew assembleRelease
```

Hasilnya ada di `android/app/build/outputs/apk/release/`. APK ditandatangani dengan `~/.android/debug.keystore` di komputer Anda. Untuk memakai kunci lain, isi `OBOY_STORE_FILE`, `OBOY_STORE_PASSWORD`, `OBOY_KEY_ALIAS`, dan `OBOY_KEY_PASSWORD` di `~/.gradle/gradle.properties`.

Tes:

```bash
npm test
```

## Mengubah isi

| Yang diubah | Berkas |
|---|---|
| Tarif, diskon, driver | `source/data/services.js` |
| Lokasi | `source/data/places.js` |
| Durasi simulasi | `source/state/tripReducer.js` |
| Teks dua bahasa | `source/i18n/dictionary.js` |

## Lisensi

Open source dengan [lisensi MIT](LICENSE). Data peta © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

Dibuat oleh [Mardiansyah Gunting](https://github.com/mardiansyahgunting1314).
