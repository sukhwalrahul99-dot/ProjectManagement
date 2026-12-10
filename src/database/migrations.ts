
import {db} from './database';
import {CREATE_TABLES} from './schema';

export const runMigrations = () => {
  db.execute(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY,
      applied_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const result = db.execute(
    'SELECT version FROM schema_migrations WHERE version = ?',
    [1],
  );

  if (result.rows._array.length === 0) {
    CREATE_TABLES.forEach(query => {
      db.execute(query);
    });

    db.execute(
      'INSERT INTO schema_migrations (version) VALUES (?)',
      [1],
    );
  }

  console.log('Database migrations completed');
};
