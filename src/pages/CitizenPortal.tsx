import ComplaintForm from "@/components/citizen/ComplaintForm";
import AlertCard from "@/components/dashboard/AlertCard";
import FacilityCard from "@/components/dashboard/FacilityCard";
import HealthMap from "@/components/maps/HealthMap";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ALERTS, HEALTH_FACILITIES, SUB_DISTRICTS } from "@/data/realData";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Bell, Building2, MapPin, MessageSquare, Search } from "lucide-react";
import { useState } from "react";

const CitizenPortal = () => {
  const [search, setSearch] = useState("");
  const { data: facilitiesData } = useQuery({
    queryKey: ["facilities"],
    queryFn: api.facilities,
  });
  const { data: subDistrictsData } = useQuery({
    queryKey: ["subDistricts"],
    queryFn: api.subDistricts,
  });
  const { data: alertsData } = useQuery({
    queryKey: ["alerts", "active"],
    queryFn: api.activeAlerts,
  });
  const facilities = facilitiesData ?? HEALTH_FACILITIES;
  const subDistricts = subDistrictsData ?? SUB_DISTRICTS;
  const alerts = alertsData ?? ALERTS;

  const filteredFacilities = facilities.filter(h =>
    h.name.toLowerCase().includes(search.toLowerCase()) ||
    h.type.toLowerCase().includes(search.toLowerCase()) ||
    h.subDistrictName.toLowerCase().includes(search.toLowerCase())
  );

  const citizenAlerts = alerts.filter(a => 
    (a.severity === 'high' || a.severity === 'medium' || a.severity === 'critical') && 
    !a.isResolved
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="gradient-primary rounded-2xl p-8 text-primary-foreground"
      >
        <h1 className="text-2xl sm:text-3xl font-display font-bold mb-2">Citizen Health Portal</h1>
        <p className="text-primary-foreground/70 max-w-lg">
          Find nearby government health facilities in Solapur District, view health alerts for your area, and submit feedback or complaints.
        </p>
        <div className="mt-4 flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            <span>{facilities.length} Facilities</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{subDistricts.length} Sub-Districts</span>
          </div>
        </div>
      </motion.div>

      <Tabs defaultValue="facilities" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="facilities" className="gap-1.5"><MapPin className="w-4 h-4" /> Facilities</TabsTrigger>
          <TabsTrigger value="alerts" className="gap-1.5"><Bell className="w-4 h-4" /> Alerts</TabsTrigger>
          <TabsTrigger value="complaint" className="gap-1.5"><MessageSquare className="w-4 h-4" /> Complaint</TabsTrigger>
        </TabsList>

        {/* Facilities Tab */}
        <TabsContent value="facilities" className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by facility name, type, or sub-district..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Interactive Map */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-[350px]"
          >
            <HealthMap 
              subDistricts={subDistricts}
              facilities={facilities}
              showSubDistricts={false}
              showFacilities={true}
            />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFacilities.map((f, i) => (
              <FacilityCard key={f.id} facility={f} index={i} />
            ))}
          </div>

          {filteredFacilities.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No facilities found matching your search.
            </div>
          )}
        </TabsContent>

        {/* Alerts Tab */}
        <TabsContent value="alerts" className="space-y-4">
          <div>
            <h2 className="text-lg font-display font-bold text-foreground">Health Bulletins & Alerts</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Stay informed about health risks and alerts in Solapur District based on HMIS data.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {citizenAlerts.map((a, i) => (
              <AlertCard key={a.id} alert={a} index={i} />
            ))}
          </div>

          {citizenAlerts.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No active alerts for your area.
            </div>
          )}
        </TabsContent>

        {/* Complaint Tab */}
        <TabsContent value="complaint">
          <ComplaintForm />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CitizenPortal;
