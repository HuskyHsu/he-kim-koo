<div align="center">

<img src="he-kim-koo-animated.svg" alt="Hé-Kim-Koo Logo" width="120" height="120" />

# Hé-Kim-Koo

**[English](README.md) | [繁體中文](README.zh-TW.md)**

**[Web Route Converter & Watch Simulator →](https://huskyhsu.github.io/he-kim-koo/)**

100% offline Garmin GPS breadcrumb art navigation Data Field and interactive web route workstation for round AMOLED watches.

[![Connect IQ](https://img.shields.io/badge/Connect%20IQ-3.2%2B-007CC3?style=flat-square&logo=garmin&logoColor=white)](https://developer.garmin.com/connect-iq/)
[![AMOLED Devices](https://img.shields.io/badge/Devices-24%20Round%20AMOLED-122C64?style=flat-square)](#supported-devices)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![MapLibre GL](https://img.shields.io/badge/MapLibre-GL-396CB2?style=flat-square)](https://maplibre.org/)
[![Languages](https://img.shields.io/badge/Settings-eng%20%7C%20zht-10B981?style=flat-square)](resources-variants/zht/strings/strings.xml)

<br />

<img src="store-assets/hero-1440x720.png" alt="Hé-Kim-Koo Breadcrumb Art Navigation" width="820" />

</div>

## Overview

**Hé-Kim-Koo** (火金姑 / *hé-kim-ko͘*) is the Taiwanese Hokkien word for **firefly**. Just like fireflies illuminating a dark trail at night, this custom Garmin Connect IQ Data Field brings a **bioluminescent breadcrumb navigation** experience to **round AMOLED Garmin watches** for outdoor activities (Run, Bike, Hike).

Designed for **100% offline, zero-network** operation, Hé-Kim-Koo lets you run GPS art and custom routes without maps or cellular connectivity. Routes are compressed into ultra-compact **Google Encoded Polyline** strings in the web companion and pasted into Garmin Connect App Settings. On the watch, the track decodes into a flat integer microdegree array (< 1 KB heap memory) and renders with smooth heading-up projection, turn cue guidance, milestone sparks, and real-time off-course alerts.

> [!WARNING]
> **For Recreational Urban GPS Art Only — Not for Mountaineering or Serious Outdoor Navigation.**
> Because GPX tracks undergo point simplification/compression to fit watch memory limits and the Data Field renders **without any base map, streets, terrain, or elevation contours**, it is **not suitable for mountain hiking, backcountry trails, or safety-critical navigation**. It is intended for casual city GPX drawing and recreational park/street runs or rides. Always stay aware of your surroundings and use dedicated mapping tools when needed.

```mermaid
flowchart LR
    subgraph Sources["Route Sources"]
        P["Preset GPX Library"]
        U["Custom .gpx / .txt"]
        L["Existing Polyline"]
    end

    WEB["Web Companion<br/>Corner-Preserving RDP · Watch Simulator"]
    GCM["Garmin Connect App<br/>Paste Route String in Settings"]
    WATCH["Garmin Watch Data Field<br/>Microdegree Array · Heading-Up HUD"]

    Sources --> WEB
    WEB -->|"Encoded Polyline<br/>(≤ 2048 chars)"| GCM
    GCM -->|"Bluetooth Sync"| WATCH
```

> [!NOTE]
> Supports **24 round AMOLED Garmin watches** (Connect IQ 3.2.0+) and requires only the `Positioning` permission. No route data ever leaves your browser or watch.

## Screenshots

### Watch Data Field

<div align="center">

| Live Navigation & Turn Cues | Full-Route Preview & Scale Bar |
| :---: | :---: |
| <img src="store-assets/screenshot-1-navigation.jpg" width="400" alt="Live Navigation" /> | <img src="store-assets/screenshot-2-preview.jpg" width="400" alt="Full-Route Preview" /> |

<br />

| Auto-Switch: Route Preview (`> 250 m`) ➔ Live Navigation (`≤ 250 m`) |
| :---: |
| <img src="store-assets/screenshot-3-modes.jpg" width="460" alt="Auto-Switch between Preview and Live Navigation" /> |

<sub>Shows the full-route overview while `> 250 m` from the track (or waiting for GPS), and automatically switches to heading-up Live Navigation once you approach within `250 m`.</sub>

</div>

### Web Route Companion (Mobile-First & Desktop)

<div align="center">

**Mobile Workflow** — Import GPX / preset routes, preview on the 1:1 watch simulator, and copy the encoded polyline straight into Garmin Connect:

| 1. Import & Route Map | 2. 1:1 Watch Simulator | 3. Direction & Copy Code |
| :---: | :---: | :---: |
| <img src="store-assets/web-mobile-map.png" width="250" alt="Web Mobile Route Map" /> | <img src="store-assets/web-mobile-watch.png" width="250" alt="Web Mobile Watch Simulator" /> | <img src="store-assets/web-mobile-export.png" width="250" alt="Web Mobile Settings and Copy Route Code" /> |

<br />

**Desktop Workstation** — Side-by-side route converter, MapLibre street map, and interactive AMOLED simulator:

| Route Map View | Watch Preview Simulator |
| :---: | :---: |
| <img src="store-assets/web-desktop-map.png" width="420" alt="Web Desktop Route Map" /> | <img src="store-assets/web-desktop-watch.png" width="420" alt="Web Desktop Watch Simulator" /> |

</div>

## Features

- **Web Route Workstation (`web/`)**: 3-tab source switcher (**Presets** with original `.gpx` download, **Upload GPX** with corner-preserving RDP simplification, and **Polyline** direct preview) plus **Free Walk** mode, MapLibre GL map view (OSM / Voyager / Dark Matter + `Compare Raw`), and a 1:1 interactive watch simulator.
- **Bioluminescent AMOLED Theme**: Deep black AMOLED canvas, Electric Cyan upcoming route, dimmed Slate-Cyan completed segments, and a firefly-green GPS chevron cursor with a crisp white border.
- **Turn Cue Guidance & Haptics**: `O(1)` real-time turn guidance within 60 m of precomputed sharp corners (≥ 38°), with dual-stage badges and brief haptic vibration for imminent turns (≤ 20 m), off-course alerts, and completion.
- **Directional Chevrons & Milestone Sparks**: 50 m / 250 m directional chevrons along visible segments (supporting Forward / Reverse) paired with a 24-point comet wake and 20 m ground-locked milestone sparks.
- **Multi-Sensor Heading & Adaptive Smoothing**: Fuses GPS Doppler track, a 4-sample displacement window, and stationary deadband with compass sanity checks (α = 0.12–0.45).
- **Preview & Free Walk Modes**: Automatically stays in **Full-Route Preview** (auto-scaled route thumbnail, scale bar, and radial start-guidance arrow, with off-course alerts suppressed) while your nearest distance to the track is `> 250 m` or waiting for GPS, and switches seamlessly to heading-up **Live Navigation** once within `250 m`; supports `NO ROUTE` free-exploration breadcrumb tracking.
- **Ultra-Low Memory & Viewport Culling**: Stores coordinates in flat integer arrays (10⁻⁵ deg) with a packed 32-bit bitfield (< 1 KB total heap) and skips rendering outside `mapRange * 1.30`.
- **Bilingual App Settings (`eng` / `zht`)**: Garmin Connect mobile settings support English and Traditional Chinese, while keeping concise English labels on the watch HUD.

## Getting Started

### Step 1: Generate a Route String (`web/`)

Use the **[Web Route Companion](https://huskyhsu.github.io/he-kim-koo/)** online or run it locally:

```bash
make web
# or: cd web && npm install && npm run dev
```

1. Choose a **Preset** route (or download its original `.gpx`), **Upload** your own `.gpx` / `.txt` file, or **Preview** an existing Polyline string.
2. Adjust settings and preview live on the **1:1 watch simulator**.
3. Click **Copy Route String** to copy the encoded Google Polyline.

> [!TIP]
> Don't have a `.gpx` file yet and want to draw your own route or GPS art? You can design and export a `.gpx` file on [gpx.studio](https://gpx.studio/app), then upload it to the Web Route Companion.

### Step 2: Build the Watch App

Prerequisites: **Garmin Connect IQ SDK** and **Java** (`scripts/build.sh` auto-detects your local SDK and generates `developer_key.der` if missing).

```bash
make prg        # Build .prg for direct USB sideloading (venu2plus)
make iq         # Build .iq package for Garmin Connect IQ Store (24 devices)
make all        # Build both .prg and .iq
```

> [!TIP]
> In VS Code with the Monkey C extension, press `Cmd + Shift + B` to run build tasks or `F5` to launch the Connect IQ Simulator for offline testing.

### Step 3: Install onto Your Garmin Watch

- **USB Sideload (`.prg`)**: Connect your watch (on macOS use [OpenMTP](https://openmtp.ganeshrp.com/) for MTP), copy `bin/hekimkoo.prg` into `/GARMIN/APPS/`, and safely eject.
- **Wireless Beta / Release (`.iq`)**: Upload `bin/hekimkoo.iq` to the [Garmin Connect IQ Developer Dashboard](https://apps.garmin.com/developer/dashboard) and install via the **Connect IQ Store** phone app.

### Step 4: Add the Data Field & Configure Settings

1. On your watch: **Activity** ➔ **Settings** ➔ **Data Screens** ➔ **1-Field (full-screen)** ➔ **Custom Data Fields** ➔ **He-Kim-Koo (Route Field)**.
2. In the **Garmin Connect** mobile app: **Watch** ➔ **Activities, Apps & More** ➔ **Data Fields** ➔ **He-Kim-Koo (Route Field)** ➔ **Settings**.
3. Paste your polyline into **Route String**, tune range (`50`–`1000` m), direction, chevrons, turn cues, or haptics, and tap **Save**.

## Supported Devices

Declared in [manifest.xml](manifest.xml) (`minApiLevel="3.2.0"`, **24 round AMOLED models**):

- **Venu & Vivoactive (9):** `venu2`, `venu2plus`, `venu2s`, `venu3`, `venu3s`, `venu441mm`, `venu445mm`, `vivoactive5`, `vivoactive6`
- **Forerunner (8):** `fr165`, `fr165m`, `fr265`, `fr265s`, `fr57042mm`, `fr57047mm`, `fr965`, `fr970`
- **Epix & Fenix (7):** `epix2`, `epix2pro42mm`, `epix2pro47mm`, `epix2pro51mm`, `fenix843mm`, `fenix847mm`, `fenix8pro47mm`

## Repository Structure

```text
he-kim-koo/
├── manifest.xml                        # Connect IQ manifest (24 AMOLED devices, eng + zht)
├── monkey.jungle                       # Build config (zht strings & per-device icon paths)
├── Makefile                            # Targets: prg, iq, all, web, clean, key
├── he-kim-koo.svg                      # Brand vector logo
├── PRIVACY.md                          # Privacy policy for Connect IQ Store
├── source/                             # Monkey C Data Field source
│   ├── RouteApp.mc                     # App lifecycle & settings listener
│   ├── RouteDataField.mc               # Heading-up projection, culling & AMOLED HUD
│   ├── PolylineDecoder.mc              # Zero-GC Google Polyline microdegree decoder
│   ├── PreviewRenderer.mc              # Full-route thumbnail & start guidance renderer
│   └── RouteTests.mc                   # Monkey C unit tests
├── resources/                          # Base resources (70x70 icon, settings, eng strings)
├── resources-variants/                 # Variant resources (54–65px icons & zht strings)
├── web/                                # Web Companion (React 19, Vite, Tailwind, MapLibre GL)
│   ├── src/components/                 # 3-step converter, MapLibre view, 1:1 watch simulator
│   ├── src/data/                       # Preset GPX routes & watch profiles
│   └── src/lib/                        # GPX simplification, polyline codec & canvas renderer
├── tests/                              # Config & settings sync tests (node --test)
├── scripts/build.sh                    # Connect IQ SDK auto-detection & packaging script
├── store-assets/                       # Store hero banners, screenshots & raw captures
├── docs/                               # Architecture specs & store listing copy
└── .github/workflows/                  # CI verification (.iq/.prg) & GitHub Pages deploy
```

## Documentation & CI/CD

| Document | Description |
| :--- | :--- |
| [Architecture Plan](docs/architecture-plan.md) | Technical architecture, memory budget, and rendering pipeline |
| [Store Listing Guide](docs/store-listing.md) | Garmin Connect IQ Store submission copy ([English](docs/store-listing-en.md) / [繁體中文](docs/store-listing-zht.md)) |
| [Privacy Policy](PRIVACY.md) | Zero-telemetry offline privacy statement |
| [CI Workflow](.github/workflows/ci.yml) | Settings sync, XML checks, Web tests, Connect IQ compile & Beta/Release `.iq` packaging |
| [Pages Workflow](.github/workflows/pages.yml) | Automated GitHub Pages deployment from `web/dist` |

## Disclaimer

_Garmin_, _Connect IQ_, _Venu_, _Vivoactive_, _Forerunner_, _Epix_, and _Fenix_ are trademarks of Garmin Ltd. or its subsidiaries. Hé-Kim-Koo is an independent open-source project and is not affiliated with or endorsed by Garmin.
