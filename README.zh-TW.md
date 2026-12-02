<div align="center">

<img src="he-kim-koo-animated.svg" alt="Hé-Kim-Koo Logo" width="120" height="120" />

# Hé-Kim-Koo（火金姑）

**[English](README.md) | [繁體中文](README.zh-TW.md)**

專為 Garmin 圓形 AMOLED 錶款打造的 100% 離線 GPS 軌跡藝術導航 Data Field 與互動式路線助手網站。

[![Connect IQ](https://img.shields.io/badge/Connect%20IQ-3.2%2B-007CC3?style=flat-square&logo=garmin&logoColor=white)](https://developer.garmin.com/connect-iq/)
[![AMOLED Devices](https://img.shields.io/badge/Devices-24%20Round%20AMOLED-122C64?style=flat-square)](#支援錶款)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![MapLibre GL](https://img.shields.io/badge/MapLibre-GL-396CB2?style=flat-square)](https://maplibre.org/)
[![Languages](https://img.shields.io/badge/Settings-eng%20%7C%20zht-10B981?style=flat-square)](resources-variants/zht/strings/strings.xml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

<br />

<a href="https://apps.garmin.com/zh-TW/apps/4b91aa6d-420e-41f2-af4d-72208720e081"><img src="store-assets/btn-connectiq-zht.svg" height="54" alt="Garmin Connect IQ — 前往 Garmin 商店安裝" /></a>
&nbsp;&nbsp;
<a href="https://huskyhsu.github.io/he-kim-koo/"><img src="store-assets/btn-web-zht.svg" height="54" alt="Web Companion — 網頁路線轉換與模擬器" /></a>

<br />

<img src="store-assets/hero-1440x720-zht.png" alt="Hé-Kim-Koo 螢光麵包屑軌跡導航" width="820" />

</div>

## 專案簡介

> *「日頭暗，揣無路，趕緊來，火金姑，做好心，來照路。」*<br />
> <sub>「天色已暗、找不到路，快點來吧，螢火蟲，行行好心來照亮前方的路。」</sub><br />
> <sub>—— 臺灣經典童謠〈西北雨〉（*Ji̍t-thâu àm, tshuē-bô-lōo, kuánn-kín lâi, hé-kim-koo, tsuè-hó-sim, lâi tsiò-lōo.*）</sub>

**Hé-Kim-Koo（火金姑）** 取自台語的「螢火蟲」之意，靈感正是來自這首傳唱已久的臺灣童謠——就像暮色中提燈引路的火金姑，在城市慢跑、騎乘或漫步時照亮前方的軌跡。專為**不支援原生 GPX 匯入的 Garmin AMOLED 錶款**（如 **Venu**、**Vivoactive** 系列，亦相容 Forerunner、Epix 與 Fenix 圓形 AMOLED 錶款）打造，這款 **100% 離線**的 Connect IQ 自訂資料欄位（Data Field）能在錶面呈現高對比的**螢光麵包屑導航軌跡**，適合市區趣味 GPS 繪圖（GPX 畫圖）、日常慢跑、單車與健行。

> [!IMPORTANT]
> **使用前必看：必須搭配網頁轉換工具**
> 本資料欄位無法直接讀取 `.gpx` 檔案。使用前請先透過免費的 **[路線助手網站](https://huskyhsu.github.io/he-kim-koo/)** 將 GPX 路線轉換並複製為精簡的 **路線字串（Google Encoded Polyline）**，再貼入手機 Garmin Connect App 設定中即可使用。

> [!WARNING]
> **僅適合市區休閒與娛樂性質的 GPX 繪圖，不適合實際登山或專業戶外導航。**
> 受限於手錶硬體與 Data Field 記憶體上限，每條路線最多只會保留 **150 個節點**（≤ 2048 字元）進行精簡與壓縮，且手錶畫面僅顯示發光軌跡線、**沒有任何地圖底圖、道路資訊、地形或等高線等圖資**。請勿用於登山、越野探險或任何攸關安全的戶外導航；本工具主要定位於城市街道、河濱公園等環境單純的趣味 GPX 繪圖與休閒運動遊玩，行進間請隨時留意周遭路況並搭配專業地圖工具。

<div align="center">
  <img src="store-assets/workflow-zht.svg" width="520" alt="Hé-Kim-Koo 使用流程：1. 路線助手網站 2. Garmin Connect App 3. Garmin 手錶離線導航" />
</div>

> [!NOTE]
> 支援 **24 款圓形 AMOLED Garmin 手錶**（Connect IQ 3.2.0+），僅需 `Positioning` 定位權限。所有路線資料皆在瀏覽器與手錶端本地處理，不會上傳至任何伺服器。

## 實機畫面

### 手錶資料欄位（Data Field）

<div align="center">

| 即時導航與轉彎提示 | 全路線預覽與比例尺 |
| :---: | :---: |
| <img src="store-assets/screenshot-1-navigation.jpg" width="400" alt="即時導航畫面" /> | <img src="store-assets/screenshot-2-preview.jpg" width="400" alt="全路線預覽模式" /> |

<br />

| 自動切換：全路線預覽（`> 250 m`）➔ 即時導航（`≤ 250 m`） |
| :---: |
| <img src="store-assets/screenshot-3-modes.jpg" width="460" alt="全路線預覽自動切換至即時導航" /> |

<sub>距離路線最近點超過 `250 m`（或等待 GPS 定位中）時顯示全路線預覽並抑制偏離警示；進入 `250 m` 範圍內即自動切換為 Heading-Up 即時導航。</sub>

</div>

### 路線助手網站

<div align="center">

**手機版操作流程** — 匯入 GPX／精選路線、在 1:1 手錶模擬器預覽，並一鍵複製編碼字串貼入 Garmin Connect：

| 1. 匯入與地圖預覽 | 2. 1:1 手錶模擬器 | 3. 方向設定與複製路線碼 |
| :---: | :---: | :---: |
| <img src="store-assets/web-mobile-map.png" width="250" alt="網頁手機版地圖預覽" /> | <img src="store-assets/web-mobile-watch.png" width="250" alt="網頁手機版手錶模擬器" /> | <img src="store-assets/web-mobile-export.png" width="250" alt="網頁手機版方向設定與複製路線碼" /> |

<br />

**電腦版介面** — 左右雙欄同時操作路線轉換、MapLibre 街道地圖與即時 AMOLED 模擬器：

| 路線地圖檢視 | 手錶模擬器檢視 |
| :---: | :---: |
| <img src="store-assets/web-desktop-map.png" width="420" alt="網頁電腦版路線地圖" /> | <img src="store-assets/web-desktop-watch.png" width="420" alt="網頁電腦版手錶模擬器" /> |

</div>

## 核心特色

- **路線助手網站（`web/`）**：提供 3 種來源分頁切換——**Presets**（精選圖形清單，支援直接下載原始 `.gpx`）、**Upload GPX**（轉角保留 RDP 自動壓縮）、**Polyline**（現成字串直接預覽）——加上 **Free Walk** 無路線模式、MapLibre GL 地圖（OSM / Voyager / Dark Matter 與 `Compare Raw` 對比）與 1:1 互動式手錶模擬器。
- **螢光 AMOLED 視覺主題**：純黑省電底色搭配亮青色前方路線、淡青色已走過路段，以及白邊螢光綠 GPS 箭頭游標。
- **轉彎提示與震動提醒**：在接近急轉彎（≥ 38°、距離 < 60 m）時提供 `O(1)` 即時轉彎方向徽章；進入臨近轉彎（≤ 20 m）、偏離路線或完成路線時提供短暫震動提示。
- **方向箭頭與里程火花**：沿可見路段顯示 50 m / 250 m 方向箭頭（支援正向／反向切換），搭配 24 點彗星尾跡與地面鎖定的 20 m 里程火花刻度。
- **多感測器航向融合**：結合 GPS 速度向量、移動累積位移與靜止死區，並搭配電子羅盤合理性檢查與動態平滑濾波（α = 0.12–0.45）。
- **全路線預覽與自由探索模式**：當目前位置距離路線最近點超過 `250 m`（或尚未取得 GPS 定位）時，自動進入**全路線預覽模式**（顯示縮圖、比例尺與起點方向箭頭，並抑制偏離警示）；靠近至 `250 m` 以內即無縫切換為 Heading-Up **即時導航**；未設定路線時則顯示 `NO ROUTE` 自由紀錄軌跡。
- **極致省記憶體與視窗裁切**：以扁平整數陣列（10⁻⁵ 度）與 32-bit 位元遮罩儲存軌跡（總佔用 < 1 KB），並略過 `mapRange * 1.30` 範圍外的繪圖以節省電量。
- **雙語 App 設定介面（`eng` / `zht`）**：手機端 Garmin Connect App 設定支援繁體中文與英文自動切換，手錶畫面保持簡潔英文顯示。

## 使用方式

### 步驟 1：安裝資料欄位

透過 **[Garmin Connect IQ Store](https://apps.garmin.com/zh-TW/apps/4b91aa6d-420e-41f2-af4d-72208720e081)** 將 **Hé-Kim-Koo** 安裝至手錶（若要自行編譯或 USB 側載，請見下方 [開發者建置](#開發者建置)）。

### 步驟 2：產生路線字串

開啟 **[路線助手網站](https://huskyhsu.github.io/he-kim-koo/)**：

1. 選擇 **Presets** 精選路線（也可下載原始 `.gpx`）、**Upload GPX** 上傳自己的 `.gpx` / `.txt` 檔，或使用 **Polyline** 直接預覽現成字串。
2. 選擇 **Forward（正向）** 或 **Reverse（逆向）**，並在右側 **1:1 手錶模擬器** 即時確認顯示效果。
3. 點擊 **Copy Garmin Route Code** 複製編碼後的 Google Polyline 字串。

> [!TIP]
> 如果沒有現成的 `.gpx` 檔、想自行繪製路線或 GPS 圖案，可以先至 [gpx.studio](https://gpx.studio/app) 繪製並下載 `.gpx` 檔案，再匯入路線助手網站進行轉換。

### 步驟 3：在手錶設定單一資料欄位並貼上參數

1. 在手錶上進入任一活動（如跑步、步行、單車）➔ **設定**（或 **活動設定**）➔ **資料畫面**。
2. 選擇 **新增** ➔ **自訂資料**（或點選現有的資料畫面進行編輯）。
3. 進入 **版面配置（Layout）**，將欄位數設為 **1 欄位**（單一全螢幕顯示，才能完整呈現圓形羅盤與路線地圖）。
4. 進入 **資料欄位**，點選該單一欄位 ➔ **Connect IQ 欄位**（或 **自訂資料欄位**）➔ 選擇 **Hé-Kim-Koo**。
5. 開啟手機 **Garmin Connect App**，選擇您的手錶 ➔ **活動、應用程式與更多** ➔ **資料欄位** ➔ **Hé-Kim-Koo** ➔ **設定**。
6. 將複製的字串貼入 **路線字串 (Polyline)**，依需求調整偏好設定後點擊 **儲存**。

### 運作方式與設定說明

- **自動切換預覽與即時導航：** 距離路線最近點超過 `250 m`（或等待 GPS 定位中）時，自動進入 **全路線總覽**（顯示比例尺與起點指引箭頭，並抑制偏離警示）；靠近至 `250 m` 範圍內即自動切換為車頭朝上（Heading-Up）**即時導航**。
- **偏離路線警示：** 偏離軌跡時會立即顯示 `OFF COURSE` 提醒（可搭配震動），回到路線後自動恢復。
- **自由探索模式（Free Walk）：** 若將 **路線字串** 留空，手錶仍會顯示即時朝向游標與發光軌跡尾流。
- **可調設定項目：** 在 Garmin Connect App 設定中可調整 **顯示範圍**（`50`–`1000` m）、**路線方向**（正向／逆向）、**方向箭頭**、**轉彎提示**與 **震動提醒**。

## 開發者建置

### 路線助手網站（`web/`）

```bash
make web
# 或：cd web && npm install && npm run dev
```

### 編譯手錶應用程式（`.prg` / `.iq`）

前置需求：**Garmin Connect IQ SDK** 與 **Java**（`scripts/build.sh` 會自動偵測本地 SDK，若無 `developer_key.der` 也會自動產生）。

```bash
make prg        # 編譯 USB 側載用 .prg（venu2plus）
make iq         # 編譯 Connect IQ Store 用 .iq（含 24 款裝置）
make all        # 同時編譯 .prg 與 .iq
```

> [!TIP]
> 在安裝 Monkey C 擴充套件的 VS Code 中，可按 `Cmd + Shift + B` 執行建置任務，或按 `F5` 啟動 Connect IQ Simulator 進行離線模擬測試。

### 手動安裝至手錶

- **USB 側載（`.prg`）：** 連接手錶（macOS 建議使用 [OpenMTP](https://openmtp.ganeshrp.com/)），將 `bin/hekimkoo.prg` 複製到手錶 `/GARMIN/APPS/` 資料夾後安全退出。
- **Store 無線安裝（`.iq`）：** 將 `bin/hekimkoo.iq` 上傳至 [Garmin Connect IQ Developer Dashboard](https://apps.garmin.com/developer/dashboard)，即可透過手機 **Connect IQ Store** App 藍牙無線安裝。

## 支援錶款

於 [manifest.xml](manifest.xml) 宣告支援（`minApiLevel="3.2.0"`，共 **29 款圓形錶款** — 24 款 AMOLED + 5 款 MIP）：

- **Venu 與 Vivoactive 系列（9 款）：** `venu2`、`venu2plus`、`venu2s`、`venu3`、`venu3s`、`venu441mm`、`venu445mm`、`vivoactive5`、`vivoactive6`
- **Forerunner 系列（13 款）：** `fr165`、`fr165m`、`fr255`、`fr255m`、`fr255s`、`fr255sm`、`fr265`、`fr265s`、`fr57042mm`、`fr57047mm`、`fr955`、`fr965`、`fr970`
- **Epix 與 Fenix 系列（7 款）：** `epix2`、`epix2pro42mm`、`epix2pro47mm`、`epix2pro51mm`、`fenix843mm`、`fenix847mm`、`fenix8pro47mm`

## 專案結構

```text
he-kim-koo/
├── manifest.xml                        # Connect IQ 設定檔（29 款支援裝置、eng + zht）
├── monkey.jungle                       # 建置設定（繁中語系與各裝置圖示路徑）
├── Makefile                            # 常用指令：prg、iq、all、web、clean、key
├── he-kim-koo.svg                      # 品牌向量 Logo
├── PRIVACY.md                          # Connect IQ Store 隱私權政策
├── source/                             # Monkey C 手錶端程式碼
│   ├── RouteApp.mc                     # App 生命週期與設定變更監聽
│   ├── RouteDataField.mc               # Heading-Up 投影、視窗裁切與 AMOLED HUD 繪製
│   ├── PolylineDecoder.mc              # 零 GC Google Polyline 微度陣列解碼器
│   ├── PreviewRenderer.mc              # 全路線縮圖與起點指引繪製
│   └── RouteTests.mc                   # Monkey C 單元測試
├── resources/                          # 基礎資源（70x70 圖示、設定檔、英文語系）
├── resources-variants/                 # 變體資源（40–65px 各尺寸圖示與繁中語系）
├── web/                                # 網頁端工具（React 19, Vite, Tailwind, MapLibre GL）
│   ├── src/components/                 # 三步驟轉換器、MapLibre 地圖與 1:1 手錶模擬器
│   ├── src/data/                       # 精選 GPX 路線庫與手錶規格定義
│   └── src/lib/                        # GPX 簡化演算法、Polyline 編解碼與畫布渲染
├── tests/                              # 設定同步與 XML 驗證測試（node --test）
├── scripts/build.sh                    # Connect IQ SDK 自動偵測與打包腳本
├── store-assets/                       # 商店主視覺、實機截圖與原始素材
├── docs/                               # 架構規格書與商店上架文案
└── .github/workflows/                  # CI 自動驗證／打包（.iq/.prg）與 GitHub Pages 部署
```

## 相關文件與 CI/CD

| 文件 | 說明 |
| :--- | :--- |
| [架構規劃書](docs/architecture-plan.md) | 技術架構、記憶體預算與繪圖管線設計 |
| [商店上架文案](docs/store-listing.md) | Garmin Connect IQ Store 審核與上架文案（[英文版](docs/store-listing-en.md) / [繁體中文版](docs/store-listing-zht.md)） |
| [隱私權政策](PRIVACY.md) | 零追蹤、純離線隱私權聲明 |
| [CI 驗證流程](.github/workflows/ci.yml) | 設定同步、XML 驗證、Web 測試、Connect IQ 編譯檢查與 Beta/Release `.iq` 打包 |
| [Pages 部署流程](.github/workflows/pages.yml) | 自動建置 `web/dist` 並部署至 GitHub Pages |

## 免責聲明

_Garmin_、_Connect IQ_、_Venu_、_Vivoactive_、_Forerunner_、_Epix_ 與 _Fenix_ 為 Garmin Ltd. 或其子公司之註冊商標。Hé-Kim-Koo 為獨立開源專案，與 Garmin 官方無關聯亦未受其背書。
