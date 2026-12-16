
export interface Issue {
  id?: number;
  projectId: string;
  projectName?: string;

  title: string;
  projectArea: string;
  description: string;

  affectedDeliverables?: string;
  assignedTo: string;
  owner: string;

  status: string;
  priority?: string;

  dateRaised?: string;
  dueDate?: string;

  impactDescription?: string;
  resolutionActionPlan?: string;
  relatedRisk?: string;

  closingDate?: string;
  remarks?: string;

  createdAt?: string;
  updatedAt?: string;
}
