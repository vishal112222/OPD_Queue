import { useState } from 'react';
import {
    Dialog,
    DialogContent,
    TextField,
    Typography,
    IconButton,
} from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import CloseIcon from "@mui/icons-material/Close";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import styles from './AddNewUser.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import useUserManagement from '../useUserManagement';
import { addUser } from '../../../redux/userManagementSlice';
import { closeAddNewUserModal } from '../../../redux/AddNewUserSlice';
import useAxios from '../../../api/useAxios';

const AddNewUser = () => {
    const dispatch = useDispatch();
    const axiosInstance = useAxios();
    const open = useSelector((state: RootState) => state.usermodal.isAddUserModalOpen);
    const { handleAddNewUserClose } = useUserManagement();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [roles, setRole] = useState<string[]>([]);
    const [status, setStatus] = useState('');
    // const [description, setDescription] = useState('');

    const handleCreateUser = async () => {
        if (!name || !email || roles.length === 0 || !status) {
            alert('Please fill in all required fields.');
            return;
        }

        const userData = {
            // id: Date.now(), // Generate a unique ID for the new user
            username:email,
            email,
            password: 'Test@123',
            roles,
            name,
            status,
            countryCode: 91,
            mobileNumber: 7894561230,
        };

        // dispatch(addUser(userData));

        try {
            console.log("Before the request");
            console.log("User data:", userData);
            const response = await axiosInstance.post('/api/users/createuser', userData, {
                withCredentials: true,
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            console.log("After the request", response.data);

            if (response.status === 200 || response.status === 200) {
                alert("User created successfully!");
                dispatch(addUser(response.data));
                dispatch(closeAddNewUserModal());

                handleAddNewUserClose();

                // Reset form fields
                setName('');
                setEmail('');
                setRole([]);
                setStatus('');
                // setDescription('');
            };


        } catch (error) {
            console.log(error);
        }

        dispatch(closeAddNewUserModal());

        handleAddNewUserClose();

        // Reset form fields
        setName('');
        setEmail('');
        setRole([]);
        setStatus('');
        // setDescription('');
    };

    return (
        <div className={styles.mainContainer}>
            <Dialog
                open={open}
                fullWidth
                maxWidth="md"
                sx={{ "& .MuiDialog-paper": { borderRadius: "20px" } }}
            >
                <IconButton
                    aria-label="close"
                    onClick={() => dispatch(closeAddNewUserModal())}
                    sx={{ position: "absolute", right: 8, top: 8 }}
                >
                    <CloseIcon />
                </IconButton>
                <DialogContent dividers sx={{ padding: 5 }}>
                    <Typography variant="subtitle1" gutterBottom>
                        1. Name <span style={{ color: "red" }}>*</span>
                    </Typography>
                    <TextField
                        fullWidth
                        placeholder="Write Name Here..."
                        margin="dense"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        sx={{ borderRadius: "8px" }}
                    />

                    <Typography sx={{ marginTop: 2, mb: 2 }}>
                        2. User Email <span style={{ color: "red" }}>*</span>
                    </Typography>
                    <TextField
                        fullWidth
                        placeholder="Write Email Here..."
                        margin="dense"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        sx={{ borderRadius: "8px" }}
                    />

                    <Typography sx={{ marginTop: 2, mb: 2 }}>
                        3. Select categories from each <span style={{ color: "red" }}>*</span>
                    </Typography>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "20px" }}>
                        <SelectDropdown
                        isMultiple={true}
                            options={["Admin", "User", "Manager"]}
                            title="Role"
                            value={roles}
                            onChange={(e) => {setRole(e.target.value); console.log("This is the value selected: ", e.target.value)}}
                            sx={{ borderRadius: "8px" }}
                        />
                        <SelectDropdown
                        isMultiple={false}
                            options={["Active", "Inactive"]}
                            title="Status"
                            value={status}
                            onChange={(e) => {setStatus(e.target.value) ; console.log("This is the value selected: ", e.target.value)}}
                            sx={{ borderRadius: "8px" }}
                        />
                    </div>

                    {/* <Typography variant="subtitle1" gutterBottom sx={{ marginTop: 2 }}>
                        4. More about User?
                    </Typography>
                    <TextField
                        fullWidth
                        placeholder="Write Description Here..."
                        multiline
                        rows={3}
                        margin="dense"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        sx={{ borderRadius: "8px", mb: 2 }}
                    /> */}
                    <PrimaryButton className={styles.modalCreateUserbutton} onClick={handleCreateUser}>
                        Create
                    </PrimaryButton>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default AddNewUser;
