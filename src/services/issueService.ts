
import {db} from '../database/database';
import type {SQLiteValue} from 'react-native-nitro-sqlite';
import type {Issue} from '../models/Issue';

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

  return null;
};

const ISSUE_FIELDS = [
  ['project_id', 'projectId'],
  ['project_name', 'projectName'],
  ['title', 'title'],
  ['project_area', 'projectArea'],
  ['description', 'description'],
  ['affected_deliverables', 'affectedDeliverables'],
  ['assigned_to', 'assignedTo'],
  ['owner', 'owner'],
  ['status', 'status'],
  ['priority', 'priority'],
  ['date_raised', 'dateRaised'],
  ['due_date', 'dueDate'],
  ['impact_description', 'impactDescription'],
  ['resolution_action_plan', 'resolutionActionPlan'],
  ['related_risk', 'relatedRisk'],
  ['closing_date', 'closingDate'],
  ['remarks', 'remarks'],
] as const;

const mapIssue = (row: any): Issue => ({
  id: Number(row.id),
  projectId: String(row.project_id),
  projectName: row.project_name ?? '',
  title: row.title ?? '',
  projectArea: row.project_area ?? '',
  description: row.description ?? '',
  affectedDeliverables: row.affected_deliverables ?? '',
  assignedTo: row.assigned_to ?? '',
  owner: row.owner ?? '',
  status: row.status ?? 'Open',
  priority: row.priority ?? 'Medium',
  dateRaised: row.date_raised ?? '',
  dueDate: row.due_date ?? '',
  impactDescription: row.impact_description ?? '',
  resolutionActionPlan: row.resolution_action_plan ?? '',
  relatedRisk: row.related_risk ?? '',
  closingDate: row.closing_date ?? '',
  remarks: row.remarks ?? '',
  createdAt: row.created_at ?? '',
  updatedAt: row.updated_at ?? '',
});

export const issueService = {
  addIssue: (issue: Issue): number => {
    const columns = ISSUE_FIELDS.map(([column]) => column);
    const values = ISSUE_FIELDS.map(([, field]) =>
      toSqlValue(issue[field]),
    );

    const placeholders = columns.map(() => '?').join(', ');

    const result = db.execute(
      `INSERT INTO issues (${columns.join(', ')})
       VALUES (${placeholders})`,
      values,
    );

    return Number(result.insertId);
  },

  getIssues: (): Issue[] => {
    const result = db.execute(
      'SELECT * FROM issues ORDER BY id DESC',
      [],
    );

    return result.rows._array.map(mapIssue);
  },

  getIssuesByProjectId: (projectId: string): Issue[] => {
    const result = db.execute(
      'SELECT * FROM issues WHERE project_id = ? ORDER BY id DESC',
      [projectId],
    );

    return result.rows._array.map(mapIssue);
  },

  getIssueById: (id: number): Issue | null => {
    const result = db.execute(
      'SELECT * FROM issues WHERE id = ?',
      [id],
    );

    const row = result.rows._array[0];

    return row ? mapIssue(row) : null;
  },

  updateIssue: (id: number, issue: Partial<Issue>): void => {
    const fields = ISSUE_FIELDS.filter(
      ([, field]) => issue[field] !== undefined,
    );

    if (fields.length === 0) {
      return;
    }

    const updates = fields.map(
      ([column]) => `${column} = ?`,
    );

    const values = fields.map(([, field]) =>
      toSqlValue(issue[field]),
    );

    db.execute(
      `UPDATE issues
       SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [...values, id],
    );
  },

  deleteIssue: (id: number): void => {
    db.execute(
      'DELETE FROM issues WHERE id = ?',
      [id],
    );
  },
};
