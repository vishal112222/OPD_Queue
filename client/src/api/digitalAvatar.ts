import { AxiosInstance } from 'axios';

export const uploadEvidence = async(
    axiosInstance: AxiosInstance,
    assesmentId: string,
    Evidence: object
) => {
    try {
        const response = await axiosInstance.patch(
            `/api/assesment-task/updateassesment/${assesmentId}`,
            Evidence,
            { withCredentials: true }
        );
        return response.data;
    } catch (error) {
        console.error('Error updating client:', error);
        throw error;
    }
};
 
export const uploadEvidenceProject = async(
    axiosInstance: AxiosInstance,
    projectId: string,
    Evidence: object
) => {
    try {
        const response = await axiosInstance.patch(
            `/api/project/updateassesment/${projectId}`,
            Evidence,
            { withCredentials: true }
        );
        return response.data;
    } catch (error) {
        console.error('Error updating client:', error);
        throw error;
    }
};
 