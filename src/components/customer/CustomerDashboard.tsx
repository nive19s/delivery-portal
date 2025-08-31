import { Routes, Route } from "react-router-dom";
import PickupForm from "./PickupForm";
import DeliveryHistory from "./DeliveryHistory";
import CustomerNavigation from "./CustomerNavigation";

const CustomerDashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Routes>
        <Route path="/pickup" element={<PickupForm />} />
        <Route path="/history" element={<DeliveryHistory />} />
        <Route path="*" element={<PickupForm />} />
      </Routes>
      <CustomerNavigation />
    </div>
  );
};

export default CustomerDashboard;