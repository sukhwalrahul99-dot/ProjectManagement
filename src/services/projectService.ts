import {db} from '../database/database';
import {Project} from '../models/Project';

export const projectService = {
  // Add project
  addProject: (project: Project) => {
    return db.execute(
      `INSERT INTO projects
      (id, name, owner, sector, department, phase, status, planned, completion)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        project.id,
        project.name,
        project.owner ?? '',
        project.sector ?? '',
        project.department ?? '',
        project.phase ?? '',
        project.status ?? '',
        project.planned ?? 0,
        project.completion ?? 0,
      ],
    );
  },

  // Get all projects
  getProjects: (): Project[] => {
    const result = db.execute('SELECT * FROM projects');
   return result.rows._array as unknown as Project[];
  },

  // Get project by ID
  getProjectById: (id: string) => {
    const result = db.execute(
      'SELECT * FROM projects WHERE id = ?',
      [id],
    );

    return result.rows._array[0] ?? null;
  },

  // Update project
  updateProject: (project: Project) => {
    return db.execute(
      `UPDATE projects SET
      name = ?, owner = ?, sector = ?, department = ?,
      phase = ?, status = ?, planned = ?, completion = ?
      WHERE id = ?`,
      [
        project.name,
        project.owner ?? '',
        project.sector ?? '',
        project.department ?? '',
        project.phase ?? '',
        project.status ?? '',
        project.planned,
        project.completion,
        project.id,
      ],
    );
  },

  // Delete project
  deleteProject: (id: string) => {
    return db.execute(
      'DELETE FROM projects WHERE id = ?',
      [id],
    );
  },
};