import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios, { AxiosInstance } from "axios";

interface GapRequirement {
  reqNo: string;
  totalGaps: number;
  completedGaps: number;
  description: string;
}

interface GapsRemediation {
  projectId: string;
  reqNo: string;
  id: string;
  subReqNo: string;
  deviceRef: string;
  controlNo: string;
  deviceType: string;
  AEInternalAssessor: string;
  qstnrID: string;
  qstnrName: string;
  qstnrDesc: string;
  assessmentId: string;
  identifiedGaps: string[];
}

interface GapsRemediationState {
  requirementsData: GapRequirement[];
  gapRemediationData: GapsRemediation[];
  totalNoOfGaps: number;
  loading: boolean;
  error: string | null;
  selectedReqNo: null,
}

const initialState: GapsRemediationState = {
  requirementsData: [],
  gapRemediationData: [],
  totalNoOfGaps: 0,
  loading: false,
  error: null,
   selectedReqNo: null,
};

interface FetchGapsPayload {
  projectId: string;
  axiosInstance: AxiosInstance;
  reqNo?: string;
}

// 👉 Thunk using axiosInstance
export const fetchGapsRequirements = createAsyncThunk(
  "gapsRemediation/fetchGapsRequirements",
  async (
    { projectId, axiosInstance }: FetchGapsPayload,
    { rejectWithValue }
  ) => {
    try {
      const res = await axiosInstance.get(
        `/api/RocAssetControl/find-allreq-data/${projectId}`,
        { withCredentials: true }
      );
      return res.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(
          error.response?.data?.message || "Failed to fetch requirements"
        );
      }
      return rejectWithValue("Something went wrong");
    }
  }
);

export const fetchGapsRemediation = createAsyncThunk(
  "gapsRemediation/fetchGapsRemediation",
  async (
    { projectId, reqNo, axiosInstance }: FetchGapsPayload,
    { rejectWithValue }
  ) => {
    try {
      const res = await axiosInstance.get(
        `/api/RocAssetControl/find-req-data/${reqNo}/${projectId}`,
        { withCredentials: true }
      );
      return res.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(
          error.response?.data?.message || "Failed to fetch requirements"
        );
      }
      return rejectWithValue("Something went wrong");
    }
  }
)
const gapsRemediationSlice = createSlice({
  name: "gapsRemediation",
  initialState,
  reducers: {

     setSelectedReqNo: (state, action) => {
    state.selectedReqNo = action.payload;
  },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGapsRequirements.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGapsRequirements.fulfilled, (state, action) => {
        state.loading = false;
        state.requirementsData = action.payload.data;
        state.totalNoOfGaps = action.payload.totalNoOfGaps;
      })
      .addCase(fetchGapsRequirements.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

      builder
      .addCase(fetchGapsRemediation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGapsRemediation.fulfilled, (state, action) => {
        state.loading = false;
        console.log("--------------------------------------------------->",action.payload);
        state.gapRemediationData = action.payload;
      })
      .addCase(fetchGapsRemediation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});
export const { setSelectedReqNo } = gapsRemediationSlice.actions;

export default gapsRemediationSlice.reducer;
