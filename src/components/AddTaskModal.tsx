// src/features/tasks/TaskModal.tsx
import React from 'react';

interface TaskModalProps {
  show: boolean;
  isEditMode: boolean;
  onClose: () => void;
  onSubmit: () => void;
  taskData: {
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
  };
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
}

const TaskModal: React.FC<TaskModalProps> = ({
  show,
  isEditMode,
  onClose,
  onSubmit,
  taskData,
  onInputChange,
}) => {
  if (!show) return null;

  return (
    <div
      className="modal fade show"
      style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
    >
      <div className="modal-dialog" role="document" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h5 className="modal-title">{isEditMode ? 'Edit Task' : 'Add New Task'}</h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
            <form>
              <div className="mb-3">
                <label htmlFor="title" className="form-label text-start w-100">
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  className="form-control"
                  value={taskData.title}
                  onChange={onInputChange}
                  required
                  autoFocus
                />
              </div>

              <div className="mb-3">
                <label htmlFor="description" className="form-label text-start w-100">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  className="form-control"
                  rows={3}
                  value={taskData.description}
                  onChange={onInputChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="priority" className="form-label text-start w-100">
                  Priority
                </label>
                <select
                  id="priority"
                  name="priority"
                  className="form-select"
                  value={taskData.priority}
                  onChange={onInputChange}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </form>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>Close</button>
            <button
              className="btn btn-primary"
              onClick={onSubmit}
              disabled={!taskData.title.trim()}
            >
              {isEditMode ? 'Update Task' : 'Save Task'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
