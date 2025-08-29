import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHook';
import {
  getAllTasks,
  createNewTask,
  updateExistingTask,
  deleteSingleTask,
} from './../redux/slices/tasks/taskSlices';

import TaskTable from './../components/TaskTable';
import TaskModal from './../components/AddTaskModal';
import { Task } from './../types/Task';
import ConfirmDeleteModal from './../components/ConfirmDeleteModal';
import { toast } from 'react-toastify';

const TaskListPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { tasks, loading, error } = useAppSelector((state) => state.tasks);

  const [showModal, setShowModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentTaskId, setCurrentTaskId] = useState<string | null>(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTaskId, setDeleteTaskId] = useState<string | null>(null);
  const [deleteTaskTitle, setDeleteTaskTitle] = useState<string>('');

  const [taskData, setTaskData] = useState<{
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
  }>({
    title: '',
    description: '',
    priority: 'low',
  });

  useEffect(() => {
    dispatch(getAllTasks());
  }, [dispatch]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setTaskData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOpenAddModal = () => {
    setIsEditMode(false);
    setTaskData({ title: '', description: '', priority: 'low' });
    setShowModal(true);
    setCurrentTaskId(null);
  };

  const handleOpenEditModal = (task: Task) => {
    setIsEditMode(true);
    setCurrentTaskId(task._id);
    setTaskData({
      title: task.title,
      description: task.description ?? '',
      priority: task.priority ?? 'low',
    });
    setShowModal(true);
  };

  const handleDeleteClick = (task: Task) => {
    setDeleteTaskId(task._id);
    setDeleteTaskTitle(task.title);
    setShowDeleteModal(true);
  };

  const handleSaveTask = async () => {
    try {
      console.log("=====>",currentTaskId,isEditMode)
      if (isEditMode && currentTaskId) {
        await dispatch(updateExistingTask({ id: currentTaskId, data: taskData })).unwrap();
      } else {
        await dispatch(createNewTask(taskData)).unwrap();
      }

      setShowModal(false);
      setTaskData({ title: '', description: '', priority: 'low' });
      setIsEditMode(false);
      setCurrentTaskId(null);
    } catch (error: unknown) {
      let message = 'Something went wrong';

      if (error instanceof Error) {
        message = error.message;
      } else if (typeof error === 'string') {
        message = error;
      }

      console.error('Delete failed:', error, message);
      toast.error(message);
    }
  };

  const confirmDeleteTask = async () => {
    if (!deleteTaskId) return;
    try {
      await dispatch(deleteSingleTask(deleteTaskId)).unwrap();
      setShowDeleteModal(false);
      setDeleteTaskId(null);
      setDeleteTaskTitle('');
    } catch (error: unknown) {
      let message = 'Something went wrong';

      if (error instanceof Error) {
        message = error.message;
      } else if (typeof error === 'string') {
        message = error;
      }

      console.error('Delete failed:', error);
      toast.error(message);
    }
  };

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Task List</h2>
        <button className="btn btn-primary" onClick={handleOpenAddModal}>
          Add Task
        </button>
      </div>

      {loading && <div className="text-center my-3">Loading...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && (
        <TaskTable
          tasks={tasks}
          onEdit={handleOpenEditModal}
          onDelete={handleDeleteClick}
        />
      )}

      <ConfirmDeleteModal
      show={showDeleteModal}
      onClose={() => setShowDeleteModal(false)}
      onConfirm={confirmDeleteTask}
      taskTitle={deleteTaskTitle}
    />

      <TaskModal
        show={showModal}
        isEditMode={isEditMode}
        onClose={() => setShowModal(false)}
        onSubmit={handleSaveTask}
        taskData={taskData}
        onInputChange={handleInputChange}
      />
    </div>
  );
};

export default TaskListPage;
