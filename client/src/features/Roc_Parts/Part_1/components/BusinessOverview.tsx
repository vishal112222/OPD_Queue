
import React from "react";
import styles from "../styles/ContactInfo.module.css";

const BusinessOverview: React.FC = () => {
    return (
        <div className={styles.container}>
            <div className={styles.section}>
            <form onSubmit={()=>{}} className={styles.form}>
            <h3 className={styles.subsectionTitle}>1. Business Overview</h3>
            <h3 className={styles.subsectionTitle}>
                2.1	Description of the Entity’s Payment Card Business
            </h3>
            <p className={styles.note}>Provide an overview of the entity’s payment card business, including:</p>
            <div className={styles.fieldGroup}>

            <div className={styles.inputGroup}>
             <label className={styles.label}>Describe the nature of the entity’s business (what kind of work they do, etc.). <p className={styles.note}><b>Note: </b> This is not intended to be a cut-and-paste from the entity’s website but should be a tailored description that shows the assessor understands the business of the entity being assessed.
                </p></label>
             <input
                type="text"
                name="BusinessNature_Desc"
                className={styles.input}
              />
            </div>
            <div className={styles.inputGroup}>
             <label className={styles.label}>Describe the entity’s business, services, or functions that store, process, or transmit account data</label>
             <input
                type="text"
                name="AccountDataHandling_Desc"
                className={styles.input}
              />
            </div>
            
            <div className={styles.inputGroup}>
             <label className={styles.label}>Describe any services or functions that the entity performs that could impact the security of account data.
(For example, merchant web site payment redirects or if the entity provides managed services)
</label>
             <input
                type="text"
                name="SecurityImpactingServices"
                className={styles.input}
              />
            </div>
            <div className={styles.inputGroup}>
             <label className={styles.label}>Identify the payment channels the entity utilizes.
</label>
        <div className={styles.checkboxContainer}>
             <input
                type="checkbox"
                name="Card_Present_Yes"
                className={styles.input}
                /> <span className={styles.checkboxLabel}>
               Card-Present
              </span>
             <input
                type="checkbox"
                name="Mail_Tele_Order_Yes"
                className={styles.input}
                /> <span className={styles.checkboxLabel}>
               Mail Order/Telephone Order (MOTO)
              </span>
             <input
                type="checkbox"
                name="E-com_Yes"
                className={styles.input}
                /> <span className={styles.checkboxLabel}>
               E-Commerce
              </span>
            </div>
                
            
            </div>
             <div className={styles.inputGroup}>
             <label className={styles.label}>Other details, if applicable:
</label>
             <input
                type="text"
                name="Other_Details"
                className={styles.input}
              />
            </div>
            </div>
            </form>
            </div>
            </div>
    );
};

export default BusinessOverview;