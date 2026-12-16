
export interface Action {
  id?: number;
  projectId: string;
  projectName?: string;
  title: string;
  projectArea: string;
  description?: string;
  affectedDeliverables?: string;
  status: string;
  relevantDecision?: string;
  dateRaised?: string;
  raisedBy?: string;
  owner?: string;
  expectedCompletionDate?: string;
  comments?: string;
  newRequestId?: string;
  createdAt?: string;
  updatedAt?: string;
}
