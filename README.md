# Insyde Mobile

React Native CLI (`expo`-suz) baza layihəsidir. Android və iOS native qovluqları yaradılıb, üstündə isə sizin flow üçün ilkin ekranlar əlavə olunub:

- Splash
- Login
- OTP
- Home
- Settings
- Card details modal

## Stack

- React Native CLI
- TypeScript
- React Navigation
- NativeWind
- React Native Web

## Lazım olanlar

- Node.js `22.11.0` və ya yuxarı
- JDK 17
- Android Studio
- Xcode və CocoaPods (yalnız macOS üçün iOS build)

## Quraşdırma

```bash
npm install
```

## Run

```bash
npm run start
npm run android
```

```bash
cd ios && pod install && cd ..
npm run ios
```

```bash
npm run web
```

## Struktur

```text
src/
  app/
  components/
  content/
  data/
  hooks/
  navigation/
  screens/
  store/
  types/
  utils/
```

## Növbəti addım

1. Mənə hər səhifənin dizayn şəklini göndər.
2. Hər ekran üçün rəng, icon, spacing və component siyahısını yaz.
3. Mən bu skeleton-u real UI-yə çevirim.
