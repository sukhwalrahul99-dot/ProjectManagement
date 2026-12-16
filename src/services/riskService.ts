
import {db} from '../database/database';
import type {SQLiteValue} from 'react-native-nitro-sqlite';
import type {Risk} from '../models/Risk';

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

const RISK_FIELDS = [
  ['project_id', 'projectId'],
  ['project_name', 'projectName'],
  ['title', 'title'],
  ['project_area', 'projectArea'],
  ['description', 'description'],
  ['status', 'status'],
  ['affected_deliverables', 'affectedDeliverables'],
  ['date_raised', 'dateRaised'],
  ['owner', 'owner'],
  ['impact_description', 'impactDescription'],
  ['assigned_to', 'assignedTo'],
  ['likelihood_rating', 'likelihoodRating'],
  ['impact_rating', 'impactRating'],
  ['risk_rating', 'riskRating'],
  ['closing_date', 'closingDate'],
  ['relevant_issue', 'relevantIssue'],
  ['top_management_attention', 'topManagementAttention'],
  ['mitigation_plan', 'mitigationPlan'],
  ['remarks', 'remarks'],
] as const;

const mapRisk = (row: any): Risk => ({
  id: Number(row.id),
  projectId: String(row.project_id),
  projectName: row.project_name ?? '',
  title: row.title ?? '',
  projectArea: row.project_area ?? '',
  description: row.description ?? '',
  status: row.status ?? 'Active',
  affectedDeliverables: row.affected_deliverables ?? '',
  dateRaised: row.date_raised ?? '',
  owner: row.owner ?? '',
  impactDescription: row.impact_description ?? '',
  assignedTo: row.assigned_to ?? '',
  likelihoodRating: row.likelihood_rating ?? '',
  impactRating: row.impact_rating ?? '',
  riskRating: row.risk_rating ?? '',
  closingDate: row.closing_date ?? '',
  relevantIssue: row.relevant_issue ?? '',
  topManagementAttention: Number(row.top_management_attention) === 1,
  mitigationPlan: row.mitigation_plan ?? '',
  remarks: row.remarks ?? '',
  createdAt: row.created_at ?? '',
  updatedAt: row.updated_at ?? '',
});

export const riskService = {
  addRisk: (risk: Risk): number => {
    const columns = RISK_FIELDS.map(([column]) => column);
    const values = RISK_FIELDS.map(([, field]) =>
      toSqlValue(risk[field]),
    );

    const placeholders = columns.map(() => '?').join(', ');

    const result = db.execute(
      `INSERT INTO risks (${columns.join(', ')})
       VALUES (${placeholders})`,
      values,
    );

    return Number(result.insertId);
  },

  getRisks: (): Risk[] => {
    const result = db.execute(
      'SELECT * FROM risks ORDER BY id DESC',
      [],
    );

    return result.rows._array.map(mapRisk);
  },

  getRisksByProjectId: (projectId: string): Risk[] => {
    const result = db.execute(
      'SELECT * FROM risks WHERE project_id = ? ORDER BY id DESC',
      [projectId],
    );

    return result.rows._array.map(mapRisk);
  },

  getRiskById: (id: number): Risk | null => {
    const result = db.execute(
      'SELECT * FROM risks WHERE id = ?',
      [id],
    );

    const row = result.rows._array[0];

    return row ? mapRisk(row) : null;
  },

  updateRisk: (id: number, risk: Partial<Risk>): void => {
    const fields = RISK_FIELDS.filter(
      ([, field]) => risk[field] !== undefined,
    );

    if (fields.length === 0) {
      return;
    }

    const updates = fields.map(
      ([column]) => `${column} = ?`,
    );

    const values = fields.map(([, field]) =>
      toSqlValue(risk[field]),
    );

    db.execute(
      `UPDATE risks
       SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [...values, id],
    );
  },

  deleteRisk: (id: number): void => {
    db.execute(
      'DELETE FROM risks WHERE id = ?',
      [id],
    );
  },
};
