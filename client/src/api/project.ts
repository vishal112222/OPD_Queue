import { AxiosInstance } from 'axios';
 import { Project } from '../redux/AddNewProjectSlice';
export const getProjects= async (axiosInstance: AxiosInstance) => {
    try {
        const response = await axiosInstance.get('/api/project/all-project', { withCredentials: true });
        return response.data.projects;
    } catch (error) {
        console.error('Error fetching project:', error);
        throw error;
    }
};
 
export const addProjects= async (axiosInstance: AxiosInstance, project: Project) => {
    try {
        const response = await axiosInstance.post('/api/project/createproject', project,
            { withCredentials: true });
        return response;
    } catch (error) {
        console.error('Error creating project:', error);
        throw error;
    }
};
 
export const deleteProjects= async (axiosInstance: AxiosInstance, projectId: number) => {
    try {
        const response = await axiosInstance.delete(`/api/project/deleteproject/${projectId}`,
            { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error('Error deleting project:', error);
        throw error;
    }
};
 
 