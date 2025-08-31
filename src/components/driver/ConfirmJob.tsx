import { useParams, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Package, Phone, ArrowLeft, CheckCircle, Clock, MapIcon } from "lucide-react";

// Mock data - in real app this would be fetched by ID and type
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
      estimatedTime: "2 hours",
      distance: "8.5 miles",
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
      estimatedTime: "1.5 hours",
      distance: "12.3 miles",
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
      estimatedTime: "45 minutes",
      distance: "5.2 miles",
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
      estimatedTime: "30 minutes",
      distance: "3.7 miles",
      payment: "$18.25",
    },
  },
};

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

const ConfirmJob = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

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

  const handleConfirmJob = () => {
    toast({
      title: "Job Accepted!",
      description: `You have accepted ${jobType} job #${id}. You can now start working on it.`,
    });
    navigate(`/driver/active/${jobType}/${id}`);
  };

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
            Confirm {jobType === 'delivery' ? 'Delivery' : 'Pickup'}
          </h1>
        </div>
        
        <Card className="p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-semibold text-xl">#{job.id}</h3>
            <Badge className={getPriorityColor(job.priority)}>
              {job.priority} priority
            </Badge>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-delivery-primary mt-0.5" />
              <div>
                <p className="font-medium text-base">Pickup Location:</p>
                <p className="text-muted-foreground">{job.pickupAddress}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-delivery-accent mt-0.5" />
              <div>
                <p className="font-medium text-base">Delivery Location:</p>
                <p className="text-muted-foreground">{job.deliveryAddress}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Package className="w-5 h-5 text-delivery-primary mt-0.5" />
              <div>
                <p className="font-medium text-base">Package Details:</p>
                <p className="text-muted-foreground">{job.packageDetails}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium text-base">Recipient:</p>
                <p className="text-muted-foreground">{job.recipientName} - {job.recipientPhone}</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 mb-6">
          <h3 className="font-semibold text-lg mb-4">Job Details</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="font-medium">Estimated Time</p>
                <p className="text-delivery-primary">{job.estimatedTime}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <MapIcon className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="font-medium">Distance</p>
                <p className="text-delivery-primary">{job.distance}</p>
              </div>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t">
            <div className="flex justify-between items-center">
              <span className="font-medium text-lg">Payment:</span>
              <span className="text-2xl font-bold text-delivery-primary">{job.payment}</span>
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <Button
            onClick={handleConfirmJob}
            variant="delivery"
            size="lg"
            className="w-full"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Accept This Job
          </Button>
          
          <Button
            onClick={() => navigate("/driver/manifest")}
            variant="outline"
            size="lg"
            className="w-full"
          >
            Back to Job List
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmJob;