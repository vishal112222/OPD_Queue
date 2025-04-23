import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../redux/store";
import {
  nextStep,
  submitProject,
  updateProjectAsync,
} from "../../../redux/createNewProjectSlice";
import useAxios from "../../../api/useAxios";
import { addUsers } from "../../../api/user";


export const useCreateNewProject = () => {
  const dispatch = useAppDispatch();
  const axiosInstance = useAxios();
  const navigate = useNavigate();
  
  const { activeStep, Project, isLoading, error, ProjectId, formType} = useAppSelector(
    (state) => state.createNewProject
  );

 
  // Function to create a new project (Only when activeStep === 0)
  const handleCreateProject = async () => { 

    if ( !Project.projectName || !Project.description) {  
      alert("Project data is incomplete!");
      return;
    }
     if(!ProjectId){
       const resultAction = await dispatch(submitProject({ Project, axiosInstance }));
       if (submitProject.fulfilled.match(resultAction)) {
         dispatch(nextStep());
       }
     }else{
      console.log("This is the Projectdata", Project);
      handleUpdateProject();
     }
  };


  const handleUpdateProject = async () => {

    await dispatch(
      updateProjectAsync({
        updatedProjectData: Project,
        axiosInstance,
      })
    );
    dispatch(nextStep());
  };

  const handleSubmit = async () => {
    const resultAction = await dispatch(
      updateProjectAsync({
        updatedProjectData: {...Project, status:"In-Progress"},
        axiosInstance,
      })
    );
    if (Project.auditEntity && Project.auditEntity.pocEmail && Project.auditEntity.pocName && Project.auditEntity.pocPhoneNumber) {
      const createPocUserdata = {
        email: Project.auditEntity.pocEmail,
        username: Project.auditEntity.pocEmail,
        name: Project.auditEntity.pocName,
        countryCode: 91,
        mobileNumber:Number(Project.auditEntity.pocPhoneNumber),
        password: "Test@123",
        roles: ["AEPoC"],
        __v: 0
      }
      await addUsers(axiosInstance, createPocUserdata);
    } else {
      console.error('Invalid project data');
    }
    console.log("This is the resultAction", Project);
    if (updateProjectAsync.fulfilled.match(resultAction)) {
      navigate("/landing/project-management");
    }
  };

  return {
    activeStep,
    Project,
    isLoading,
    error,
    dispatch,
    handleCreateProject,
    handleUpdateProject,
    handleSubmit,
    formType,
  };
};
