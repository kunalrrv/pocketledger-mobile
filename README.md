# PocketLedger Mobile (React Native + Expo)

The mobile companion to the PocketLedger web dashboard: same categories, same seed data, same dark design.

## Features

- Current-month stats: income, expenses, net saved
- Top spending categories as progress bars
- Month-by-month navigation
- Add transactions through a bottom sheet with type toggle, amount pad and category chips
- Currency setting: tap the gear icon next to the month switcher to pick from 9 currencies (INR, USD, EUR, GBP, AED, SGD, AUD, CAD, JPY)
- AsyncStorage persistence, deterministic seed data on first launch

## Tech stack

React Native 0.76 - Expo SDK 52 - AsyncStorage - expo-status-bar

## 1. Run it on your phone (fastest)

You need Node 18 or newer and the free Expo Go app on your phone.

```bash
npm install
npx expo start
```

Scan the QR code in the terminal with Expo Go (Android: scan in the app; iPhone: scan with the Camera). The app hot-reloads as you edit.

To run it on an emulator instead: install Android Studio (Android) or Xcode (macOS, iOS), then `npx expo run:android` / `npx expo run:ios`.

## 2. Build installable native binaries

You need a free Expo account (eas.dev) for EAS builds.

```bash
npm install -g eas-cli
eas login
eas build:configure          # generates eas.json
eas build --platform android --profile preview
```

The preview profile produces an .apk you can sideload on any Android phone or share directly with a client. iOS .ipa builds require a paid Apple Developer account ($99/year) and a Mac or EAS cloud builder.

## 3. Publish to the stores

- Google Play: create a developer account (one-time $25), make a production build (`eas build --platform android --profile production`), then `eas submit --platform android` or upload the .aab through the Play Console.
- Apple App Store: Apple Developer Program membership, `eas build --platform ios --profile production`, then `eas submit --platform ios`.
- For client demos without store review, share the preview .apk or use EAS internal distribution (`eas build --profile preview` gives a direct install link).

## How data is stored

Everything lives on the device in AsyncStorage:

- `pocketledger.transactions` - all transactions
- `pocketledger.currency` - display currency

Clearing app storage or reinstalling resets the app to its seed transactions. There is no backend and no sync with the web app; a shared API layer (Supabase or a small REST service) behind `src/hooks/useTransactions.js` would be the next step.

## Notes

- To connect it to the web app later, add that shared API layer in `src/hooks/useTransactions.js`.
- Formatting goes through `src/utils/format.js` (money, currencySymbol); supported currencies live in `src/utils/currencies.js`.
