import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const authApi = {
  login: (data: { username: string; password: string }) =>
    api.post('/auth/login', data).then((r) => r.data),
  register: (data: { username: string; password: string; fullName: string }) =>
    api.post('/auth/register', data).then((r) => r.data),
};

// Patients
export const patientsApi = {
  getAll: (search?: string) =>
    api.get('/patients', { params: search ? { search } : {} }).then((r) => r.data),
  getOne: (id: number) => api.get(`/patients/${id}`).then((r) => r.data),
  create: (data: any) => api.post('/patients', data).then((r) => r.data),
  update: (id: number, data: any) => api.put(`/patients/${id}`, data).then((r) => r.data),
};

// Records
export const recordsApi = {
  getAll: () => api.get('/records').then((r) => r.data),
  getByPatient: (patientId: number) =>
    api.get(`/records/patient/${patientId}`).then((r) => r.data),
  getOne: (id: number) => api.get(`/records/${id}`).then((r) => r.data),
  create: (data: any) => api.post('/records', data).then((r) => r.data),
  update: (id: number, data: any) => api.put(`/records/${id}`, data).then((r) => r.data),
  delete: (id: number) => api.delete(`/records/${id}`).then((r) => r.data),
};

export default api;
