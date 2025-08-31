import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import AuthStack from "@/components/AuthStack";
import CustomerDashboard from "@/components/customer/CustomerDashboard";
import DriverDashboard from "@/components/driver/DriverDashboard";

const Index = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <AuthStack />;
  }

  if (user?.role === "customer") {
    return <Navigate to="/customer/pickup" replace />;
  }

  if (user?.role === "driver") {
    return <Navigate to="/driver/manifest" replace />;
  }

  return <Navigate to="/login" replace />;
};

export default Index;
