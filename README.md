# The Better Self — "Become someone you respect."

A private, offline character-development app: daily missions, a six-quality monthly calendar, patience
training, an emotional-intelligence simulator, impulse tracking, boundary scripts, a journal, a lesson
library, analytics, reminders, PIN lock, and JSON backup/restore.

**Everything is stored on your device (IndexedDB). No account, no servers, no analytics.**

## Status — read this first

| Deliverable | Status |
|---|---|
| Source code (React + TypeScript + Vite) | ✅ complete |
| PWA (`dist/`, manifest, service worker, offline) | ✅ built and tested (41 automated browser tests) |
| Capacitor Android project (`android/`) | ✅ generated and synced with the latest web build |
| **Compiled APK** | ❌ **not built.** The build environment had no Android SDK and blocked the Gradle/Google download hosts. You build it with one command (below). |

## Option A — Install the PWA on your phone (fastest, ~5 minutes)

A PWA can only be installed from an **HTTPS** address, so the `dist/` folder must be hosted once.
Any free static host works (data still stays on your phone, the host only serves the app files):

1. Go to https://app.netlify.com/drop (or Cloudflare Pages / GitHub Pages) and drag in the `dist` folder
   (or unzip `the-better-self-pwa-dist.zip`).
2. Open the resulting https address in **Chrome on Android**.
3. Chrome menu (⋮) → **Install app** (or **Add to Home screen**). It now opens full-screen like any app and works offline.

PWA limitation: reminders only fire while the app is open. Use the APK for reminders in the background.

## Option B — Build the APK yourself

### B1. Android Studio (most reliable)
Requirements: Node 22+, JDK 21, Android Studio (installs the Android SDK).
```bash
npm install
npm run build
npx cap sync android
npx cap open android        # opens Android Studio; wait for Gradle sync
```
In Android Studio: **Build → Build Bundle(s)/APK(s) → Build APK(s)**. The file is
`android/app/build/outputs/apk/debug/app-debug.apk`.

### B2. Command line only
With the Android SDK installed and `ANDROID_HOME` set:
```bash
npm install && npm run android:apk
```

### B3. No Android Studio: build on GitHub
Push the project to a private GitHub repo, then Actions → **Build APK** → Run workflow →
download the `the-better-self-apk` artifact. (Optional; the workflow file is in `.github/workflows/`.
It was written but could not be run from this environment.)

### Install the APK
Copy `app-debug.apk` to your phone, open it, and allow "Install unknown apps" for your file manager when asked.
A debug-signed APK is fine for personal use. For Play Store distribution you would need a release keystore.
Compatible with Android 7.0+ (minSdk 24).

Notifications: on first enabling a reminder Android 13+ asks for notification permission.

## Using the app

* **Home**: today's mission, today's practice dial, monthly consistency, patience and EI trackers, journal shortcuts, wisdom.
* **Calendar**: tap a day to rate each of six qualities Practiced / Partly / Not today (tap again to clear). Past days stay editable. History is never reset; a missed day only means an empty ring.
* **Training**: patience (STOP guided practice, delay timer, 18 exercises), simulator (8 situations × 4 responses), impulses (tally, conscious-decision log, levelled challenges), respect and boundary scripts, and 10 lessons.
* **Journal**: evening reflection (8 questions) and free notes, autosaved, searchable, unlimited.
* **Progress**: monthly/weekly/30-day trend charts, per-quality progress, activity counts. Scores are *self-reported practice*, not a measure of personality.
* **Settings** (gear on Home/Progress): reminders, PIN lock, backup/restore, erase.

### How the numbers are defined
* *Practice day*: a day with at least one quality marked Practiced or Partly.
* *Monthly consistency*: practice days ÷ days elapsed in that month.
* *Depth*: average of (Practiced = 1, Partly = 0.5) across six qualities, over practice days.
* *Per-quality %*: (Practiced = 1, Partly = 0.5) summed ÷ days elapsed.
* *Run*: consecutive practice days. Your best run is preserved permanently.

## Privacy notes
* Data is in the app's local database. Journal text is never sent anywhere.
* Android auto-backup to Google is **disabled** in the manifest so journal data isn't copied to the cloud.
* Backups are files you export yourself (Settings → Export backup) and store wherever you choose. If you pick Drive in the share sheet, that is your explicit action.
* The Android manifest keeps Capacitor's default `INTERNET` permission. The app itself makes no network calls. You can delete that line in `android/app/src/main/AndroidManifest.xml` for extra assurance (untested here, so verify the app still launches).
* PIN lock deters casual access; it does not encrypt the stored data. Treat backups as sensitive files.

## Project layout
```
src/            React + TypeScript app (screens/, content/, store, stats, db)
public/         icons
dist/           built PWA (generated)
android/        Capacitor Android project
tests/e2e.py    Playwright tests:  npm run build && python3 tests/e2e.py
```
Dev: `npm run dev`. Content (missions, scenarios, lessons) lives in `src/content/` as plain TypeScript arrays you can edit.

## Tested
41 automated checks in Chromium at phone size: navigation, calendar marking and editing past months, persistence across reload,
journal autosave and search, training modules, impulse log and level locks, backup export → erase → restore, PIN lock
(wrong/right PIN), reminder UI, offline after reload, manifest, no horizontal overflow, no console errors.

**Not tested** (no device/emulator was available): the compiled Android build, native local notifications,
native share-sheet backup, the Android back-button handling, and edge-to-edge layout on real hardware.
Please report anything odd on first run.
