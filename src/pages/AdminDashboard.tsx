import AlertCard from "@/components/dashboard/AlertCard";
import FacilityCard from "@/components/dashboard/FacilityCard";
import StatCard from "@/components/dashboard/StatCard";
import SubDistrictCard from "@/components/dashboard/SubDistrictCard";
import HealthMap from "@/components/maps/HealthMap";
import { ALERTS, DASHBOARD_STATS, DISEASE_DATA, FACILITY_PERFORMANCE, HEALTH_FACILITIES, SUB_DISTRICTS, WEEKLY_CASE_TRENDS } from "@/data/realData";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
    Activity,
    AlertTriangle,
    Baby,
    Bed,
    Bug,
    Building2,
    Droplets,
    Heart,
    Syringe,
    TrendingUp,
    Users,
} from "lucide-react";
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Cell, Legend,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis, YAxis
} from "recharts";

const AdminDashboard = () => {
  const { data } = useQuery({
    queryKey: ["dashboard"],
    queryFn: api.dashboard,
  });

  const stats = data?.stats ?? DASHBOARD_STATS;
  const subDistricts = data?.subDistricts ?? SUB_DISTRICTS;
  const facilities = data?.facilities ?? HEALTH_FACILITIES;
  const alerts = data?.alerts ?? ALERTS;
  const weeklyTrends = data?.weeklyTrends ?? WEEKLY_CASE_TRENDS;
  const performance = data?.performance ?? FACILITY_PERFORMANCE;

  const pieData = [
    { name: "Vector Borne", value: stats.activeCases.vectorBorne, color: "hsl(38 92% 50%)" },
    { name: "Water Borne", value: stats.activeCases.waterBorne, color: "hsl(210 100% 52%)" },
  ];

  const bedData = facilities.filter(h => h.type === "SDH" || h.type === "CHC").map(h => ({
    name: h.name.replace(/^(SDH |CHC )/, ''),
    occupied: h.occupiedBeds,
    free: h.totalBeds - h.occupiedBeds,
    percentage: Math.round((h.occupiedBeds / h.totalBeds) * 100)
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
    {/* Header */}
    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground">Aarogya Nigrani Dashboard</h1>
      <p className="text-sm text-muted-foreground mt-1">Solapur District — HMIS Health Analytics</p>
    </motion.div>

    {/* Stat Cards */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard 
        title="Total Population" 
        value={`${(stats.totalPopulation / 1000000).toFixed(2)}M`} 
        icon={Users} 
        variant="primary" 
        delay={0} 
      />
      <StatCard 
        title="Total Cases (2017-18)" 
        value={(stats.activeCases.vectorBorne + stats.activeCases.waterBorne).toLocaleString()} 
        icon={Activity} 
        variant="danger" 
        change={`Vector: ${stats.activeCases.vectorBorne} | Water: ${stats.activeCases.waterBorne}`} 
        delay={0.05} 
      />
      <StatCard 
        title="Bed Occupancy" 
        value={`${stats.bedOccupancy.percentage}%`} 
        icon={Bed} 
        variant="warning" 
        change={`${stats.bedOccupancy.occupied}/${stats.bedOccupancy.total} beds`} 
        delay={0.1} 
      />
      <StatCard 
        title="Immunization Rate" 
        value={`${stats.immunizationRate}%`} 
        icon={Syringe} 
        variant="success" 
        change={`ANC: ${stats.ancRegistrations.toLocaleString()}`} 
        changeType="positive" 
        delay={0.15} 
      />
    </div>

    {/* Disease Trend Cards */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard 
        title="Vector Borne Cases" 
        value={DISEASE_DATA[0].vectorBorneCases.toString()} 
        icon={Bug} 
        variant="warning" 
        change={`${((DISEASE_DATA[0].vectorBorneCases - DISEASE_DATA[1].vectorBorneCases) / DISEASE_DATA[1].vectorBorneCases * 100).toFixed(1)}% YoY`}
        changeType={DISEASE_DATA[0].vectorBorneCases > DISEASE_DATA[1].vectorBorneCases ? "negative" : "positive"}
        delay={0.2} 
      />
      <StatCard 
        title="Water Borne Cases" 
        value={DISEASE_DATA[0].waterBorneCases.toString()} 
        icon={Droplets} 
        variant="info" 
        change={`${((DISEASE_DATA[0].waterBorneCases - DISEASE_DATA[1].waterBorneCases) / DISEASE_DATA[1].waterBorneCases * 100).toFixed(1)}% YoY`}
        changeType={DISEASE_DATA[0].waterBorneCases < DISEASE_DATA[1].waterBorneCases ? "positive" : "negative"}
        delay={0.25} 
      />
      <StatCard 
        title="Institutional Deliveries" 
        value={stats.deliveriesAtFacility.toLocaleString()} 
        icon={Baby} 
        variant="success" 
        delay={0.3} 
      />
      <StatCard 
        title="Health Facilities" 
        value={stats.totalFacilities.toString()} 
        icon={Building2} 
        variant="primary" 
        change="SDH: 3 | CHC: 4 | PHC: 4" 
        delay={0.35} 
      />
    </div>

    {/* Map Section */}
    <motion.div
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ delay: 0.4 }}
      className="glass-card rounded-xl p-5"
    >
      <div className="flex items-center gap-2 mb-4">
        <Building2 className="w-4 h-4 text-primary" />
        <h2 className="font-display font-semibold text-foreground">District Health Map</h2>
      </div>
      <div className="h-[400px]">
        <HealthMap 
          subDistricts={subDistricts}
          facilities={facilities}
          showSubDistricts={true}
          showFacilities={true}
          showHeatmap
        />
      </div>
    </motion.div>

    {/* Charts Row */}
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Weekly Disease Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
        className="lg:col-span-2 glass-card rounded-xl p-5"
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h2 className="font-display font-semibold text-foreground">Weekly Disease Trend (IDSP-style)</h2>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={weeklyTrends}>
            <defs>
              <linearGradient id="colorVector" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(38 92% 50%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(38 92% 50%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(210 100% 52%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(210 100% 52%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 20% 89%)" />
            <XAxis dataKey="week" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="vectorBorne" name="Vector Borne" stroke="hsl(38 92% 50%)" fill="url(#colorVector)" strokeWidth={2} />
            <Area type="monotone" dataKey="waterBorne" name="Water Borne" stroke="hsl(210 100% 52%)" fill="url(#colorWater)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Cases Distribution Pie */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="glass-card rounded-xl p-5"
      >
        <div className="flex items-center gap-2 mb-4">
          <Heart className="w-4 h-4 text-primary" />
          <h2 className="font-display font-semibold text-foreground">Disease Distribution</h2>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie data={pieData} innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
              {pieData.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </motion.div>
    </div>

    {/* Year-over-Year Disease Comparison */}
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
      className="glass-card rounded-xl p-5"
    >
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-4 h-4 text-primary" />
        <h2 className="font-display font-semibold text-foreground">Year-over-Year Disease Comparison (D46 Data)</h2>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={DISEASE_DATA}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 20% 89%)" />
          <XAxis dataKey="year" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="vectorBorneCases" name="Vector Borne" fill="hsl(38 92% 50%)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="waterBorneCases" name="Water Borne" fill="hsl(210 100% 52%)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>

    {/* Bed Occupancy Chart */}
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
      className="glass-card rounded-xl p-5"
    >
      <div className="flex items-center gap-2 mb-4">
        <Bed className="w-4 h-4 text-primary" />
        <h2 className="font-display font-semibold text-foreground">Hospital Bed Occupancy (SDH & CHC)</h2>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={bedData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 20% 89%)" />
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 11 }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="occupied" stackId="a" fill="hsl(0 72% 51%)" radius={[0, 0, 0, 0]} name="Occupied" />
          <Bar dataKey="free" stackId="a" fill="hsl(142 71% 35%)" radius={[0, 4, 4, 0]} name="Available" />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>

    {/* Alerts */}
    <div>
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-5 h-5 text-destructive" />
        <h2 className="text-xl font-display font-bold text-foreground">Active Alerts</h2>
        <span className="text-xs px-2 py-0.5 rounded-full bg-destructive/10 text-destructive font-semibold">
        {alerts.filter(a => !a.isResolved).length}
        </span>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {alerts.filter(a => !a.isResolved).slice(0, 6).map((alert, i) => (
          <AlertCard key={alert.id} alert={alert} index={i} />
        ))}
      </div>
    </div>

    {/* Sub-Districts */}
    <div>
      <h2 className="text-xl font-display font-bold text-foreground mb-4">Sub-District Overview</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {subDistricts.map((sd, i) => (
          <SubDistrictCard key={sd.id} subDistrict={sd} index={i} />
        ))}
      </div>
    </div>

    {/* Health Facilities */}
    <div>
      <h2 className="text-xl font-display font-bold text-foreground mb-4">Major Health Facilities</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {facilities.filter(f => f.type === "SDH" || f.type === "CHC").map((f, i) => (
          <FacilityCard key={f.id} facility={f} index={i} />
        ))}
      </div>
    </div>
    </div>
  );
};

export default AdminDashboard;
