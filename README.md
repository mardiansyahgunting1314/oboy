# oboy

oboy is a React Native home screen layout for a multi-service app. It is a static interface: all content is hardcoded, there is no backend, and the icons do not respond to taps.

## Features

The home screen renders:

- A banner image with the greeting "Selamat Pagi !!!"
- A balance card showing "Oboy Balance" with a fixed value of IDR 50.000
- Pay, Top Up and Rewards icons inside the card
- A grid of eight service icons: Food, Bike, Car, Delivery, Subcription, Doctor, Pulsa/Token and More
- A divider below the grid

A promo section exists in `source/components` but is commented out in `App.js`.

## Tech stack

- React Native 0.72.4
- React 18.2.0
- JavaScript for the app code

## Requirements

- Node.js 16 or later
- A React Native development environment for Android or iOS. Follow the [environment setup guide](https://reactnative.dev/docs/environment-setup).

## Getting started

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/mardiansyahgunting1314/oboy.git
   cd oboy
   npm install
   ```

2. For iOS only, install the CocoaPods dependencies:

   ```bash
   bundle install
   cd ios && bundle exec pod install && cd ..
   ```

3. Start Metro:

   ```bash
   npm start
   ```

4. In a second terminal, run the app:

   ```bash
   npm run android
   # or
   npm run ios
   ```

## Project structure

```
App.js                    # Home screen
index.js                  # App registration
source/
├── assets/
│   ├── icon/             # Service and navigation icons
│   └── images/           # Banner images
└── components/
    ├── OboyComponents.js # Pay, Top Up, Rewards
    ├── MainFeature.js    # Service grid
    ├── MainFeatureSub.js # Single grid item
    ├── PromoItems.js     # Promo list (not shown)
    └── PromoItemSub.js   # Promo card (not shown)
android/                  # Android project
ios/                      # iOS project
```
