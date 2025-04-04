import { AxiosInstance } from 'axios';

export interface AssessedEntity {
  assessedEntityname: string;
  assessedDba: string;
  assessedWebsiteLink: string;
  pocName: string;
  pocPhoneNumber: string;
  pocEmail: string;
}

export const getAssessedEntities = async (axiosInstance: AxiosInstance): Promise<AssessedEntity[]> => {
  try {
    const response = await axiosInstance.get(`/api/client/assessed-entity/1234`, { withCredentials: true });
    return response.data;
  } catch (error) {
    console.error('Error fetching assessed entities:', error);
    throw error;
  }
};

 