import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Package, Phone, CheckCircle, User, Store, DollarSign, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data for available delivery jobs
const mockDeliveryJobs = [
  {
    id: "DEL001",
    itemName: "Electronics Package",
    itemDescription: "MacBook Pro 16-inch with accessories",
    senderName: "TechStore NYC",
    senderPhone: "(555) 100-1000",
    pickupAddress: "123 Tech Plaza, Manhattan, NY",
    deliveryAddress: "456 Oak Ave, Brooklyn, NY",
    recipientName: "Alice Brown",
    recipientPhone: "(555) 111-2222",
    priority: "normal",
    estimatedTime: "2 hours",
    distance: "8.5 miles",
    payment: "$25.00",
    packageDetails: "Medium box - Handle with care",
    status: "available",
  },
  {
    id: "DEL002",
    itemName: "Medical Supplies",
    itemDescription: "Prescription medications and medical equipment",
    senderName: "HealthCare Pharmacy",
    senderPhone: "(555) 200-2000",
    pickupAddress: "789 Medical Center, Manhattan, NY",
    deliveryAddress: "321 Elm St, Queens, NY",
    recipientName: "John Smith",
    recipientPhone: "(555) 123-4567",
    priority: "high",
    estimatedTime: "1.5 hours",
    distance: "12.3 miles",
    payment: "$30.00",
    packageDetails: "Small cooler - Temperature sensitive",
    status: "available",
  },
  {
    id: "DEL003",
    itemName: "Birthday Cake",
    itemDescription: "Custom decorated birthday cake for 8-year-old",
    senderName: "Sweet Dreams Bakery",
    senderPhone: "(555) 300-3000",
    pickupAddress: "456 Bakery Lane, Brooklyn, NY",
    deliveryAddress: "789 Party Ave, Manhattan, NY",
    recipientName: "Maria Garcia",
    recipientPhone: "(555) 999-8888",
    priority: "urgent",
    estimatedTime: "45 minutes",
    distance: "6.2 miles",
    payment: "$18.50",
    packageDetails: "Large cake box - Keep level",
    status: "available",
  },
];

