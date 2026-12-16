
export const CREATE_TABLES = [
  // Users table
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE,
    password TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,

  // Projects table
  `CREATE TABLE IF NOT EXISTS projects (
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
  )`,

  // Approvals table
  `CREATE TABLE IF NOT EXISTS approvals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    approval_request_id TEXT NOT NULL,
    project_name TEXT NOT NULL,
    project_phase TEXT,
    approval_type TEXT,
    requested_by TEXT,
    requested_date TEXT,
    status TEXT DEFAULT 'Pending',
    list_name TEXT,
    action_required TEXT,
    approver_name TEXT,
    approver_role TEXT,
    due_date TEXT,
    remarks TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,

  // Risks table
  `CREATE TABLE IF NOT EXISTS risks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id TEXT NOT NULL,
    project_name TEXT,
    title TEXT NOT NULL,
    project_area TEXT NOT NULL,
    description TEXT,
    status TEXT NOT NULL DEFAULT 'Active',
    affected_deliverables TEXT,
    date_raised TEXT NOT NULL,
    owner TEXT NOT NULL,
    impact_description TEXT,
    assigned_to TEXT NOT NULL,
    likelihood_rating TEXT,
    impact_rating TEXT,
    risk_rating TEXT,
    closing_date TEXT,
    relevant_issue TEXT,
    top_management_attention INTEGER DEFAULT 0,
    mitigation_plan TEXT,
    remarks TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,

  // Issues table
  `CREATE TABLE IF NOT EXISTS issues (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id TEXT NOT NULL,
    project_name TEXT,
    title TEXT NOT NULL,
    project_area TEXT NOT NULL,
    description TEXT NOT NULL,
    affected_deliverables TEXT,
    assigned_to TEXT NOT NULL,
    owner TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Open',
    priority TEXT DEFAULT 'Medium',
    date_raised TEXT,
    due_date TEXT,
    impact_description TEXT,
    resolution_action_plan TEXT,
    related_risk TEXT,
    closing_date TEXT,
    remarks TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
];

// Existing Project V2 columns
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


    // Actions table
  `CREATE TABLE IF NOT EXISTS actions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id TEXT NOT NULL,
    project_name TEXT,
    title TEXT NOT NULL,
    project_area TEXT NOT NULL,
    description TEXT,
    affected_deliverables TEXT,
    status TEXT NOT NULL,
    relevant_decision TEXT,
    date_raised TEXT,
    raised_by TEXT,
    owner TEXT,
    expected_completion_date TEXT,
    comments TEXT,
    new_request_id TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,

  // Actions index
  `CREATE INDEX IF NOT EXISTS idx_actions_project_id
   ON actions(project_id)`,
];


