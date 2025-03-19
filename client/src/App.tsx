import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./features/signUp/SignUp";
import Login from "./features/login/Login";
import Landing from "./features/landingPage/LandingPage";
import Verifyotp from "./features/signUp/components/ConfirmPhone";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/Signup" element={<Signup />} />
          <Route path="/verify-otp" element={<Verifyotp />} />
          <Route path="/landing/*" element={<Landing />} /> 
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
