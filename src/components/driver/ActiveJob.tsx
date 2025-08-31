import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Package, Phone, Navigation, CheckCircle2 } from "lucide-react";

// Mock job data (same as ConfirmJob)
const mockJobData = {
  delivery: {
    "DEL001": {
      id: "DEL001",
      pickupAddress: "123 Main St, Manhattan, NY",
      deliveryAddress: "456 Oak Ave, Brooklyn, NY",
      packageDetails: "Small box - Books",
      recipientName: "Alice Brown",
      recipientPhone: "(555) 111-2222",
      priority: "normal",
      payment: "$15.50",
    },
    "DEL002": {
      id: "DEL002",
      pickupAddress: "789 Pine St, Manhattan, NY",
      deliveryAddress: "321 Elm St, Queens, NY",
      packageDetails: "Medium box - Electronics",
      recipientName: "John Smith",
      recipientPhone: "(555) 123-4567",
      priority: "high",
      payment: "$22.75",
    },
  },
  pickup: {
    "PU001": {
      id: "PU001",
      pickupAddress: "555 Cedar Rd, Bronx, NY",
      deliveryAddress: "888 Maple Dr, Staten Island, NY",
      packageDetails: "Large package - Clothing",
      recipientName: "Sarah Johnson",
      recipientPhone: "(555) 987-6543",
      priority: "normal",
      payment: "$12.00",
    },
    "PU002": {
      id: "PU002",
      pickupAddress: "222 Broadway, Manhattan, NY",
      deliveryAddress: "111 Park Ave, Brooklyn, NY",
      packageDetails: "Small envelope - Documents",
      recipientName: "Mike Wilson",
      recipientPhone: "(555) 456-7890",
      priority: "urgent",
      payment: "$18.25",
    },
  },
};

const statusOptions = [
  { value: "en-route-pickup", label: "En Route to Pickup", color: "bg-yellow-500" },
  { value: "arrived-pickup", label: "Arrived at Pickup", color: "bg-orange-500" },
  { value: "picked-up", label: "Package Picked Up", color: "bg-delivery-accent" },
  { value: "en-route-delivery", label: "En Route to Delivery", color: "bg-delivery-primary" },
  { value: "arrived-delivery", label: "Arrived at Delivery", color: "bg-purple-500" },
  { value: "delivered", label: "Delivered", color: "bg-green-500" },
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "urgent":
      return "bg-red-500";
    case "high":
      return "bg-orange-500";
    case "normal":
      return "bg-blue-500";
    default:
      return "bg-muted";
  }
};

const ActiveJob = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentStatus, setCurrentStatus] = useState("en-route-pickup");

  const jobType = type as 'delivery' | 'pickup';
  const job = mockJobData[jobType]?.[id as string];

  if (!job) {
    return (
      <div className="p-4 text-center">
        <p>Job not found</p>
        <Button onClick={() => navigate("/driver/manifest")} className="mt-4">
          Back to Jobs
        </Button>
      </div>
    );
  }

  const handleStatusUpdate = (newStatus: string) => {
    setCurrentStatus(newStatus);
    const statusOption = statusOptions.find(s => s.value === newStatus);
    toast({
      title: "Status Updated",
      description: `Job status updated to: ${statusOption?.label}`,
    });

    if (newStatus === "delivered") {
      setTimeout(() => {
        toast({
          title: "Job Completed!",
          description: `You have successfully completed this ${jobType} job. Payment of ${job.payment} has been credited.`,
        });
        navigate("/driver/manifest");
      }, 1500);
    }
  };

  const handleNavigation = (address: string) => {
    // In real app, this would open maps app
    toast({
      title: "Opening Navigation",
      description: `Navigating to: ${address}`,
    });
  };

  const currentStatusOption = statusOptions.find(s => s.value === currentStatus);
  const availableNextStatuses = statusOptions.filter(s => {
    const currentIndex = statusOptions.findIndex(option => option.value === currentStatus);
    const targetIndex = statusOptions.findIndex(option => option.value === s.value);
    return targetIndex === currentIndex + 1;
  });

  return (
    <div className="p-4 pb-20">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6 text-foreground">
          Active {jobType === 'delivery' ? 'Delivery' : 'Pickup'}
        </h1>
        
        <Card className="p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-semibold text-xl">#{job.id}</h3>
            <div className="flex gap-2">
              <Badge className={getPriorityColor(job.priority)}>
                {job.priority}
              </Badge>
              <Badge className={currentStatusOption?.color}>
                {currentStatusOption?.label}
              </Badge>
            </div>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-delivery-primary mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-base">Pickup Location:</p>
                <p className="text-muted-foreground mb-2">{job.pickupAddress}</p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleNavigation(job.pickupAddress)}
                  className="text-xs"
                >
                  <Navigation className="w-3 h-3 mr-1" />
                  Navigate
                </Button>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-delivery-accent mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-base">Delivery Location:</p>
                <p className="text-muted-foreground mb-2">{job.deliveryAddress}</p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleNavigation(job.deliveryAddress)}
                  className="text-xs"
                >
                  <Navigation className="w-3 h-3 mr-1" />
                  Navigate
                </Button>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Package className="w-5 h-5 text-delivery-primary mt-0.5" />
              <div>
                <p className="font-medium text-base">Package:</p>
                <p className="text-muted-foreground">{job.packageDetails}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium text-base">Contact:</p>
                <p className="text-muted-foreground">{job.recipientName}</p>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs mt-1"
                  onClick={() => toast({ title: "Calling", description: `Calling ${job.recipientPhone}` })}
                >
                  Call {job.recipientPhone}
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 mb-6">
          <h3 className="font-semibold text-lg mb-4">Update Status</h3>
          
          <div className="mb-4">
            <p className="text-sm text-muted-foreground mb-2">Current Status:</p>
            <Badge className={currentStatusOption?.color}>
              {currentStatusOption?.label}
            </Badge>
          </div>

          {availableNextStatuses.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground mb-2">Next Step:</p>
              {availableNextStatuses.map((status) => (
                <Button
                  key={status.value}
                  onClick={() => handleStatusUpdate(status.value)}
                  variant="delivery"
                  size="sm"
                  className="w-full justify-start"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  {status.label}
                </Button>
              ))}
            </div>
          )}
        </Card>

        <div className="text-center">
          <div className="text-lg font-semibold text-delivery-primary">
            Payment: {job.payment}
          </div>
          <p className="text-sm text-muted-foreground">
            Will be credited upon completion
          </p>
        </div>
      </div>
    </div>
  );
};

export default ActiveJob;