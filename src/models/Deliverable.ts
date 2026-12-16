
export interface Deliverable {
  id: string;
  projectId: string;
  projectName: string;
  title: string;
  startDate: string;
  description: string;
  finishDate: string;
  plannedSignOff: string;
  actualSignOff: string;
  owner: string;
  projectPhase: string;
  status: string;
  createdAt?: string;
  updatedAt?: string;
}
