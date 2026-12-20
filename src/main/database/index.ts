import { app } from 'electron';
import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

let db: Database.Database | null = null;

export function openDatabase(): Database.Database {
    if (db) return db;

    const dataDir = app.isPackaged ? app.getPath('userData') : join(app.getAppPath(), '.data');

    mkdirSync(dataDir, { recursive: true });

    const filename = app.isPackaged ? 'app.sqlite' : 'app-dev.sqlite';
    db = new Database(join(dataDir, filename));

    // foreign-key enforcement is a per-connection setting
    db.pragma('foreign_keys = ON');
    db.pragma('busy_timeout = 5000');

    db.pragma('journal_mode = WAL');

    return db;
}

export function closeDatabase(): void {
    if (db?.open) {
        db.close();
    }

    db = null;
}
