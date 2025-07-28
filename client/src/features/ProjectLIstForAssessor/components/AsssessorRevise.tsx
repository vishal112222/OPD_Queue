import axios from "axios"
import { useEffect } from "react"
import useAssessor from "../useAssessor"

const AsssessorRevise = () => {
const { project ,loginUser,assessmentId} = useAssessor();
    useEffect(() => {
        const response = axios.get(`http://localhost:8000/api/RocAssetControl/asssessorrevise/${project.id}/${assessmentId}/${loginUser.email}`, { withCredentials: true }) ;
        console.log(response);
    },[])
  return (
    <div>AsssessorRevise</div>
  )
}

export default AsssessorRevise