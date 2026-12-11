
export const CREATE_TABLES = [
  `
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE,
      password TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `,
  `
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      owner TEXT,
      sector TEXT,
      department TEXT,
      phase TEXT,
      status TEXT,
      planned INTEGER DEFAULT 0,
      completion INTEGER DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `,
];

export const PROJECT_V2_COLUMNS = [
  'project_type TEXT',
  'portfolio TEXT',
  'program TEXT',
  'entity_type TEXT',
  'entity_name TEXT',
  'start_date TEXT',
  'finish_date TEXT',
  'budget REAL DEFAULT 0',
  'project_state TEXT',
  'strategic_objective TEXT',
  'top_priority TEXT',
  'project_scope TEXT',
  'project_impact TEXT',
  'challenges TEXT',
];
