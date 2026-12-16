
import {db} from './database';
import {
  CREATE_TABLES,
  PROJECT_V2_COLUMNS,
  CREATE_ACTIONS_TABLE,
} from './schema';

const APPROVAL_COLUMNS = [
  {name: 'api_id', type: 'INTEGER'},
  {name: 'title', type: 'TEXT'},
  {name: 'approval_request_id_seq', type: 'TEXT'},
  {name: 'list_name_id', type: 'TEXT'},
  {name: 'list_item_id', type: 'TEXT'},
  {name: 'form_name_id', type: 'TEXT'},
  {name: 'form_name', type: 'TEXT'},

  {name: 'action_require_id', type: 'TEXT'},
  {name: 'action_require_name', type: 'TEXT'},
  {name: 'requested_name_id', type: 'TEXT'},
  {name: 'requested_name', type: 'TEXT'},
  {name: 'requested_email', type: 'TEXT'},
  {name: 'requested_role', type: 'TEXT'},
  {name: 'details', type: 'TEXT'},
  {name: 'approver_remarks', type: 'TEXT'},
  {name: 'submit_type', type: 'TEXT'},

  {name: 'new_initiative_request_id', type: 'TEXT'},
  {name: 'new_initiative_request_id_name', type: 'TEXT'},
  {name: 'project_id', type: 'TEXT'},
  {name: 'project_phase_id', type: 'TEXT'},
  {name: 'project_phase_name', type: 'TEXT'},
  {name: 'project_manager_id', type: 'TEXT'},

  {name: 'approver_name_id', type: 'TEXT'},
  {name: 'approver_email', type: 'TEXT'},
  {name: 'approved_date', type: 'TEXT'},
  {name: 'current_approval_status', type: 'TEXT'},

  {name: 'name_id', type: 'TEXT'},
  {name: 'name', type: 'TEXT'},
  {name: 'name_email', type: 'TEXT'},
  {name: 'email', type: 'TEXT'},
  {name: 'user_type', type: 'TEXT'},
  {name: 'request_type_id', type: 'TEXT'},
  {name: 'request_type_name', type: 'TEXT'},
  {name: 'new_initiative_request_history_id', type: 'TEXT'},
  {name: 'new_initiative_request_history_id_name', type: 'TEXT'},

  {name: 'status_details', type: 'TEXT'},
  {name: 'task_type', type: 'TEXT'},
  {name: 'pmo', type: 'TEXT'},
  {name: 'rework', type: 'TEXT'},
  {name: 'created', type: 'TEXT'},

  {name: 'stage_id', type: 'INTEGER'},
  {name: 'schedule_check', type: 'INTEGER DEFAULT 0'},
  {name: 'financial_check', type: 'INTEGER DEFAULT 0'},
  {name: 'others_check', type: 'INTEGER DEFAULT 0'},
  {name: 'status_check', type: 'INTEGER DEFAULT 0'},
  {name: 'transfer_check', type: 'INTEGER DEFAULT 0'},
  {name: 'state_check', type: 'INTEGER DEFAULT 0'},
];

// Add missing columns safely
const addMissingColumns = (
  tableName: string,
  columns: string[],
) => {
  const result = db.execute(
    `PRAGMA table_info(${tableName})`,
    [],
  );

  const existingColumns = result.rows._array.map(
    column => String(column['name']),
  );

  columns.forEach(column => {
    const columnName = column.trim().split(' ')[0];

    if (!existingColumns.includes(columnName)) {
      db.execute(
        `ALTER TABLE ${tableName} ADD COLUMN ${column}`,
        [],
      );

      console.log(`Added ${tableName} column: ${columnName}`);
    }
  });
};

// Project V2 migration
const addMissingProjectColumns = () => {
  addMissingColumns('projects', PROJECT_V2_COLUMNS);

  const result = db.execute(
    'PRAGMA table_info(projects)',
    [],
  );

  const hasCreatedAt = result.rows._array.some(
    column => String(column['name']) === 'created_at',
  );

  if (!hasCreatedAt) {
    db.execute(
      'ALTER TABLE projects ADD COLUMN created_at TEXT',
      [],
    );
  }

  db.execute(
    `UPDATE projects
     SET created_at = CURRENT_TIMESTAMP
     WHERE created_at IS NULL OR created_at = ''`,
    [],
  );
};

// Add remaining Project fields
const addRemainingProjectColumns = () => {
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

  addMissingColumns('projects', newColumns);
};

