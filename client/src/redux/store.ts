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
const store = configureStore({
  reducer: {
    signup: signupReducer, 
    login: loginReducer,
    confirmPhone: confirmPhoneReducer,
    confirmation: confirmPhoneReducer,
    lpSideMenu: lpSideMenuReducer,
    lpMainArea: lpMainAreaReducer,
    userManagement: userManagementReducer,
    modal: modalReducer,
    clientDeleteModal: clientDeleteModalReducer,
    usermodal: newUserModalReducer,
    editUser: editUserReducer,
    clientManagement: clientManagementReducer,
    clientmodal: newClientModalReducer,
    editClient: editClientReducer,
    QstnrCreateFilters : createQstnrFilterReducer,
    qstnr : qstnrReducer,
    filters: qstnrFilterReducer,
    defineQstnr: defineQstnrReducer,
    qstnrQuestion: QstnrQuestionReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
