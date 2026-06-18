import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE || '/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadResume = (file, onUploadProgress) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/upload-resume', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress,
  });
};

export const analyzeResume = (resume_text) => api.post('/analyze-resume', { resume_text });
export const recommendJobs = (resume_text) => api.post('/recommend-jobs', { resume_text });
export const rankResumes = (resume_texts, target_job_role) =>
  api.post('/rank-resumes', { resume_texts, target_job_role });
export const generateInterviewQuestions = (resume_text, job_role) =>
  api.post('/generate-interview-questions', { resume_text, job_role });

export default api;
