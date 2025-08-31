import { Routes, Route } from "react-router-dom";
import DeliveryManifest from "./DeliveryManifest";
import ConfirmJob from "./ConfirmJob";
import ActiveJob from "./ActiveJob";
import DriverNavigation from "./DriverNavigation";

const DriverDashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Routes>
        <Route path="/manifest" element={<DeliveryManifest />} />
        <Route path="/confirm/:type/:id" element={<ConfirmJob />} />
        <Route path="/active/:type/:id" element={<ActiveJob />} />
        <Route path="*" element={<DeliveryManifest />} />
      </Routes>
      <DriverNavigation />
    </div>
  );
};

export default DriverDashboard;