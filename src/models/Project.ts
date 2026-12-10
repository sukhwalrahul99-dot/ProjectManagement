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
}