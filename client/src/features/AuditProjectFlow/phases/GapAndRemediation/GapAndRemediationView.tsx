import { Typography, Box, Grid, Select, MenuItem } from "@mui/material";
import styles from "./components/styles/gapAndRemediationView.module.css";
import StatusBar from "./components/StatusBar";
import useGapAndRemediationView from "./useGapAndRemediationView";
import { useNavigate } from "react-router-dom";
import GapsTabs from "./components/GapsTabs";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../redux/store";
import {
  fetchGapsRequirements,
  setSelectedReqNo,
} from "../../../../redux/GapsRemediationSlice";
import useAxios from "../../../../api/useAxios";
import { deviceLookUp } from "../../../../api/project";
import axios from "axios";
import GapCard from "./components/GapCard";

type DeviceType = { _id: string; name: string };

type DeviceGap = {
  deviceType?: string;
  deviceRef?: string;
  totalGaps: number;
  completedGaps: number;
};

type StakeholderGap = {
  totalGaps: number;
  completedGaps: number;
  AEInternalAssessor: string;
};

const GapAndRemediationView = () => {
  const [deviceTypes, setDeviceTypes] = useState<DeviceType[]>([]);
  const [alldeviceGaps, setAlldeviceGaps] = useState<DeviceGap[]>([]);
  const [allStakeholderGaps, setAllStakeholderGaps] = useState<StakeholderGap[]>([]);
  const dispatch: AppDispatch = useDispatch();
  const axiosInstance = useAxios();
  const navigate = useNavigate();
  const { handleTabClick, handleDeviceChange, activeFilter } =
    useGapAndRemediationView();
  const selectedProject = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );
  const { requirementsData, totalNoOfGaps } = useSelector(
    (state: RootState) => state.gapsRemediation
  );

  useEffect(() => {
    const fetchDeviceLookUp = async () => {
      try {
        const response = await deviceLookUp(axiosInstance);
        setDeviceTypes(response.data[0]?.values || []);
      } catch (error) {
        console.error("Error fetching device lookup:", error);
      }
    };

    fetchDeviceLookUp();
  }, []);

  useEffect(() => {
    dispatch(
      fetchGapsRequirements({
        projectId: selectedProject?._id ?? "",
        axiosInstance,
      })
    );
  }, [dispatch]);

  useEffect(() => {
    const fetchDeviceGaps = async () => {
      if (!selectedProject?._id) return;

      try {
        // If Device is selected
        if (
          activeFilter?.type === "device" &&
          activeFilter?.value === "Device"
        ) {
          const response = await axios.get(
            `http://localhost:8000/api/RocAssetControl/find-alldevice-gaps/${selectedProject._id}`,
            { withCredentials: true }
          );
          setAlldeviceGaps(response.data.data);
        } else if (activeFilter?.value === "Stakeholder") {
          const response = await axios.get(
            `http://localhost:8000/api/RocAssetControl/find-Allstakeholder-Gaps/${selectedProject._id}`,
            { withCredentials: true }
          );
          setAllStakeholderGaps(response.data.data);
        }
        // If specific device name is selected
        else if (
          activeFilter?.value !== "device" &&
          activeFilter?.value !== "Requirement"
        ) {
          const response = await axios.get(
            `http://localhost:8000/api/RocAssetControl/find-deviceRef-gaps/${selectedProject._id}/${activeFilter.value}`,
            { withCredentials: true }
          );
          setAlldeviceGaps(response.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch device gaps:", error);
      }
    };

    fetchDeviceGaps();
  }, [activeFilter]);

  const renderContent = () => {
    switch (activeFilter?.type === "tab" ? activeFilter.value : "Device") {
      case "Requirement":
        return (
          <>
            <StatusBar totalNoOfGaps={totalNoOfGaps ?? 0} />
            <Box className={styles.requirementsContainer}>
              <Grid container spacing={2}>
                {requirementsData.map((req, index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <GapCard
                      title={req.reqNo}
                      description={req.description}
                      totalGaps={req.totalGaps}
                      completedGaps={req.completedGaps}
                      onClick={() => {
                        dispatch(setSelectedReqNo(req.reqNo));
                        navigate("/landing/gap-remediation");
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          </>
        );

      case "Device":
        return (
          <>
            <StatusBar totalNoOfGaps={totalNoOfGaps ?? 0} />
            <Box className={styles.requirementsContainer}>
              <Grid container spacing={2}>
                {alldeviceGaps.map((req, index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <GapCard
                      title={req.deviceType || req.deviceRef || ""}
                      totalGaps={req.totalGaps}
                      completedGaps={req.completedGaps}
                      onClick={() => {
                        dispatch(
                          setSelectedReqNo(req.deviceType || req.deviceRef)
                        );
                        navigate("/landing/gap-remediation");
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          </>
        );

      case "Stakeholder":
        return (
          <>
            <StatusBar totalNoOfGaps={totalNoOfGaps ?? 0} />
            <Box className={styles.requirementsContainer}>
              <Grid container spacing={2}>
                {allStakeholderGaps.map((req, index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <GapCard
                      title={"N/A"}
                      totalGaps={req.totalGaps}
                      description={req.AEInternalAssessor}
                      completedGaps={req.completedGaps}
                      onClick={() => {
                        dispatch(setSelectedReqNo(req.AEInternalAssessor));
                        navigate("/landing/gap-remediation");
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          </>
        );
      default:
        return null;
    }
  };
  return (
    <div className={styles.container}>
      <Box>
        <GapsTabs totalNoOfGaps={totalNoOfGaps ?? 0} />

        <Box className={styles.filterBar}>
          {/* Requirement Tab */}
          <Box
            className={`${styles.filterButton} ${
              activeFilter.type === "tab" &&
              activeFilter.value === "Requirement"
                ? styles.activeFilter
                : ""
            }`}
            onClick={() => handleTabClick("Requirement")}
          >
            <Typography variant="body1">Requirement</Typography>
          </Box>

          {/* Device Dropdown */}
          <Select
            sx={{ height: 50, borderRadius: 0 }}
            value={activeFilter.type === "device" ? activeFilter.value : ""}
            onChange={handleDeviceChange}
            displayEmpty
            className={`${styles.filterButton} ${
              activeFilter.type === "device" ? styles.activeFilter : ""
            }`}
            renderValue={(selected) => {
              return selected ? selected : "Device";
            }}
            disableUnderline
            MenuProps={{
              PaperProps: {
                style: {
                  marginTop: 4,
                  height: 200,
                },
              },
            }}
          >
            <MenuItem value="Device">All Devices</MenuItem>
            {deviceTypes.map((device) => (
              <MenuItem key={device._id} value={device.name}>
                {device.name}
              </MenuItem>
            ))}
          </Select>

          {/* Stakeholder Tab */}
          <Box
            className={`${styles.filterButton} ${
              activeFilter.type === "tab" &&
              activeFilter.value === "Stakeholder"
                ? styles.activeFilter
                : ""
            }`}
            onClick={() => handleTabClick("Stakeholder")}
          >
            <Typography variant="body1">Stakeholder</Typography>
          </Box>
        </Box>

        <Box className={styles.contentContainer}>{renderContent()}</Box>
      </Box>
    </div>
  );
};

export default GapAndRemediationView;

