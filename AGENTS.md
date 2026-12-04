# Astra: Agent Guide

Astra is an educational Expo / React Native app that lets kids explore the Solar System. These rules are mandatory for any change to the codebase.

## Expo HAS CHANGED

This project runs **Expo SDK 58** (React Native 0.88, React 19). Read the exact versioned docs at https://docs.expo.dev/versions/v58.0.0/ before writing any code. Do not rely on APIs from older SDKs.

- Install or upgrade native packages with `npx expo install <package>`, never with a bare `npm install <package>`, so versions match the SDK.
- The app must keep working in **Expo Go**. Do not add libraries that need a custom native build.

## Code Style Rules

1. **No comments.** Do not write comments of any kind: no `//`, no `/* */`, no JSDoc and no JSX comments like `{/* */}`. Code must explain itself through clear names. Extract a well-named function or constant instead of explaining.
2. **No blank lines inside JSX.** Sibling elements go one after another, without empty lines between tags:

   ```tsx
   <View style={styles.container}>
     <SpaceBackdrop />
     <Header />
     <Content />
   </View>
   ```

   Blank lines between imports, hooks, functions and top-level declarations are fine.
3. **TypeScript strict.** No `any` unless unavoidable. Type props with an `interface Props` declared next to the component.
4. **Components are arrow functions with named exports** (`export const PlanetCard = () => ...`). Default exports are only allowed in `src/app/` route files, which Expo Router requires.
5. **Data-driven UI.** When two blocks of JSX differ only in their data, move the data to a constant or a `*.data.ts` file and render it with `map`. Do not duplicate JSX.
6. **Imports:** use the `@/` alias (`@/core/...`, `@/shared/...`) to reach other layers, and relative paths only inside the same module.
7. **Theme tokens:** take colors from `COLORS` (`@/core/theme/colors`) and fonts from `FONTS` (`@/core/theme/typography`). Do not hardcode brand colors or font names.
8. **UI copy is in Spanish** (the audience is Spanish-speaking kids). Identifiers, file names and types are in English.

## Architecture

The project uses a **feature-based modular architecture**:

```text
src/
├── app/            # Expo Router routes only
├── core/           # constants, state (Zustand), theme, types
├── data/           # repository layer + static data
├── modules/        # feature modules: onboarding, planets, settings
└── shared/         # cross-feature animations, feedback and components
```

### Dependency direction

```text
app  →  modules  →  shared  →  core
                 →  data    →  core
```

- `src/app/` route files are **thin**: they import a screen from `modules/` and render it. The only logic allowed there is routing (layouts and redirects such as the onboarding check in `app/index.tsx`).
- `modules/` may use `shared/`, `data/` and `core/`. A module **never imports from another module**. If two modules need something, move it to `shared/`.
- `shared/` may use `core/` only, never `modules/`.
- `core/` does not import from any other layer.
- Screens never read static data directly. Data goes through the repository (`planetRepository`) and is exposed by hooks in the module's `hooks/` folder (`usePlanets`, `usePlanetDetail`).

### Module layout

```text
modules/<feature>/
├── hooks/                      # feature hooks (data loading, gesture/scroll logic)
└── screens/<Name>Screen/
    ├── <Name>Screen.tsx        # the screen component
    ├── <Name>Screen.styles.ts  # StyleSheet.create styles for the screen
    ├── <Name>Screen.data.ts    # optional static data for the screen
    ├── components/             # components used only by this screen
    └── pages/                  # optional full-height sections (each with its own .styles.ts)
```

- Screens and pages keep their styles in a sibling `*.styles.ts` file.
- Small components may declare their `StyleSheet.create` at the bottom of the same file.
- Folders for shared components use `snake_case` (`shared/components/space_backdrop/`); component files use `PascalCase`.

### State

- Global state lives in Zustand stores in `src/core/state/`, persisted with AsyncStorage.
- Read state with selectors: `useThemeStore((state) => state.activeAccent)`. Outside React, or for reads that must not re-render, use `useStore.getState()`.
- If you change the shape of a persisted store, bump its `version` and add a `migrate` step.

### Planets

Planets are data-driven. To add one, add its image to `assets/planets/`, its accent color to `COLORS.planets` and an entry to `PLANETS_DATA` that follows the `Planet` type. No screen code should need to change.

## Animations and Performance

- Use **React Native Reanimated 4** for all animation. Animations run on the UI thread.
- Never call `setState` or write to a store on every scroll frame. Keep scroll positions in shared values and read them in `useAnimatedStyle`. Notify JS only when something settles or changes index.
- To call JS from a worklet, use `scheduleOnRN` from `react-native-worklets`. `runOnJS` is deprecated.
- Animate `transform` and `opacity`. Avoid animating SVG props, which redraw the whole SVG on each frame.
- Reuse the shared building blocks before writing new ones:
  - `@/shared/animations/transitions`: `SPRINGS`, `TIMINGS`, `ENTERING`, `EXITING`, `staggeredEntrance(order)`.
  - `@/shared/animations/useScrollReveal`: scroll-linked reveal for full-height paged sections.
  - `@/shared/components/space_backdrop/SpaceBackdrop`: the animated sky background, picked at random once per app session.
- Keep animations **subtle**: short durations, soft easing, small distances. The audience is kids, but the feel must stay professional.
- Wrap list items in `memo` and keep `renderItem`, callbacks and style objects stable.

## Haptics

Trigger vibration only through `haptics` from `@/shared/feedback/haptics` (`selection`, `tap`, `success`). It respects the user's setting in Settings. Never call `expo-haptics` directly.

## Verification

Run these before finishing any change:

```bash
npx tsc --noEmit                    # type check
npx expo install --check            # dependencies match the SDK
npx expo export --platform android  # the bundle builds
```

## Git

Do not create commits, branches or pushes unless the user explicitly asks for it.
