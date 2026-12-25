# Oboy

A demo ride-hailing app for Android, built with React Native. Choose a pickup point and a destination, see the fare, follow the trip on a map, then rate the driver.

> **Simulation only.** Orders, drivers, vehicle movement and the balance are not real. No driver will come and no money is charged.

<p>
  <img src="docs/ponsel.png" alt="Choosing a vehicle on a phone" height="420">
  <img src="docs/tablet.png" alt="A trip on a landscape tablet, in English" height="420">
</p>

## Features

- Order a Bike or Car between 10 places in Jakarta, with automatic fares and discounts
- Pay with the demo balance or cash, and top up the demo balance
- Follow the trip status, cancel before the trip starts, and rate the driver
- OpenStreetMap map that can be panned and zoomed
- Trip history and order details
- Indonesian and English, switchable in the intro or the Account menu
- Layouts for phones and tablets, portrait and landscape

Food, Delivery and the other services on the home screen are not available yet.

## Internet and data

- No login. The internet is only used to load the map; without a connection, an illustrated map is shown.
- The app does not ask for location permission. The route on the map is a straight line, not a road route.
- The language choice is stored on the device. Orders and the balance reset when the app is closed.

## Install the APK

1. Download the APK from the [Releases](https://github.com/mardiansyahgunting1314/oboy/releases) page.
2. Open the file on a phone or tablet with Android 5.0 or later.
3. Allow installs from that source if asked.

## Build it yourself

Requires Node.js 16+, JDK 17 and the Android SDK (platform 33, build-tools 34.0.0).

```bash
npm install
```

Development mode, with an emulator or phone connected:

```bash
npm run android
```

Release APK:

```bash
cd android && ./gradlew assembleRelease
```

The output is in `android/app/build/outputs/apk/release/`. The APK is signed with `~/.android/debug.keystore` on your computer. To use another key, set `OBOY_STORE_FILE`, `OBOY_STORE_PASSWORD`, `OBOY_KEY_ALIAS` and `OBOY_KEY_PASSWORD` in `~/.gradle/gradle.properties`.

Tests:

```bash
npm test
```

## Changing the content

| What to change | File |
|---|---|
| Fares, discounts, drivers | `source/data/services.js` |
| Places | `source/data/places.js` |
| Simulation timing | `source/state/tripReducer.js` |
| Text in both languages | `source/i18n/dictionary.js` |

## License

Open source under the [MIT License](LICENSE). Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

Created by [Mardiansyah Gunting](https://github.com/mardiansyahgunting1314).
