import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:4000", // Replace with your actual API base URL
});

export const getQuestionnaires = async (filters: any) => {
  try {
    const queryParams = new URLSearchParams({
      page: filters.page || 1,
      search: filters.name || "",
      industryType: filters.industry || "",
      industrySize: filters.industrySize || "",
      complianceType: filters.compliance || "",
      createdStartDate: filters.datePublished || "null",
      createdEndDate: "null",
    });

    const response = await axiosInstance.get(`/questionnaires?${queryParams}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching questionnaires:", error);
    throw error;
  }
};

export const createQuestionnaire = async (data: any) => {
  try {
    const response = await axiosInstance.post("/questionnaires", data);
    return response.data;
  } catch (error) {
    console.error("Error creating questionnaire:", error);
    throw error;
  }
};

export const getQstnrQuestions = async (qstnrId: string) => {
  try {
    const response = await axiosInstance.get(`/questionnaires/${qstnrId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching questionnaire:", error);
    throw error;
  }
}

export const deleteQuestionnaire = async (id: string) => {
  try {
    const result = axiosInstance.patch(
      `/questionnaires/${id}/delete`
    );
    console.log("result", result);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};