import { AxiosInstance } from 'axios';
 import { NewProject } from '../redux/createNewProjectSlice';
export const getProjects= async (axiosInstance: AxiosInstance) => {
    try {
        const response = await axiosInstance.get('/api/project/all-project', { withCredentials: true });
        return response.data.projects;
    } catch (error) {
        console.error('Error fetching project:', error);
        throw error;
    }
};
 
export const addProjects= async (axiosInstance: AxiosInstance, project: NewProject) => {
    try {
        const response = await axiosInstance.post('/api/project/createproject', project,
            { withCredentials: true });
        return response;
    } catch (error) {
        console.error('Error creating project:', error);
        throw error;
    }
};

export  const fetchProjectsOfLoginUser = async (axiosInstance: AxiosInstance,userId: string | undefined) => {
    try {
        const response = await axiosInstance.get(`/api/project/my-projects/${userId}`, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error('Error fetching projects:', error);
        throw error;
    }
}
 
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
 
export const updateProject = async (
    axiosInstance: AxiosInstance,
    projectId: string,
    updatedProjectData: Partial<NewProject>
  ) => {
    try {
      const response = await axiosInstance.patch(
        `/api/project/updateproject/${projectId}`,
        updatedProjectData,
        { withCredentials: true }
      );
      return response;
    } catch (error) {
      console.error("Error updating project:", error);
      throw error;
    }
  };
  