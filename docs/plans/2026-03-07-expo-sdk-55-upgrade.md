# Expo SDK 50-55 Upgrade Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Upgrade Expo SDK from 50 to 55 while keeping NativeWind v4 + Tailwind CSS v3 intact.

**Architecture:** Start from clean baseline (commit `6d04503`), bump only SDK and peer dependency versions. NativeWind 4.0.36 -> 4.2.2 for React 19 compatibility. No config file changes, no package manager changes, no styling system changes.

**Tech Stack:** Expo SDK 55, React 19.2.0, React Native 0.83.2, NativeWind 4.2.2, Tailwind CSS v3, Yarn

---

### Task 1: Create clean branch from baseline

**Step 1: Create branch from pre-upgrade commit**

```bash
git checkout 6d04503
git checkout -b chore/sdk-55-upgrade
```

**Step 2: Verify clean state**

```bash
git status
git log --oneline -1
```

Expected: HEAD at `6d04503`, clean working tree.

---

### Task 2: Upgrade apps/expo/package.json

**Files:**

- Modify: `apps/expo/package.json`

**Step 1: Update dependency versions**

Replace the full dependencies and devDependencies with SDK 55 compatible versions:

dependencies:

```
"@react-native-async-storage/async-storage": "1.21.0"        (keep)
"@react-native-community/datetimepicker": "8.6.0"             (was 7.7.0)
"@react-navigation/drawer": "^7"                              (was ^6.6.15)
"@stripe/stripe-react-native": "~0.35.1"                      (keep — verify later)
"app": "workspace:*"                                           (keep)
"expo": "^55.0.0"                                              (was ~50.0.20)
"expo-build-properties": "~55.0.7"                             (was ~0.11.1)
"expo-clipboard": "~55.0.6"                                    (was ~5.0.1)
"expo-constants": "~55.0.5"                                    (NEW — needed for SDK 55)
"expo-contacts": "~55.0.6"                                     (was ~12.8.2)
"expo-dev-client": "~55.0.6"                                   (was ~3.3.12)
"expo-device": "~55.0.7"                                       (was ~5.9.4)
"expo-file-system": "~55.0.6"                                  (NEW — often needed)
"expo-font": "~55.0.4"                                         (NEW — often needed)
"expo-image": "~55.0.3"                                        (was ~1.10.6)
"expo-keep-awake": "~55.0.3"                                   (NEW — dev convenience)
"expo-linear-gradient": "~55.0.6"                              (was ~12.7.2)
"expo-linking": "~55.0.4"                                      (was ~6.2.2)
"expo-localization": "~55.0.6"                                 (was ~14.8.4)
"expo-notifications": "~55.0.7"                                (was ~0.27.8)
"expo-router": "~55.0.0-preview.8"                             (was ~3.4.10)
"expo-secure-store": "~55.0.6"                                 (was ~5.0.1)
"expo-splash-screen": "~55.0.6"                                (was ~0.26.5)
"expo-status-bar": "~55.0.3"                                   (was ~1.11.1)
"nativewind": "^4.2.2"                                         (was ^4.0.36 — React 19 fix)
"react": "19.2.0"                                              (was 18.2.0)
"react-native": "0.83.2"                                       (was 0.73.6)
"react-native-calendar-picker": "^8.0.2"                       (keep)
"react-native-gesture-handler": "~2.30.0"                      (was ~2.14.0)
"react-native-reanimated": "~4.2.1"                            (was 3.6.2)
"react-native-safe-area-context": "~5.6.2"                     (was 4.8.2)
"react-native-screens": "~4.23.0"                              (was ~3.29.0)
"react-native-svg": "15.15.3"                                  (was 14.1.0)
"react-native-vector-icons": "^10.0.3"                         (keep)
"react-native-web": "~0.19.10"                                 (keep)
"react-native-webview": "13.6.4"                               (keep)
"react-native-worklets": "0.7.2"                               (NEW — required by reanimated 4)
```

Remove:

- `@react-native-firebase/app` (native module, removed in prior attempt)
- `@react-native-firebase/messaging` (native module, removed in prior attempt)

devDependencies:

```
"@babel/core": "^7.24.3"                                       (keep)
"@types/react": "^18.2.67"                                     (keep — RN types need this)
"@types/react-native-calendar-picker": "^8"                     (keep)
"tailwindcss": "^3.4.1"                                         (keep — NO upgrade)
"typescript": "^5.4.3"                                          (keep)
```

**Step 2: Verify JSON is valid**

```bash
node -e "require('./apps/expo/package.json')"
```

---

### Task 3: Upgrade packages/app/package.json

**Files:**

- Modify: `packages/app/package.json`

**Step 1: Update shared dependency versions**

dependencies (changes only):

