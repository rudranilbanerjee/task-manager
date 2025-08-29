import axiosInstance from '../../../api/axiosInstance';
import { Task } from '../../../types/Task';

const TASKS_ENDPOINT = '/tasks';

export const fetchTasks = () => axiosInstance.get<Task[]>(TASKS_ENDPOINT);

export const fetchTaskById = (id: string) =>
  axiosInstance.get<Task>(`${TASKS_ENDPOINT}/${id}`);

export const createTask = (data: Partial<Task>) =>
  axiosInstance.post<Task>(TASKS_ENDPOINT, data);

export const updateTask = (params: { id: string; data: Partial<Task> }) =>
  axiosInstance.put<Task>(`${TASKS_ENDPOINT}/${params.id}`, params.data);

export const deleteTask = (id: string) =>
  axiosInstance.delete<void>(`${TASKS_ENDPOINT}/${id}`);

export const getTaskStats = () =>
  axiosInstance.get<object>(`${TASKS_ENDPOINT}/stats`);

export const updateTaskStatus = (params: { id: string; status: Task['status'] }) =>
  axiosInstance.patch<Task>(`${TASKS_ENDPOINT}/${params.id}/status`, { status: params.status });

export const bulkDeleteTasks = () =>
  axiosInstance.delete<void>(TASKS_ENDPOINT);

export const searchTasks = (query: Record<string, string>) =>
  axiosInstance.get<Task[]>(`${TASKS_ENDPOINT}/search`, { params: query });

export const bulkCreateTasks = (tasks: Partial<Task>[]) =>
  axiosInstance.post<Task[]>(`${TASKS_ENDPOINT}/bulk`, tasks);
