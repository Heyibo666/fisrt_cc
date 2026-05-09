const { app, BrowserWindow, Tray, Menu, nativeImage } = require('electron');
const path = require('path');

let mainWindow;
let tray;
let isQuitting = false;

// ── Tray icon (16x16 gray dot, E-Ink style) ──
function createTrayIcon() {
  const size = 16;
  const buf = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const d = Math.sqrt((x - 7.5) ** 2 + (y - 7.5) ** 2);
      if (d <= 6) {
        buf[i] = 0x80;     // B
        buf[i + 1] = 0x80; // G
        buf[i + 2] = 0x80; // R
        buf[i + 3] = 0xff; // A
      }
    }
  }
  return nativeImage.createFromBitmap(buf, { width: size, height: size });
}

// ── Window ──
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 420,
    height: 550,
    x: 1080,
    y: 80,
    skipTaskbar: true,
    frame: false,
    resizable: true,
    minWidth: 320,
    minHeight: 380,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  mainWindow.loadFile('desknote.html');

  mainWindow.on('close', (e) => {
    if (!isQuitting) {
      e.preventDefault();
      mainWindow.hide();
    }
  });
}

// ── Tray ──
function createTray() {
  tray = new Tray(createTrayIcon());
  tray.setToolTip('DeskNote');

  const menu = Menu.buildFromTemplate([
    {
      label: '显示 / 隐藏',
      click: () => toggleWindow()
    },
    { type: 'separator' },
    {
      label: '退出',
      click: () => {
        isQuitting = true;
        app.quit();
      }
    }
  ]);
  tray.setContextMenu(menu);

  tray.on('click', () => toggleWindow());
}

function toggleWindow() {
  if (mainWindow.isVisible()) {
    mainWindow.hide();
  } else {
    mainWindow.show();
    mainWindow.focus();
  }
}

// ── App lifecycle ──
app.whenReady().then(() => {
  createWindow();
  createTray();
});

app.on('window-all-closed', (e) => e.preventDefault());

app.on('activate', () => {
  if (mainWindow) mainWindow.show();
});
