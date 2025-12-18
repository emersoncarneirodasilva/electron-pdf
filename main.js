const { app, BrowserWindow, Menu, ipcMain, dialog } = require("electron");
const { execFile } = require("child_process");
const path = require("path");
const fs = require("fs");
const os = require("os");

const SOFFICE = "C:\\Program Files\\LibreOffice\\program\\soffice.exe";
const DOWNLOADS = path.join(os.homedir(), "Downloads");

// ---------------- CONVERSÕES ----------------

function convertWithLibreOffice(inputPath, outputFormat) {
  return new Promise((resolve, reject) => {
    execFile(
      SOFFICE,
      [
        "--headless",
        "--convert-to",
        outputFormat,
        "--outdir",
        DOWNLOADS,
        inputPath,
      ],
      (error) => {
        if (error) return reject(error);

        const outputFile = path.join(
          DOWNLOADS,
          path.parse(inputPath).name + "." + outputFormat
        );

        resolve(outputFile);
      }
    );
  });
}

// ---------------- SELEÇÃO ----------------

ipcMain.handle("select-file", async () => {
  const result = await dialog.showOpenDialog({
    properties: ["openFile"],
  });

  if (result.canceled || !result.filePaths.length) return null;
  return result.filePaths[0];
});

// ---------------- ARQUIVO RECEBIDO ----------------

ipcMain.on("file-dropped", async (event, fileData) => {
  let filePath = null;
  let tempPath = null;

  try {
    // Arrastar (conteúdo)
    if (fileData.content && fileData.name) {
      tempPath = path.join(os.tmpdir(), fileData.name);
      fs.writeFileSync(tempPath, Buffer.from(fileData.content));
      filePath = tempPath;
    }
    // Selecionar (path direto)
    else if (fileData.path) {
      filePath = fileData.path;
    } else {
      return event.sender.send("status-updated", {
        text: "Erro: arquivo inválido",
        color: "red",
      });
    }

    event.sender.send("status-updated", {
      text: "Processando arquivo...",
      color: "orange",
    });

    const ext = path.extname(filePath).toLowerCase();

    // ---------- PDF ----------
    if (ext === ".pdf") {
      const formats = [
        { label: "PNG (.png)", value: "png" },
        { label: "JPG (.jpg)", value: "jpg" },
        { label: "JPEG (.jpeg)", value: "jpeg" },
      ];

      const { response } = await dialog.showMessageBox({
        type: "question",
        buttons: [...formats.map((f) => f.label), "Cancelar"],
        title: "Converter PDF",
        message: "Escolha o formato de saída:",
      });

      if (response === formats.length) return;

      const output = await convertWithLibreOffice(
        filePath,
        formats[response].value
      );

      event.sender.send("status-updated", {
        text: `Arquivo convertido: ${output}`,
        color: "green",
      });
    }

    // ---------- OUTROS ----------
    else {
      const output = await convertWithLibreOffice(filePath, "pdf");

      event.sender.send("status-updated", {
        text: `Arquivo convertido: ${output}`,
        color: "green",
      });
    }
  } catch (err) {
    event.sender.send("status-updated", {
      text: "Erro ao converter arquivo",
      color: "red",
    });
  } finally {
    if (tempPath && fs.existsSync(tempPath)) {
      fs.unlinkSync(tempPath);
    }
  }
});

// ---------------- JANELA ----------------

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: __dirname + "/preload.js",
      contextIsolation: true,
    },
  });

  Menu.setApplicationMenu(null);
  win.loadFile("index.html");
}

app.whenReady().then(createWindow);
