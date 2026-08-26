const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { Client } = require('@notionhq/client');
require('dotenv').config();

const notion = new Client({ auth: 'PASTE_NEW_TOKEN_HERE' });
const NOTION_PAGE_ID = process.env.NOTION_PAGE_ID;

function createWindow() {
  const win = new BrowserWindow({
    width: 480,
    height: 580,
    transparent: true,
    frame: false,
    hasShadow: false,
    resizable: false,
    alwaysOnTop: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile(path.join(__dirname, 'index.html'));
}

ipcMain.handle('send-to-notion', async (event, content) => {
  if (!NOTION_PAGE_ID || !process.env.NOTION_KEY) {
    return { success: false, error: 'Missing credentials' };
  }
  try {
    await notion.blocks.children.append({
      block_id: NOTION_PAGE_ID,
      children: [
        {
          object: 'block',
          type: 'paragraph',
          paragraph: {
            rich_text: [{ type: 'text', text: { content: content } }]
          }
        }
      ]
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});