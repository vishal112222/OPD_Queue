import { AxiosInstance } from "axios";

export interface Department {
  id: string;
  name: string;
  code: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Doctor {
  id: string;
  userId: string;
  departmentId: string;
  doctorCode: string;
  roomNumber: string;
  isAvailable: boolean;
  maxQueueSize: number;
  user: { id: string; name: string; email: string; isActive: boolean };
  department: Department;
}

export interface RegisterPatientPayload {
  name: string;
  age: number;
  gender: string;
  phone: string;
  preferredLanguage?: string;
}

export interface TriageQuestion {
  id: string;
  text: string;
  options?: string[];
}

export interface QueueJoinResult {
  tokenNumber: number;
  doctorName: string;
  department: string;
  roomNumber: string;
  visitId: string;
  entryId: string;
}

export interface DoctorQueueData {
  doctorId: string;
  roomNumber?: string;
  currentToken: number;
  waitingCount: number;
  currentPatient: {
    tokenNo: number;
    status: string;
    visitId: string;
    patient: { id: string; name: string; age: number; gender: string; patientNumber: string };
    triageAssessment?: {
      id: string;
      confidenceScore?: number;
      questions: any;
      answers: any;
      recommendedDepartment?: {
        id: string;
        name: string;
        code: string;
      } | null;
    } | null;
  } | null;
  waitingQueue: { tokenNo: number; patientName: string; visitId: string }[];
}

export interface DisplayDoctor {
  doctorName: string;
  roomNumber: string;
  department: string;
  currentToken: number;
  nextTokens: number[];
  queueCount: number;
}

export interface DoctorStatistics {
  doctorId: string;
  doctorName: string;
  department: string;
  roomNumber: string;
  activeQueueCount: number;
  currentToken: number;
}

export const getDepartments = (axios: AxiosInstance) =>
  axios.get<Department[]>("/api/departments");

export const createDepartment = (axios: AxiosInstance, data: { name: string; code: string }) =>
  axios.post<Department>("/api/departments", data);

export const updateDepartment = (
  axios: AxiosInstance,
  id: string,
  data: Partial<{ name: string; code: string; isActive: boolean }>,
) => axios.patch<Department>(`/api/departments/${id}`, data);

export const getDoctors = (axios: AxiosInstance) =>
  axios.get<Doctor[]>("/api/doctors");

export const getDoctorStatistics = (axios: AxiosInstance) =>
  axios.get<DoctorStatistics[]>("/api/doctors/statistics");

export const createDoctor = (
  axios: AxiosInstance,
  data: {
    name: string;
    email: string;
    password: string;
    departmentId: string;
    doctorCode: string;
    roomNumber: string;
    maxQueueSize?: number;
  },
) => axios.post<Doctor>("/api/doctors", data);

export const updateDoctor = (
  axios: AxiosInstance,
  id: string,
  data: Partial<{
    name: string;
    departmentId: string;
    roomNumber: string;
    isAvailable: boolean;
    maxQueueSize: number;
    isActive: boolean;
  }>,
) => axios.patch<Doctor>(`/api/doctors/${id}`, data);

export const registerPatient = (axios: AxiosInstance, data: RegisterPatientPayload) =>
  axios.post("/api/patients/register", data);

export const startTriage = (axios: AxiosInstance, visitId: string) =>
  axios.post("/api/triage/start", { visitId });

export const answerTriage = (axios: AxiosInstance, visitId: string, answer: string) =>
  axios.post("/api/triage/answer", { visitId, answer });

export const completeTriage = (axios: AxiosInstance, visitId: string, departmentId?: string) =>
  axios.post("/api/triage/complete", { visitId, departmentId });

export const joinQueue = (
  axios: AxiosInstance,
  data: { visitId: string; departmentId?: string; doctorId?: string },
) => axios.post<QueueJoinResult>("/api/queues/join", data);

export const getDoctorQueue = (axios: AxiosInstance, doctorId: string) =>
  axios.get<DoctorQueueData>(`/api/queues/doctor/${doctorId}`);

export const callNextPatient = (axios: AxiosInstance, doctorId: string) =>
  axios.post("/api/queues/call-next", { doctorId });

export const markNoShow = (axios: AxiosInstance, doctorId: string, visitId: string) =>
  axios.post("/api/queues/no-show", { doctorId, visitId });

export const startConsultation = (axios: AxiosInstance, doctorId: string, visitId: string) =>
  axios.post("/api/queues/start-consultation", { doctorId, visitId });

export const completeConsultation = (
  axios: AxiosInstance,
  doctorId: string,
  visitId: string,
  notes?: string,
) => axios.post("/api/queues/complete", { doctorId, visitId, notes });

export const getLiveDisplay = (axios: AxiosInstance) =>
  axios.get<DisplayDoctor[]>("/api/display/live");

export const getTwilioStatus = (axios: AxiosInstance, patientId: string) =>
  axios.get<{ status: string; answers?: any[] }>(`/api/twilio/status?patientId=${patientId}`);

