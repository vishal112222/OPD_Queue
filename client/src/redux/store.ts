import { combineReducers, configureStore } from "@reduxjs/toolkit";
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
import qstnrFilterReducer from "./qstnrFilterSlice";
import defineQstnrReducer from "./defineQstnrSlice";
import projectViewReducer from "./projectViewSlice";
import phaseReducer from "./phaseSlice";
import scopingReducer from "./scopingSlice";
import scopeDocumentReducer from './scopeDocumentSlice';
import viewReducer from "./viewSlice";
import plReducer from "./plSlice";
import deviceIdentificationReducer from "./deviceIdentificationSlice";
import createDeviceReducer from "./createDeviceSlice";
import salesScopingReducer from "./salesScopingSlice";
import projectmodalReducer from "./DeleteProjectModalSlice";
import projectManagementReducer from "./projectManagementSlice";
import editProjectReducer from "./EditProjectSlice";
import newProjectModalReducer from "./AddNewProjectSlice";
import assessmentReducer from "./assessmentSlice";
import createNewProjectReducer from "./createNewProjectSlice";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";


const persistConfig = {
  key: "root",
  storage,
  whitelist: ["login"],
};


const rootReducer = combineReducers({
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
  filters: qstnrFilterReducer,
  defineQstnr: defineQstnrReducer,
  qstnrQuestion: QstnrQuestionReducer,
  salesScoping: salesScopingReducer,
  assessment: assessmentReducer,
  projectView: projectViewReducer,
  phase: phaseReducer,
  scoping: scopingReducer,
  scopeDocument: scopeDocumentReducer,
  view: viewReducer,
  pl: plReducer,
  deviceIdentification: deviceIdentificationReducer,
  device: createDeviceReducer,
  projectDeleteModal: projectmodalReducer,
  projectManagement: projectManagementReducer,
  editProject: editProjectReducer,
  addProjectmodal: newProjectModalReducer,
  createNewProject: createNewProjectReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);


const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, 
    }),
});

export const persistor = persistStore(store);


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export default store;
