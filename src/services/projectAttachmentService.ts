
import {db} from '../database/database';

export interface ProjectAttachment {
  id: string;
  projectId: string;
  fileName: string;
  fileUri: string;
  fileType: string;
  fileSize: number;
}

export const projectAttachmentService = {
  addAttachment: (attachment: ProjectAttachment) => {
    return db.execute(
      `INSERT INTO project_attachments
       (id, project_id, file_name, file_uri, file_type, file_size)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        attachment.id,
        attachment.projectId,
        attachment.fileName,
        attachment.fileUri,
        attachment.fileType,
        attachment.fileSize,
      ],
    );
  },

  getAttachmentsByProjectId: (projectId: string) => {
    const result = db.execute(
      `SELECT
        id,
        project_id AS projectId,
        file_name AS fileName,
        file_uri AS fileUri,
        file_type AS fileType,
        file_size AS fileSize,
        created_at AS createdAt
       FROM project_attachments
       WHERE project_id = ?
       ORDER BY created_at DESC`,
      [projectId],
    );

    return result.rows._array;
  },

  deleteAttachment: (id: string) => {
    return db.execute(
      'DELETE FROM project_attachments WHERE id = ?',
      [id],
    );
  },
};
