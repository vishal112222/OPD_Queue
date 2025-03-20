import { configureStore } from "@reduxjs/toolkit";
import signupReducer from "./signupSlice";
import loginReducer from "./loginSlice";
import lpSideMenuReducer from "./lpSideMenuSlice";
import lpMainAreaReducer from "./lpMainAreaSlice";
import confirmPhoneReducer from "./confirmPhoneSlice";
import userManagementReducer from "./userManagementSlice";
import modalReducer from "./DeleteUserModalSlice";
import newUserModalReducer from "./AddNewUserSlice";
import editUserReducer from "./EditUserSlice";
import clientManagementReducer from "./clientManagementSlice";
import editClientReducer from "./EditClientSlice";
import newClientModalReducer from "./AddNewClientSlice";
import clientDeleteModalReducer from "./DeleteClientModalSlice";
import QstnrQuestionReducer from "./qstnrQuestion";
import createQstnrFilterReducer from "./qstnrCreateFilterSlice";
import qstnrReducer from "./qstnrSlice";
import qstnrFilterReducer from "./qstnrFilterSlice";
import defineQstnrReducer from "./defineQstnrSlice";
import logoutReducer from "./LogoutSlice";
import salesScopingReducer from "./salesScopingSlice";
import projectViewReducer from "./projectViewSlice";
import phaseReducer from "./phaseSlice";
<<<<<<< Updated upstream
import scopingReducer from "./scopingSlice";
import viewReducer from "./viewSlice";
import plReducer from "./plSlice";
import deviceIdentificationReducer from "./deviceIdentificationSlice";
import createDeviceReducer from "./createDeviceSlice";
=======
import salesScopingReducer from "./salesScopingSlice";
import logoutReducer from "./LogoutSlice";
import projectmodalReducer from "./DeleteProjectModalSlice";
import projectManagementReducer from "./projectManagementSlice";
import editProjectReducer from "./EditProjectSlice";
import newProjectModalReducer from "./AddNewProjectSlice";
import scopingReducer from "./scopingSlice";
>>>>>>> Stashed changes
import assessmentReducer from "./assessmentSlice"
import deviceIdentificationReducer from "./deviceIdentificationSlice"
import createDeviceReducer from "./createDeviceSlice"
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";

const store = configureStore({
  reducer: {
    signup: signupReducer,
    login: loginReducer,
    confirmPhone: confirmPhoneReducer,
    confirmation: confirmPhoneReducer,
    lpSideMenu: lpSideMenuReducer,
    lpMainArea: lpMainAreaReducer,
    userManagement: userManagementReducer,
    userDeleteModal: modalReducer,
    clientDeleteModal: clientDeleteModalReducer,
    usermodal: newUserModalReducer,
    editUser: editUserReducer,
    clientManagement: clientManagementReducer,
    clientmodal: newClientModalReducer,
    editClient: editClientReducer,
    QstnrCreateFilters: createQstnrFilterReducer,
    qstnr: qstnrReducer,
    filters: qstnrFilterReducer,
    defineQstnr: defineQstnrReducer,
    qstnrQuestion: QstnrQuestionReducer,
    logout: logoutReducer,
    salesScoping: salesScopingReducer,
    assessment: assessmentReducer,
    projectView: projectViewReducer,
    phase: phaseReducer,
<<<<<<< Updated upstream
    scoping: scopingReducer,
    view: viewReducer,
    pl: plReducer,
    deviceIdentification: deviceIdentificationReducer,
    device: createDeviceReducer,
=======
    salesScoping: salesScopingReducer,
    logout: logoutReducer,
    projectDeleteModal: projectmodalReducer,
    projectManagement: projectManagementReducer,
    editProject: editProjectReducer,
    addProjectmodal: newProjectModalReducer,
    scoping: scopingReducer,
    assessment: assessmentReducer,
    deviceIdentification :deviceIdentificationReducer,
    device:createDeviceReducer
    
>>>>>>> Stashed changes
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export default store;
