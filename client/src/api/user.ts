import { AxiosInstance } from 'axios';
import { User } from '../redux/AddNewUserSlice';

export const getUsers = async (axiosInstance: AxiosInstance) => {
    try {
        const response = await axiosInstance.get('/api/users/search', { withCredentials: true }); 
        return response.data.users;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
};

export const getAllRoles = async (axiosInstance: AxiosInstance, ) => {
    try {
        const response = await axiosInstance.get('/api/users/lookup', { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error('Error fetching roles:', error);
        throw error;
    }
    
}

export const addUsers = async (axiosInstance: AxiosInstance, user: User) => {
    try {
        const response = await axiosInstance.post('/api/users/createuser', user, 
            { withCredentials: true }); 
        return response.data;
    } catch (error) {
        console.error('Error creating users:', error);
        throw error;
    }
};

export const deleteUsers = async (axiosInstance: AxiosInstance, userId: number) => {
    try {
        const response = await axiosInstance.delete(`/api/users/deleteuser/${userId}`, 
            { withCredentials: true }); 
        return response.data;
    } catch (error) {
        console.error('Error deleting users:', error);
        throw error;
    }
};
