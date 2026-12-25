# oboy

oboy is an online motorcycle taxi (ojek online) app for Android, built with React Native. Passengers pick a route, see the fare up front, order a driver and follow the trip until they arrive.

**This is a simulation.** There is no server: drivers, trips and the Oboy balance are generated inside the app, no real driver is dispatched and no real money is charged. The interface is in Indonesian.

## Download

Get the APK from the [latest release](https://github.com/mardiansyahgunting1314/oboy/releases/latest). It needs Android 5.0 or later.

## Features

- **Three services:** OboyBike, OboyCar and OboySend (parcel delivery)
- **Route and fare:** choose from 12 landmarks in and around Jakarta, with distance, travel time and price per service
- **Live trip:** finding a driver, driver on the way, driver arrived, on the trip, arrived, with a moving marker on a schematic map
- **Free cancellation** until the ride starts
- **Payment:** Oboy balance or cash
- **Automatic promos:** the best discount is applied to the order
- **Wallet:** top up, transaction history, and points that can be exchanged for balance
- **History, messages and driver ratings**
- Data is saved on the phone, and a running trip continues correctly after the app is closed

Food, Doctor, Pulsa and Langganan are shown as "Segera" (coming soon) and cannot be ordered yet.

## Tech stack

- React Native 0.72.4 and React 18.2.0, with the Hermes engine
- AsyncStorage for local data
- Jest for tests

## Getting started

You need Node.js 16 or later, JDK 17 and the Android SDK. See the [React Native environment setup guide](https://reactnative.dev/docs/environment-setup).

```bash
git clone https://github.com/mardiansyahgunting1314/oboy.git
cd oboy
npm install
npm start
```

In a second terminal:

```bash
npm run android
```

The `ios` folder is included, but the iOS app has not been built or tested for this version.

### Run the tests

```bash
npm test
npm run lint
```

### Build an APK

```bash
cd android
./gradlew assembleRelease
```

The file is written to `android/app/build/outputs/apk/release/app-release.apk`. It is signed with the debug key in this repository, which is fine for testing. Use your own private key before publishing to a store.

## Project structure

```
App.js                  # Creates the store and starts the app
source/
├── OboyApp.js          # Root component and navigation
├── domain/             # Business rules, no UI
│   ├── RideService.js  # Base class; BikeService, CarService, SendService
│   ├── Trip.js         # Trip phases over time
│   ├── Quote.js        # Fare, discount and travel time
│   ├── Promo.js        # Promo rules
│   ├── Wallet.js       # Balance, points and transactions
│   └── Place.js        # Location and distance
├── data/               # OboyStore (app state), places, drivers
├── screens/            # One class per screen
├── components/         # Reusable interface parts
└── assets/             # Icons and images
__tests__/              # Unit tests and app flow tests
```
