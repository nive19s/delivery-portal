import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Package, Clock } from "lucide-react";

// Mock data for delivery history
const mockDeliveries = [
  {
    id: "DEL001",
    pickupAddress: "123 Main St, New York, NY",
    deliveryAddress: "456 Oak Ave, Brooklyn, NY",
    status: "delivered",
    packageDetails: "Small package - Documents",
    createdAt: "2024-08-29",
    estimatedDelivery: "2024-08-30",
  },
  {
    id: "DEL002",
    pickupAddress: "789 Pine St, Manhattan, NY",
    deliveryAddress: "321 Elm St, Queens, NY",
    status: "out-for-delivery",
    packageDetails: "Medium box - Electronics",
    createdAt: "2024-08-30",
    estimatedDelivery: "2024-08-30",
  },
  {
    id: "DEL003",
    pickupAddress: "555 Cedar Rd, Bronx, NY",
    deliveryAddress: "888 Maple Dr, Staten Island, NY",
    status: "picked-up",
    packageDetails: "Large package - Clothing",
    createdAt: "2024-08-30",
    estimatedDelivery: "2024-08-31",
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "delivered":
      return "bg-green-500";
    case "out-for-delivery":
      return "bg-delivery-primary";
    case "picked-up":
      return "bg-delivery-accent";
    default:
      return "bg-muted";
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "delivered":
      return "Delivered";
    case "out-for-delivery":
      return "Out for Delivery";
    case "picked-up":
      return "Picked Up";
    default:
      return "Pending";
  }
};

const DeliveryHistory = () => {
  return (
    <div className="p-4 pb-20">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6 text-foreground">
          Delivery History
        </h1>
        
        <div className="space-y-4">
          {mockDeliveries.map((delivery) => (
            <Card key={delivery.id} className="p-4">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-lg">#{delivery.id}</h3>
                <Badge className={getStatusColor(delivery.status)}>
                  {getStatusText(delivery.status)}
                </Badge>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-delivery-primary mt-0.5" />
                  <div>
                    <p className="font-medium">From:</p>
                    <p className="text-muted-foreground">{delivery.pickupAddress}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-delivery-accent mt-0.5" />
                  <div>
                    <p className="font-medium">To:</p>
                    <p className="text-muted-foreground">{delivery.deliveryAddress}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <Package className="w-4 h-4 text-delivery-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Package:</p>
                    <p className="text-muted-foreground">{delivery.packageDetails}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    Estimated delivery: {delivery.estimatedDelivery}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeliveryHistory;