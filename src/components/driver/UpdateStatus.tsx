import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Package, ArrowLeft } from "lucide-react";

// Mock data - in real app this would be fetched by ID
const mockDelivery = {
  id: "DEL002",
  pickupAddress: "789 Pine St, Manhattan, NY",
  deliveryAddress: "321 Elm St, Queens, NY",
  status: "picked-up",
  packageDetails: "Medium box - Electronics",
  recipientName: "John Smith",
  recipientPhone: "(555) 123-4567",
  priority: "high",
};

const statusOptions = [
  { value: "assigned", label: "Assigned", color: "bg-yellow-500" },
  { value: "picked-up", label: "Picked Up", color: "bg-delivery-accent" },
  { value: "out-for-delivery", label: "Out for Delivery", color: "bg-delivery-primary" },
  { value: "delivered", label: "Delivered", color: "bg-green-500" },
];

const UpdateStatus = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedStatus, setSelectedStatus] = useState(mockDelivery.status);

  const handleStatusUpdate = () => {
    // Mock API call
    toast({
      title: "Status Updated",
      description: `Delivery #${id} status updated to ${statusOptions.find(s => s.value === selectedStatus)?.label}`,
    });
    navigate("/driver/manifest");
  };

  const currentStatusOption = statusOptions.find(s => s.value === selectedStatus);

  return (
    <div className="p-4 pb-20">
      <div className="max-w-md mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/driver/manifest")}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-2xl font-bold text-foreground">
            Update Status - #{id}
          </h1>
        </div>
        
        <Card className="p-6 mb-6">
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-delivery-primary mt-0.5" />
              <div>
                <p className="font-medium">Pickup:</p>
                <p className="text-muted-foreground">{mockDelivery.pickupAddress}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-delivery-accent mt-0.5" />
              <div>
                <p className="font-medium">Delivery:</p>
                <p className="text-muted-foreground">{mockDelivery.deliveryAddress}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-2">
              <Package className="w-4 h-4 text-delivery-primary mt-0.5" />
              <div>
                <p className="font-medium">Package:</p>
                <p className="text-muted-foreground">{mockDelivery.packageDetails}</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">Current Status</h3>
          <div className="mb-6">
            <Badge className={currentStatusOption?.color}>
              {currentStatusOption?.label}
            </Badge>
          </div>

          <h3 className="font-semibold mb-4">Update to:</h3>
          <div className="space-y-2 mb-6">
            {statusOptions.map((option) => (
              <Button
                key={option.value}
                variant={selectedStatus === option.value ? "delivery" : "outline"}
                size="sm"
                onClick={() => setSelectedStatus(option.value)}
                className="w-full justify-start"
              >
                <div className={`w-3 h-3 rounded-full ${option.color} mr-2`} />
                {option.label}
              </Button>
            ))}
          </div>

          <Button
            onClick={handleStatusUpdate}
            variant="delivery"
            className="w-full"
            disabled={selectedStatus === mockDelivery.status}
          >
            Update Status
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default UpdateStatus;