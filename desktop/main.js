const { app, BrowserWindow, clipboard, dialog, ipcMain, Menu, nativeImage, shell } = require("electron");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { fileURLToPath, pathToFileURL } = require("node:url");

let mainWindow = null;
let courseRoot = null;

function createWindow() {
  courseRoot = findCourseRoot();
  if (!courseRoot) {
    dialog.showErrorBox(
      "DSA Course Not Found",
      "NeetCode Ultimate could not find course.html. Rebuild the desktop app from the course folder or set DSA_COURSE_ROOT.",
    );
    app.quit();
    return;
  }

  const courseHtml = path.join(courseRoot, "course.html");
  const courseUrl = pathToFileURL(courseHtml).toString();

  const iconPath = path.join(__dirname, "neetcode-ultimate.png");
  const iconImage = fs.existsSync(iconPath) ? nativeImage.createFromPath(iconPath) : null;

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 980,
    minHeight: 680,
    title: "NeetCode Ultimate",
    icon: iconImage || undefined,
    backgroundColor: "#09090b",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  mainWindow.loadFile(courseHtml);

  mainWindow.webContents.on("did-finish-load", () => {
    mainWindow.webContents.setZoomFactor(0.8);
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    openOutsideCourse(url);
    return { action: "deny" };
  });

  mainWindow.webContents.on("will-navigate", (event, url) => {
    const currentPage = mainWindow.webContents.getURL().split("#")[0];
    const targetPage = url.split("#")[0];

    if (targetPage === currentPage || targetPage === courseUrl) {
      return;
    }

    event.preventDefault();
    openOutsideCourse(url);
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

function openOutsideCourse(url) {
  if (url.startsWith("http://") || url.startsWith("https://")) {
    shell.openExternal(url);
    return;
  }

  if (url.startsWith("file://")) {
    shell.openPath(fileURLToPath(url));
  }
}

function buildMenu() {
  const template = [
    {
      label: app.name,
      submenu: [
        { role: "about" },
        { type: "separator" },
        { role: "quit" },
      ],
    },
    {
      label: "File",
      submenu: [
        {
          label: "Open Course Folder",
          accelerator: "CmdOrCtrl+O",
          click: () => shell.openPath(courseRoot),
        },
        { type: "separator" },
        { role: "close" },
      ],
    },
    {
      label: "Edit",
      submenu: [
        { role: "undo" },
        { role: "redo" },
        { type: "separator" },
        { role: "cut" },
        { role: "copy" },
        { role: "paste" },
        ...(process.platform === "darwin"
          ? [
              { role: "pasteAndMatchStyle" },
              { role: "delete" },
              { role: "selectAll" },
              { type: "separator" },
              {
                label: "Speech",
                submenu: [
                  { role: "startSpeaking" },
                  { role: "stopSpeaking" },
                ],
              },
            ]
          : [
              { role: "delete" },
              { type: "separator" },
              { role: "selectAll" },
            ]),
      ],
    },
    {
      label: "View",
      submenu: [
        { role: "reload" },
        { role: "forceReload" },
        { type: "separator" },
        { role: "resetZoom" },
        { role: "zoomIn" },
        { role: "zoomOut" },
        { type: "separator" },
        { role: "togglefullscreen" },
      ],
    },
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function bindIpcHandlers() {
  ipcMain.handle("solution:read", async (_event, relativePath) => {
    const target = resolveCoursePath(relativePath);
    if (!fs.existsSync(target)) {
      return "";
    }
    return fs.readFileSync(target, "utf8");
  });

  ipcMain.handle("solution:save", async (_event, relativePath, content) => {
    const target = resolveCoursePath(relativePath);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, String(content));
    return { ok: true };
  });

  ipcMain.handle("solution:test", async (_event, request) => {
    if (typeof request === "string") {
      return runPracticeTests(request, "python");
    }
    return runPracticeTests(String(request.slug), request.language || "python", request.mode || "run");
  });

  ipcMain.handle("course:openPath", async (_event, relativePath) => {
    const target = resolveCoursePath(relativePath);
    const error = await shell.openPath(target);
    return { ok: !error, error };
  });

  ipcMain.handle("screenshot:copy", async (event) => {
    const senderWindow = BrowserWindow.fromWebContents(event.sender) || mainWindow;
    if (!senderWindow) {
      return { ok: false, error: "No window available to capture." };
    }
    try {
      const image = await senderWindow.webContents.capturePage();
      if (!image || image.isEmpty()) {
        return { ok: false, error: "Captured image was empty." };
      }
      clipboard.writeImage(image);
      const size = image.getSize();
      return { ok: true, width: size.width, height: size.height };
    } catch (error) {
      return { ok: false, error: error && error.message ? error.message : String(error) };
    }
  });
}

function resolveCoursePath(relativePath) {
  if (!courseRoot) {
    throw new Error("Course root is not ready.");
  }

  const target = path.resolve(courseRoot, String(relativePath));
  const rootWithSeparator = `${courseRoot}${path.sep}`;
  if (target !== courseRoot && !target.startsWith(rootWithSeparator)) {
    throw new Error(`Path is outside the course folder: ${relativePath}`);
  }

  return target;
}

function pythonCommand() {
  if (process.env.DSA_PYTHON) {
    return process.env.DSA_PYTHON;
  }
  return process.platform === "win32" ? "python" : "python3";
}

function runPracticeTests(slug, language, mode = "run") {
  return new Promise((resolve) => {
    const script = language === "java" ? "practice/run_java.py" : "practice/run.py";
    const child = spawn(pythonCommand(), [script, slug, mode], {
      cwd: courseRoot,
      stdio: ["ignore", "pipe", "pipe"],
      shell: process.platform === "win32",
    });

    let output = "";
    const append = (chunk) => {
      output += chunk.toString();
      if (output.length > 20000) {
        output = output.slice(-20000);
      }
    };

    child.stdout.on("data", append);
    child.stderr.on("data", append);

    const timeout = setTimeout(() => {
      child.kill("SIGTERM");
      output += "\nTest run timed out after 15 seconds.\n";
    }, 15000);

    child.on("close", (code) => {
      clearTimeout(timeout);
      resolve({ ok: code === 0, code, output });
    });

    child.on("error", (error) => {
      clearTimeout(timeout);
      resolve({ ok: false, code: null, output: error.message });
    });
  });
}

function findCourseRoot() {
  const appCourseRoot = path.resolve(__dirname, "..");
  const candidates = [
    process.env.DSA_COURSE_ROOT,
    appCourseRoot,
    readConfiguredCourseRoot(),
    process.resourcesPath ? path.resolve(process.resourcesPath, "../../../../..") : null,
  ].filter(Boolean);

  return candidates.find(isCourseRoot) || null;
}

function readConfiguredCourseRoot() {
  const configPath = path.join(__dirname, "course-root.json");
  if (!fs.existsSync(configPath)) {
    return null;
  }

  try {
    const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
    return config.courseRoot || null;
  } catch {
    return null;
  }
}

function isCourseRoot(candidate) {
  return (
    fs.existsSync(path.join(candidate, "course.html"))
    && fs.existsSync(path.join(candidate, "course.js"))
    && fs.existsSync(path.join(candidate, "assets"))
    && fs.existsSync(path.join(candidate, "lessons"))
  );
}

app.setName("NeetCode Ultimate");

app.whenReady().then(() => {
  if (process.platform === "darwin" && app.dock) {
    const dockIconPath = path.join(__dirname, "neetcode-ultimate.png");
    if (fs.existsSync(dockIconPath)) {
      const dockIcon = nativeImage.createFromPath(dockIconPath);
      if (!dockIcon.isEmpty()) app.dock.setIcon(dockIcon);
    }
  }
  bindIpcHandlers();
  buildMenu();
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
