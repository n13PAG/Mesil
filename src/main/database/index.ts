import { app } from "electron";
import Database from 'better-sqlite3';
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const dataDir = app.isPackaged ?
    app.getPath('userData') :
    join(app.getAppPath(), '.data');

mkdirSync(dataDir, { recursive: true });

const dbPath = join(dataDir, app.isPackaged ? 'app.sqlite' : 'app-dev.sqlite');
export const db = new Database(dbPath);
