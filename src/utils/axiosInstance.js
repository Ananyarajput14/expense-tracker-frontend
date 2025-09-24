import axios from 'axios';
import { BASE_URL } from './apiPaths';

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
    withCredentials: true,
});

axiosInstance.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem('Token');
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error)=>{
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
(response) =>{
    return response;
},
(error) =>{
    if(error.response){
        if(error.response.status === 401){
            window.location.href = '/login';
        }
        else if(error.response.status === 500){
            alert("Internal Server Error. Please try again later.");
        }
    }
    else if(error.code === 'ECONNABORTED'){
        alert("Request timed out. Please try again.");
    }
    return Promise.reject(error);
}
);

export default axiosInstance;