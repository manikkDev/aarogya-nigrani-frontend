import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Users, Activity, TrendingUp, Syringe, Baby, Building2 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { SUB_DISTRICTS, HEALTH_FACILITIES, ALERTS, WEEKLY_CASE_TRENDS } from "@/data/realData";
import AlertCard from "@/components/dashboard/AlertCard";
import FacilityCard from "@/components/dashboard/FacilityCard";
import HealthMap from "@/components/maps/HealthMap";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/services/api";

const WardDetail = () => {
  const { wardId, id } = useParams<{ wardId?: string; id?: string }>();
  const subDistrictId = wardId || id;
  const { data: subDistrictsData } = useQuery({
    queryKey: ["subDistricts"],
    queryFn: api.subDistricts,
  });
  const { data: facilitiesData } = useQuery({
    queryKey: ["facilities"],
    queryFn: api.facilities,
  });
  const { data: alertsData } = useQuery({
    queryKey: ["alerts"],
    queryFn: api.alerts,
  });
  const { data: weeklyTrendsData } = useQuery({
    queryKey: ["weeklyTrends"],
    queryFn: api.weeklyTrends,
  });

  const subDistricts = subDistrictsData ?? SUB_DISTRICTS;
  const facilitiesDataSource = facilitiesData ?? HEALTH_FACILITIES;
  const alertsDataSource = alertsData ?? ALERTS;
  const weeklyTrends = weeklyTrendsData ?? WEEKLY_CASE_TRENDS;

  const subDistrict = subDistricts.find(sd => sd.id === subDistrictId);

  if (!subDistrict) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-display font-bold">Sub-District not found</h1>
        <Link to="/dashboard"><Button className="mt-4">Back to Dashboard</Button></Link>
      </div>
    );
  }

  const facilities = facilitiesDataSource.filter(f => f.subDistrictId === subDistrictId);
  const alerts = alertsDataSource.filter(a => a.subDistrictId === subDistrictId);

  const riskColors = { 
    low: "bg-risk-low/10 text-risk-low border-risk-low/30", 
    medium: "bg-risk-medium/10 text-risk-medium border-risk-medium/30", 
    high: "bg-risk-high/10 text-risk-high border-risk-high/30",
    critical: "bg-destructive/10 text-destructive border-destructive/30"
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <Link to="/dashboard" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <div className="flex items-center gap-3 flex-wrap">
          <MapPin className="w-6 h-6 text-primary" />
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground">{subDistrict.name}</h1>
          <span className={`text-xs font-semibold uppercase px-3 py-1 rounded-full ${riskColors[subDistrict.riskLevel]}`}>
            {subDistrict.riskLevel} risk
          </span>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Population", value: subDistrict.population.toLocaleString(), icon: Users },
          { label: "OPD Attendance", value: subDistrict.healthMetrics.opdAttendance.toLocaleString(), icon: Activity },
          { label: "Immunization", value: `${subDistrict.healthMetrics.immunizationCoverage}%`, icon: Syringe },
          { label: "ANC Registrations", value: subDistrict.healthMetrics.ancRegistrations.toLocaleString(), icon: Baby },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="stat-card">
            <s.icon className="w-4 h-4 text-primary mb-1" />
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-xl font-display font-bold text-foreground">{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Map */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Building2 className="w-4 h-4 text-primary" />
          <h2 className="font-display font-semibold text-foreground">Facilities Map</h2>
        </div>
        <div className="h-[300px]">
          <HealthMap 
            subDistricts={[subDistrict]}
            facilities={facilities}
            center={subDistrict.coordinates}
            zoom={12}
            showSubDistricts={false}
            showFacilities={true}
          />
        </div>
      </motion.div>

      {/* Chart */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h2 className="font-display font-semibold text-foreground">Weekly Disease Trend</h2>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={weeklyTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 20% 89%)" />
            <XAxis dataKey="week" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="vectorBorne" name="Vector Borne" stroke="hsl(38 92% 50%)" fill="hsl(38 92% 50% / 0.1)" strokeWidth={2} />
            <Area type="monotone" dataKey="waterBorne" name="Water Borne" stroke="hsl(210 100% 52%)" fill="hsl(210 100% 52% / 0.1)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div>
          <h2 className="text-lg font-display font-bold text-foreground mb-3">Alerts for {subDistrict.name}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {alerts.map((a, i) => <AlertCard key={a.id} alert={a} index={i} />)}
          </div>
        </div>
      )}

      {/* Facilities */}
      {facilities.length > 0 && (
        <div>
          <h2 className="text-lg font-display font-bold text-foreground mb-3">Health Facilities in {subDistrict.name}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {facilities.map((f, i) => <FacilityCard key={f.id} facility={f} index={i} />)}
          </div>
        </div>
      )}

      {facilities.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No facilities directly assigned to this sub-district in the current dataset.
        </div>
      )}
    </div>
  );
};

export default WardDetail;
