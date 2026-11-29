<p align="center">
  <img src="./he-kim-koo.svg" alt="Hé-Kim-Koo Logo" width="120" />
</p>

# Hé-Kim-Koo (Firefly) — Garmin GPS Breadcrumb Art Navigation Data Field

**Hé-Kim-Koo** (火金姑 / *hé-kim-ko͘*) is the Taiwanese Hokkien word for **firefly**. Just like fireflies illuminating a dark trail at night, this custom Garmin Connect IQ Data Field brings a **bioluminescent breadcrumb navigation** experience to **round AMOLED Garmin watches** (Venu, Vivoactive, Forerunner, Epix, and Fenix series; Connect IQ 3.2.0+) for **running, cycling, hiking, walking, and other outdoor GPS activities**.

Designed for **100% offline, zero-network** operation, Hé-Kim-Koo lets you run GPS art and custom routes without maps or cellular connectivity. Routes are compressed into ultra-compact **Google Encoded Polyline** strings using the companion web app and pasted into Garmin Connect App Settings. On the watch, the track decodes into a flat integer microdegree array ($< 1\text{ KB}$ heap memory) and renders with smooth heading-up projection, turn cue guidance, milestone sparks, and real-time off-course alerts.

---

## Project Structure

```text
.
├── manifest.xml                        # Connect IQ manifest (24 round AMOLED devices, minApiLevel 3.2.0, eng + zht, Positioning only)
├── monkey.jungle                       # Monkey C build configuration
├── PRIVACY.md                          # Privacy policy for Garmin Connect IQ Store
├── Makefile                            # Convenience targets (prg, iq, all, web, clean, key)
├── resources/
│   ├── drawables/
│   │   ├── drawables.xml               # Bitmap drawable resource declaration
│   │   └── launcher_icon.png           # 70x70 native AMOLED launcher icon
│   ├── settings/
│   │   ├── properties.xml              # Default property values
│   │   └── settings.xml                # App Settings schema (routeString up to 2048 chars, HUD & map toggles)
│   └── strings/
│       └── strings.xml                 # English (eng) string resources
├── resources-variants/
│   ├── icons/                          # Per-device launcher icons (54, 56, 60, 61, 65px)
│   └── zht/
│       └── strings/
│           └── strings.xml             # Traditional Chinese (zht) string resources
├── source/
│   ├── RouteApp.mc                     # App lifecycle & settings change listener
│   ├── RouteDataField.mc               # Core compute, heading-up projection, culling & vector rendering
│   ├── PolylineDecoder.mc              # Zero-GC Google Polyline microdegree decoder
│   ├── PreviewRenderer.mc              # Full-route thumbnail, scale bar & start guidance renderer
│   └── RouteTests.mc                   # Monkey C unit tests
├── web/                                # Web Companion (React 19, Vite, Tailwind, MapLibre GL)
│   ├── src/
│   │   ├── components/                 # 3-step GPX converter, MapLibre route view, 1:1 watch simulator
│   │   ├── data/                       # Curated sample routes & watch profiles
│   │   └── lib/                        # GPX simplification engine, polyline encoder & watch canvas renderer
│   └── package.json                    # Scripts: dev, build, preview, test (Vitest)
├── docs/
│   ├── architecture-plan.md            # Architecture and technical specifications
│   └── store-listing.md                # Ready-to-paste Garmin Connect IQ Store submission copy (eng & zht)
└── .github/workflows/
    ├── ci.yml                          # Tests, Connect IQ compile checks & Beta/Release .iq packaging
    └── pages.yml                       # Automated GitHub Pages deployment for web/
```

---

## Quick Start Guide

### Step 1: Generate a Route String (`web/` Companion App)

Use the **web** companion workstation (hosted via GitHub Pages or run locally):

```bash
make web
# or: cd web && npm install && npm run dev
```

1. Open the web companion and **import a `.gpx` file** (or choose a curated sample route).
2. The client-side GPX engine automatically performs:
   - **Corner Preservation ($> 45^\circ$)**: Locks sharp turning angles to preserve GPS art shapes and text strokes.
   - **Dynamic Binary-Search RDP Simplification**: Converges cleanly to an optimal point budget for watch memory.
   - **Google Polyline Encoding**: Produces a compact ASCII string (typically 300–500 characters; supported up to 2048 characters).
