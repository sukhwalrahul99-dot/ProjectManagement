
export interface Risk {
  id?: number;
  projectId: string;
  projectName?: string;

  title: string;
  projectArea: string;
  description?: string;
  status: string;

  affectedDeliverables?: string;
  dateRaised: string;
  owner: string;
  impactDescription?: string;
  assignedTo: string;

  likelihoodRating?: string;
  impactRating?: string;
  riskRating?: string;

  closingDate?: string;
  relevantIssue?: string;
  topManagementAttention?: boolean;

  mitigationPlan?: string;
  remarks?: string;

  createdAt?: string;
  updatedAt?: string;
}
