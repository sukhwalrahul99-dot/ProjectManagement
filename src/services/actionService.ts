
import {db} from '../database/database';
import type {Action} from '../models/Action';
import type {SQLiteValue} from 'react-native-nitro-sqlite';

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

  return String(value);
};

const mapAction = (row: any): Action => ({
  id: row.id,
  projectId: row.project_id,
  projectName: row.project_name,
  title: row.title,
  projectArea: row.project_area,
  description: row.description,
  affectedDeliverables: row.affected_deliverables,
  status: row.status,
  relevantDecision: row.relevant_decision,
  dateRaised: row.date_raised,
  raisedBy: row.raised_by,
  owner: row.owner,
  expectedCompletionDate: row.expected_completion_date,
  comments: row.comments,
  newRequestId: row.new_request_id,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export const actionService = {
  addAction(action: Action): number {
    const result = db.execute(
      `INSERT INTO actions (
        project_id,
        project_name,
        title,
        project_area,
        description,
        affected_deliverables,
        status,
        relevant_decision,
        date_raised,
        raised_by,
        owner,
        expected_completion_date,
        comments,
        new_request_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        toSqlValue(action.projectId),
        toSqlValue(action.projectName),
        toSqlValue(action.title),
        toSqlValue(action.projectArea),
        toSqlValue(action.description),
        toSqlValue(action.affectedDeliverables),
        toSqlValue(action.status),
        toSqlValue(action.relevantDecision),
        toSqlValue(action.dateRaised),
        toSqlValue(action.raisedBy),
        toSqlValue(action.owner),
        toSqlValue(action.expectedCompletionDate),
        toSqlValue(action.comments),
        toSqlValue(action.newRequestId),
      ],
    );

    return Number(result.insertId ?? 0);
  },

  getActions(): Action[] {
    const result = db.execute(
      'SELECT * FROM actions ORDER BY id DESC',
    );

    return (result.rows?._array ?? []).map(mapAction);
  },

  getActionsByProjectId(projectId: string): Action[] {
    const result = db.execute(
      'SELECT * FROM actions WHERE project_id = ? ORDER BY id DESC',
      [projectId],
    );

    return (result.rows?._array ?? []).map(mapAction);
  },

  getActionById(id: number): Action | null {
    const result = db.execute(
      'SELECT * FROM actions WHERE id = ?',
      [id],
    );

    const row = result.rows?._array?.[0];

    return row ? mapAction(row) : null;
  },

  updateAction(id: number, action: Action): void {
    db.execute(
      `UPDATE actions SET
        project_name = ?,
        title = ?,
        project_area = ?,
        description = ?,
        affected_deliverables = ?,
        status = ?,
        relevant_decision = ?,
        date_raised = ?,
        raised_by = ?,
        owner = ?,
        expected_completion_date = ?,
        comments = ?,
        new_request_id = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`,
      [
        toSqlValue(action.projectName),
        toSqlValue(action.title),
        toSqlValue(action.projectArea),
        toSqlValue(action.description),
        toSqlValue(action.affectedDeliverables),
        toSqlValue(action.status),
        toSqlValue(action.relevantDecision),
        toSqlValue(action.dateRaised),
        toSqlValue(action.raisedBy),
        toSqlValue(action.owner),
        toSqlValue(action.expectedCompletionDate),
        toSqlValue(action.comments),
        toSqlValue(action.newRequestId),
        id,
      ],
    );
  },

  deleteAction(id: number): void {
    db.execute('DELETE FROM actions WHERE id = ?', [id]);
  },
};
