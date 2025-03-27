import { AxiosInstance } from 'axios';
import { Client } from '../redux/AddNewClientSlice';
export const getClients = async (axiosInstance: AxiosInstance) => {
    try {
        const response = await axiosInstance.get('/api/client/all-client', { withCredentials: true });
        return response.data.clients;
    } catch (error) {
        console.error('Error fetching clients:', error);
        throw error;
    }
};
 
export const addClients = async (axiosInstance: AxiosInstance, client: Client) => {
    try {
        const response = await axiosInstance.post('/api/client/createclient', client,
            { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error('Error creating client:', error);
        throw error;
    }
};
 
export const deleteClients = async (axiosInstance: AxiosInstance, clientId: number) => {
    try {
        const response = await axiosInstance.delete(`/api/client/deleteclient/${clientId}`,
            { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error('Error deleting client:', error);
        throw error;
    }
};
 