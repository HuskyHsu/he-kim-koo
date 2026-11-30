#!/usr/bin/env node
/**
 * Capture up-to-date desktop & mobile screenshots of web/ into store-assets/.
 * Uses built-in Node 22+ APIs (fetch + WebSocket) + local Chrome/Chromium CDP.
 *
 * Usage:
 *   node scripts/capture-web-screenshots.mjs [--skip-build]
 */
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const WEB_DIR = path.join(ROOT_DIR, 'web');
const DIST_DIR = path.join(WEB_DIR, 'dist');
const ASSETS_DIR = path.join(ROOT_DIR, 'store-assets');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
  '.gpx': 'application/gpx+xml; charset=utf-8',
  '.woff2': 'font/woff2',
};

function findChromeBinary() {
  const candidates = [
    process.env.CHROME_BIN,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);

  for (const bin of candidates) {
    if (fs.existsSync(bin)) return bin;
  }
  throw new Error(
    'Google Chrome / Chromium not found. Set CHROME_BIN=/path/to/chrome to override.',
  );
}

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      let urlPath = (req.url || '/').split('?')[0];
      if (urlPath === '/he-kim-koo' || urlPath.startsWith('/he-kim-koo/')) {
        urlPath = urlPath.slice('/he-kim-koo'.length) || '/';
      }
      const relPath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const filePath = path.join(rootDir, relPath);
      if (!filePath.startsWith(rootDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}/` });
    });
  });
}

function launchChrome(chromeBin, userDataDir) {
  return new Promise((resolve, reject) => {
    const proc = spawn(
      chromeBin,
      [
        '--headless=new',
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--use-gl=angle',
        '--use-angle=swiftshader',
        '--enable-webgl',
        '--hide-scrollbars',
        '--remote-debugging-port=0',
        `--user-data-dir=${userDataDir}`,
        'about:blank',
      ],
      { stdio: ['ignore', 'ignore', 'pipe'] },
    );

    let stderr = '';
    const timer = setTimeout(() => {
      proc.kill('SIGKILL');
      reject(new Error(`Timed out waiting for Chrome DevTools endpoint.\n${stderr}`));
    }, 15000);

    proc.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
      const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        clearTimeout(timer);
        resolve({ proc, browserWsUrl: match[1] });
      }
    });

    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited early with code ${code}.\n${stderr}`));
    });
  });
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.inFlight = new Set();
    this.lastNetworkActivity = Date.now();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data.toString());
      if (msg.method === 'Network.requestWillBeSent') {
        this.inFlight.add(msg.params.requestId);
        this.lastNetworkActivity = Date.now();
      } else if (
        msg.method === 'Network.loadingFinished' ||
        msg.method === 'Network.loadingFailed'
      ) {
        this.inFlight.delete(msg.params.requestId);
        this.lastNetworkActivity = Date.now();
      }
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) {
          reject(new Error(`CDP ${msg.error.code}: ${msg.error.message}`));
        } else {
          resolve(msg.result);
        }
      }
    });
  }

  resetNetworkTracking() {
    this.inFlight.clear();
    this.lastNetworkActivity = Date.now();
  }

  async send(method, params = {}) {
    await this.ready;
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    this.ws.close();
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForPageReady(cdp) {
  for (let i = 0; i < 40; i++) {
    const res = await cdp.send('Runtime.evaluate', {
      expression:
        'document.readyState === "complete" && !!document.querySelector("header") && !!document.querySelector("canvas")',
      returnByValue: true,
    });
    if (res.result?.value) break;
    await sleep(200);
  }

  await cdp.send('Runtime.evaluate', {
    expression: 'document.fonts.ready',
    awaitPromise: true,
  });

  // Give MapLibre a moment to enqueue tile requests, then wait for network idle
  await sleep(1500);
  const deadline = Date.now() + 15000;
  while (Date.now() < deadline) {
    if (cdp.inFlight.size === 0 && Date.now() - cdp.lastNetworkActivity >= 800) {
      break;
    }
    await sleep(200);
  }
  // Allow final WebGL render & fitBounds animation to settle
  await sleep(800);
}

async function clickTab(cdp, label) {
  await cdp.send('Runtime.evaluate', {
    expression: `(() => {
      const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
      const target = tabs.find(el => el.textContent && el.textContent.includes(${JSON.stringify(label)}));
      if (!target) throw new Error('Tab not found: ' + ${JSON.stringify(label)});
      target.click();
    })()`,
  });
  await sleep(600);
}

async function capturePng(cdp, filename) {
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
  const outPath = path.join(ASSETS_DIR, filename);
  fs.writeFileSync(outPath, Buffer.from(data, 'base64'));
  console.log(`  ✓ ${path.relative(ROOT_DIR, outPath)}`);
}

async function main() {
  const skipBuild = process.argv.includes('--skip-build');
  if (!skipBuild) {
    console.log('Building web/ production bundle...');
    execFileSync('npm', ['run', 'build'], {
      cwd: WEB_DIR,
      stdio: 'inherit',
      env: { ...process.env, VITE_BASE_PATH: './' },
    });
  }

  const chromeBin = findChromeBinary();
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hkk-chrome-'));
  const { server, url } = await startStaticServer(DIST_DIR);
  let chromeProc = null;
  let cdp = null;

  try {
    const launched = await launchChrome(chromeBin, tmpProfileDir);
    chromeProc = launched.proc;

    const browserPort = new URL(launched.browserWsUrl).port;
    const targetsRes = await fetch(`http://127.0.0.1:${browserPort}/json/list`);
    const targets = await targetsRes.json();
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    if (!pageTarget?.webSocketDebuggerUrl) {
      throw new Error('Could not find Chrome page target.');
    }

    cdp = new CdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');
    await cdp.send('Page.bringToFront');

    console.log('Capturing desktop screenshots (1440x900 @2x)...');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 2,
      mobile: false,
    });
    cdp.resetNetworkTracking();
    await cdp.send('Page.navigate', { url });
    await waitForPageReady(cdp);
    await capturePng(cdp, 'web-desktop-map.png');

    await clickTab(cdp, 'Watch Preview');
    await capturePng(cdp, 'web-desktop-watch.png');

    console.log('Capturing mobile screenshots (390x844 @2x)...');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    cdp.resetNetworkTracking();
    await cdp.send('Page.navigate', { url });
    await waitForPageReady(cdp);
    await capturePng(cdp, 'web-mobile-map.png');

    await clickTab(cdp, 'Watch Preview');
    await cdp.send('Runtime.evaluate', {
      expression: 'window.scrollTo(0, 145);',
    });
    await sleep(400);
    await capturePng(cdp, 'web-mobile-watch.png');

    await cdp.send('Runtime.evaluate', {
      expression: 'window.scrollTo(0, document.documentElement.scrollHeight);',
    });
    await sleep(400);
    await capturePng(cdp, 'web-mobile-export.png');

    console.log('Done.');
  } finally {
    cdp?.close();
    chromeProc?.kill('SIGKILL');
    server.closeAllConnections?.();
    server.close();
    fs.rmSync(tmpProfileDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
