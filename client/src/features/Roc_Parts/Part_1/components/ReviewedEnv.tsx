import React, { useState } from "react";
import { X, FileText, Image } from "lucide-react";
import styles from "../styles/ContactInfo.module.css";

const ReviewedEnv: React.FC = () => {
  const [networkDiagrams, setNetworkDiagrams] = useState<File[]>([]);
  const [dataFlowDiagrams, setDataFlowDiagrams] = useState<File[]>([]);
  const [isDragOverNetwork, setIsDragOverNetwork] = useState(false);
  const [isDragOverDataFlow, setIsDragOverDataFlow] = useState(false);

  const handleFileUpload = (
    files: FileList | null,
    type: "network" | "dataflow"
  ) => {
    if (!files) return;

    const newFiles = Array.from(files).filter((file) => {
      // Allow common image and document formats
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/gif",
        "image/svg+xml",
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "text/plain",
      ];
      return allowedTypes.includes(file.type);
    });

    if (type === "network") {
      setNetworkDiagrams((prev) => [...prev, ...newFiles]);
    } else {
      setDataFlowDiagrams((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number, type: "network" | "dataflow") => {
    if (type === "network") {
      setNetworkDiagrams((prev) => prev.filter((_, i) => i !== index));
    } else {
      setDataFlowDiagrams((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleDragOver = (e: React.DragEvent, type: "network" | "dataflow") => {
    e.preventDefault();
    if (type === "network") {
      setIsDragOverNetwork(true);
    } else {
      setIsDragOverDataFlow(true);
    }
  };

  const handleDragLeave = (
    e: React.DragEvent,
    type: "network" | "dataflow"
  ) => {
    e.preventDefault();
    if (type === "network") {
      setIsDragOverNetwork(false);
    } else {
      setIsDragOverDataFlow(false);
    }
  };

  const handleDrop = (e: React.DragEvent, type: "network" | "dataflow") => {
    e.preventDefault();
    if (type === "network") {
      setIsDragOverNetwork(false);
    } else {
      setIsDragOverDataFlow(false);
    }
    handleFileUpload(e.dataTransfer.files, type);
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith("image/")) {
      return <Image size={16} className={styles.fileIcon} />;
    }
    return <FileText size={16} className={styles.fileIcon} />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const renderUploadSection = (
    type: "network" | "dataflow",
    title: string,
    description: string,
    files: File[],
    isDragOver: boolean
  ) => (
    <div className={styles.diagramSection}>
      <div
        className={`${styles.uploadArea} ${isDragOver ? styles.dragOver : ""}`}
        onDragOver={(e) => handleDragOver(e, type)}
        onDragLeave={(e) => handleDragLeave(e, type)}
        onDrop={(e) => handleDrop(e, type)}
      >
        <div className={styles.uploadContent}>
          <h4 className={styles.uploadTitle}>{title}</h4>
          <p className={styles.uploadDescription}>{description}</p>
          <input
            type="file"
            id={`${type}-diagram-upload`}
            multiple
            accept=".jpg,.jpeg,.png,.gif,.svg,.pdf,.doc,.docx,.txt"
            onChange={(e) => handleFileUpload(e.target.files, type)}
            className={styles.hiddenInput}
          />
          <label
            htmlFor={`${type}-diagram-upload`}
            className={styles.uploadButton}
          >
            Choose Files
          </label>
          <p className={styles.fileFormats}>
            Supported formats: JPG, PNG, GIF, SVG, PDF, DOC, DOCX, TXT
          </p>
        </div>
      </div>

      {/* Uploaded Files List */}
      {files.length > 0 && (
        <div className={styles.uploadedFiles}>
          <h5 className={styles.uploadedTitle}>
            Uploaded {title} ({files.length})
          </h5>
          <div className={styles.filesList}>
            {files.map((file, index) => (
              <div key={index} className={styles.fileItem}>
                <div className={styles.fileInfo}>
                  {getFileIcon(file.type)}
                  <div className={styles.fileDetails}>
                    <span className={styles.fileName}>{file.name}</span>
                    <span className={styles.fileSize}>
                      {formatFileSize(file.size)}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(index, type)}
                  className={styles.removeButton}
                  title="Remove file"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <form onSubmit={() => {}} className={styles.form}>
          <h3 className={styles.subsectionTitle}>
            4 Details About Reviewed Environments
          </h3>

          <h3 className={styles.subsectionTitle}>4.1 Network Diagrams</h3>
          <p className={styles.info}>
            Provide one or more network diagrams that:
            <br />
            • Shows all connections between the CDE and other networks,
            including any wireless networks. <br />
            • Is accurate and up to date with any changes to the environment.{" "}
            <br />
            • Illustrates all network security controls that are defined for
            connection points between trusted and untrusted networks. <br />
            • Illustrates how system components storing cardholder data are not
            directly accessible from the untrusted networks. <br />
            • Includes the techniques (such as intrusion-detection systems
            and/or intrusion-prevention systems) that are in place to monitor
            all traffic:
            <br />
            – At the perimeter of the cardholder data environment.
            <br />– At critical points in the cardholder data environment.
          </p>

          {renderUploadSection(
            "network",
            "Insert Network Diagrams",
            "Drag and drop your network diagrams here, or click to browse",
            networkDiagrams,
            isDragOverNetwork
          )}

          <h3 className={styles.subsectionTitle}>
            4.2 Account Dataflow Diagrams
          </h3>
          <p className={styles.info}>
            Provide one or more dataflow diagrams that:
            <br />
            • Shows all account data flows across systems and networks. <br />
            • Are accurate and up to date. <br />
          </p>

          {renderUploadSection(
            "dataflow",
            "Insert Data Flow Diagrams",
            "Drag and drop your data flow diagrams here, or click to browse",
            dataFlowDiagrams,
            isDragOverDataFlow
          )}

          <h3 className={styles.subsectionTitle}>
            4.2.1 Description of Account Data Flows
          </h3>
          <p className={styles.note}>
            Identify in which of the following account data flows the assessed
            entity participates:
            <br />
            Note: These data flows must be described in detail in the sections
            of the table that follow.
          </p>
          <div className={styles.checkboxContainer}>
            <input
              type="checkbox"
              name="{Auth_Yes} "
              className={styles.input}
            />{" "}
            <span className={styles.checkboxLabel}>Authorization</span>
            <input
              type="checkbox"
              name="Capture_Yes"
              className={styles.input}
            />{" "}
            <span className={styles.checkboxLabel}>Capture</span>
            <input
              type="checkbox"
              name="Settlement_Yes"
              className={styles.input}
            />{" "}
            <span className={styles.checkboxLabel}>Settlement</span>
            <input
              type="checkbox"
              name="Chargeback_Dispute_Yes"
              className={styles.input}
            />{" "}
            <span className={styles.checkboxLabel}>Chargeback/Dispute</span>
            <input
              type="checkbox"
              name="Refunds_Yes"
              className={styles.input}
            />{" "}
            <span className={styles.checkboxLabel}>Refunds</span>
            <input
              type="checkbox"
              name="Other_Yes"
              className={styles.input}
            />{" "}
            <span className={styles.checkboxLabel}>Other</span>
          </div>
          <p className={styles.note}>
            <b> Identify and describe all data flows.</b> Descriptions should
            include how and where account data enters the environment, is
            transmitted, is processed, is stored, and how and why any personnel
            access the account data. Add rows as necessary.
          </p>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr className={styles.headerRow}>
                  <th className={styles.headerCell}>
                    Account data flows (For example, account data flow 1,
                    account data flow 2)
                  </th>
                  <th className={styles.headerCell}>
                    Description (Include the type of account data)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className={styles.evenRow}>
                  <td>
                    <input
                      type="text"
                      name="Data_Flow"
                      className={styles.input}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      name="Data_Flow_Desc"
                      className={styles.input}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3 className={styles.subsectionTitle}>
            4.3 Storage of Account Data
          </h3>
          <p className={styles.info}>
            Identify all databases, tables, and files storing account data and
            provide the following details:{" "}
          </p>
          <p className={styles.note}>
            <b>Note:</b> The list of files and tables that store account data in
            the table below must be supported by an inventory created (or
            obtained from the assessed entity) and retained by the assessor in
            the workpapers.
          </p>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr className={styles.headerRow}>
                  <th className={styles.headerCell}>Data Store1</th>
                  <th className={styles.headerCell}>
                    File Name(s), <br />
                    Table Names(s) <br />
                    and/or Field Names
                  </th>
                  <th className={styles.headerCell}>
                    Account Data Elements Stored2
                  </th>
                  <th className={styles.headerCell}>How Data Is Secured3</th>
                  <th className={styles.headerCell}>
                    How Access to Data Stores Is Logged4
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className={styles.evenRow}>
                  <td>
                    <input
                      type="text"
                      name="DataStore"
                      className={styles.input}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      name="FileTableField_Name"
                      className={styles.input}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      name="Stored_Elements"
                      className={styles.input}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      name="Security_Method"
                      className={styles.input}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      name="Logging_Desc"
                      className={styles.input}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={styles.info}>
            1 Database name, file server name, and so on.
            <br />
            2 For example, PAN, expiry, cardholder name, and so on.
            <br />
            3 For example, what type of encryption and strength.
            <br />4 Description of logging mechanism used for logging access to
            data—for example, describe the enterprise log management solution,
            application-level logging, operating system logging, etc. in place
          </p>

          <h3 className={styles.subsectionTitle}>4.3.1 Storage of SAD</h3>
          <p className={styles.note}>
            If SAD is stored complete the following:
            <br />
            <b>Note: </b>Anywhere SAD is stored should be documented in the
            table in 4.3
          </p>
          <div className={styles.inputGroup}>
            <label className={styles.label}>
              Indicate whether SAD is stored post authorization:
            </label>
            <div className={styles.checkboxContainer}>
              <input
                type="checkbox"
                name="IsSADStoredPostAuth_Yes"
                className={styles.input}
              />{" "}
              <span className={styles.checkboxLabel}>Yes</span>
              <input
                type="checkbox"
                name="IsSADStoredPostAuth_No"
                className={styles.input}
              />{" "}
              <span className={styles.checkboxLabel}>No</span>
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>
              Indicate whether SAD is stored as part of Issuer functions:
            </label>
            <div className={styles.checkboxContainer}>
              <input
                type="checkbox"
                name="issuer_func_SAD_Yes"
                className={styles.input}
              />{" "}
              <span className={styles.checkboxLabel}>Yes</span>
              <input
                type="checkbox"
                name="issuer_func_SAD_No"
                className={styles.input}
              />{" "}
              <span className={styles.checkboxLabel}>No</span>
            </div>
          </div>
          <h3 className={styles.subsectionTitle}>
            4.4 In-Scope Third-Party Service Providers (TPSPs){" "}
          </h3>
          <p className={styles.info}>
            Provide the following for each third-party service provider: Refer
            to PCI DSS v4.x, section 4 Scope of PCI DSS Requirements, subsection
            Use of Third-Party Service Providers for more information.
          </p>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr className={styles.headerRow}>
                  <th className={styles.headerCell}>Company Name</th>
                  <th className={styles.headerCell}>
                    Identify what account data
                    <br /> is shared or, if account data
                    <br /> is not shared, how the <br /> organization could
                    impact
                    <br /> the security of account data1
                  </th>
                  <th className={styles.headerCell}>
                    Describe the purpose for utilizing the service provider2
                  </th>
                  <th className={styles.headerCell}>
                    Has the third party been assessed separately against PCI
                    DSS?
                  </th>
                  <th className={styles.headerCell}>
                    If Yes, identify the date and PCI DSS version of the AOC.
                  </th>
                  <th className={styles.headerCell}>
                    If No, were the services provided by the third party
                    included in this assessment?
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className={styles.evenRow}>
                  <td>
                    <input
                      type="text"
                      name="ServiceProvider_CompanyName"
                      className={styles.input}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      name="AccountDataSharing_ImpactSecurity"
                      className={styles.input}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      name="ServiceProviderPurpose_Desc"
                      className={styles.input}
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      name="ThirdPartyPCIAssessment_Yes"
                      className={styles.input}
                    />
                    <span className={styles.checkboxLabel}>Yes</span>
                    <input
                      type="checkbox"
                      name="ThirdPartyPCIAssessment_No"
                      className={styles.input}
                    />
                    <span className={styles.checkboxLabel}>No</span>
                  </td>
                  <td>
                    <input
                      type="text"
                      name="ThirdPartyAOCDate_PCIDSSVersion"
                      placeholder="Enter Date"
                      className={styles.input}
                    />
                    <input
                      type="text"
                      name="ThirdPartyAOCVersion_PCIDSSVersion"
                      placeholder="Enter Version"
                      className={styles.input}
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      name="ThirdPartyServicesIncludedInAssessment_Yes"
                      className={styles.input}
                    />{" "}
                    <span className={styles.checkboxLabel}> Yes </span>
                    <input
                      type="checkbox"
                      name="ThirdPartyServicesIncludedInAssessment_No"
                      className={styles.input}
                    />
                    <span className={styles.checkboxLabel}>No</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={styles.info}>
            1 For example, PAN, expiry date, providing support via remote
            access, and so on. <br />2 For example, third-party storage,
            transaction processing, custom software development, and so on.
          </p>
          <h3 className={styles.subsectionTitle}>
            4.5	In-Scope Networks
          </h3>
          <p className={styles.info}>Identify all in-scope networks including the type of network (for example, wired, Wi-Fi, cloud, etc.).</p>
          <p className={styles.note}><b>Note:</b> This section must align with networks identified on the network diagram.</p>
          <p className={styles.info}>Describe all networks that store, process, and/or transmit Account Data:</p>
          <div className={styles.tableContainer}>
            <table className={styles.table}> 
                <thead></thead>
                    <tr className={styles.headerRow}>
                        <th className={styles.headerCell}>Network Name<br/>
(In scope)
</th>
                        <th className={styles.headerCell}>Type of Network</th>
                        <th className={styles.headerCell}>Function/ Purpose of Network</th>
                    </tr>
                <tbody>
                    <tr className={styles.evenRow}>
                        <td><input type="text" name="InScopeNetwork" className={styles.input} /></td>
                        <td><input type="text" name="NetworkType" className={styles.input} /></td>
                        <td><input type="text" name="NetworkPurpose" className={styles.input} /></td>
                    </tr>
                </tbody>
            </table>
            </div>
            <p className={styles.info}>Describe all networks that do not store, process, and/or transmit Account Data but are still in scope—for example, connected to the CDE or provide management functions to the CDE, etc.:
            </p>
              <div className={styles.tableContainer}>
            <table className={styles.table}> 
                <thead></thead>
                    <tr className={styles.headerRow}>
                        <th className={styles.headerCell}>Network Name<br/>
(In scope)
</th>
                        <th className={styles.headerCell}>Type of Network</th>
                        <th className={styles.headerCell}>Function/ Purpose of Network</th>
                    </tr>
                <tbody>
                    <tr className={styles.evenRow}>
                        <td><input type="text" name="NonCDEAccountDataNetwork_Description" className={styles.input} /></td>
                        <td><input type="text" name="NonCDENetworkType" className={styles.input} /></td>
                        <td><input type="text" name="NonCDENetworkFunction" className={styles.input} /></td>
                    </tr>
                </tbody>
            </table>
            </div>
            <h3 className={styles.subsectionTitle}>
            4.6	In-Scope Locations/Facilities
          </h3>
          <p className={styles.info}>
            Identify and provide details for all types of physical locations/facilities (for example, retail locations, corporate offices, data centers, call centers and mail rooms) in scope. Add rows, as needed.
          </p>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>

              <tr className={styles.headerRow}>
                <th className={styles.headerCell}>Facility Type<br/>
(Datacenters, corporate office, call center, mail processing facility, etc.)
</th>
                <th className={styles.headerCell}>Total Number of Locations<br/>
(How many locations of this type are in scope)
</th>
                <th className={styles.headerCell}>Location(s) of Facility <br/>
(for example, city, country)
</th>
              </tr>
              </thead>
              <tbody>

                <tr className={styles.evenRow}>
                    <td>
                      <p className={styles.info}>Example 1: Data center</p>
                    </td>
                    <td>
                      <p className={styles.info}>1</p>
                    </td>
                    <td>
                      <p className={styles.info}>Los Angeles, California, United States</p>
                    </td>
                </tr>
                <tr className={styles.evenRow}>
                    <td>
                      <p className={styles.info}>Example 2: retail locations</p>
                    </td>
                    <td>
                      <p className={styles.info}>132</p>
                    </td>
                    <td>
                      <p className={styles.info}>92 locations in the United States and 40 in Canada</p>
                    </td>
                </tr>
                <tr className={styles.evenRow}>
                    <td>
                      <input
                        type="text"
                        name="InScopeFacilityType_Identification"
                        className={styles.input}
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        name="InScopeFacilityCount"
                        className={styles.input}
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        name="FacilityLocation_Identification"
                        className={styles.input}
                      />
                    </td>
                </tr>
              </tbody>
            </table>
            </div>
            <h3 className={styles.subsectionTitle}>
            4.7	In-Scope System Component Types
          </h3>
            <p className={styles.info}>
              Identify all types of system components in scope. Refer to PCI DSS v4.x section 4 Scope of PCI DSS Requirements for examples, that include but are not limited to, of system component types that are in scope for PCI DSS requirements.<br/>
For each item, even if they reside with other system components, list them below with each component with different roles, vendors, or make/model/version on separate rows. Add rows as needed.
            </p>
            <div className={styles.tableContainer}>
            <table className={styles.table}> 
                <thead>
                    <tr className={styles.headerRow}>    
                        <th className={styles.headerCell}>Type of System Component1</th>
                        <th className={styles.headerCell}>Total Number of System Components2</th>
                        <th className={styles.headerCell}>Vendor</th>
                        <th className={styles.headerCell}>Product Name and Version</th>
                        <th className={styles.headerCell}>Role/Function Description</th>
                    </tr>
                    </thead>
                <tbody>
                    <tr className={styles.evenRow}>
                        <td>
                          <input
                            type="text"
                            name="SystemComponentDetailsType"
                            className={styles.input}
                          />
                        </td>    
                        <td>
                          <input
                            type="text"
                            name="SystemComponentCount"
                            className={styles.input}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            name="SystemComponentVendor"
                            className={styles.input}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            name="ProductNameAndVersion"
                            className={styles.input}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            name="RoleFunctionDescription"
                            className={styles.input}
                          />
                        </td>
                    </tr>
                </tbody>
            </table>
            </div>
            <p className={styles.info}>1	For example, application, firewall, server, IDS, Anti-malware software, database, and so on.<br/>
2	How many system components of this type are in scope.</p>

        </form>
      </div>
    </div>
  );
};

export default ReviewedEnv;
