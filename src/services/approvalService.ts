
import {db} from '../database/database';
import type {SQLiteValue} from 'react-native-nitro-sqlite';
import {Approval} from '../models/Approval';

// Maps TypeScript properties to SQLite column names.
const APPROVAL_FIELDS: {
  column: string;
  property: keyof Omit<Approval, 'id' | 'createdAt'>;
}[] = [
  {column: 'approval_request_id', property: 'approvalRequestId'},
  {column: 'project_name', property: 'projectName'},
  {column: 'project_phase', property: 'projectPhase'},
  {column: 'approval_type', property: 'approvalType'},
  {column: 'requested_by', property: 'requestedBy'},
  {column: 'requested_date', property: 'requestedDate'},
  {column: 'status', property: 'status'},
  {column: 'list_name', property: 'listName'},
  {column: 'action_required', property: 'actionRequired'},
  {column: 'approver_name', property: 'approverName'},
  {column: 'approver_role', property: 'approverRole'},
  {column: 'due_date', property: 'dueDate'},
  {column: 'remarks', property: 'remarks'},

  // API identification
  {column: 'api_id', property: 'apiId'},
  {column: 'title', property: 'title'},
  {column: 'approval_request_id_seq', property: 'approvalRequestIdSeq'},
  {column: 'list_name_id', property: 'listNameId'},
  {column: 'list_item_id', property: 'listItemId'},
  {column: 'form_name_id', property: 'formNameId'},
  {column: 'form_name', property: 'formName'},

  // Request information
  {column: 'action_require_id', property: 'actionRequireId'},
  {column: 'action_require_name', property: 'actionRequireName'},
  {column: 'requested_name_id', property: 'requestedNameId'},
  {column: 'requested_name', property: 'requestedName'},
  {column: 'requested_email', property: 'requestedEmail'},
  {column: 'requested_role', property: 'requestedRole'},
  {column: 'details', property: 'details'},
  {column: 'approver_remarks', property: 'approverRemarks'},
  {column: 'submit_type', property: 'submitType'},

  // Project information
  {column: 'new_initiative_request_id', property: 'newInitiativeRequestId'},
  {
    column: 'new_initiative_request_id_name',
    property: 'newInitiativeRequestIdName',
  },
  {column: 'project_id', property: 'projectId'},
  {column: 'project_phase_id', property: 'projectPhaseId'},
  {column: 'project_phase_name', property: 'projectPhaseName'},
  {column: 'project_manager_id', property: 'projectManagerId'},

  // Approver information
  {column: 'approver_name_id', property: 'approverNameId'},
  {column: 'approver_email', property: 'approverEmail'},
  {column: 'approved_date', property: 'approvedDate'},
  {column: 'current_approval_status', property: 'currentApprovalStatus'},

  // User and assignment information
  {column: 'name_id', property: 'nameId'},
  {column: 'name', property: 'name'},
  {column: 'name_email', property: 'nameEmail'},
  {column: 'email', property: 'email'},
  {column: 'user_type', property: 'userType'},
  {column: 'request_type_id', property: 'requestTypeId'},
  {column: 'request_type_name', property: 'requestTypeName'},
  {
    column: 'new_initiative_request_history_id',
    property: 'newInitiativeRequestHistoryId',
  },
  {
    column: 'new_initiative_request_history_id_name',
    property: 'newInitiativeRequestHistoryIdName',
  },

  // Workflow information
  {column: 'status_details', property: 'statusDetails'},
  {column: 'task_type', property: 'taskType'},
  {column: 'pmo', property: 'pmo'},
  {column: 'rework', property: 'rework'},
  {column: 'created', property: 'created'},

  // Stage and checklist information
  {column: 'stage_id', property: 'stageId'},
  {column: 'schedule_check', property: 'scheduleCheck'},
  {column: 'financial_check', property: 'financialCheck'},
  {column: 'others_check', property: 'othersCheck'},
  {column: 'status_check', property: 'statusCheck'},
  {column: 'transfer_check', property: 'transferCheck'},
  {column: 'state_check', property: 'stateCheck'},
];

// Convert boolean values to SQLite integers.
const toSqlValue = (value: unknown): SQLiteValue => {
  if (value === undefined || value === null) {
    return null;
  }

  if (typeof value === 'boolean') {
    return value ? 1 : 0;
  }

  if (
    typeof value === 'string' ||
    typeof value === 'number'
  ) {
    return value;
  }

  throw new Error(`Unsupported SQLite value: ${typeof value}`);
};

