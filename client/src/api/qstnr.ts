import axios from "axios";
import dayjs from "dayjs";
import { QstnrFilters } from "../redux/qstnrFilterSlice";

const axiosInstance = axios.create({
  baseURL: "http://localhost:4000", // Replace with your actual API base URL
});


export const getQuestionnaires = async (filters: QstnrFilters) => {
  try {
    const queryParams = new URLSearchParams();

    queryParams.append("page", filters.page || "1");
    queryParams.append("search", filters.name || "");
    if (filters.industry) queryParams.append("industryType", filters.industry);
    if (filters.industrySize) queryParams.append("industrySize", filters.industrySize);
    if (filters.compliance) queryParams.append("complianceType", filters.compliance);
    if (filters.Phase) queryParams.append("phase", filters.Phase);

    if (filters.status) queryParams.append("status", filters.status);
    if (filters.datePublished) {
      queryParams.append("createdStartDate", dayjs(filters.datePublished).startOf("day").toISOString());
      queryParams.append("createdEndDate", dayjs(filters.datePublished).endOf("day").toISOString());
    }

    console.log("Query Params:", queryParams.toString()); // For debugging

    const response = await axiosInstance.get(`/questionnaires?${queryParams.toString()}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching questionnaires:", error);
    throw error;
  }
};

export const createQuestionnaire = async (data: object) => {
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