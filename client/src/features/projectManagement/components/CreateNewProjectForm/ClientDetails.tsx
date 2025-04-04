import React, { useEffect, useState } from "react";
import axios from "axios";
import TextInput from "../../../../common/ui/TextInput";
import styles from "../../ProjectManagement.module.css";
import { Typography, Autocomplete, TextField } from "@mui/material";
import { NewProject } from "../../../../redux/createNewProjectSlice";
import { getClients } from "../../../../api/client"; // Adjust import path

interface Client{
  clientName: string,
  address:string,
  clientId:string,
  status:string,
  email:string,
  location:string,
}

interface ProjectDetailsProps {
  formData: NewProject;
  handleChange: (field: keyof NewProject, value: string) => void;
}

const ClientDetails: React.FC<ProjectDetailsProps> = ({ formData, handleChange }) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filteredClients, setFilteredClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<string | null>(null);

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

  const handleClientSelect = (event: React.SyntheticEvent, value: Client | null) => {
    if (value) {
      setSelectedClient(value.clientId);
      handleChange("clientName", value.clientName);
      handleChange("client", value.clientId);
      handleChange("clientDBA", value.clientName);
      handleChange("clientWebsiteLink", value.email);
      handleChange("clientPocName", value.status);
      handleChange("clientContactNumber", value.email);
      handleChange("clientEmailAddress", value.email);
    } else {
      setSelectedClient(null);
      handleChange("clientName", "");
      handleChange("clientDBA", "");
      handleChange("clientWebsiteLink", "");
      handleChange("clientPocName", "");
      handleChange("clientContactNumber", "");
      handleChange("clientEmailAddress", "");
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
              onInputChange={(event, newInputValue) => setSearchTerm(newInputValue)}
              onChange={handleClientSelect}
              renderInput={(params) => <TextField {...params} className={styles.clientTextInput} />}
            />
          </div>
          <div>
            <Typography variant="body2">Doing business as (DBA)</Typography>
            <TextInput
              className={styles.clientTextInput}
              value={formData.clientDBA}
              onChange={(e) => handleChange("clientDBA", e.target.value)}
              disabled={!!selectedClient}
            />
          </div>
          <div>
            <Typography variant="body2">Website link</Typography>
            <TextInput
              className={styles.clientTextInput}
              value={formData.clientWebsiteLink}
              onChange={(e) => handleChange("clientWebsiteLink", e.target.value)}
              disabled={!!selectedClient}
            />
          </div>
        </div>
        <div className={styles.formRow}>
          <div>
            <Typography variant="body2">POC name</Typography>
            <TextInput
              className={styles.clientTextInput}
              value={formData.clientPocName}
              onChange={(e) => handleChange("clientPocName", e.target.value)}
              disabled={!!selectedClient}
            />
          </div>
          <div>
            <Typography variant="body2">Contact number</Typography>
            <TextInput
              className={styles.clientTextInput}
              value={formData.clientContactNumber}
              onChange={(e) => handleChange("clientContactNumber", e.target.value)}
              disabled={!!selectedClient}
            />
          </div>
          <div>
            <Typography variant="body2">Email address</Typography>
            <TextInput
              className={styles.clientTextInput}
              value={formData.clientEmailAddress}
              onChange={(e) => handleChange("clientEmailAddress", e.target.value)}
              disabled={!!selectedClient}
            />
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default ClientDetails;
