
export interface Project {
  id: string;
  name: string;

  owner?: string;
  sector?: string;
  department?: string;
  phase?: string;
  status?: string;

  planned: number;
  completion: number;

  projectType?: string;
  portfolio?: string;
  program?: string;
  entityType?: string;
  entityName?: string;

  startDate?: string;
  finishDate?: string;
  budget?: number;

  projectState?: string;
  strategicObjective?: string;
  topPriority?: string;

  projectScope?: string;
  projectImpact?: string;
  challenges?: string;

  created_at?: string;
}
