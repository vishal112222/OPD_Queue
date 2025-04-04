export interface AssessedEntity {
  assessedEntityname: string;
  assessedDba: string;
  assessedWebsiteLink: string;
  pocName: string;
  pocPhoneNumber: string;
  pocEmail: string;
}

export const getAssessedEntities = async (): Promise<AssessedEntity[]> => {
  try {
    // const response = await axiosInstance.get(`/api/client/assessed-entity/1234`, { withCredentials: true });
    const response = [{
      pocEmail: "example@example.com",
      pocName: "John Doe",
      pocPhoneNumber: "1234567890",
      assessedEntityname: "Default Entity",
      assessedDba: "Default DBA",
      assessedWebsiteLink: "https://www.example.com"
  }]
    return response;
  } catch (error) {
    console.error('Error fetching assessed entities:', error);
    throw error;
  }
};

 