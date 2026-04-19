const pickBtn = document.getElementById('pickBtn');
const renderBtn = document.getElementById('renderBtn');
const filePathEl = document.getElementById('filePath');
const logEl = document.getElementById('log');

let selectedFile = '';

function appendLog(text) {
  logEl.textContent += text;
  logEl.scrollTop = logEl.scrollHeight;
}

pickBtn.addEventListener('click', async () => {
  const result = await window.electronAPI.pickTsxFile();
  if (!result.canceled) {
    selectedFile = result.filePath;
    filePathEl.textContent = selectedFile;
    renderBtn.disabled = false;
  }
});

renderBtn.addEventListener('click', async () => {
  renderBtn.disabled = true;
  logEl.textContent = '';
  appendLog('Запуск рендера...\n');

  try {
    const result = await window.electronAPI.renderVideo({ tsxPath: selectedFile });
    appendLog(`\nГотово: ${result.outputPath}\n`);
  } catch (error) {
    appendLog(`\nОшибка: ${error.message}\n`);
  } finally {
    renderBtn.disabled = false;
  }
});

window.electronAPI.onLog((message) => {
  appendLog(message);
});