// Add missing Approval API columns
const addMissingApprovalColumns = () => {
  const result = db.execute(
    'PRAGMA table_info(approvals)',
    [],
  );

  const existingColumns = result.rows._array.map(
    column => String(column['name']),
  );

  APPROVAL_COLUMNS.forEach(column => {
    if (!existingColumns.includes(column.name)) {
      db.execute(
        `ALTER TABLE approvals ADD COLUMN ${column.name} ${column.type}`,
        [],
      );

      console.log(`Added approvals column: ${column.name}`);
    }
  });
};

// Check whether a migration has already been applied
const isMigrationApplied = (version: number): boolean => {
  const result = db.execute(
    'SELECT version FROM schema_migrations WHERE version = ?',
    [version],
  );

  return result.rows._array.length > 0;
};

// Record a completed migration
const recordMigration = (version: number) => {
  if (!isMigrationApplied(version)) {
    db.execute(
      'INSERT INTO schema_migrations (version) VALUES (?)',
      [version],
    );
  }
};

// Run all database migrations
export const runMigrations = () => {
  console.log('Migration started');

  // Create migration tracking table
  db.execute(
    `CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY,
      applied_at TEXT DEFAULT CURRENT_TIMESTAMP
    )`,
    [],
  );

  console.log('Migration tracking table ready');

  // V1: Create Users and Projects tables
  if (!isMigrationApplied(1)) {
    db.execute(CREATE_TABLES[0], []);
    db.execute(CREATE_TABLES[1], []);

    recordMigration(1);
  }

  console.log('Migration V1 completed');

  // V2: Add basic Project fields
  addMissingProjectColumns();

  recordMigration(2);

  console.log('Migration V2 completed');

  // V3: Project created_at compatibility
  recordMigration(3);

  console.log('Migration V3 completed');

  // V4: Add remaining Project fields
  addRemainingProjectColumns();

  recordMigration(4);

  console.log('Migration V4 completed');

  // V5: Create Project Attachments table
  db.execute(
    `CREATE TABLE IF NOT EXISTS project_attachments (
      id TEXT PRIMARY KEY,
      project_id TEXT NOT NULL,
      file_name TEXT NOT NULL,
      file_uri TEXT NOT NULL,
      file_type TEXT,
      file_size INTEGER DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )`,
    [],
  );

  db.execute(
    `CREATE INDEX IF NOT EXISTS idx_project_attachments_project_id
     ON project_attachments(project_id)`,
    [],
  );

  recordMigration(5);

  console.log('Migration V5 completed');

  // V6: Create Approvals table
  db.execute(CREATE_TABLES[2], []);

  recordMigration(6);

  console.log('Migration V6 completed');

  // V7: Add all missing Approval API columns
  addMissingApprovalColumns();

  recordMigration(7);

  console.log('Migration V7 completed');

  // V8: Create Risks table
  if (!isMigrationApplied(8)) {
    db.execute(CREATE_TABLES[3], []);

    db.execute(
      `CREATE INDEX IF NOT EXISTS idx_risks_project_id
       ON risks(project_id)`,
      [],
    );

    recordMigration(8);
  }

  console.log('Migration V8 completed');

  // V9: Create Issues table
  if (!isMigrationApplied(9)) {
    db.execute(CREATE_TABLES[4], []);

    db.execute(
      `CREATE INDEX IF NOT EXISTS idx_issues_project_id
       ON issues(project_id)`,
      [],
    );

    recordMigration(9);
  }

  console.log('Migration V9 completed');

  console.log('Database migrations completed');






  // V10: Create Deliverables table
  if (!isMigrationApplied(10)) {
    db.execute(
      `CREATE TABLE IF NOT EXISTS deliverables (
        id TEXT PRIMARY KEY NOT NULL,
        project_id TEXT NOT NULL,
        project_name TEXT NOT NULL DEFAULT '',
        title TEXT NOT NULL,
        start_date TEXT DEFAULT '',
        description TEXT DEFAULT '',
        finish_date TEXT DEFAULT '',
        planned_sign_off TEXT DEFAULT '',
        actual_sign_off TEXT DEFAULT '',
        owner TEXT DEFAULT '',
        project_phase TEXT DEFAULT '',
        status TEXT DEFAULT '',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (project_id) REFERENCES projects(id)
      )`,
      [],
    );

    db.execute(
      `CREATE INDEX IF NOT EXISTS idx_deliverables_project_id
       ON deliverables(project_id)`,
      [],
    );

    recordMigration(10);
  }

  console.log('Migration V10 completed');


  // V11: Create Actions table
if (!isMigrationApplied(11)) {
  db.execute(CREATE_ACTIONS_TABLE, []);

  db.execute(
    `CREATE INDEX IF NOT EXISTS idx_actions_project_id
     ON actions(project_id)`,
    [],
  );

  recordMigration(11);
}

console.log('Migration V11 completed');



};




