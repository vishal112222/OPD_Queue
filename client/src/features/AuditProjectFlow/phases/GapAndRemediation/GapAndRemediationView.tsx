import { Typography, Box, Grid, Select, MenuItem } from "@mui/material";
import styles from "./components/styles/gapAndRemediationView.module.css";
import StatusBar from "./components/StatusBar";
import useGapAndRemediationView, {
  GapRemediationDropdown,
} from "./useGapAndRemediationView";
import GapsTabs from "./components/GapsTabs";
import { useEffect } from "react";
import {
  fetchGapsRequirements,
  GapsRemediation,
  setGapRemediationDropdown,
  setSelectedReqNo,
} from "../../../../redux/GapsRemediationSlice";
import { deviceLookUp } from "../../../../api/project";
import GapCard from "./components/GapCard";
import {
  findAlldeviceGaps,
  findAllstakeholderGaps,
  findDeviceRefGaps,
} from "../../../../api/GapAndRemediation";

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
    PendingClient,
    PendingQsa,
    axiosInstance,
    selectedReqNo,
  } = useGapAndRemediationView();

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
    const resultAction = dispatch(
      fetchGapsRequirements({
        projectId: selectedProject?._id ?? "",
        axiosInstance,
      })
    );
    resultAction
      .then((res) => res.payload.data)
      .then((data) => {
        dispatch(
          setGapRemediationDropdown({
            title: "Requirement",
            options: data.map((item: GapsRemediation) => item.reqNo),
          } as GapRemediationDropdown)
        );
      });
    //  dispatch(setGapRemediationDropdown(data.map((item) => item.deviceType)));
  }, [dispatch, activeFilter]);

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

          dispatch(
            setGapRemediationDropdown({
              title: "Device Type",
              options: response.data.map(
                (item: GapsRemediation) => item.deviceType
              ),
            } as GapRemediationDropdown)
          );
        } else if (activeFilter?.value === "Stakeholder") {
          const response = await findAllstakeholderGaps(
            axiosInstance,
            selectedProject._id
          );

          setAllStakeholderGaps(response.data);
          dispatch(
            setGapRemediationDropdown({
              title: "Stakeholder",
              options: response.data.map(
                (item: GapsRemediation) => item.AEInternalAssessor
              ),
            } as GapRemediationDropdown)
          );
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
          dispatch(
            setGapRemediationDropdown({
              title: "Device Reference",
              options: response.data.map(
                (item: GapsRemediation) => item.deviceRef
              ),
            } as GapRemediationDropdown)
          );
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
            <StatusBar
              totalNoOfGaps={totalNoOfGaps ?? 0}
              PendingClient={PendingClient}
              PendingQsa={PendingQsa}
            />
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
            <StatusBar
              totalNoOfGaps={totalNoOfGaps ?? 0}
              PendingClient={PendingClient}
              PendingQsa={PendingQsa}
            />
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
            <StatusBar
              totalNoOfGaps={totalNoOfGaps ?? 0}
              PendingClient={PendingClient}
              PendingQsa={PendingQsa}
            />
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
        return <h1>Please select a tab</h1>;
    }
  };
  return (
    <div className={styles.container}>
      <Box>
        <nav className={styles.breadcrumb}>
          <span className={`${styles.crumb} ${styles.active}`}>Gap overview</span>
          {/* <span className={styles.separator}>/</span>
          <span className={styles.crumb}>Identified gaps</span>
          <span className={styles.separator}>/</span>
          <span className={`${styles.crumb} ${styles.active}`}>
            Gap remediation
          </span> */}
        </nav>
        <GapsTabs />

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
            sx={{
              "& fieldset": {
                border: "none",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
            }}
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
                MenuListProps: {
                  sx: {
                    "& .Mui-selected": {
                      color: "white",
                    },
                  },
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
            <Typography variant="body1">AEInternalAssessor</Typography>
          </Box>
        </Box>

        <Box className={styles.contentContainer}>{renderContent()}</Box>
      </Box>
    </div>
  );
};

export default GapAndRemediationView;