// Mock data for available pickup jobs
const mockPickupJobs = [
  {
    id: "PU001",
    itemName: "Vintage Furniture",
    itemDescription: "Antique wooden dining table with 6 chairs",
    senderName: "Sarah Johnson",
    senderPhone: "(555) 987-6543",
    pickupAddress: "555 Cedar Rd, Bronx, NY",
    deliveryAddress: "888 Maple Dr, Staten Island, NY",
    recipientName: "Antique Collectors Inc",
    recipientPhone: "(555) 777-6666",
    priority: "normal",
    estimatedTime: "45 minutes",
    distance: "5.2 miles",
    payment: "$35.00",
    packageDetails: "Large furniture - Requires van",
    status: "ready-for-pickup",
  },
  {
    id: "PU002",
    itemName: "Important Documents",
    itemDescription: "Legal contracts and business documents",
    senderName: "Mike Wilson",
    senderPhone: "(555) 456-7890",
    pickupAddress: "222 Broadway, Manhattan, NY",
    deliveryAddress: "111 Park Ave, Brooklyn, NY",
    recipientName: "LegalEagle Law Firm",
    recipientPhone: "(555) 555-4444",
    priority: "urgent",
    estimatedTime: "30 minutes",
    distance: "3.7 miles",
    payment: "$22.00",
    packageDetails: "Secure envelope - Confidential",
    status: "ready-for-pickup",
  },
  {
    id: "PU003",
    itemName: "Art Supplies",
    itemDescription: "Professional painting supplies and canvases",
    senderName: "Creative Studios",
    senderPhone: "(555) 800-9000",
    pickupAddress: "333 Art District, Queens, NY",
    deliveryAddress: "444 Studio Ave, Manhattan, NY",
    recipientName: "Downtown Art Gallery",
    recipientPhone: "(555) 333-2222",
    priority: "normal",
    estimatedTime: "1 hour",
    distance: "7.8 miles",
    payment: "$20.00",
    packageDetails: "Multiple boxes - Fragile items",
    status: "ready-for-pickup",
  },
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

const getStatusColor = (status: string) => {
  switch (status) {
    case "available":
      return "bg-green-500";
    case "ready-for-pickup":
      return "bg-delivery-accent";
    case "assigned":
      return "bg-yellow-500";
    default:
      return "bg-muted";
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "available":
      return "Available";
    case "ready-for-pickup":
      return "Ready for Pickup";
    case "assigned":
      return "Assigned";
    default:
      return "Pending";
  }
};

const PickupForm = () => {
  const { toast } = useToast();

  const handleSelectJob = (id: string, type: 'delivery' | 'pickup') => {
    toast({
      title: "Job Selected!",
      description: `You have selected ${type} job #${id}. You can now start working on it.`,
    });
  };

  const renderJobCard = (job: any, type: 'delivery' | 'pickup') => (
    <Card key={job.id} className="p-4">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-lg">#{job.id}</h3>
          <p className="text-delivery-primary font-medium">{job.itemName}</p>
        </div>
        <div className="flex flex-col gap-1">
          <Badge className={getPriorityColor(job.priority)}>
            {job.priority}
          </Badge>
          <Badge className={getStatusColor(job.status)}>
            {getStatusText(job.status)}
          </Badge>
        </div>
      </div>
      
      <div className="mb-3">
        <p className="text-sm text-muted-foreground">{job.itemDescription}</p>
      </div>
      
      <div className="space-y-2 text-sm mb-4">
        <div className="flex items-start gap-2">
          <Store className="w-4 h-4 text-delivery-primary mt-0.5" />
          <div>
            <p className="font-medium">From: {job.senderName}</p>
            <p className="text-muted-foreground">{job.pickupAddress}</p>
            <p className="text-xs text-muted-foreground">{job.senderPhone}</p>
          </div>
        </div>
        
        <div className="flex items-start gap-2">
          <User className="w-4 h-4 text-delivery-accent mt-0.5" />
          <div>
            <p className="font-medium">To: {job.recipientName}</p>
            <p className="text-muted-foreground">{job.deliveryAddress}</p>
            <p className="text-xs text-muted-foreground">{job.recipientPhone}</p>
          </div>
        </div>
        
        <div className="flex items-start gap-2">
          <Package className="w-4 h-4 text-delivery-primary mt-0.5" />
          <div>
            <p className="font-medium">Package Details:</p>
            <p className="text-muted-foreground">{job.packageDetails}</p>
          </div>
        </div>

        <div className="flex justify-between items-center pt-2 border-t">
          <div className="text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{job.estimatedTime}</span>
            </div>
            <div>Distance: {job.distance}</div>
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="w-4 h-4 text-green-600" />
            <span className="font-bold text-lg text-green-600">{job.payment}</span>
          </div>
        </div>
      </div>
      
      <Button
        onClick={() => handleSelectJob(job.id, type)}
        variant="delivery"
        size="sm"
        className="w-full"
      >
        <CheckCircle className="w-4 h-4 mr-2" />
        Select This Job
      </Button>
    </Card>
  );

  return (
    <div className="p-4 pb-20">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6 text-foreground">
          Available Jobs
        </h1>
        
        <Tabs defaultValue="deliveries" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="deliveries">Deliveries</TabsTrigger>
            <TabsTrigger value="pickups">Pickups</TabsTrigger>
          </TabsList>
          
          <TabsContent value="deliveries" className="space-y-4 mt-4">
            {mockDeliveryJobs.map((delivery) => 
              renderJobCard(delivery, 'delivery')
            )}
          </TabsContent>
          
          <TabsContent value="pickups" className="space-y-4 mt-4">
            {mockPickupJobs.map((pickup) => 
              renderJobCard(pickup, 'pickup')
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PickupForm;