# Astra

<div align="center">
  <kbd>
    <img src="./assets/icon.png" alt="Astra Logo" width="100"/>
  </kbd>
  <br />
  <br />

  ![Status](https://img.shields.io/badge/status-development-FF6B2D)
  ![Platform](https://img.shields.io/badge/platform-Android%20|%20iOS-FF6B2D)
  ![Expo](https://img.shields.io/badge/Expo_SDK-58-FF6B2D?logo=expo&logoColor=white)
  ![React Native](https://img.shields.io/badge/React_Native-0.88-FF6B2D?logo=react&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-strict-FF6B2D?logo=typescript&logoColor=white)
  ![License](https://img.shields.io/badge/license-MIT-FF6B2D)

  **Astra** is an interactive mobile journey through the Solar System, designed for curious young minds. Kids spin a planet wheel, jump through hyperspace and dive into each world to discover real data, moons and surprising facts, all wrapped in a living, animated sky.

  <sub>🪐 Learn by exploring · ✨ Fluid 60 fps animations · 📱 Built with Expo & React Native</sub>
</div>

---

## 🖼️ Preview

<div align="center">
  <img src="./screenshots/banner.png" alt="Astra Banner" width="100%"/>
</div>

---

## 🚀 Features

- **Planet Wheel:** A snapping orbital selector where every planet glows in its own color, the title blends between colors frame by frame and each step gives a subtle haptic tick.
- **Hyperspace Jumps:** Travel between planets with a rocket transition. The next world loads behind the overlay, so the swap never flickers.
- **Immersive Planet Pages:** Three scroll-driven sections (overview, metrics and fact sheet) with layered parallax. The deeper you scroll, the darker the sky gets, as if you were descending towards the planet.
- **A Living Sky:** Every cold start picks one of five hand-tuned skies (Milky Way, distant sun, nebulae, the Southern Cross, galactic horizon), with twinkling stars and the occasional shooting star.
- **Haptic Feedback:** Gentle vibrations on selections and taps, which can be turned off in Settings.
- **Personalization:** The interface takes on the color of the planet you explore. Kids can save a favorite planet and start the app from it.
- **Kid-First Content:** Real metrics (radius, gravity, temperature, moons) plus a "Did you know?" fact for every world, written in Spanish.

---

## 🏗️ Project Structure

The project follows a **feature-based modular architecture**. Routes stay thin, features own their screens and hooks, and anything reusable lives in `shared/`:

```text
src/
├── app/            # Expo Router routes (tabs, planet/[id], settings, onboarding)
├── core/           # Theme (colors, typography), constants, types and Zustand stores
├── data/           # Repository layer and static planet data
├── modules/        # Feature modules, each with its own screens, components and hooks
│   ├── onboarding/
│   ├── planets/
│   └── settings/
└── shared/         # Reusable animations, haptics and UI components (space backdrop, buttons, modals)
```

---

## 🛠️ Technologies

| Area | Stack |
| --- | --- |
| **Framework** | React Native 0.88 · Expo SDK 58 · React 19 |
| **Language** | TypeScript (strict mode) |
| **Navigation** | Expo Router (file-based routing) |
| **Animations** | React Native Reanimated 4 · React Native Worklets |
| **Graphics** | React Native SVG · Expo Linear Gradient |
| **State** | Zustand, persisted with AsyncStorage |
| **Feedback** | Expo Haptics |

---

## ⚡ Technical Note: Performance

> [!IMPORTANT]
> **Animations run on the UI thread.** Scroll-linked effects (the planet wheel, parallax reveals, page indicators) read a single shared value inside worklets. React only re-renders when a selection *settles*, never on every scroll frame, which keeps the app smooth even on low-end devices.

```typescript
// src/modules/planets/hooks/usePlanetWheelSelection.ts
const onScroll = useAnimatedScrollHandler({
  onScroll: (event) => {
    scrollY.value = event.contentOffset.y;
    const index = Math.round(event.contentOffset.y / itemHeight);
    if (index !== activeIndex.value) {
      activeIndex.value = index;
      scheduleOnRN(handleIndexChange, index);
    }
  },
});
```

> [!TIP]
> The sky behind the screens is a **static SVG drawn once per mount**. Only the twinkling stars and the shooting star animate, and they only change native opacity and transform, so they add no cost while scrolling.

---

## 📸 Screenshots

<div align="center">
  <table>
    <tr>
      <td align="center"><b>Planet Wheel</b><br><img src="./screenshots/s1.png" width="220"/></td>
      <td align="center"><b>Planet Overview</b><br><img src="./screenshots/s2.png" width="220"/></td>
      <td align="center"><b>Metrics & Moons</b><br><img src="./screenshots/s3.png" width="220"/></td>
    </tr>
    <tr>
      <td align="center"><b>Fact Sheet</b><br><img src="./screenshots/s4.png" width="220"/></td>
      <td align="center"><b>Hyperspace Jump</b><br><img src="./screenshots/s5.png" width="220"/></td>
      <td align="center"><b>About</b><br><img src="./screenshots/s6.png" width="220"/></td>
    </tr>
  </table>
  <br />
  <sub>More captures are available in the <code>./screenshots/</code> folder.</sub>
</div>

---

## 🛠️ Installation

Follow these steps to run the project locally.

### ✅ Prerequisites

- [Node.js](https://nodejs.org/) (LTS version)
- [Expo Go](https://expo.dev/go) **for SDK 58** on your phone, or an Android emulator / iOS simulator

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Luis3Fernando/Astra.git
cd Astra
```

### 2️⃣ Install dependencies

```bash
npm install
```

> [!NOTE]
> The repository ships an `.npmrc` with `legacy-peer-deps=true`, so no extra flags are needed.

### 3️⃣ Start the project

```bash
npx expo start
```

Scan the QR code with **Expo Go** (Android) or the **Camera** app (iOS). You can also press `a` to open the Android emulator or `i` to open the iOS simulator.

### 4️⃣ Troubleshooting

If you see stale behavior after pulling changes or upgrading dependencies, clear Metro's cache:

```bash
npx expo start -c
```

To check that every dependency matches the installed Expo SDK:

```bash
npx expo install --check
```

---

## 🪐 Adding a New Planet

Planets are fully data-driven. No screen code needs to change:

1. Add the planet image to `assets/planets/`.
2. Register its accent color in `COLORS.planets` (`src/core/theme/colors.ts`).
3. Add an entry to `PLANETS_DATA` (`src/data/static/planets.data.ts`) following the `Planet` type in `src/core/types/planet.types.ts`.

The wheel, the planet pages, the hyperspace navigation and the theming pick it up automatically.

---

## 🚧 Project Status

<div align="center">
  <img src="https://img.shields.io/badge/status-in--development-FFD700?style=for-the-badge&logo=github" alt="Development Status" />
</div>

<br />

This project is in **active development**. The core experience, navigation and animation system are stable. Next steps:

- [ ] Add the remaining planets: Jupiter, Saturn and Neptune.
- [ ] Sound effects for the wheel and hyperspace jumps.
- [ ] English localization.
- [ ] More constellations and sky variants.

---

## 🤝 Credits

<div align="center">

Designed and developed by **Luis Chumbes**, in collaboration with **[Sysari](https://www.sysari.net/)**.

</div>

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for details.

<div align="center">
  <br />
  <sub>Made with curiosity for little explorers ✨</sub>
</div>
