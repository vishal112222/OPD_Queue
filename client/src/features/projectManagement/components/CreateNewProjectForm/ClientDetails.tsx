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
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import CommonTextField from "../../../../common/ui/CommonTextField";
import SelectDropdown from "../../../../common/ui/SelectDropdown";
import { useCreateNewProject } from "../../hooks/useCreateNewProject";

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

const ClientDetails: React.FC<ProjectDetailsProps> = ({ handleChange}) => {
  
  const [clients, setClients] = useState<Client[]>([]);
  // const [filteredClients, setFilteredClients] = useState<Client[]>([]);
  const axiosInstance = useAxios();
  // const dispatch = useAppDispatch();

  const [isAddingNewClient, setIsAddingNewClient] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const selectedClientData = useSelector(
    (state: RootState) => state.createNewProject.client
  );
  const { activeStep, dispatch } = useCreateNewProject();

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

  // If component receives existing selected client data, populate the
  // autocomplete input and ensure add-new-client fields are hidden.
  useEffect(() => {
     
    if (selectedClientData && selectedClientData.clientName) {
        console.log("value---------------------",selectedClientData);
      setInputValue(selectedClientData.clientName);
      setIsAddingNewClient(false);
    }
  }, [selectedClientData]);

  // When user selects a client from search
  const handleClientSelect = (value: Client | null) => {
   
    if (value) {
      setIsAddingNewClient(false); // Hide dropdowns
      setInputValue(value.clientName || "");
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
  console.log("selectedClientData,", selectedClientData);
  return (
    <>
      <div className={styles.details}>
        <div className={styles.header2Container}>
          {activeStep === 1 ? (
            <div className={styles.titleWithDropdown}>
              <Typography variant="h3" className={styles.formTitle}>
                2. Client Details
              </Typography>
              <div className={styles.dropdownWrapperBox}>
                <div className={styles.dropdownWrapper}>
                  <SelectDropdown
                    title="Demography"
                    disabled
                    value={selectedClientData?.demography || ""}
                    options={["India", "Africa", "North America"]}
                    onChange={(value: string) => {
                      dispatch(
                        updateSelectedClient({
                          ...selectedClientData,
                          demography: value,
                        })
                      );
                    }}
                  />
                </div>
                <div className={styles.dropdownWrapper}>
                  <SelectDropdown
                    title="Industry"
                    disabled
                    value={selectedClientData?.industry || ""}
                    options={["Banking", "eCommerce", "Healthcare"]}
                    onChange={(value: string) => {
                      dispatch(
                        updateSelectedClient({
                          ...selectedClientData,
                          demography: value,
                        })
                      );
                    }}
                  />
                </div>
                <div className={styles.dropdownWrapper}>
                  <SelectDropdown
                    title="Business entity"
                    disabled
                    value={selectedClientData?.businessEntity || ""}
                    options={["Merchant", "Acquirer", "Payment gateway"]}
                    onChange={(value: string) => {
                      dispatch(
                        updateSelectedClient({
                          ...selectedClientData,
                          demography: value,
                        })
                      );
                    }}
                  />
                </div>
                <div className={styles.dropdownWrapper}>
                  <SelectDropdown
                    title="Industry size"
                    disabled
                    value={selectedClientData?.entitySize || ""}
                    options={["Small", "Medium", "Large"]}
                    onChange={(value: string) => {
                      dispatch(
                        updateSelectedClient({
                          ...selectedClientData,
                          demography: value,
                        })
                      );
                    }}
                  />
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* ROW 1 */}
        <div className={styles.formRow}>
          <div>
            <Typography variant="body2">Client name</Typography>
            <Autocomplete
              freeSolo
              options={clients} // or filteredClients if you want filtered list
              getOptionLabel={(option) =>
                typeof option === "object" ? option.clientName ?? "" : option
              }
              inputValue={inputValue}
              onInputChange={(_event, newInputValue, reason) => {
                setInputValue(newInputValue);

                if (reason === "input") {
                  setIsAddingNewClient(true);

                  dispatch(
                    updateSelectedClient({
                      ...selectedClientData,
                      clientName: newInputValue,
                      clientDBA: "",
                      clientEmailAddress: "",
                      clientContactNumber: "",
                      clientPocName: "",
                      clientWebsiteLink: "",
                    })
                  );

                  handleChange("client", "");
                }
              }}
              noOptionsText="No client found. You can enter manually."
              onChange={(_event, value) =>
                handleClientSelect(value as Client | null)
              }
              renderInput={(params) => (
                <CommonTextField
                  {...params}
                  className={styles.clientTextInput}
                  placeholder="Enter client name"
                  value={selectedClientData?.clientName}
                  InputProps={{
                    ...params.InputProps,
                    endAdornment: (
                      <>
                        <SearchIcon
                          className={styles.searchIconAssessedentity}
                        />
                        {params.InputProps.endAdornment}
                      </>
                    ),
                  }}
                />
              )}
            />

            {/* ADD NEW CLIENT BUTTON */}
            {!isAddingNewClient && (
              <Typography
                className={styles.addClient}
                onClick={() => {
                  setIsAddingNewClient(true);
                  setInputValue("");
                  dispatch(updateSelectedClient({}));
                  handleChange("client", "");
                }}
              >
                + Add new client
              </Typography>
            )}
          </div>

          <div>
            <Typography variant="body2">Doing business as (DBA)</Typography>
            <CommonTextField
              className={styles.clientTextInput}
              value={selectedClientData?.clientDBA || ""}
              disabled={!isAddingNewClient}
              onChange={(e) =>
                dispatch(
                  updateSelectedClient({
                    ...selectedClientData,
                    clientDBA: e.target.value,
                  })
                )
              }
              placeholder="Enter client's business name"
            />
          </div>

          <div>
            <Typography variant="body2">Website link</Typography>
            <CommonTextField
              className={styles.clientTextInput}
              value={selectedClientData?.clientWebsiteLink || ""}
              disabled={!isAddingNewClient}
              onChange={(e) =>
                dispatch(
                  updateSelectedClient({
                    ...selectedClientData,
                    clientWebsiteLink: e.target.value,
                  })
                )
              }
              placeholder="Add link"
            />
          </div>
        </div>

        {/* ROW 2 */}
        <div className={styles.formRow}>
          <div>
            <Typography variant="body2">Client POC name</Typography>
            <CommonTextField
              className={styles.clientTextInput}
              value={selectedClientData?.clientPocName || ""}
              disabled={!isAddingNewClient}
              onChange={(e) =>
                dispatch(
                  updateSelectedClient({
                    ...selectedClientData,
                    clientPocName: e.target.value,
                  })
                )
              }
              placeholder="Enter client POC name"
            />
          </div>

          <div>
            <Typography variant="body2">Client POC contact number</Typography>
            <CommonTextField
              className={styles.clientTextInput}
              value={selectedClientData?.clientContactNumber || ""}
              disabled={!isAddingNewClient}
              onChange={(e) =>
                dispatch(
                  updateSelectedClient({
                    ...selectedClientData,
                    clientContactNumber: e.target.value,
                  })
                )
              }
              placeholder="Enter client POC contact number"
            />
          </div>

          <div>
            <Typography variant="body2">Client POC email address</Typography>
            <CommonTextField
              className={styles.clientTextInput}
              value={selectedClientData?.clientEmailAddress || ""}
              disabled={!isAddingNewClient}
              onChange={(e) =>
                dispatch(
                  updateSelectedClient({
                    ...selectedClientData,
                    clientEmailAddress: e.target.value,
                  })
                )
              }
              placeholder="Enter client POC email address"
            />
          </div>
        </div>

        {/* ROW 3 */}
        <div className={styles.formRow}>
          <div>
            <Typography variant="body2">Company logo</Typography>
            <CommonTextField
              className={styles.clientTextInput}
              value={selectedClientData?.companyLogo || ""}
              disabled={!isAddingNewClient}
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
                        if (file && isAddingNewClient) {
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

          {/* DROPDOWNS SHOW ONLY WHEN ADDING NEW CLIENT */}
          {isAddingNewClient && (
            <>
              <div>
                <Typography variant="body2">Demography*</Typography>
                <SelectDropdown
                  placeholder="Select Demography"
                  className={styles.clientTextInput}
                  value={selectedClientData?.demography || ""}
                  options={["India", "Africa", "North America"]}
                  onChange={(e) =>
                    dispatch(
                      updateSelectedClient({
                        ...selectedClientData,
                        demography: e.target.value,
                      })
                    )
                  }
                />
              </div>

              <div>
                <Typography variant="body2">Industry*</Typography>
                <SelectDropdown
                  placeholder="Select Industry Type"
                  className={styles.clientTextInput}
                  value={selectedClientData?.industry || ""}
                  options={["Banking", "eCommerce", "Healthcare"]}
                  onChange={(e) =>
                    dispatch(
                      updateSelectedClient({
                        ...selectedClientData,
                        industry: e.target.value,
                      })
                    )
                  }
                />
              </div>
            </>
          )}
        </div>

        {/* ROW 4 */}
        {isAddingNewClient && (
          <div className={styles.formRow}>
            <div>
              <Typography variant="body2">Business entity*</Typography>
              <SelectDropdown
                placeholder="Select Business entity"
                className={styles.clientTextInput}
                value={selectedClientData?.businessEntity || ""}
                options={["Merchant", "Acquirer", "Payment gateway"]}
                onChange={(e) =>
                  dispatch(
                    updateSelectedClient({
                      ...selectedClientData,
                      businessEntity: e.target.value,
                    })
                  )
                }
              />
            </div>

            <div>
              <Typography variant="body2">Industry size*</Typography>
              <SelectDropdown
                placeholder="Select Industry size"
                className={styles.clientTextInput}
                value={selectedClientData?.entitySize || ""}
                options={["Small", "Medium", "Large"]}
                onChange={(e) =>
                  dispatch(
                    updateSelectedClient({
                      ...selectedClientData,
                      entitySize: e.target.value,
                    })
                  )
                }
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ClientDetails;
