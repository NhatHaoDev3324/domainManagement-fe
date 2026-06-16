import axios, {
    AxiosInstance,
    InternalAxiosRequestConfig,
    AxiosResponse,
} from 'axios';
import { PATH } from '@/config/path';

interface FailedRequest {
    resolve: (token: string) => void;
    reject: (error: unknown) => void;
}

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const api: AxiosInstance = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        if (typeof window !== 'undefined') {
            const accessToken = localStorage.getItem('accessToken');
            if (accessToken) {
                config.headers.set('Authorization', `Bearer ${accessToken}`);
            }
        }
        return config;
    },
    (error: unknown) => {
        return Promise.reject(error);
    },
);

let isRefreshing = false;
let failedQueue: FailedRequest[] = [];

const processQueue = (error: unknown, token: string | null = null) => {
    failedQueue.forEach((prom) => {
        if (token) {
            prom.resolve(token);
        } else {
            prom.reject(error);
        }
    });
    failedQueue = [];
};

api.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error: unknown) => {
        if (!axios.isAxiosError(error)) {
            return Promise.reject(error);
        }

        const originalRequest = error.config as CustomAxiosRequestConfig | undefined;

        if (!originalRequest || error.response?.status !== 401) {
            return Promise.reject(error);
        }
        if (originalRequest.url?.includes('/api/v1/auth/refreshToken')) {
            return Promise.reject(error);
        }

        if (originalRequest._retry) {
            return Promise.reject(error);
        }
        originalRequest._retry = true;

        if (isRefreshing) {
            return new Promise<string>((resolve, reject) => {
                failedQueue.push({ resolve, reject });
            }).then((newToken) => {
                originalRequest.headers.set('Authorization', `Bearer ${newToken}`);
                return api(originalRequest);
            });
        }

        isRefreshing = true;

        try {
            const response = await axios.post(
                `${API_URL}/api/v1/auth/refreshToken`,
                {},
                { withCredentials: true },
            );

            const newAccessToken = response.data?.data?.accessToken;

            if (!newAccessToken) {
                throw new Error('Refresh response did not contain a valid access token.');
            }

            if (typeof window !== 'undefined') {
                localStorage.setItem('accessToken', newAccessToken);
            }
            processQueue(null, newAccessToken);
            originalRequest.headers.set('Authorization', `Bearer ${newAccessToken}`);
            return api(originalRequest);
        } catch (refreshError: unknown) {
            processQueue(refreshError, null);
            if (typeof window !== 'undefined') {
                localStorage.removeItem('accessToken');
                window.location.href = PATH.SIGN_IN;
            }

            return Promise.reject(refreshError);
        } finally {
            isRefreshing = false;
        }
    },
);

export default api;
