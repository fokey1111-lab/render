const { app, BrowserWindow, dialog, ipcMain } = require('electron');
const path = require('path');
const os = require('os');
const fs = require('fs-extra');
const { spawn } = require('child_process');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 980,
    height: 760,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('pick-tsx-file', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openFile'],
    filters: [{ name: 'TSX Files', extensions: ['tsx'] }]
  });

  if (result.canceled || !result.filePaths.length) {
    return { canceled: true };
  }

  return { canceled: false, filePath: result.filePaths[0] };
});

ipcMain.handle('render-video', async (_event, { tsxPath }) => {
  const workDir = path.join(os.tmpdir(), 'tsx-renderer-workdir');
  const templateDir = path.join(__dirname, 'templates');
  const videoOut = path.join(workDir, 'out.mp4');

  await fs.remove(workDir);
  await fs.copy(templateDir, workDir);

  const source = await fs.readFile(tsxPath, 'utf8');

  let finalCode = source;
  if (!/export\s+const\s+HelloWorld\s*=/.test(finalCode)) {
    if (/export\s+const\s+AnimatedSlide\s*=/.test(finalCode)) {
      finalCode += '\n\nexport const HelloWorld = AnimatedSlide;\n';
    } else {
      throw new Error('В файле не найден export const AnimatedSlide или export const HelloWorld');
    }
  }

  await fs.writeFile(path.join(workDir, 'src', 'UserVideo.tsx'), finalCode, 'utf8');

  await runCommand('npm', ['install'], workDir);
  await runCommand('npx', ['remotion', 'render', 'MyVideo', videoOut], workDir);

  const saveResult = await dialog.showSaveDialog({
    defaultPath: 'rendered-video.mp4',
    filters: [{ name: 'MP4 Video', extensions: ['mp4'] }]
  });

  if (!saveResult.canceled && saveResult.filePath) {
    await fs.copy(videoOut, saveResult.filePath);
  }

  return {
    success: true,
    outputPath: saveResult.canceled ? videoOut : saveResult.filePath
  };
});

function runCommand(command, args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      shell: true
    });

    child.stdout.on('data', (data) => {
      mainWindow?.webContents.send('log', data.toString());
    });

    child.stderr.on('data', (data) => {
      mainWindow?.webContents.send('log', data.toString());
    });

    child.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`${command} ${args.join(' ')} завершился с кодом ${code}`));
      }
    });
  });
}
