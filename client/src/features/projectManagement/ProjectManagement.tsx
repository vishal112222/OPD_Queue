import React from 'react'
import PrimaryButton from '../../common/ui/PrimaryButton'
import SearchBar from '../../common/ui/SearchBar'
import EnhancedTable from '../../common/ui/EnhancedTable'
import { Edit, PlayArrow, Download, Delete } from '@mui/icons-material';
import SelectDropdown from '../../common/ui/SelectDropdown'
import styles from './ProjectManagement.module.css'

const ProjectManagement = () => {
    const columns = [
        {
            key: 'name',
            header: 'Name',
            render: (value:any, row:any) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {row.icon} {/* This would be your cart/energy/bank icon */}
                    {value}
                </div>
            ),
        },
        {
            key: 'email',
            header: 'Email',
        },
        {
            key: 'status',
            header: 'Status',
            render: (value:any) => (
                <span style={{ color: value === 'active' ? 'green' : 'red' }}>
                    {value}
                </span>
            ),
        },
        {
            key: 'actions',
            header: 'Actions',
            icons: [
                {
                    icon: <Edit sx={{ fontSize: 20, color: '#6b7280' }} />,
                    onClick: () => console.log('Edit clicked'),
                    tooltip: 'Edit',
                },
                {
                    icon: <PlayArrow sx={{ fontSize: 20, color: '#6b7280' }} />,
                    onClick: () => console.log('Play clicked'),
                    tooltip: 'Run',
                },
                {
                    icon: <Download sx={{ fontSize: 20, color: '#6b7280' }} />,
                    onClick: () => console.log('Download clicked'),
                    tooltip: 'Download',
                },
                {
                    icon: <Delete sx={{ fontSize: 20, color: '#6b7280' }} />,
                    onClick: () => console.log('Delete clicked'),
                    tooltip: 'Delete',
                },
            ],
        },
    ];
    const data = [
        { id: 1, name: 'John Doe', email: 'john@example.com', status: 'active' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'inactive' }
    ];

    const [selectedRows, setSelectedRows] = React.useState<string[]>([]);

    return (
        <div className={styles.mainContainer}>

            <div className={styles.headerContainer}>
                <div className={styles.headerText}>
                    User Management
                </div>

                {/* PrimaryButton */}
                <div className={styles.buttonContainer}>
                    <PrimaryButton className={styles.primaryButton} children="+ Add New User" onClick={() => { }}
                    />
                    {/* SearchBar */}
                    <div className={styles.searchBar}>
                        <SearchBar className={styles.searchBar} value='' onChange={() => { }}
                        />
                    </div>
                </div>
            </div>

            <div className={styles.bodyContainer}>
                <div className={styles.dropdownContainer}>

                    <SelectDropdown
                        className={styles.selectDropdown}
                        value=''
                        onChange={() => { }}
                        options={['Option 1', 'Option 2', 'Option 3']}
                        title='Filter by:'
                        isMultiple={true}
                    />

                    <SelectDropdown
                        className='selectDropdown'
                        value=''
                        onChange={() => { }}
                        options={['Option 1', 'Option 2', 'Option 3']}
                        title='Filter by:'
                        isMultiple={true}
                    />

                    <SelectDropdown
                        className='selectDropdown'
                        value=''
                        onChange={() => { }}
                        options={['Option 1', 'Option 2', 'Option 3']}
                        title='Filter by:'
                        isMultiple={true}
                    />

                    < SelectDropdown
                        className='selectDropdown'
                        value=''
                        onChange={() => { }}
                        options={['Option 1', 'Option 2', 'Option 3']}
                        title='Filter by:'
                        isMultiple={false}
                    />
                </div>


                {/* <EnhancedTable/> */}
                <div className={styles.tableContainer}>
                    <EnhancedTable
                        columns={columns}
                        data={data}
                        showCheckbox={true}
                        selectedRows={selectedRows}
                        onRowSelect={setSelectedRows}
                        idField="id"
                    />
                </div>
            </div>
        </div >
    )
}

export default ProjectManagement
