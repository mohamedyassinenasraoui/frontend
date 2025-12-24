import axios from 'axios';
import { BASE_URL } from './apipaths';

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

axiosInstance.interceptors.request.use(
    (config) => {
        const accesToken = localStorage.getItem('Token');
        if(accesToken) {
            config.headers.Authorization = `Bearer ${accesToken}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if ( error.response.status === 401) {
            window.location.href = '/login';
        }
        else if (error.response.status === 500) {
            console.error('server error');
        }
        else if (error.code === 'ECONNABORTED') {
            console.error('request timed out');
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
