// src/features/tasks/TaskTable.tsx
import React from 'react';
import { Task } from './../types/Task'; // adjust path if needed

interface TaskTableProps {
  tasks: Task[];
  onEdit?: (task: Task) => void;
  onDelete?: (task:Task) => void;
}

const TaskTable: React.FC<TaskTableProps> = ({ tasks, onEdit, onDelete }) => {
  return (
    <table className="table table-striped table-bordered">
      <thead className="table-dark">
        <tr>
          <th>Title</th>
          <th>Status</th>
          <th>Description</th>
          <th>Priority</th>
          <th className="text-end">Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.length === 0 ? (
          <tr>
            <td colSpan={6} className="text-center">No tasks available.</td>
          </tr>
        ) : (
          tasks.map((task) => (
            <tr key={task._id}>
              <td>{task.title}</td>
              <td>{task.status}</td>
              <td>{task.description}</td>
              <td>{task.priority ?? '-'}</td>
              <td className="text-end">
                <button
                  className="btn btn-outline-primary btn-sm me-2"
                  onClick={() => onEdit?.(task)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-outline-danger btn-sm"
                   onClick={() => onDelete?.(task)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default TaskTable;
