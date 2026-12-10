import {projectService} from '../services/projectService';
import {Project} from '../models/Project';

export const runDatabaseTest = () => {
  try {
    const testProject: Project = {
      id: 'test-project-001',
      name: 'Database Test Project',
      owner: 'System Account',
      sector: 'IT',
      department: 'Development',
      phase: 'Initiation',
      status: 'In Progress',
      planned: 50,
      completion: 25,
    };

    // Remove previous test record, if any
    projectService.deleteProject(testProject.id);

    // 1. ADD
    projectService.addProject(testProject);
    console.log('1. Project Added Successfully');

    // 2. GET
    const projects = projectService.getProjects();
    console.log('2. All Projects:', projects);

    // 3. GET BY ID
    const project = projectService.getProjectById(testProject.id);
    console.log('3. Project By ID:', project);

    // 4. UPDATE
    projectService.updateProject({
      ...testProject,
      status: 'Completed',
      completion: 100,
    });
    console.log('4. Project Updated Successfully');

    // 5. DELETE
    projectService.deleteProject(testProject.id);
    console.log('5. Project Deleted Successfully');

  } catch (error) {
    console.error('Database Test Failed:', error);
  }
};