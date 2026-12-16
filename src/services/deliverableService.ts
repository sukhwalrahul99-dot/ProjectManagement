
import {db} from '../database/database';
import {Deliverable} from '../models/Deliverable';

const SELECT_FIELDS = `
  id,
  project_id AS projectId,
  project_name AS projectName,
  title,
  start_date AS startDate,
  description,
  finish_date AS finishDate,
  planned_sign_off AS plannedSignOff,
  actual_sign_off AS actualSignOff,
  owner,
  project_phase AS projectPhase,
  status,
  created_at AS createdAt,
  updated_at AS updatedAt
`;

export const deliverableService = {
  addDeliverable(deliverable: Deliverable): void {
    db.execute(
      `INSERT INTO deliverables (
        id, project_id, project_name, title,
        start_date, description, finish_date,
        planned_sign_off, actual_sign_off,
        owner, project_phase, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        deliverable.id,
        deliverable.projectId,
        deliverable.projectName,
        deliverable.title,
        deliverable.startDate,
        deliverable.description,
        deliverable.finishDate,
        deliverable.plannedSignOff,
        deliverable.actualSignOff,
        deliverable.owner,
        deliverable.projectPhase,
        deliverable.status,
      ],
    );
  },

  getByProjectId(projectId: string): Deliverable[] {
    const result = db.execute(
      `SELECT ${SELECT_FIELDS}
       FROM deliverables
       WHERE project_id = ?
       ORDER BY created_at DESC`,
      [projectId],
    );

    return result.rows._array as unknown as Deliverable[];
  },

  getById(id: string): Deliverable | null {
    const result = db.execute(
      `SELECT ${SELECT_FIELDS}
       FROM deliverables
       WHERE id = ?
       LIMIT 1`,
      [id],
    );

    return result.rows._array.length
      ? (result.rows._array[0] as unknown as Deliverable)
      : null;
  },

  updateDeliverable(deliverable: Deliverable): void {
    db.execute(
      `UPDATE deliverables SET
        project_name = ?,
        title = ?,
        start_date = ?,
        description = ?,
        finish_date = ?,
        planned_sign_off = ?,
        actual_sign_off = ?,
        owner = ?,
        project_phase = ?,
        status = ?,
        updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [
        deliverable.projectName,
        deliverable.title,
        deliverable.startDate,
        deliverable.description,
        deliverable.finishDate,
        deliverable.plannedSignOff,
        deliverable.actualSignOff,
        deliverable.owner,
        deliverable.projectPhase,
        deliverable.status,
        deliverable.id,
      ],
    );
  },

  deleteDeliverable(id: string): void {
    db.execute(
      'DELETE FROM deliverables WHERE id = ?',
      [id],
    );
  },
};
