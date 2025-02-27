import React, { useState } from 'react'
import styles from '../ClientManagement.module.css'
import PrimaryButton from '../../../common/ui/PrimaryButton'
import SearchBar from '../../../common/ui/SearchBar'
import AddNewClient from './AddNewClient'
import { useDispatch, useSelector } from 'react-redux'
import useClientManagement from '../useClientManagement'
import { RootState } from '../../../redux/store'
import { setSearchFilter } from '../../../redux/clientManagementSlice'
import EditClient from './EditClient'

const ClientManagementHeader = () => {
    const dispatch = useDispatch();
    const search = useSelector((state: RootState) => state.clientManagement.search);
    const { handleAddNewClientClick } = useClientManagement();

    return (
        <div className={styles.headerContainer}>
            <div className={styles.headerText}>
                Client Management
            </div>

            {/* PrimaryButton */}
            <div className={styles.buttonContainer}>
                <PrimaryButton
                    className={styles.primaryButton}
                    onClick={handleAddNewClientClick} // Open the modal when clicked
                >
                    + Add New Client
                </PrimaryButton>

                {/* SearchBar */}
                <div className={styles.searchBar}>
                    <SearchBar className={styles.searchBar} 
                        value={search}
                        onChange={(e) => dispatch(setSearchFilter(e.target.value))}
                    />
                </div>
            </div>

            {/* AddNewClient modal */}
            <AddNewClient />
            <EditClient /> {/* Add the modal */}
        </div>
    );
}

export default ClientManagementHeader;
