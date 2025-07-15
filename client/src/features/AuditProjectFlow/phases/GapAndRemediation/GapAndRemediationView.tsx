import { Typography, Box, Grid, Select, MenuItem } from "@mui/material";
import styles from "./components/styles/gapAndRemediationView.module.css";
import StatusBar from "./components/StatusBar";
import useGapAndRemediationView from "./useGapAndRemediationView";
import GapsTabs from "./components/GapsTabs";
import { useEffect } from "react";
import {
  fetchGapsRequirements,
  setSelectedReqNo,
} from "../../../../redux/GapsRemediationSlice";
import { deviceLookUp } from "../../../../api/project";
import GapCard from "./components/GapCard";
import {
  findAlldeviceGaps,
  findAllstakeholderGaps,
  findDeviceRefGaps,
} from "../../../../api/GapAndRemediation";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";

const GapAndRemediationView = () => {
  const {
    handleTabClick,
    handleDeviceChange,
    activeFilter,
    deviceTypes,
    setDeviceTypes,
    alldeviceGaps,
    setAlldeviceGaps,
    allStakeholderGaps,
    setAllStakeholderGaps,
    selectedProject,
    requirementsData,
    totalNoOfGaps,
    navigate,
    dispatch,
    axiosInstance,
  } = useGapAndRemediationView();
const { selectedReqNo } = useSelector((state: RootState) => state.gapsRemediation);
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
          activeFilter?.type?.toLowerCase() === "device" &&
          activeFilter?.value.toLowerCase() === "asset"
        ) {
          const response = await findAlldeviceGaps(
            axiosInstance,
            selectedProject._id
          );
          setAlldeviceGaps(response.data);
        } else if (activeFilter?.value === "Stakeholder") {
          const response = await findAllstakeholderGaps(
            axiosInstance,
            selectedProject._id
          );
          setAllStakeholderGaps(response.data);
        }
        // If specific device name is selected
        else if (
          activeFilter?.value !== "Asset" &&
          activeFilter?.value !== "Requirement"
        ) {
          const response = await findDeviceRefGaps(
            axiosInstance,
            selectedProject._id,
            activeFilter?.value
          );
          setAlldeviceGaps(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch device gaps:", error);
      }
    };

    fetchDeviceGaps();
  }, [activeFilter]);

  const renderContent = () => {
    switch (activeFilter?.type === "tab" ? activeFilter.value : "Asset") {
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

      case "Asset":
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
                        console.log(selectedReqNo);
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
        return <h1>Default</h1>;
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
              return selected ? selected : "Asset";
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
            <MenuItem value="Asset">Asset</MenuItem>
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
