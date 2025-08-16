import axios from 'axios';

/**
 * Creates a pre-configured instance of axios for all our API calls.
 * This is the central place to set the base URL and any interceptors.
 */
const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
    // This is crucial for Sanctum's cookie-based authentication to work.
    // It tells axios to send cookies received from the backend on subsequent requests.
    withCredentials: true,
});

/**
 * Axios Request Interceptor
 * This function runs before every request is sent.
 * It checks if we have an auth token in localStorage and, if so,
 * adds it to the request's Authorization header.
 */
api.interceptors.request.use(config => {
    const token = localStorage.getItem('auth_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;