import { AxiosInstance } from "axios";

export const getSignedUrlAPI = async (
  axiosInstance: AxiosInstance,
  fileName: string,
  fileType: string,
  projectId:string
) => {
  try {
    const response = await axiosInstance.get(
      `/api/S3/upload-url`,
      {
        params: {
          fileName,
          fileType,
          projectId
        },
        withCredentials: true,
      }
    );
    return response;
  } catch (error) {
    console.error("Error fetching signed URL", error);
    throw error;
  }
};

export const fetchRocData = async (
    axiosInstance: AxiosInstance,
    projectId: string,
    reqNo: string,
    subReqNo: string,
    controlNo: string,
  ) => {
    try {
      const response = await axiosInstance.get(
        `/api/roc-data/req-data/${projectId}/${reqNo}/${subReqNo}/${controlNo}`,
        {
          withCredentials: true,
        }
      );
  
      return response;
    } catch (error) {
      console.error("Error fetching roc data", error);
      throw error;
    }
  };

  export const fetchAEData = async (
    axiosInstance: AxiosInstance,
    projectId: string
  ) => {
    try {
      const response = await axiosInstance.get(
        `/api/roc-data/ae-data/${projectId}`,
        {
          withCredentials: true,
        }
      );
  
      return response;
    } catch (error) {
      console.error("Error fetching roc data", error);
      throw error;
    }
  };

  export const fetchDeviceHeaderApi = async (
    axiosInstance: AxiosInstance,
    projectId: string
  ) => {
    try {
      const response = await axiosInstance.get(
        `/api/roc-data/device-data/${projectId}`,
        {
          withCredentials: true,
        }
      );
  
      return response;
    } catch (error) {
      console.error("Error fetching roc data", error);
      throw error;
    }
  };

  export const fetchAEDataControl = async (
    axiosInstance: AxiosInstance,
    projectId: string,
    nameStakeHolder: string
  ) => {
    try {
      const response = await axiosInstance.get(
        `/api/roc-data/ae-data/${projectId}/${nameStakeHolder}`,
        {
          withCredentials: true,
        }
      );
  
      return response;
    } catch (error) {
      console.error("Error fetching roc data", error);
      throw error;
    }
  };

  export const fetchAEDataSubControl = async (
    axiosInstance: AxiosInstance,
    projectId: string,
    nameStakeHolder: string,
    subReqNo:string,
    controlNo: string
  ) => {
    try {
      const response = await axiosInstance.get(
        `/api/roc-data/ae-data/${projectId}/${nameStakeHolder}/${subReqNo}/${controlNo}`,
        {
          withCredentials: true,
        }
      );
  
      return response;
    } catch (error) {
      console.error("Error fetching roc data", error);
      throw error;
    }
  };

  export const fetchDeviceSideBarData = async (
    axiosInstance: AxiosInstance,
    projectId: string,
    deviceType: string,
    deviceRef:string
  ) => {
    try {
      const response = await axiosInstance.get(
        `/api/roc-data/device-data/${projectId}/${deviceType}/${deviceRef}`,
        {
          withCredentials: true,
        }
      );
  
      return response;
    } catch (error) {
      console.error("Error fetching roc data", error);
      throw error;
    }
  };

  export const fetchDeviceControlData = async (
    axiosInstance: AxiosInstance,
    projectId: string,
    deviceType: string,
    deviceRef:string,
    subReqNo:string,
    controlNo: string
  ) => {
    try {
      const response = await axiosInstance.get(
        `/api/roc-data/device-data/${projectId}/${deviceType}/${deviceRef}/${subReqNo}/${controlNo}`,
        {
          withCredentials: true,
        }
      );
  
      return response;
    } catch (error) {
      console.error("Error fetching roc data", error);
      throw error;
    }
  };

export const fetchRocSideBarData = async (
    axiosInstance: AxiosInstance,
    projectId: string,
    rocNo: string
  ) => {
    try {
      const response = await axiosInstance.get(
        `/api/roc-data/unique-req-no/${projectId}/${rocNo}`,
        {
          withCredentials: true,
        }
      );
      
      return response;
    } catch (error) {
      console.error("Error fetching roc data", error);
      throw error;
    }
  };



