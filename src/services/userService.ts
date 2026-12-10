import {db} from '../database/database';
import { Project } from '../models/Project';
import {User} from '../models/User';

export const userService = {
  // Add user
  addUser: (user: User) => {
    return db.execute(
      `INSERT INTO users (id, name, email)
       VALUES (?, ?, ?)`,
      [user.id, user.name, user.email],
    );
  },

  // Get all users
  getUsers: (): User[] => {
    const result = db.execute('SELECT * FROM users');
 return result.rows._array as unknown as User[];
  },

  // Get user by ID
  getUserById: (id: string) => {
    const result = db.execute(
      'SELECT * FROM users WHERE id = ?',
      [id],
    );

   return (result.rows._array[0] as unknown as Project) ?? null;
  },

  // Update user
  updateUser: (user: User) => {
    return db.execute(
      `UPDATE users SET name = ?, email = ?
       WHERE id = ?`,
      [user.name, user.email, user.id],
    );
  },

  // Delete user
  deleteUser: (id: string) => {
    return db.execute(
      'DELETE FROM users WHERE id = ?',
      [id],
    );
  },
};