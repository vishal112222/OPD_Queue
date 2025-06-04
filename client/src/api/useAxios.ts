'use client';
import { useMemo } from 'react';
import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setMessage } from '../redux/loginSlice';


const API_BASE_URL = 'http://13.126.133.4/api';
//   const API_BASE_URL = 'http://localhost:8000';
// const API_BASE_URL = 'https://8614-13-126-133-4.ngrok-free.app/';

interface ErrorResponse {
    message: string;
}
const useAxios = (): AxiosInstance => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const axiosInstance: AxiosInstance = useMemo(() => {
        const instance = axios.create({
            baseURL: API_BASE_URL,
            headers: { 'Content-Type': 'application/json',
                        'ngrok-skip-browser-warning': 'true',
                     },
        });

        instance.interceptors.response.use(
            (response: AxiosResponse) => response,
            (error: AxiosError) => {
                if (error.response?.status === 401) {
                    const errorMessage = (error.response?.data as ErrorResponse)?.message;

                    if (errorMessage === "Authentication required") {
                        localStorage.clear();
                        console.warn('Token expired, logging out...');
                        navigate('/');
                        dispatch(setMessage("Please login to continue!"))
                        
                    } else if (errorMessage?.includes('Authorization Error')) {
                        console.error('Authorization error, redirecting...');
                    }
                }
                return Promise.reject(error);
            }
        );

        return instance;
    }, []);

    return axiosInstance;
};

export default useAxios;

