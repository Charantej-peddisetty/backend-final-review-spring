import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authService = {
  login: (email, password) => api.post('/login', { email, password }),
};

export const studentService = {
  getAll: () => api.get('/students'),
  create: (data) => api.post('/students', data),
  update: (id, data) => api.put(`/students/${id}`, data),
  delete: (id) => api.delete(`/students/${id}`),
};

export const assessmentService = {
  getAll: (studentId) => api.get('/assessments', { params: { studentId } }),
  create: (data) => api.post('/assessments', data),
};

export const reportService = {
  getOverall: () => api.get('/reports'),
  getStudent: (studentId) => api.get('/reports', { params: { studentId } }),
};

export const adminService = {
  getProfile: () => api.get('/admin'),
  updateProfile: (data) => api.put('/admin', data),
};

export default api;
