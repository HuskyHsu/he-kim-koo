<div align="center">

<img src="he-kim-koo-animated.svg" alt="Hé-Kim-Koo Logo" width="120" height="120" />

# Hé-Kim-Koo

**[English](README.md) | [繁體中文](README.zh-TW.md)**

100% offline Garmin GPS breadcrumb art navigation Data Field and interactive web route workstation for round AMOLED watches.

[![Connect IQ](https://img.shields.io/badge/Connect%20IQ-3.2%2B-007CC3?style=flat-square&logo=garmin&logoColor=white)](https://developer.garmin.com/connect-iq/)
[![AMOLED Devices](https://img.shields.io/badge/Devices-24%20Round%20AMOLED-122C64?style=flat-square)](#supported-devices)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![MapLibre GL](https://img.shields.io/badge/MapLibre-GL-396CB2?style=flat-square)](https://maplibre.org/)
[![Languages](https://img.shields.io/badge/Settings-eng%20%7C%20zht-10B981?style=flat-square)](resources-variants/zht/strings/strings.xml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

<br />

<a href="https://apps.garmin.com/apps/4b91aa6d-420e-41f2-af4d-72208720e081"><img src="store-assets/btn-connectiq-en.svg" height="54" alt="Garmin Connect IQ — Install on Watch" /></a>
&nbsp;&nbsp;
<a href="https://huskyhsu.github.io/he-kim-koo/"><img src="store-assets/btn-web-en.svg" height="54" alt="Web Companion — Route Converter & Simulator" /></a>

<br />

<img src="store-assets/hero-1440x720.png" alt="Hé-Kim-Koo Breadcrumb Art Navigation" width="820" />

</div>

## Overview

> _「日頭暗，揣無路，趕緊來，火金姑，做好心，來照路。」_<br />
> _"Ji̍t-thâu àm, tshuē-bô-lōo, kuánn-kín lâi, hé-kim-koo, tsuè-hó-sim, lâi tsiò-lōo."_<br />
> <sub>"As dusk falls and the path fades from sight—hurry here, little firefly, and kindly light the way."</sub><br />
> <sub>— Traditional Taiwanese nursery rhyme _Sai-pak-hōo_ (〈西北雨〉 / _Northwest Rain_), calling on fireflies to guide travelers home in the dark.</sub>

**Hé-Kim-Koo** (火金姑 / _hé-kim-ko͘_) is the Taiwanese Hokkien word for **firefly**—inspired by the folk rhyme above, where a firefly arrives at dusk to illuminate the path ahead. Built specifically for **Garmin AMOLED watches without native GPX import** (such as the **Venu** and **Vivoactive** series, alongside Forerunner, Epix, and Fenix), this custom Connect IQ Data Field brings a **100% offline, bioluminescent breadcrumb navigation** experience to outdoor activities (Run, Bike, Hike) for recreational urban GPS art and casual routes.

> [!IMPORTANT]
> **Web Companion Required:** The watch Data Field cannot read `.gpx` files directly. Before using it on your watch, convert your GPX route into a compact **Route String** (Google Encoded Polyline) using the free **[Web Route Companion](https://huskyhsu.github.io/he-kim-koo/)**, then paste it into Garmin Connect App Settings.

> [!WARNING]
> **For Recreational Urban GPS Art Only — Not for Mountaineering or Serious Outdoor Navigation.**
> Due to Garmin Data Field hardware and memory limits, every route is simplified to a maximum of **150 points** (≤ 2048 encoded characters) and renders **without any base map, streets, terrain, or elevation contours**. It is **not suitable for mountain hiking, backcountry trails, or safety-critical navigation**—it is intended for casual city GPX drawing and recreational park/street runs or rides. Always stay aware of your surroundings and use dedicated mapping tools when needed.

<div align="center">
  <img src="store-assets/workflow-en.svg" width="520" alt="Hé-Kim-Koo Workflow: 1. Web Route Companion 2. Garmin Connect App 3. Garmin Watch Offline Navigation" />
</div>

> [!NOTE]
> Supports **24 round AMOLED Garmin watches** (Connect IQ 3.2.0+) and requires only the `Positioning` permission. No route data ever leaves your browser or watch.

## Screenshots

### Watch Data Field

<div align="center">

|                               Live Navigation & Turn Cues                                |                              Full-Route Preview & Scale Bar                              |
| :--------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------: |
| <img src="store-assets/screenshot-1-navigation.jpg" width="400" alt="Live Navigation" /> | <img src="store-assets/screenshot-2-preview.jpg" width="400" alt="Full-Route Preview" /> |

<br />

|                        Auto-Switch: Route Preview (`> 250 m`) ➔ Live Navigation (`≤ 250 m`)                         |
| :-----------------------------------------------------------------------------------------------------------------: |
| <img src="store-assets/screenshot-3-modes.jpg" width="460" alt="Auto-Switch between Preview and Live Navigation" /> |

<sub>Shows the full-route overview while `> 250 m` from the track (or waiting for GPS), and automatically switches to heading-up Live Navigation once you approach within `250 m`.</sub>

</div>

### Web Route Companion

<div align="center">

**Mobile Workflow** — Import GPX / preset routes, preview on the 1:1 watch simulator, and copy the encoded polyline straight into Garmin Connect:

|                                1. Import & Route Map                                 |                                    2. 1:1 Watch Simulator                                    |                                          3. Direction & Copy Code                                          |
| :----------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------: |
| <img src="store-assets/web-mobile-map.png" width="250" alt="Web Mobile Route Map" /> | <img src="store-assets/web-mobile-watch.png" width="250" alt="Web Mobile Watch Simulator" /> | <img src="store-assets/web-mobile-export.png" width="250" alt="Web Mobile Settings and Copy Route Code" /> |

<br />

**Desktop Workstation** — Side-by-side route converter, MapLibre street map, and interactive AMOLED simulator:

|                                     Route Map View                                     |                                    Watch Preview Simulator                                     |
| :------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------: |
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
- **Bilingual App Settings (`eng` / `zht`)**: Garmin Connect mobile settings support English and Traditional Chinese, while keeping concise English labels on the watch screen.

## How to Use

### Step 1: Install the Data Field

Install **Hé-Kim-Koo (Route Field)** onto your watch from the **Garmin Connect IQ Store** (or see [Build from Source](#build-from-source) below to build and sideload manually).
Install **Hé-Kim-Koo** onto your watch from the **[Garmin Connect IQ Store](https://apps.garmin.com/apps/4b91aa6d-420e-41f2-af4d-72208720e081)** (or see [Build from Source](#build-from-source) below to build and sideload manually).

### Step 2: Generate a Route String

Open the **[Web Route Companion](https://huskyhsu.github.io/he-kim-koo/)**:

1. Choose a **Preset** route (you can also download its original `.gpx`), **Upload** your own `.gpx` / `.txt` file, or paste an existing **Polyline** string.
2. Choose **Forward** or **Reverse** direction and preview the route live on the **1:1 watch simulator**.
3. Click **Copy Garmin Route Code** to copy the encoded Google Polyline string.

> [!TIP]
> Don't have a `.gpx` file yet and want to draw your own route or GPS art? You can design and export a `.gpx` file on [gpx.studio](https://gpx.studio/app), then upload it to the Web Route Companion.

### Step 3: Add the 1-Field Data Screen & Paste Settings

1. On your watch, open an activity (e.g. Run, Walk, Bike) ➔ **Settings** (or **Activity Settings**) ➔ **Data Screens**.
2. Select **Add New** ➔ **Custom Data** (or pick an existing Data Screen to edit).
3. Open **Layout** and select **1 Field** (full-screen layout so the round compass and map fill the entire watch face).
4. Open **Data Fields**, tap the single field, choose **Connect IQ Fields** (or **Custom Data Fields**), and select **Hé-Kim-Koo**.
5. In the **Garmin Connect** mobile app, select your watch ➔ **Activities, Apps & More** ➔ **Data Fields** ➔ **Hé-Kim-Koo** ➔ **Settings**.
6. Paste your copied code into **Route String**, adjust any preferences below, and tap **Save**.

### How It Works & App Settings

- **Auto-Preview & Live Navigation:** When your distance to the track is `> 250 m` (or while waiting for GPS), the watch shows a **Full-Route Preview** with a scale bar and start-direction arrow (off-course alerts are suppressed). Once within `250 m`, it automatically switches to heading-up **Live Navigation**.
- **Off-Course Alert:** Stepping off the route triggers an `OFF COURSE` warning (and optional vibration) until you return to the track.
- **Free Walk Mode:** Leave **Route String** empty in settings to record a live glowing breadcrumb trail without a preset route.
- **Customizable Settings:** Configure **Map Range** (`50`–`1000` m), **Route Direction** (Forward / Reverse), **Directional Chevrons**, **Turn Cues**, and **Haptic Vibration** directly in Garmin Connect.

## Build from Source

### Web Route Companion (`web/`)

```bash
make web
# or: cd web && npm install && npm run dev
```

### Watch App (`.prg` / `.iq`)

Prerequisites: **Garmin Connect IQ SDK** and **Java** (`scripts/build.sh` auto-detects your local SDK and generates `developer_key.der` if missing).

```bash
make prg        # Build .prg for direct USB sideloading (venu2plus)
make iq         # Build .iq package for Garmin Connect IQ Store (24 devices)
make all        # Build both .prg and .iq
```

> [!TIP]
> In VS Code with the Monkey C extension, press `Cmd + Shift + B` to run build tasks or `F5` to launch the Connect IQ Simulator for offline testing.

### Manual Installation

- **USB Sideload (`.prg`):** Connect your watch (on macOS use [OpenMTP](https://openmtp.ganeshrp.com/) for MTP), copy `bin/hekimkoo.prg` into `/GARMIN/APPS/`, and safely eject.
- **Wireless Beta / Release (`.iq`):** Upload `bin/hekimkoo.iq` to the [Garmin Connect IQ Developer Dashboard](https://apps.garmin.com/developer/dashboard) and install via the **Connect IQ Store** phone app.

## Supported Devices

Declared in [manifest.xml](manifest.xml) (`minApiLevel="3.2.0"`, **29 round models** — 24 AMOLED + 5 MIP):

- **Venu & Vivoactive (9):** `venu2`, `venu2plus`, `venu2s`, `venu3`, `venu3s`, `venu441mm`, `venu445mm`, `vivoactive5`, `vivoactive6`
- **Forerunner (13):** `fr165`, `fr165m`, `fr255`, `fr255m`, `fr255s`, `fr255sm`, `fr265`, `fr265s`, `fr57042mm`, `fr57047mm`, `fr955`, `fr965`, `fr970`
- **Epix & Fenix (7):** `epix2`, `epix2pro42mm`, `epix2pro47mm`, `epix2pro51mm`, `fenix843mm`, `fenix847mm`, `fenix8pro47mm`

## Repository Structure

```text
he-kim-koo/
├── manifest.xml                        # Connect IQ manifest (29 devices, eng + zht)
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
├── resources-variants/                 # Variant resources (40–65px icons & zht strings)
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

| Document                                       | Description                                                                                                           |
| :--------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------- |
| [Architecture Plan](docs/architecture-plan.md) | Technical architecture, memory budget, and rendering pipeline                                                         |
| [Store Listing Guide](docs/store-listing.md)   | Garmin Connect IQ Store submission copy ([English](docs/store-listing-en.md) / [繁體中文](docs/store-listing-zht.md)) |
| [Privacy Policy](PRIVACY.md)                   | Zero-telemetry offline privacy statement                                                                              |
| [CI Workflow](.github/workflows/ci.yml)        | Settings sync, XML checks, Web tests, Connect IQ compile & Beta/Release `.iq` packaging                               |
| [Pages Workflow](.github/workflows/pages.yml)  | Automated GitHub Pages deployment from `web/dist`                                                                     |

## Disclaimer

_Garmin_, _Connect IQ_, _Venu_, _Vivoactive_, _Forerunner_, _Epix_, and _Fenix_ are trademarks of Garmin Ltd. or its subsidiaries. Hé-Kim-Koo is an independent open-source project and is not affiliated with or endorsed by Garmin.
