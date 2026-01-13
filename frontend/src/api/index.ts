import axios from 'axios';
import { API_BASE_URL } from '../constants/config';
import { Task, UserStats } from '../types';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const taskApi = {
  parseTasks: (prompt: string) => api.post<Task[]>('/tasks/parse-tasks', null, { params: { prompt } }),
  completeTask: (taskId: number) => api.post<UserStats>(`/tasks/complete-task/${taskId}`),
};

export default api;