```
"expo-checkbox": "~55.0.3"                                     (was ^2.7.0)
"expo-linear-gradient": "~55.0.6"                              (was ~12.7.2)
"expo-router": "~55.0.0"                                       (was ~3.4.8)
"nativewind": "^4.2.2"                                         (was ^4.0.36)
"react-native-reanimated": "~4.2.1"                            (was 3.6.2)
"react-native-safe-area-context": "~5.6.2"                     (was 4.8.2)
"@react-native-community/datetimepicker": "^8.6.0"             (was ^7.6.4)
```

devDependencies (changes only):

```
"react": "19.2.0"                                              (was 18.2.0)
"react-native": "0.83.2"                                       (was 0.73.6)
```

All other deps stay the same.

**Step 2: Verify JSON is valid**

```bash
node -e "require('./packages/app/package.json')"
```

---

### Task 4: Update apps/next/package.json

**Files:**

- Modify: `apps/next/package.json`

**Step 1: Update NativeWind version**

dependencies (changes only):

```
"nativewind": "^4.2.2"                                         (was ^4.0.36)
```

All other deps stay the same. Next.js and Storybook versions are independent of Expo SDK.

**Step 2: Verify JSON is valid**

```bash
node -e "require('./apps/next/package.json')"
```

---

### Task 5: Update app.json — remove Firebase plugins

**Files:**

- Modify: `apps/expo/app.json`

**Step 1: Remove Firebase plugin references**

In the `expo.plugins` array, remove:

- `"@react-native-firebase/app"`

Keep all other plugins.

Also add under `expo`:

```json
"newArchEnabled": true
```

(SDK 55 requires New Architecture.)

---

### Task 6: Install dependencies

**Step 1: Run yarn install**

```bash
yarn install
```

Expected: Lock file updates, no errors.

**Step 2: Run expo install --check to validate versions**

```bash
cd apps/expo && npx expo install --check
```

If it suggests version fixes, apply them with:

```bash
npx expo install --fix
```

**Step 3: Commit**

```bash
git add -A
git commit -m "chore(expo): upgrade SDK 50->55 with NativeWind 4.2.2

- Expo SDK 50 -> 55 (React 19.2, RN 0.83.2)
- NativeWind 4.0.36 -> 4.2.2 (React 19 ref fix)
- Keep Tailwind CSS v3, all configs untouched
- Remove @react-native-firebase (native module conflict)
- Bump peer deps: reanimated 4, screens 4, drawer 7"
```

---

### Task 7: Fix TypeScript errors

**Step 1: Check for type errors**

```bash
cd apps/expo && npx tsc --noEmit 2>&1 | head -50
```

**Step 2: Fix type errors iteratively**

Common expected issues:

- NativeWind `className` prop types — may need `react-native-override.d.ts` (copy from prior attempt at commit `7dc1a34`)
- `@react-navigation/drawer` v7 API changes — DrawerNavigationProp type changes
- React 19 type changes — ref callback return types

For className support, create `packages/app/react-native-override.d.ts` if needed:

```typescript
import 'react-native'
declare module 'react-native' {
  interface ViewProps {
    className?: string
  }
  interface TextProps {
    className?: string
  }
  interface ImageProps {
    className?: string
  }
  interface ScrollViewProps {
    className?: string
  }
  interface TextInputProps {
    className?: string
  }
  interface TouchableOpacityProps {
    className?: string
  }
  interface PressableProps {
    className?: string
  }
  interface FlatListProps<T> {
    className?: string
  }
}
```

**Step 3: Commit fixes**

```bash
git add -A
git commit -m "fix: resolve type errors for SDK 55 upgrade"
```

---

### Task 8: Verify build launches

**Step 1: Start Expo dev server**

```bash
cd apps/expo && npx expo start
```

Expected: Dev server starts without crash. Metro bundles successfully.

**Step 2: Test on simulator (if available)**

Press `i` for iOS simulator or `a` for Android.
Expected: App renders splash screen.

**Step 3: Check Next.js build (web)**

```bash
cd apps/next && yarn build
```

Expected: Build completes (warnings OK, errors not OK).

---

### Task 9: Fix runtime issues

This is an iterative task. Common issues after SDK 55 upgrade:

1. **Reanimated 4 breaking changes** — layout animations API changed
2. **expo-router v55 API changes** — check import paths
3. **react-native-screens v4** — modal presentation changes
4. **SafeAreaView** — react-native-safe-area-context v5 API

Fix each issue, commit separately with descriptive messages.

---

### Task 10: Final cleanup and commit

**Step 1: Format changed files**

```bash
npx prettier --write "apps/expo/**/*.{ts,tsx,js,json}" "packages/app/**/*.{ts,tsx,js,json}" "apps/next/**/*.{ts,tsx,js,json}"
```

**Step 2: Final commit**

```bash
git add -A
git commit -m "style: format code after SDK 55 upgrade"
```
