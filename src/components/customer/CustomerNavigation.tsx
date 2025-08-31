import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Plus, History, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const CustomerNavigation = () => {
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
          variant={location.pathname === "/customer/pickup" ? "delivery" : "ghost"}
          size="sm"
          onClick={() => navigate("/customer/pickup")}
          className="flex-1 mx-1"
        >
          <Plus className="w-4 h-4 mr-2" />
          Jobs
        </Button>
        
        <Button
          variant={location.pathname === "/customer/history" ? "delivery" : "ghost"}
          size="sm"
          onClick={() => navigate("/customer/history")}
          className="flex-1 mx-1"
        >
          <History className="w-4 h-4 mr-2" />
          History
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

export default CustomerNavigation;