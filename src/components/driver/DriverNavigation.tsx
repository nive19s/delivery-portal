import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Truck, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const DriverNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4">
      <div className="max-w-md mx-auto flex justify-around">
        <Button
          variant={location.pathname.includes("/manifest") ? "delivery" : "ghost"}
          size="sm"
          onClick={() => navigate("/driver/manifest")}
          className="flex-1 mx-1"
        >
          <Truck className="w-4 h-4 mr-2" />
          My Deliveries
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className="flex-1 mx-1"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
};

export default DriverNavigation;