3. Preview the route live on the **1:1 Venu 2 Plus AMOLED simulator** and click **Copy Route String**.

---

### Step 2: Build the Watch App

#### Method A: Automated CLI (`make` / `build.sh`)

```bash
# 1. Build .prg for direct USB sideloading to the watch
make prg        # or: ./scripts/build.sh prg

# 2. Build .iq package for Garmin Connect IQ Store
make iq         # or: ./scripts/build.sh iq

# 3. Build both .prg and .iq
make all        # or: ./scripts/build.sh all
```

*`scripts/build.sh` automatically detects your installed Connect IQ SDK, configures Java, and generates `developer_key.der` if one is not present.*

#### Method B: VS Code / IDE Tasks

Press `Cmd + Shift + B` and select **"Build All (.prg & .iq)"**, **"Build .prg (USB Sideload to Watch)"**, or **"Build .iq (Connect IQ Store Beta)"**.

---

### Step 3: Install onto Your Garmin Watch

#### Option A: USB Sideload (Local Testing)

1. **Connect Watch**:
   - **macOS**: Garmin watches use MTP mode — open [OpenMTP](https://openmtp.ganeshrp.com/) or Android File Transfer.
   - **Windows**: The watch appears directly in File Explorer.
2. **Copy Binary**: Place `bin/hekimkoo.prg` into `/GARMIN/APPS/` on the watch.
3. **Eject & Disconnect** the USB cable.

#### Option B: Wireless Install via Garmin Connect IQ Store

1. Build `bin/hekimkoo.iq` with `make iq` (or download the signed artifact from GitHub Actions).
2. Upload the `.iq` package to the [Garmin Connect IQ Developer Dashboard](https://apps.garmin.com/developer/dashboard) (as a Beta or public release).
3. Open the **Connect IQ Store** mobile app and tap **Install** to sync wirelessly over Bluetooth.

---

### Step 4: Add the Data Field & Configure Settings

1. **Enable on the Watch**:
   - Press the top-right button ➔ select any outdoor activity (e.g., **Run**, **Bike**, or **Hike**).
   - Long-press the bottom-right button ➔ **[Activity] Settings** ➔ **Data Screens**.
   - Select or add a **1-Field (full-screen)** layout.
   - Assign the field to **Custom Data Fields** ➔ **He-Kim-Koo (Route Field)**.
2. **Paste Route & Customize in Garmin Connect**:
   - Open the **Garmin Connect** mobile app ➔ select your watch (e.g. **Venu 2 Plus**) ➔ **Activities, Apps & More** ➔ **Data Fields** ➔ **He-Kim-Koo (Route Field)** ➔ **Settings**.
   - Paste your polyline into **Route String** and adjust any preferences:
     - **Route Direction**: Forward (Original) or Reverse (Inverted)
     - **Map View Range (Meters)**: `50`–`1000` m (default: `175` m)
     - **Show Direction Chevrons**: Toggle 50 m / 250 m directional chevrons
     - **Dim Completed Path**: Dim traversed segments while keeping the upcoming route bright cyan
     - **Corner Anchor Dots**: Display glowing beacon dots at sharp intersections
     - **Upcoming Turn Cue (<60m)**: Show compact turn indicator badge before corners
     - **Remaining & Progress %**: Show remaining distance and completion percentage at the bottom
     - **Haptic Vibration Alerts**: Brief vibration for imminent turns ($\le 20\text{ m}$), off-course alerts, and route completion
   - Tap **Save** — the watch updates immediately.

---

## Supported Devices (24 Round AMOLED Models)

Declared in `manifest.xml` (`minApiLevel="3.2.0"`):

- **Venu & Vivoactive AMOLED (9):** `venu2`, `venu2plus`, `venu2s`, `venu3`, `venu3s`, `venu441mm`, `venu445mm`, `vivoactive5`, `vivoactive6`
- **Forerunner AMOLED (8):** `fr165`, `fr165m`, `fr265`, `fr265s`, `fr57042mm`, `fr57047mm`, `fr965`, `fr970`
- **Epix & Fenix AMOLED (7):** `epix2`, `epix2pro42mm`, `epix2pro47mm`, `epix2pro51mm`, `fenix843mm`, `fenix847mm`, `fenix8pro47mm`

---

## Core Technical Features

| Feature | Description |
| :--- | :--- |
| **Bioluminescent AMOLED Theme** | Deep black AMOLED canvas, Electric Cyan (4 px) upcoming route, Dimmed Slate-Cyan (3 px) completed path with active segment split, and a bioluminescent firefly-green GPS chevron cursor with crisp white border. |
| **Turn Cue Guidance (TBT)** | $O(1)$ real-time turn guidance within 60 m of precomputed sharp corners ($\ge 38^\circ$): dual-stage vector badges (slate-blue approaching vs. amber imminent at $\le 20\text{ m}$) showing turn direction and remaining distance. |
| **Directional Chevrons (50m / 250m Gauge)** | Subtle `>` chevrons every 50 m and prominent bold `>` chevrons every 250 m along visible segments. Automatically dim once passed, and can be toggled or inverted (**Forward / Reverse**). |
| **Comet Stream & 20m Milestone Sparks** | 24-point comet wake (5 m step) paired with **20-meter ground-locked milestone sparks** (10 dots covering 200 m) that remain anchored in world coordinates and fade in place as a live distance gauge. |
| **Multi-Sensor Heading & Adaptive Alpha** | Fuses GPS Doppler track ($> 1.4\text{ m/s}$), a 4-sample accumulated displacement window ($0.6\text{–}1.4\text{ m/s}$), and stationary deadband ($< 0.6\text{ m/s}$) with electronic compass sanity checks and dynamic smoothing ($\alpha = 0.12\text{–}0.45$). |
| **Full-Route Preview Mode** | Activates automatically when out-of-range ($> 250\text{ m}$) or waiting for GPS: auto-scaled route thumbnail, adaptive scale bar, total distance capsule, and radial start-guidance arrow. |
| **Free-Exploration Mode** | Displays the heading-up cursor, live comet wake, milestone sparks, and a top `NO ROUTE` capsule when no route string is configured. |
| **Robust Off-Course Detection** | High-contrast `OFF COURSE (+XXm)` alert banner triggered after 3 consecutive samples $> 35\text{ m}$, with $\le 25\text{ m}$ hysteresis recovery and low-accuracy GPS rejection. |
| **Flat Microdegree Integer Array** | Stores coordinates in flat `Array<Number>` ($10^{-5}$ deg) with a packed 32-bit bitfield visited array ($< 20\text{ B}$), keeping route memory under $1\text{ KB}$ to prevent OOM crashes. |
| **Dynamic Viewport Culling** | Skips 2D projection and drawing for segments outside `mapRange * 1.30`, conserving CPU cycles and AMOLED battery life. |

---

## CI/CD & Release Workflow

- **CI Verification (`.github/workflows/ci.yml`)**:
  - **Settings Sync & XML Validation**: Runs `node --test tests/*.test.mjs` and validates `manifest.xml` and all `resources*/**/*.xml` files (including `resources/` and `resources-zht/`).
  - **Web Build & Test**: Runs `npx tsc --noEmit`, `npm test` (Vitest), and `npm run build` in `web/`.
  - **Garmin Connect IQ Compile Check**: Compiles both the release `.prg` (`-w -r`) and unit-test `.prg` (`-w -t`) for `venu2plus`.
  - **Signed `.iq` & `.prg` Packaging** (on non-PR pushes, using `GARMIN_DEVELOPER_KEY_BASE64` in the `key` environment):
    - **Branch pushes** build a **Beta** package (`1.0.<run_number>`, `He-Kim-Koo (Beta)`).
    - **Tag pushes (`v*`, e.g., `v1.0.0`)** build a **Release** package using `GARMIN_RELEASE_APP_ID` (GitHub Environment Variable or Secret) and set the `manifest.xml` version directly from the tag.
- **GitHub Pages (`.github/workflows/pages.yml`)**:
  - Automatically builds and deploys `web/dist` to GitHub Pages whenever `web/**` is updated on `main` or `master` (supports optional `VITE_CARTO_API_KEY`).

---

## Offline Simulator Testing

To test in the Connect IQ Simulator (VS Code):

1. Press `F5` to launch the Connect IQ simulator for `venu2plus`.
2. In the simulator menu, select **Simulation** ➔ **FIT Data** ➔ **Simulate Data** (or load a recorded GPX track).
3. Open **File** ➔ **Edit Persistent Storage** ➔ **Edit Properties** and paste a Polyline string into `routeString` to verify decoding, rendering, turn cues, and off-course alerts.
