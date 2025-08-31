import { Routes, Route } from "react-router-dom";
import LoginScreen from "./auth/LoginScreen";
import SignupScreen from "./auth/SignupScreen";

const AuthStack = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/signup" element={<SignupScreen />} />
      <Route path="*" element={<LoginScreen />} />
    </Routes>
  );
};

export default AuthStack;