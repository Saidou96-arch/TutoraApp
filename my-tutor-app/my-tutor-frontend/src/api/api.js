import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api'; // Replace with your Django server URL

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Token ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export const login = (username, password) => {
  return api.post('/auth/login/', { username, password });
};

export const register = (userData) => {
  return api.post('/auth/register/', userData);
};

export const getTutors = (params) => {
  return api.get('/tutors/', { params });
};

export const getTutorDetails = (id) => {
  return api.get(`/tutors/${id}/`);
};

export const getSubjects = () => {
  return api.get('/subjects/');
};

export const getMyProfile = () => {
  return api.get('/profiles/me/');
};

export const updateMyProfile = (profileId, data) => {
  return api.patch(`/profiles/${profileId}/`, data);
};

export const getSessions = () => {
  return api.get('/sessions/');
};

export const createSession = (sessionData) => {
  return api.post('/sessions/', sessionData);
};

export const confirmSession = (sessionId) => {
  return api.post(`/sessions/${sessionId}/confirm/`);
};

export const cancelSession = (sessionId) => {
  return api.post(`/sessions/${sessionId}/cancel/`);
};

export const getResources = (params) => {
  return api.get('/resources/', { params });
};

export const createResource = (resourceData) => {
  return api.post('/resources/', resourceData);
};

export const getProgress = () => {
  return api.get('/progress/');
};

export const createProgress = (progressData) => {
  return api.post('/progress/', progressData);
};

export const getReviews = (tutorId) => {
  return api.get(`/tutors/${tutorId}/reviews/`);
};

export const createReview = (reviewData) => {
  return api.post('/reviews/', reviewData);
};