// Convert SQLite record into Approval model.
const mapApproval = (row: any): Approval => ({
  id: row.id,
  createdAt: row.created_at,

  approvalRequestId: row.approval_request_id,
  projectName: row.project_name,
  projectPhase: row.project_phase,
  approvalType: row.approval_type,
  requestedBy: row.requested_by,
  requestedDate: row.requested_date,
  status: row.status,
  listName: row.list_name,
  actionRequired: row.action_required,
  approverName: row.approver_name,
  approverRole: row.approver_role,
  dueDate: row.due_date,
  remarks: row.remarks,

  apiId: row.api_id,
  title: row.title,
  approvalRequestIdSeq: row.approval_request_id_seq,
  listNameId: row.list_name_id,
  listItemId: row.list_item_id,
  formNameId: row.form_name_id,
  formName: row.form_name,

  actionRequireId: row.action_require_id,
  actionRequireName: row.action_require_name,
  requestedNameId: row.requested_name_id,
  requestedName: row.requested_name,
  requestedEmail: row.requested_email,
  requestedRole: row.requested_role,
  details: row.details,
  approverRemarks: row.approver_remarks,
  submitType: row.submit_type,

  newInitiativeRequestId: row.new_initiative_request_id,
  newInitiativeRequestIdName: row.new_initiative_request_id_name,
  projectId: row.project_id,
  projectPhaseId: row.project_phase_id,
  projectPhaseName: row.project_phase_name,
  projectManagerId: row.project_manager_id,

  approverNameId: row.approver_name_id,
  approverEmail: row.approver_email,
  approvedDate: row.approved_date,
  currentApprovalStatus: row.current_approval_status,

  nameId: row.name_id,
  name: row.name,
  nameEmail: row.name_email,
  email: row.email,
  userType: row.user_type,
  requestTypeId: row.request_type_id,
  requestTypeName: row.request_type_name,
  newInitiativeRequestHistoryId:
    row.new_initiative_request_history_id,
  newInitiativeRequestHistoryIdName:
    row.new_initiative_request_history_id_name,

  statusDetails: row.status_details,
  taskType: row.task_type,
  pmo: row.pmo,
  rework: row.rework,
  created: row.created,

  stageId: row.stage_id,
  scheduleCheck: Boolean(row.schedule_check),
  financialCheck: Boolean(row.financial_check),
  othersCheck: Boolean(row.others_check),
  statusCheck: Boolean(row.status_check),
  transferCheck: Boolean(row.transfer_check),
  stateCheck: Boolean(row.state_check),
});

export const approvalService = {
  // Add approval
  addApproval: (approval: Omit<Approval, 'id'>) => {
    const columns = APPROVAL_FIELDS.map(field => field.column);

    const placeholders = columns.map(() => '?').join(', ');

   const values: SQLiteValue[] = APPROVAL_FIELDS.map(field =>
  toSqlValue(approval[field.property]),
);

    return db.execute(
      `INSERT INTO approvals (${columns.join(', ')})
       VALUES (${placeholders})`,
      values,
    );
  },

  // Get all approvals
  getApprovals: (): Approval[] => {
    const result = db.execute(
      'SELECT * FROM approvals ORDER BY id DESC',
      [],
    );

    return result.rows._array.map(mapApproval);
  },

  // Get approvals by tab
  getApprovalsByType: (listName: string): Approval[] => {
    const result = db.execute(
      'SELECT * FROM approvals WHERE list_name = ? ORDER BY id DESC',
      [listName],
    );

    return result.rows._array.map(mapApproval);
  },

  // Get approval by local database ID
  getApprovalById: (id: number): Approval | null => {
    const result = db.execute(
      'SELECT * FROM approvals WHERE id = ?',
      [id],
    );

    const row = result.rows._array[0];

    return row ? mapApproval(row) : null;
  },

  // Update approval
  updateApproval: (approval: Approval) => {
    const setQuery = APPROVAL_FIELDS
      .map(field => `${field.column} = ?`)
      .join(', ');

    const values: SQLiteValue[] = APPROVAL_FIELDS.map(field =>
  toSqlValue(approval[field.property]),
);

values.push(approval.id);

    return db.execute(
      `UPDATE approvals SET ${setQuery} WHERE id = ?`,
      values,
    );
  },

  // Delete approval
  deleteApproval: (id: number) => {
    return db.execute(
      'DELETE FROM approvals WHERE id = ?',
      [id],
    );
  },
};
