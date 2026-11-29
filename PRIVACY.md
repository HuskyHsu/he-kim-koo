# Privacy Policy — Hé-Kim-Koo (Route Field)

**Effective Date:** November 2026

**Hé-Kim-Koo (Route Field)** is an open-source, offline-only Garmin Connect IQ Data Field. We respect your privacy and designed this app so that **zero personal or location data ever leaves your watch**.

---

## 1. Data Collection & Transmission

- **No Data Collected:** Hé-Kim-Koo does **not** collect, store externally, sell, or transmit any personal information, activity metrics, routes, or location data to any server, cloud service, or third party.
- **100% Offline Operation:** The Connect IQ app has **no internet or network permissions** (`Communications` is not requested). All route decoding, map projection, turn cue calculation, and off-course detection run locally on your Garmin device.

## 2. Permissions Used

The app requests only the following Garmin Connect IQ permission in `manifest.xml`:

- **`Positioning` (GPS):** Used strictly in real time on your watch to:
  - Render your current position and heading-up breadcrumb trail on the screen.
  - Calculate distance to upcoming turns, route progress, and off-course alerts.
  - Render your local comet wake and milestone sparks.

Your GPS coordinates are processed in memory during your activity and are never transmitted by this Data Field.

## 3. App Settings & Route Strings

- Route strings (`routeString`) and display preferences you enter in **Garmin Connect App Settings** are stored locally by Garmin's standard Connect IQ property storage on your phone and synced directly to your watch via Bluetooth.
- The **web** GPX-to-Polyline companion tool (`web/`) converts GPX files into encoded polyline strings locally in your browser.

## 4. Contact

If you have questions about this Privacy Policy, please open an issue in the project repository on GitHub.
