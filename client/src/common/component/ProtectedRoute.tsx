import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import ForbiddenErrorPage from "./ForbiddenErrorPage";

interface Props {
  allowedRoles: string[];
}

const ProtectedRoute = ({ allowedRoles }: Props) => {
  const user = useSelector((state: RootState) => state.login.user);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <ForbiddenErrorPage />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
