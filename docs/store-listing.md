# Garmin Connect IQ Store Listing — Hé-Kim-Koo (Route Field)

Index and submission checklist for the Garmin Connect IQ Developer Dashboard.

## Store Copy by Language

- **English (`eng`):** [store-listing-en.md](./store-listing-en.md)
- **Traditional Chinese (`zht`):** [store-listing-zht.md](./store-listing-zht.md)

---

## Submission Checklist

| Field | Value / File | Status / Notes |
| :--- | :--- | :--- |
| **App Name** | `Hé-Kim-Koo` | Matches `resources/strings/strings.xml` (`AppName`) |
| **App Type** | `Data Field` | Matches `manifest.xml` (`type="datafield"`) |
| **Category** | Outdoor / Navigation (Running, Cycling, Hiking) | Select primary category in Developer Dashboard |
| **Version** | `1.0.0` | Matches `manifest.xml` (or `v1.0.0` release tag) |
| **Supported Devices (29)** | Venu/Vivoactive (`venu2`, `venu2plus`, `venu2s`, `venu3`, `venu3s`, `venu441mm`, `venu445mm`, `vivoactive5`, `vivoactive6`), Forerunner (`fr165`, `fr165m`, `fr255`, `fr255m`, `fr255s`, `fr255sm`, `fr265`, `fr265s`, `fr57042mm`, `fr57047mm`, `fr955`, `fr965`, `fr970`), Epix/Fenix (`epix2`, `epix2pro42mm`, `epix2pro47mm`, `epix2pro51mm`, `fenix843mm`, `fenix847mm`, `fenix8pro47mm`) | Matches `manifest.xml` (`minApiLevel="3.2.0"`) |
| **Permissions** | `Positioning` | Matches `manifest.xml` |
| **Languages** | English (`eng`), Traditional Chinese (`zht`) | Matches `manifest.xml` (`resources/` & `resources-zht/`) |
| **Package File** | `bin/hekimkoo-release.iq` | Built via `make iq` or `v*` GitHub Release tag |
| **Store Icon (500×500)** | `store-assets/store-icon-500x500.png` | PNG, sRGB, non-black/non-transparent background |
| **Hero Image (1440×720)** | `store-assets/hero-1440x720.png`, `store-assets/hero-1440x720-zht.png` | PNG (EN & ZHT) |
| **Screenshots (1200×600)** | `store-assets/screenshot-1-navigation.jpg`, `store-assets/screenshot-2-preview.jpg`, `store-assets/screenshot-3-modes.jpg` | Watch-framed Store screenshots |
| **Privacy Policy URL** | Link to `PRIVACY.md` in repo | `https://github.com/huskyhsu/he-kim-koo/blob/main/PRIVACY.md` |
| **Support / Website URL** | `https://huskyhsu.github.io/he-kim-koo/` | Companion web converter & GitHub issue tracker |
