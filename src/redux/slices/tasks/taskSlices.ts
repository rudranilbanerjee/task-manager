// src/features/tasks/tasksSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Task } from './../../../types/Task';
import * as api from './taskApi';

interface TasksState {
  tasks: Task[];
  stats: object | null;
  loading: boolean;
  error: string | null;
}

const initialState: TasksState = {
  tasks: [],
  stats: null,
  loading: false,
  error: null,
};

// Thunks
export const getAllTasks = createAsyncThunk<Task[]>('tasks/getAll', async () => {
  const res = await api.fetchTasks();
  return res.data;
});

export const getTaskById = createAsyncThunk<Task, string>('tasks/getById', async (id) => {
  const res = await api.fetchTaskById(id);
  return res.data;
});

export const createNewTask = createAsyncThunk<Task, Partial<Task>>(
  'tasks/create',
  async (data) => {
    const res = await api.createTask(data);
    return res.data;
  }
);

export const updateExistingTask = createAsyncThunk<Task, { id: string; data: Partial<Task> }>(
  'tasks/update',
  async ({ id, data }) => {
    const res = await api.updateTask({ id, data });
    return res.data;
  }
);

export const deleteSingleTask = createAsyncThunk<string, string>(
  'tasks/delete',
  async (id) => {
    await api.deleteTask(id);
    return id;
  }
);

export const fetchTaskStats = createAsyncThunk<object>('tasks/stats', async () => {
  const res = await api.getTaskStats();
  return res.data;
});

export const patchTaskStatus = createAsyncThunk<Task, { id: string; status: Task['status'] }>(
  'tasks/status',
  async ({ id, status }) => {
    const res = await api.updateTaskStatus({ id, status });
    return res.data;
  }
);

export const deleteAllTasks = createAsyncThunk<void>('tasks/deleteAll', async () => {
  await api.bulkDeleteTasks();
});

export const searchAllTasks = createAsyncThunk<Task[], Record<string, string>>(
  'tasks/search',
  async (query) => {
    const res = await api.searchTasks(query);
    return res.data;
  }
);

export const bulkAddTasks = createAsyncThunk<Task[], Partial<Task>[]>(
  'tasks/bulkAdd',
  async (tasks) => {
    const res = await api.bulkCreateTasks(tasks);
    return res.data;
  }
);

// Slice
const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      // Get All Tasks
      .addCase(getAllTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllTasks.fulfilled, (state, action: PayloadAction<Task[]>) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(getAllTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Error fetching tasks';
      })

      // Create Task
      .addCase(createNewTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.tasks.push(action.payload);
      })

      // Update Task
      .addCase(updateExistingTask.fulfilled, (state, action: PayloadAction<Task>) => {
        const idx = state.tasks.findIndex((t) => t._id === action.payload._id);
        if (idx !== -1) state.tasks[idx] = action.payload;
      })

      // Delete Task
      .addCase(deleteSingleTask.fulfilled, (state, action: PayloadAction<string>) => {
        state.tasks = state.tasks.filter((t) => t._id !== action.payload);
      })

      // Stats
      .addCase(fetchTaskStats.fulfilled, (state, action: PayloadAction<object>) => {
        state.stats = action.payload;
      })

      // Patch Status
      .addCase(patchTaskStatus.fulfilled, (state, action: PayloadAction<Task>) => {
        const idx = state.tasks.findIndex((t) => t._id === action.payload._id);
        if (idx !== -1) state.tasks[idx] = action.payload;
      })

      // Search
      .addCase(searchAllTasks.fulfilled, (state, action: PayloadAction<Task[]>) => {
        state.tasks = action.payload;
      })

      // Bulk Create
      .addCase(bulkAddTasks.fulfilled, (state, action: PayloadAction<Task[]>) => {
        state.tasks.push(...action.payload);
      })

      // Bulk Delete
      .addCase(deleteAllTasks.fulfilled, (state) => {
        state.tasks = [];
      });
  },
});

export default tasksSlice.reducer;
