import React, { useEffect, useState } from "react";
import axios from "axios";
import TextInput from "../../../../common/ui/TextInput";
import styles from "../../ProjectManagement.module.css";
import { Typography, Autocomplete, TextField } from "@mui/material";
import { NewProject } from "../../../../redux/createNewProjectSlice";
import { getClients } from "../../../../api/client"; 

interface Client{
  clientName: string,
  clientId: string,
  businessName: string,
  websiteLink: string,
  pocName: string,
  pocContactNumber: string,
  pocEmailId: string,
}

interface ProjectDetailsProps {
  handleChange: (field: keyof NewProject, value: string) => void;
}

const ClientDetails: React.FC<ProjectDetailsProps> = ({ handleChange }) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filteredClients, setFilteredClients] = useState<Client[]>([]);
  const [selectedClientData, setSelectedClientData] = useState<Client | null>(null);
  const axiosInstance = useAxios();

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const axiosInstance = axios.create({ baseURL: "http://localhost:8000" });
        const clientList = await getClients(axiosInstance);
        setClients(clientList);
      } catch (error) {
        console.error("Error fetching clients:", error);
      }
    };
    fetchClients();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = clients.filter(client =>
        client.clientName.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredClients(filtered);
    } else {
      setFilteredClients([]);
    }
  }, [searchTerm, clients]);

  const handleClientSelect = (value: Client | null) => {
    if (value) {
      setSelectedClientData(value);
      handleChange("client", value.clientId);
    } else {
      setSelectedClientData(null);
    }
  };

  return (
    <React.Fragment>
      <div className={styles.details}>
        <div className={styles.formRow}>
          <div>
            <Typography variant="body2">Client Name</Typography>
            <Autocomplete
              options={filteredClients}
              getOptionLabel={(option) => option.clientName}
              onInputChange={(_event, newInputValue) => setSearchTerm(newInputValue)}
              onChange={(_event, value) => handleClientSelect(value)}
              renderInput={(params) => <TextField {...params} className={styles.clientTextInput} />}
            />
          </div>
          <div>
            <Typography variant="body2">Doing business as (DBA)</Typography>
            <TextInput
              className={styles.clientTextInput}
              value={selectedClientData?.businessName || ""}
              onChange={() => {}}
              disabled
            />
          </div>
          <div>
            <Typography variant="body2">Website link</Typography>
            <TextInput
              className={styles.clientTextInput}
              value={selectedClientData?.websiteLink || ""}
              onChange={() => {}}
              disabled
            />
          </div>
        </div>
        <div className={styles.formRow}>
          <div>
            <Typography variant="body2">POC name</Typography>
            <TextInput
              className={styles.clientTextInput}
              value={selectedClientData?.pocName || ""}
              onChange={() => {}}
              disabled
            />
          </div>
          <div>
            <Typography variant="body2">Contact number</Typography>
            <TextInput
              className={styles.clientTextInput}
              value={selectedClientData?.pocContactNumber || ""}
              onChange={() => {}}
              disabled
            />
          </div>
          <div>
            <Typography variant="body2">Email address</Typography>
            <TextInput
              className={styles.clientTextInput}
              value={selectedClientData?.pocEmailId || ""}
              onChange={() => {}}
              disabled
            />
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};


export default ClientDetails;
