import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { SUB_DISTRICTS, HEALTH_FACILITIES } from "@/data/realData";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/services/api";

const categories = [
  "Medicine Shortage",
  "Facility Closed",
  "Staff Behavior",
  "Cleanliness",
  "Long Wait Time",
  "Equipment Issue",
  "Billing Issue",
  "Other"
];

const ComplaintForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { data: subDistrictsData } = useQuery({
    queryKey: ["subDistricts"],
    queryFn: api.subDistricts,
  });
  const { data: facilitiesData } = useQuery({
    queryKey: ["facilities"],
    queryFn: api.facilities,
  });
  const subDistricts = subDistrictsData ?? SUB_DISTRICTS;
  const facilities = facilitiesData ?? HEALTH_FACILITIES;
  const [formData, setFormData] = useState<{
    citizenName: string;
    citizenEmail: string;
    citizenPhone: string;
    subDistrictId: string;
    facilityId: string;
    category: string;
    description: string;
    priority: "low" | "medium" | "high";
  }>({
    citizenName: "",
    citizenEmail: "",
    citizenPhone: "",
    subDistrictId: "",
    facilityId: "",
    category: "",
    description: "",
    priority: "medium"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.citizenName || !formData.subDistrictId || !formData.category || !formData.description) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      await api.createComplaint(formData);
      setSubmitted(true);
      toast.success("Complaint submitted successfully!");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to submit complaint";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      citizenName: "",
      citizenEmail: "",
      citizenPhone: "",
      subDistrictId: "",
      facilityId: "",
      category: "",
      description: "",
      priority: "medium"
    });
  };

  const facilitiesInSubDistrict = formData.subDistrictId 
    ? facilities.filter(f => f.subDistrictId === formData.subDistrictId)
    : [];

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-xl p-8 text-center max-w-md mx-auto"
      >
        <div className="w-16 h-16 bg-risk-low/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-risk-low" />
        </div>
        <h3 className="text-xl font-display font-bold text-foreground mb-2">
          Complaint Submitted
        </h3>
        <p className="text-muted-foreground mb-6">
          Your complaint has been registered successfully. You will receive updates via email/phone.
        </p>
        <Button onClick={handleReset} variant="outline">
          Submit Another Complaint
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-xl p-6 max-w-2xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <MessageSquare className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-display font-bold text-foreground">Submit a Complaint</h2>
          <p className="text-sm text-muted-foreground">
            Report issues with health facilities in Solapur District
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Your Name *</Label>
            <Input
              id="name"
              placeholder="Enter your full name"
              value={formData.citizenName}
              onChange={(e) => setFormData(prev => ({ ...prev, citizenName: e.target.value }))}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="Your contact number"
              value={formData.citizenPhone}
              onChange={(e) => setFormData(prev => ({ ...prev, citizenPhone: e.target.value }))}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="your@email.com"
            value={formData.citizenEmail}
            onChange={(e) => setFormData(prev => ({ ...prev, citizenEmail: e.target.value }))}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Sub-District *</Label>
            <Select 
              value={formData.subDistrictId}
              onValueChange={(value) => setFormData(prev => ({ ...prev, subDistrictId: value, facilityId: "" }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select sub-district" />
              </SelectTrigger>
              <SelectContent>
                {subDistricts.map((sd) => (
                  <SelectItem key={sd.id} value={sd.id}>{sd.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Health Facility (Optional)</Label>
            <Select 
              value={formData.facilityId}
              onValueChange={(value) => setFormData(prev => ({ ...prev, facilityId: value }))}
              disabled={!formData.subDistrictId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select facility" />
              </SelectTrigger>
              <SelectContent>
                {facilitiesInSubDistrict.map((f) => (
                  <SelectItem key={f.id} value={f.id}>{f.name} ({f.type})</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Complaint Category *</Label>
            <Select 
              value={formData.category}
              onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Priority</Label>
            <Select 
              value={formData.priority}
              onValueChange={(value: "low" | "medium" | "high") => setFormData(prev => ({ ...prev, priority: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High (Urgent)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description *</Label>
          <Textarea
            id="description"
            placeholder="Please describe your complaint in detail..."
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            rows={4}
            required
          />
        </div>

        <Button type="submit" className="w-full gap-2" disabled={loading}>
          {loading ? (
            <>Submitting...</>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Submit Complaint
            </>
          )}
        </Button>
      </form>
    </motion.div>
  );
};

export default ComplaintForm;
