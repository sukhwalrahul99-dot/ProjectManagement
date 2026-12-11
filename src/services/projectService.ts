
import {db} from '../database/database';
import {Project} from '../models/Project';

const PROJECT_SELECT = `
  SELECT
    id,
    name,
    project_code AS projectCode,
    owner,
    sector,
    department,
    department_manager AS departmentManager,
    project_sponsor AS projectSponsor,
    pmo_project_manager AS pmoProjectManager,
    portfolio_manager AS portfolioManager,
    phase,
    status,
    planned,
    completion,
    project_type AS projectType,
    importance_category AS importanceCategory,
    initiative_description AS initiativeDescription,
    portfolio,
    program,
    entity_type AS entityType,
    entity_name AS entityName,
    entity,
    start_date AS startDate,
    finish_date AS finishDate,
    budget,
    project_state AS projectState,
    strategic_objective AS strategicObjective,
    top_priority AS topPriority,
    project_scope AS projectScope,
    project_impact AS projectImpact,
    challenges,
    aspirational_kpis AS aspirationalKPIs,
    created_at
  FROM projects
`;

export const projectService = {
  // Add new project
  addProject: (project: Project) => {
    const columns = [
      'id',
      'name',
      'project_code',
      'owner',
      'sector',
      'department',
      'department_manager',
      'project_sponsor',
      'pmo_project_manager',
      'portfolio_manager',
      'phase',
      'status',
      'planned',
      'completion',
      'project_type',
      'importance_category',
      'initiative_description',
      'portfolio',
      'program',
      'entity_type',
      'entity_name',
      'entity',
      'start_date',
      'finish_date',
      'budget',
      'project_state',
      'strategic_objective',
      'top_priority',
      'project_scope',
      'project_impact',
      'challenges',
      'aspirational_kpis',
      'created_at',
    ];

    const values = [
      project.id,
      project.name,
      project.projectCode ?? '',
      project.owner ?? '',
      project.sector ?? '',
      project.department ?? '',
      project.departmentManager ?? '',
      project.projectSponsor ?? '',
      project.pmoProjectManager ?? '',
      project.portfolioManager ?? '',
      project.phase ?? '',
      project.status ?? '',
      project.planned ?? 0,
      project.completion ?? 0,
      project.projectType ?? '',
      project.importanceCategory ?? '',
      project.initiativeDescription ?? '',
      project.portfolio ?? '',
      project.program ?? '',
      project.entityType ?? '',
      project.entityName ?? '',
      project.entity ?? '',
      project.startDate ?? '',
      project.finishDate ?? '',
      project.budget ?? 0,
      project.projectState ?? '',
      project.strategicObjective ?? '',
      project.topPriority ?? '',
      project.projectScope ?? '',
      project.projectImpact ?? '',
      project.challenges ?? '',
      project.aspirationalKPIs ?? '',
      new Date().toISOString(),
    ];

    return db.execute(
      `INSERT INTO projects (${columns.join(', ')})
       VALUES (${columns.map(() => '?').join(', ')})`,
      values,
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
        project_code = ?,
        owner = ?,
        sector = ?,
        department = ?,
        department_manager = ?,
        project_sponsor = ?,
        pmo_project_manager = ?,
        portfolio_manager = ?,
        phase = ?,
        status = ?,
        planned = ?,
        completion = ?,
        project_type = ?,
        importance_category = ?,
        initiative_description = ?,
        portfolio = ?,
        program = ?,
        entity_type = ?,
        entity_name = ?,
        entity = ?,
        start_date = ?,
        finish_date = ?,
        budget = ?,
        project_state = ?,
        strategic_objective = ?,
        top_priority = ?,
        project_scope = ?,
        project_impact = ?,
        challenges = ?,
        aspirational_kpis = ?
      WHERE id = ?`,
      [
        project.name,
        project.projectCode ?? '',
        project.owner ?? '',
        project.sector ?? '',
        project.department ?? '',
        project.departmentManager ?? '',
        project.projectSponsor ?? '',
        project.pmoProjectManager ?? '',
        project.portfolioManager ?? '',
        project.phase ?? '',
        project.status ?? '',
        project.planned ?? 0,
        project.completion ?? 0,
        project.projectType ?? '',
        project.importanceCategory ?? '',
        project.initiativeDescription ?? '',
        project.portfolio ?? '',
        project.program ?? '',
        project.entityType ?? '',
        project.entityName ?? '',
        project.entity ?? '',
        project.startDate ?? '',
        project.finishDate ?? '',
        project.budget ?? 0,
        project.projectState ?? '',
        project.strategicObjective ?? '',
        project.topPriority ?? '',
        project.projectScope ?? '',
        project.projectImpact ?? '',
        project.challenges ?? '',
        project.aspirationalKPIs ?? '',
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
