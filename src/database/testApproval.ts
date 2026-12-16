
import {approvalService} from '../services/approvalService';
import {Approval} from '../models/Approval';

export const runApprovalDatabaseTest = (keepRecord = false) => {
  let testApprovalId: number | null = null;

  try {
    const testApproval: Omit<Approval, 'id'> = {
      // Existing local fields
      approvalRequestId: 'TEST_APPROVAL_001',
      projectName: 'Database Test Project',
      projectPhase: 'Initiation',
      approvalType: 'Project Charter',
      requestedBy: 'System Account',
      requestedDate: '2026-12-11',
      status: 'Pending',
      listName: 'Project Charter',
      actionRequired: 'Review Request',
      approverName: 'System Account',
      approverRole: 'Planning Team',
      dueDate: '2026-12-20',
      remarks: 'Database test record',

      // API identification
      apiId: 999999,
      title: 'Test Approval',
      approvalRequestIdSeq: 'TEST_001',
      listNameId: '5',
      listItemId: '179',
      formNameId: '7',
      formName: 'Project Charter',

      // Request information
      actionRequireId: '11',
      actionRequireName: 'Review Request',
      requestedNameId: '10',
      requestedName: 'System Account',
      requestedEmail: 'requester@example.com',
      requestedRole: 'Project Sponsor',
      details: 'Testing approval database fields',
      approverRemarks: 'Test remarks',
      submitType: 'Submit',

      // Project information
      newInitiativeRequestId: '1068',
      newInitiativeRequestIdName: 'TEST_PROJECT_001',
      projectId: 'TEST-PROJECT-GUID',
      projectPhaseId: '6',
      projectPhaseName: 'Initiation',
      projectManagerId: '20',

      // Approver information
      approverNameId: '10',
      approverEmail: 'approver@example.com',
      approvedDate: '2026-12-11',
      currentApprovalStatus: 'Pending',

      // User and assignment information
      nameId: '59',
      name: 'Planning',
      nameEmail: 'planning@example.com',
      email: 'planning@example.com',
      userType: 'Group',
      requestTypeId: '1',
      requestTypeName: 'Project Charter',
      newInitiativeRequestHistoryId: '200',
      newInitiativeRequestHistoryIdName: 'TEST_HISTORY_001',

      // Workflow information
      statusDetails: 'Waiting for approval',
      taskType: 'Approval',
      pmo: 'Planning Office',
      rework: 'No',
      created: '2026-12-11T10:00:00',

      // Stage and checklist information
      stageId: 0,
      scheduleCheck: false,
      financialCheck: true,
      othersCheck: false,
      statusCheck: true,
      transferCheck: false,
      stateCheck: true,
    };

    console.log('TEST: Starting expanded Approval database test');

    // Remove previous test record to avoid duplicates
    const existing = approvalService.getApprovals().find(
      item => item.approvalRequestId === testApproval.approvalRequestId,
    );

    if (existing) {
      approvalService.deleteApproval(existing.id);
    }

    // 1. INSERT
    approvalService.addApproval(testApproval);

    const inserted = approvalService.getApprovals().find(
      item => item.approvalRequestId === testApproval.approvalRequestId,
    );

    if (!inserted) {
      throw new Error('Approval insertion failed');
    }

    testApprovalId = inserted.id;

    console.log('1. Approval inserted successfully');
    console.log('Inserted record:', inserted);

    // 2. FETCH ALL
    const allApprovals = approvalService.getApprovals();

    console.log('2. Total approvals:', allApprovals.length);

    // 3. FETCH BY TYPE
    const charterApprovals =
      approvalService.getApprovalsByType('Project Charter');

    const foundByType = charterApprovals.some(
      item => item.id === testApprovalId,
    );

    if (!foundByType) {
      throw new Error('Approval not found by list name');
    }

    console.log('3. Fetch by type successful');

    // 4. FETCH BY LOCAL ID
    const approvalById =
      approvalService.getApprovalById(testApprovalId);

    if (!approvalById) {
      throw new Error('Approval not found by local ID');
    }

    console.log('4. Fetch by ID successful');

    // 5. VERIFY API FIELDS
    if (
      approvalById.apiId !== 999999 ||
      approvalById.requestedEmail !== 'requester@example.com' ||
      approvalById.projectId !== 'TEST-PROJECT-GUID' ||
      approvalById.approverEmail !== 'approver@example.com'
    ) {
      throw new Error('API field verification failed');
    }

    if (
      approvalById.scheduleCheck !== false ||
      approvalById.financialCheck !== true ||
      approvalById.statusCheck !== true
    ) {
      throw new Error('Checklist field verification failed');
    }

    console.log('5. API fields and checklist verification successful');

    // 6. UPDATE
    approvalService.updateApproval({
      ...approvalById,
      status: 'Approved',
      remarks: 'Updated successfully',
      approverRemarks: 'Approved during database test',
      scheduleCheck: true,
      financialCheck: true,
    });

    const updated = approvalService.getApprovalById(testApprovalId);

    if (
      !updated ||
      updated.status !== 'Approved' ||
      updated.scheduleCheck !== true ||
      updated.remarks !== 'Updated successfully'
    ) {
      throw new Error('Approval update verification failed');
    }

    console.log('6. Approval update successful:', updated);

    // 7. KEEP OR DELETE TEST RECORD
    if (keepRecord) {
      console.log(
        '7. Test approval retained in SQLite:',
        testApprovalId,
      );
    } else {
      approvalService.deleteApproval(testApprovalId);

      const deleted = approvalService.getApprovalById(testApprovalId);

      if (deleted !== null) {
        throw new Error('Approval deletion verification failed');
      }

      testApprovalId = null;

      console.log('7. Approval deletion successful');
    }

    console.log('TEST: Expanded Approval database test PASSED');
  } catch (error) {
    console.error('Approval Database Test Failed:', error);

    // Clean up only if the test failed
    if (testApprovalId !== null) {
      try {
        approvalService.deleteApproval(testApprovalId);
      } catch (cleanupError) {
        console.error('Test cleanup failed:', cleanupError);
      }
    }
  }
};
