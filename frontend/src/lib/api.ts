import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Response interceptor for token injection could go here in Phase 5
api.interceptors.request.use((config) => {
  const auth = localStorage.getItem('brickly-auth');
  if (auth) {
    const { state } = JSON.parse(auth);
    if (state.user?.token) {
      config.headers.Authorization = `Bearer ${state.user.token}`;
    }
  }
  return config;
});

export default api;
