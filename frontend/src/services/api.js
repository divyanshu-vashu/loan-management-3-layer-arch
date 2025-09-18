// src/services/api.js

import axios from 'axios';
import { setToken, setUser } from '../utils/auth';

const API_BASE_URL = '/api'; // Use the proxy, not the full URL

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Automatically add the token to every outgoing request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle global errors like 401 Unauthorized
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // If we get a 401, the token is invalid, so log the user out
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// --- API Service Objects ---

export const authAPI = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    const { token, ...userData } = response.data;
    
    // This is the crucial part:
    // 1. Save the token
    setToken(token);
    // 2. Save the entire user object ( { userId, email, fullName, role } )
    setUser(userData);
    
    return response.data; // Return the full response data
  },
  register: (userData) => api.post('/auth/register', userData),
  getCurrentUser: () => api.get('/auth/me'),
};

export const loanAPI = {
  createApplication: (applicationData) => api.post('/applicant/applications', applicationData),
  updateApplication: (id, applicationData) => api.put(`/applicant/applications/${id}`, applicationData),
  submitApplication: (id) => api.post(`/applicant/applications/${id}/submit`),
  getMyApplications: () => api.get('/applicant/applications'),
  getApplication: (id) => api.get(`/applicant/applications/${id}`),
  getApplicationHistory: (id) => api.get(`/applicant/applications/${id}/history`),
};

export const makerAPI = {
  getPendingApplications: () => api.get('/maker/applications'),
  getApplication: (id) => api.get(`/maker/applications/${id}`),
  verifyAndForward: (id, notes) => api.post(`/maker/applications/${id}/verify`, { notes }),
  rejectApplication: (id, reason) => api.post(`/maker/applications/${id}/reject`, { reason }),
  returnToApplicant: (id, notes) => api.post(`/maker/applications/${id}/return`, { notes }),
  getApplicationHistory: (id) => api.get(`/maker/applications/${id}/history`),
};

export const checkerAPI = {
  getPendingApplications: () => api.get('/checker/applications'),
  getApplication: (id) => api.get(`/checker/applications/${id}`),
  approveApplication: (id, notes) => api.post(`/checker/applications/${id}/approve`, { notes }),
  rejectApplication: (id, reason) => api.post(`/checker/applications/${id}/reject`, { reason }),
  returnToMaker: (id, notes) => api.post(`/checker/applications/${id}/return`, { notes }),
  getApplicationHistory: (id) => api.get(`/checker/applications/${id}/history`),
};

export const documentAPI = {
  uploadDocument: (applicationId, file, documentType) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('documentType', documentType);
    
    return api.post(`/documents/upload/${applicationId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  getDocumentsByApplication: (applicationId) => api.get(`/documents/application/${applicationId}`),
  getDocument: (id) => api.get(`/documents/${id}`),
  downloadDocument: (id) => api.get(`/documents/${id}/download`, { responseType: 'blob' }),
  deleteDocument: (id) => api.delete(`/documents/${id}`),
  verifyDocument: (id, isVerified, verificationNotes) => 
    api.post(`/documents/${id}/verify`, { isVerified, verificationNotes }),
};