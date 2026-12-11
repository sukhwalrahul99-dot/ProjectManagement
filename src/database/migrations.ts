
import {db} from './database';
import {CREATE_TABLES, PROJECT_V2_COLUMNS} from './schema';

export const runMigrations = () => {
  db.execute(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY,
      applied_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Migration V1: Create base tables
  const v1 = db.execute(
    'SELECT version FROM schema_migrations WHERE version = ?',
    [1],
  );

  if (v1.rows._array.length === 0) {
    CREATE_TABLES.forEach(query => {
      db.execute(query);
    });

    db.execute(
      'INSERT INTO schema_migrations (version) VALUES (?)',
      [1],
    );
  }

  // Migration V2: Add New Project fields
 
  // Migration V2: Add New Project fields
  const v2 = db.execute(
    'SELECT version FROM schema_migrations WHERE version = ?',
    [2],
  );

  if (v2.rows._array.length === 0) {
    PROJECT_V2_COLUMNS.forEach(column => {
      const columnName = column.trim().split(' ')[0];

      const existingColumns = db.execute(
        'PRAGMA table_info(projects)',
      );

      const columnExists = existingColumns.rows._array.some(
        (row: any) => row.name === columnName,
      );

      if (!columnExists) {
        db.execute(`ALTER TABLE projects ADD COLUMN ${column}`);
      }
    });

    db.execute(
      'INSERT INTO schema_migrations (version) VALUES (?)',
      [2],
    );
  }





  // Migration V3: Add created_at column if missing
  const v3 = db.execute(
    'SELECT version FROM schema_migrations WHERE version = ?',
    [3],
  );

  if (v3.rows._array.length === 0) {
    const columns = db.execute('PRAGMA table_info(projects)');

    const hasCreatedAt = columns.rows._array.some(
      (row: any) => row.name === 'created_at',
    );

    if (!hasCreatedAt) {
      db.execute('ALTER TABLE projects ADD COLUMN created_at TEXT');
    }

    db.execute(`
      UPDATE projects
      SET created_at = CURRENT_TIMESTAMP
      WHERE created_at IS NULL OR created_at = ''
    `);

    db.execute(
      'INSERT INTO schema_migrations (version) VALUES (?)',
      [3],
    );
  }

  // Migration V4: Add remaining Project fields
  const v4 = db.execute(
    'SELECT version FROM schema_migrations WHERE version = ?',
    [4],
  );

  if (v4.rows._array.length === 0) {
    const newColumns = [
      'project_code TEXT',
      'importance_category TEXT',
      'initiative_description TEXT',
      'entity TEXT',
      'department_manager TEXT',
      'project_sponsor TEXT',
      'pmo_project_manager TEXT',
      'portfolio_manager TEXT',
      'aspirational_kpis TEXT',
    ];

    newColumns.forEach(column => {
      const columnName = column.trim().split(' ')[0];

      const existingColumns = db.execute(
        'PRAGMA table_info(projects)',
      );

      const columnExists = existingColumns.rows._array.some(
        (row: any) => row.name === columnName,
      );

      if (!columnExists) {
        db.execute(`ALTER TABLE projects ADD COLUMN ${column}`);
      }
    });

    db.execute(
      'INSERT INTO schema_migrations (version) VALUES (?)',
      [4],
    );
  }

// Migration V5: Create Project Attachments Table
const v5 = db.execute(
  'SELECT version FROM schema_migrations WHERE version = ?',
  [5],
);

if (v5.rows._array.length === 0) {
  db.execute(`
    CREATE TABLE IF NOT EXISTS project_attachments (
      id TEXT PRIMARY KEY,
      project_id TEXT NOT NULL,
      file_name TEXT NOT NULL,
      file_uri TEXT NOT NULL,
      file_type TEXT,
      file_size INTEGER DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.execute(`
    CREATE INDEX IF NOT EXISTS idx_project_attachments_project_id
    ON project_attachments(project_id)
  `);

  db.execute(
    'INSERT INTO schema_migrations (version) VALUES (?)',
    [5],
  );
}



};