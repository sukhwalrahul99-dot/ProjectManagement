
export interface Approval {
  // Local database fields
  id: number;
  projectName: string;
  remarks?: string;
  createdAt?: string;

  // API identification
  apiId?: number;
  title?: string;
  approvalRequestId: string;
  approvalRequestIdSeq?: string;
  listNameId?: string;
  listName?: string;
  listItemId?: string;
  formNameId?: string;
  formName?: string;

  // Request information
  approvalType: string;
  actionRequireId?: string;
  actionRequireName?: string;
  actionRequired?: string;
  requestedNameId?: string;
  requestedName?: string;
  requestedBy: string;
  requestedEmail?: string;
  requestedDate: string;
  requestedRole?: string;
  details?: string;
  dueDate?: string;
  approverRemarks?: string;
  status?: string;
  submitType?: string;

  // Project information
  newInitiativeRequestId?: string;
  newInitiativeRequestIdName?: string;
  projectId?: string;
  projectPhaseId?: string;
  projectPhase?: string;
  projectPhaseName?: string;
  projectManagerId?: string;

  // Approver information
  approverNameId?: string;
  approverName?: string;
  approverEmail?: string;
  approverRole?: string;
  approvedDate?: string;
  currentApprovalStatus?: string;

  // User and assignment information
  nameId?: string;
  name?: string;
  nameEmail?: string;
  email?: string;
  userType?: string;
  requestTypeId?: string;
  requestTypeName?: string;
  newInitiativeRequestHistoryId?: string;
  newInitiativeRequestHistoryIdName?: string;

  // Workflow information
  statusDetails?: string;
  taskType?: string;
  pmo?: string;
  rework?: string;
  created?: string;

  // Stage and checklist information
  stageId?: number;
  scheduleCheck?: boolean;
  financialCheck?: boolean;
  othersCheck?: boolean;
  statusCheck?: boolean;
  transferCheck?: boolean;
  stateCheck?: boolean;
}
