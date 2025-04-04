import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../redux/store";
import {
  nextStep,
  submitProject,
  updateProjectAsync,
} from "../../../redux/createNewProjectSlice";
import useAxios from "../../../api/useAxios";


export const useCreateNewProject = () => {
  const dispatch = useAppDispatch();
  const axiosInstance = useAxios();
  const navigate = useNavigate();
  
  const { activeStep, Project, isLoading, error } = useAppSelector(
    (state) => state.createNewProject
  );

 
  // Function to create a new project (Only when activeStep === 0)
  const handleCreateProject = async () => { 

    if ( !Project.projectName || !Project.description) {  // Example validation
      alert("Project data is incomplete!");
      return;
    }
    const resultAction = await dispatch(submitProject({ Project, axiosInstance }));
    if (submitProject.fulfilled.match(resultAction)) {
      dispatch(nextStep());
    }
  };

  // Function to update an existing project (Used for activeStep > 0)
  const handleUpdateProject = async () => {

    // if (!Project._id) return;
    await dispatch(
      updateProjectAsync({
        updatedProjectData: Project,
        axiosInstance,
      })
    );
    dispatch(nextStep());
  };

  // Function to handle final submission
  const handleSubmit = async () => {
    // if (!Project._id) return;
    const resultAction = await dispatch(
      updateProjectAsync({
        updatedProjectData: Project,
        axiosInstance,
      })
    );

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
  };
};
