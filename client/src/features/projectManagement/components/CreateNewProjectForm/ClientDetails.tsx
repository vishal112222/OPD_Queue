import React, { useEffect, useState } from "react";
import styles from "../../ProjectManagement.module.css";
import { Typography, Autocomplete, IconButton } from "@mui/material";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import SearchIcon from "@mui/icons-material/Search";
import {
  NewProject,
  updateSelectedClient,
} from "../../../../redux/createNewProjectSlice";
import { getClients } from "../../../../api/client";
import useAxios from "../../../../api/useAxios";
import { useAppDispatch } from "../../../../redux/store";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import CommonTextField from "../../../../common/ui/CommonTextField";

interface Client {
  clientName: string;
  clientId: string;
  businessName: string;
  websiteLink: string;
  pocName: string;
  pocContactNumber: string;
  pocEmailId: string;
  leadershipName: string;
  leadershipEmailId: string;
  leadershipContactNo: string;
  entitySize: string;
  demography: string;
  industry: string;
  businessEntity: string;
  companyLogo: string;
}

interface ProjectDetailsProps {
  handleChange: (field: keyof NewProject, value: string) => void;
}

const ClientDetails: React.FC<ProjectDetailsProps> = ({ handleChange }) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filteredClients, setFilteredClients] = useState<Client[]>([]);
  const axiosInstance = useAxios();
  const dispatch = useAppDispatch();

  // Get the selected client data directly from the Redux store
  const selectedClientData = useSelector(
    (state: RootState) => state.createNewProject.client
  );

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const clientList = await getClients(axiosInstance);
        setClients(clientList.clients);
      } catch (error) {
        console.error("Error fetching clients:", error);
      }
    };
    fetchClients();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = clients.filter((client) =>
        client.clientName.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredClients(filtered);
    } else {
      setFilteredClients([]);
    }
  }, [searchTerm]);

  const handleClientSelect = (value: Client | null) => {
    if (value) {
      handleChange("client", value.clientId);
      dispatch(
        updateSelectedClient({
          clientName: value.clientName,
          clientDBA: value.businessName,
          clientEmailAddress: value.pocEmailId,
          clientContactNumber: value.pocContactNumber,
          clientPocName: value.pocName,
          clientWebsiteLink: value.websiteLink,
          leadershipContactNo: value.leadershipContactNo,
          leadershipEmailId: value.leadershipEmailId,
          leadershipName: value.leadershipName,
          demography: value.demography,
          entitySize: value.entitySize,
          industry: value.industry,
          businessEntity: value.businessEntity,
          companyLogo: value.companyLogo,
        })
      );
    }
  };

  return (
    <React.Fragment>
      <div className={styles.details}>
        <div className={styles.formRow}>
          <div>
            <Typography variant="body2">Client name</Typography>
            <Autocomplete
              disableClearable
              popupIcon={null}
              clearIcon={null}
              options={filteredClients}
              getOptionLabel={(option) => option.clientName}
              inputValue={searchTerm}
              onInputChange={(_event, newInputValue, reason) => {
                setSearchTerm(newInputValue);

                if (reason === "clear" || newInputValue === "") {
                  dispatch(updateSelectedClient({}));
                  handleChange("client", "");
                }
              }}
              onChange={(_event, value) => {
                if (value) {
                  setSearchTerm(value.clientName);
                  handleClientSelect(value);
                } else {
                  setSearchTerm("");
                  dispatch(updateSelectedClient({}));
                  handleChange("client", "");
                }
              }}
              renderInput={(params) => (
                <CommonTextField
                  {...params}
                  className={styles.clientTextInput}
                  placeholder="Enter client name"
                  InputProps={{
                    ...params.InputProps,
                    endAdornment: (
                      <SearchIcon
                        style={{
                          marginRight: "-22px",
                          color: "#000",
                          cursor: "pointer",
                        }}
                      />
                    ),
                  }}
                />
              )}
            />
          </div>
          <div>
            <Typography variant="body2">Doing business as (DBA)</Typography>
            <CommonTextField
              className={styles.clientTextInput}
              value={selectedClientData?.clientDBA || ""}
              onChange={() => {}}
              disabled
              placeholder="Enter client's business name"
            />
          </div>
          <div>
            <Typography variant="body2">Website link</Typography>
            <CommonTextField
              className={styles.clientTextInput}
              value={selectedClientData?.clientWebsiteLink || ""}
              onChange={() => {}}
              disabled
              placeholder="Add link"
            />
          </div>
        </div>
        <div className={styles.formRow}>
          <div>
            <Typography variant="body2">Client POC name</Typography>
            <CommonTextField
              className={styles.clientTextInput}
              value={selectedClientData?.clientPocName || ""}
              onChange={() => {}}
              disabled
              placeholder="Enter client POC name"
            />
          </div>
          <div>
            <Typography variant="body2">Client POC contact number</Typography>
            <CommonTextField
              className={styles.clientTextInput}
              value={selectedClientData?.clientContactNumber || ""}
              onChange={() => {}}
              disabled
              placeholder="Enter client POC contact number"
            />
          </div>
          <div>
            <Typography variant="body2">Client Poc email address</Typography>
            <CommonTextField
              className={styles.clientTextInput}
              value={selectedClientData?.clientEmailAddress || ""}
              onChange={() => {}}
              disabled
              placeholder="Enter client POC email address"
            />
          </div>
        </div>
        <div className={styles.formRow}>
         <div>
  <Typography variant="body2">Company logo</Typography>

  <CommonTextField
    className={styles.clientTextInput}
    value={selectedClientData?.companyLogo || ""}
    onChange={() => {}}
    disabled
    placeholder="Upload your company logo"
    InputProps={{
      endAdornment: (
        <IconButton component="label">
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                dispatch(
                  updateSelectedClient({
                    ...selectedClientData,
                    companyLogo: file.name,
                  })
                );
              }
            }}
          />
          <FileUploadOutlinedIcon />
        </IconButton>
      ),
    }}
  />
</div>

        </div>
      </div>
    </React.Fragment>
  );
};

export default ClientDetails;
