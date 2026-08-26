const { ipcRenderer } = require('electron');

const editor = document.getElementById('editor');
const syncBtn = document.getElementById('sync-btn');
const closeBtn = document.getElementById('close-btn');
const status = document.getElementById('status');

// Transmit note to Notion
async function transmitLog() {
  const text = editor.value.trim();
  if (!text) return;

  status.innerText = "STATUS: TRANSMITTING...";
  status.style.color = "#ffff00";

  const result = await ipcRenderer.invoke('send-to-notion', text);

  if (result.success) {
    status.innerText = "STATUS: LOG SAVED TO HQ";
    status.style.color = "#39ff14";
    editor.value = "";
  } else {
    status.innerText = "ERROR: " + (result.error || "FAILED");
    status.style.color = "#ff3333";
  }
}

// Button click & Ctrl+Enter shortcut
syncBtn.addEventListener('click', transmitLog);
editor.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    transmitLog();
  }
});

closeBtn.addEventListener('click', () => {
  window.close();
});