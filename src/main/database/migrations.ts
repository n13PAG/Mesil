import type Database from 'better-sqlite3';

import initialSchema from './migrations/001-initial-schema.sql?raw';

const migrations = [{ id: '001-initial-schema', sql: initialSchema }];

export function runMigration(db: Database.Database): void {
    db.exec(`
        CREATE TABLE IF NOT EXISTS schema_migrations (
            id TEXT PRIMARY KEY,
            applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
    `);

    const hasRun = db.prepare('SELECT 1 FROM schema_migrations WHERE id = ?');

    const recordRun = db.prepare('INSERT INTO schema_migrations (id) VALUES (?)');

    for (const migration of migrations) {
        if (hasRun.get(migration.id)) {
            console.log(`Skipping ${migration.id}: already recorded`);
            continue;
        }

        console.log(`Starting ${migration.id}`);

        try {
            const applyMigration = db.transaction(() => {
                console.log('Executing SQL');
                db.exec(migration.sql);

                console.log('Recording migration');
                const result = recordRun.run(migration.id);
                console.log('Record insert result:', result);
            });

            applyMigration();
            console.log(`Finished ${migration.id}`);
        } catch (error) {
            console.error(`Migration ${migration.id} failed:`, error);
            throw error;
        }
    }
}
