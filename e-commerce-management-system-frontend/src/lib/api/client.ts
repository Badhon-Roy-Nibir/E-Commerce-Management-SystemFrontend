import axios from 'axios';

/** Shared HTTP client. Feature services should import this instead of creating clients. */
export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3000',
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.response.use(
  response => response,
  error => {
    const message = error.response?.data?.message;
    if (Array.isArray(message)) error.message = message.join(', ');
    else if (typeof message === 'string') error.message = message;
    return Promise.reject(error);
  },
);
