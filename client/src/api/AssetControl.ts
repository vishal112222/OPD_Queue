import  { AxiosInstance } from "axios";


export const  deleteEvidenceGap = async ( axiosInstance: AxiosInstance, assessmentId: string, questionId: string) => {
    try {
        const response = await axiosInstance.delete(`/api/assesment-task/delete-evidence/${assessmentId}/${questionId}`, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error("Error deleting evidence:", error);
        throw error;
    }
};

export const UploadedEvidence = async ( axiosInstance: AxiosInstance, assessmentId: string) => {
    try {
        console.log("assessmentId", assessmentId);
        const response = await axiosInstance.get(`/api/assesment-task/get-Uploaded-evidence/${assessmentId}`, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error("Error deleting evidence:", error);
        throw error;
    }
};