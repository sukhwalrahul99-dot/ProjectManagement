
import {db} from '../database/database';
import {Project} from '../models/Project';

const PROJECT_SELECT = `
  SELECT
    id,
    name,
    owner,
    sector,
    department,
    phase,
    status,
    planned,
    completion,
    project_type AS projectType,
    portfolio,
    program,
    entity_type AS entityType,
    entity_name AS entityName,
    start_date AS startDate,
    finish_date AS finishDate,
    budget,
    project_state AS projectState,
    strategic_objective AS strategicObjective,
    top_priority AS topPriority,
    project_scope AS projectScope,
    project_impact AS projectImpact,
    challenges,
    created_at
  FROM projects
`;

export const projectService = {
  // Add new project
  addProject: (project: Project) => {
    return db.execute(
      `INSERT INTO projects (
        id,
        name,
        owner,
        sector,
        department,
        phase,
        status,
        planned,
        completion,
        project_type,
        portfolio,
        program,
        entity_type,
        entity_name,
        start_date,
        finish_date,
        budget,
        project_state,
        strategic_objective,
        top_priority,
        project_scope,
        project_impact,
        challenges
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
        project.projectType ?? '',
        project.portfolio ?? '',
        project.program ?? '',
        project.entityType ?? '',
        project.entityName ?? '',
        project.startDate ?? '',
        project.finishDate ?? '',
        project.budget ?? 0,
        project.projectState ?? '',
        project.strategicObjective ?? '',
        project.topPriority ?? '',
        project.projectScope ?? '',
        project.projectImpact ?? '',
        project.challenges ?? '',
      ],
    );
  },

  // Get all projects
  getProjects: (): Project[] => {
    const result = db.execute(
      `${PROJECT_SELECT} ORDER BY created_at DESC`,
    );

    return result.rows._array as unknown as Project[];
  },

  // Get project by ID
  
getProjectById: (id: string): Project | null => {
  const result = db.execute(
    `${PROJECT_SELECT} WHERE id = ?`,
    [id],
  );

  const row = result.rows._array[0];

  return row ? (row as unknown as Project) : null;
},


  // Update project
  updateProject: (project: Project) => {
    return db.execute(
      `UPDATE projects SET
        name = ?,
        owner = ?,
        sector = ?,
        department = ?,
        phase = ?,
        status = ?,
        planned = ?,
        completion = ?,
        project_type = ?,
        portfolio = ?,
        program = ?,
        entity_type = ?,
        entity_name = ?,
        start_date = ?,
        finish_date = ?,
        budget = ?,
        project_state = ?,
        strategic_objective = ?,
        top_priority = ?,
        project_scope = ?,
        project_impact = ?,
        challenges = ?
      WHERE id = ?`,
      [
        project.name,
        project.owner ?? '',
        project.sector ?? '',
        project.department ?? '',
        project.phase ?? '',
        project.status ?? '',
        project.planned ?? 0,
        project.completion ?? 0,
        project.projectType ?? '',
        project.portfolio ?? '',
        project.program ?? '',
        project.entityType ?? '',
        project.entityName ?? '',
        project.startDate ?? '',
        project.finishDate ?? '',
        project.budget ?? 0,
        project.projectState ?? '',
        project.strategicObjective ?? '',
        project.topPriority ?? '',
        project.projectScope ?? '',
        project.projectImpact ?? '',
        project.challenges ?? '',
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
