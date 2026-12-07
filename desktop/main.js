const { app, BrowserWindow, Menu, shell, nativeImage } = require('electron');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const DEFAULT_PORT = Number(process.env.PORT || 3000);
const TARGET_URL = process.env.AI_HEALTH_APP_URL || `http://localhost:${DEFAULT_PORT}`;

let mainWindow = null;
let serverProcess = null;

function isServerReachable(urlString) {
  return new Promise((resolve) => {
    const req = http.get(urlString, (res) => {
      res.resume();
      resolve(res.statusCode >= 200 && res.statusCode < 500);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(1500, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function ensureLocalServer() {
  if (process.env.AI_HEALTH_APP_URL) return;
  const alreadyRunning = await isServerReachable(TARGET_URL);
  if (alreadyRunning) return;

  const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  serverProcess = spawn(npmCmd, ['run', 'dev'], {
    cwd: ROOT_DIR,
    env: { ...process.env, PORT: String(DEFAULT_PORT) },
    stdio: 'ignore',
  });

  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 500));
    if (await isServerReachable(TARGET_URL)) return;
  }
}

function createAppMenu() {
  const template = [
    {
      label: 'AI in Healthcare',
      submenu: [
        { role: 'about' },
        { type: 'separator' },
        {
          label: 'Reload App',
          accelerator: 'CmdOrCtrl+R',
          click: () => mainWindow && mainWindow.reload(),
        },
        { type: 'separator' },
        { role: 'quit' },
      ],
    },
    {
      label: 'Navigate',
      submenu: [
        {
          label: 'Home',
          click: () => mainWindow && mainWindow.loadURL(`${TARGET_URL}/`),
        },
        {
          label: 'All 9 AI Tools',
          click: () => mainWindow && mainWindow.loadURL(`${TARGET_URL}/features`),
        },
        {
          label: 'Health Dashboard',
          click: () => mainWindow && mainWindow.loadURL(`${TARGET_URL}/dashboard`),
        },
        {
          label: 'AI Health Copilot',
          click: () => mainWindow && mainWindow.loadURL(`${TARGET_URL}/features/ai-assistant`),
        },
      ],
    },
    {
      label: 'View',
      submenu: [{ role: 'togglefullscreen' }, { role: 'zoomIn' }, { role: 'zoomOut' }],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

async function createWindow() {
  const iconPath = path.join(ROOT_DIR, 'public', 'icons', 'icon-512.png');
  const appIcon = nativeImage.createFromPath(iconPath);

  if (process.platform === 'darwin' && app.dock && !appIcon.isEmpty()) {
    app.dock.setIcon(appIcon);
  }

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 390,
    minHeight: 680,
    title: 'Artificial Intelligence in Healthcare',
    backgroundColor: '#030816',
    icon: appIcon,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    trafficLightPosition: { x: 16, y: 16 },
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  await ensureLocalServer();
  await mainWindow.loadURL(TARGET_URL);
}

app.whenReady().then(() => {
  createAppMenu();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (serverProcess) {
    serverProcess.kill();
    serverProcess = null;
  }
  if (process.platform !== 'darwin') app.quit();
});
