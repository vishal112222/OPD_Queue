import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./features/login/Login";
import ForbiddenErrorPage from "./common/component/ForbiddenErrorPage";
import ProtectedRoute from "./common/component/ProtectedRoute";
import { useSelector } from "react-redux";
import { RootState } from "./redux/store";
import AdminLayout from "./features/hospital/admin/AdminLayout";
import AdminDashboard from "./features/hospital/admin/AdminDashboard";
import DepartmentsPage from "./features/hospital/admin/DepartmentsPage";
import DoctorsPage from "./features/hospital/admin/DoctorsPage";
import ReportsPage from "./features/hospital/admin/ReportsPage";
import DoctorDashboard from "./features/hospital/doctor/DoctorDashboard";
import KioskWizard from "./features/hospital/kiosk/KioskWizard";
import PhoneTriage from "./features/hospital/kiosk/PhoneTriage";
import WaitingRoomDisplay from "./features/hospital/display/WaitingRoomDisplay";

function App() {
  const has403 = useSelector((state: RootState) => state.forbidden.has403);
  const user = useSelector((state: RootState) => state.login.user);

  if (has403) {
    return (
      <BrowserRouter>
        <ForbiddenErrorPage />
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/kiosk" element={<KioskWizard />} />
        <Route path="/phone-triage" element={<PhoneTriage />} />
        <Route path="/display" element={<WaitingRoomDisplay />} />

        <Route element={<ProtectedRoute allowedRoles={["SUPER_ADMIN"]} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="departments" element={<DepartmentsPage />} />
            <Route path="doctors" element={<DoctorsPage />} />
            <Route path="reports" element={<ReportsPage />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["DOCTOR"]} />}>
          <Route path="/doctor" element={<DoctorDashboard />} />
        </Route>

        {user?.role === "SUPER_ADMIN" && <Route path="*" element={<Navigate to="/admin" replace />} />}
        {user?.role === "DOCTOR" && <Route path="*" element={<Navigate to="/doctor" replace />} />}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
