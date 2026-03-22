import HealthMap from "@/components/maps/HealthMap";
import PageStatus from "@/components/PageStatus";
import BigStatCard from "@/components/shared/BigStatCard";
import SimpleChartWrapper from "@/components/shared/SimpleChartWrapper";
import VisualAlert from "@/components/shared/VisualAlert";
import BilingualText from "@/components/shared/BilingualText";
import { api } from "@/services/api";
import {
  ALERTS,
  DASHBOARD_STATS,
  HEALTH_FACILITIES,
  HMIS_INDICATORS,
  INTERVENTION_ACTIONS,
  SLUM_ZONES,
  SUB_DISTRICTS,
  WEEKLY_CASE_TRENDS,
} from "@/data/realData";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bed,
  Bell,
  BookOpen,
  Building2,
  Heart,
  LayoutDashboard,
  type LucideIcon,
  MapPin,
  Package,
  Shield,
  Stethoscope,
  Syringe,
  TrendingDown,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const SEVERITY_MAP: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  critical: { bg: "bg-red-500/8", border: "border-red-500/20", text: "text-red-500", dot: "bg-red-500" },
  high: { bg: "bg-orange-500/8", border: "border-orange-500/20", text: "text-orange-500", dot: "bg-orange-500" },
  medium: { bg: "bg-amber-500/8", border: "border-amber-500/20", text: "text-amber-500", dot: "bg-amber-500" },
  low: { bg: "bg-emerald-500/8", border: "border-emerald-500/20", text: "text-emerald-500", dot: "bg-emerald-500" },
};

const RISK_BADGE: Record<string, string> = {
  critical: "bg-red-500/15 text-red-400 border border-red-500/25",
  high: "bg-orange-500/15 text-orange-400 border border-orange-500/25",
  medium: "bg-amber-500/15 text-amber-400 border border-amber-500/25",
  low: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
};

const PIE_COLORS = ["hsl(230,70%,52%)", "hsl(210,100%,52%)", "hsl(38,92%,50%)", "hsl(0,72%,51%)", "hsl(262,83%,58%)"];

const AdminDashboard = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<any | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: api.dashboard,
  });

  const stats = data?.stats || DASHBOARD_STATS;
  const subDistricts = data?.subDistricts || SUB_DISTRICTS;
  const facilities = data?.facilities || HEALTH_FACILITIES;
  const alerts = data?.alerts || ALERTS;
  const weeklyTrends = data?.weeklyTrends || WEEKLY_CASE_TRENDS;
  const indicators = data?.indicators || HMIS_INDICATORS;

  const activeAlerts = alerts.filter((a) => !a.isResolved);

  // Disease distribution data
  const diseaseDistribution = [
    { name: "Vector Borne", value: stats.activeCases.vectorBorne },
    { name: "Water Borne", value: stats.activeCases.waterBorne },
  ];

  // Sub-district risk counts
  const riskCounts = subDistricts.reduce((acc, sd) => {
    acc[sd.riskLevel] = (acc[sd.riskLevel] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Facility type distribution
  const facilityTypes = facilities.reduce((acc, f) => {
    acc[f.type] = (acc[f.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const facilityTypeData = Object.entries(facilityTypes).map(([name, value]) => ({ name, value }));

  // Top facilities by occupancy
  const topFacilities = [...facilities]
    .map((f) => ({
      ...f,
      occupancy: f.totalBeds > 0 ? Math.round((f.occupiedBeds / f.totalBeds) * 100) : 0,
    }))
    .sort((a, b) => b.occupancy - a.occupancy)
    .slice(0, 6);

  if (isLoading) return <PageStatus type="loading" message="Loading dashboard…" />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="page-header"
      >
        <div className="page-header-icon">
          <LayoutDashboard className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text">
            आरोग्य नियंत्रण केंद्र
          </h1>
          <p className="text-lg text-muted-foreground font-medium">Health Command Center</p>
          <p className="text-muted-foreground text-sm">
            सोलापूर महानगरपालिका • रिअल-टाइम HMIS डॅशबोर्ड
          </p>
        </div>
      </motion.div>

      {/* ── Stat Cards — BigStatCard with traffic-light colors ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <BigStatCard
          value={`${(stats.totalPopulation / 100000).toFixed(1)}L`}
          labelMr="लोकसंख्या" labelEn="Population"
          icon={Users} status="good" delay={0}
          interpretationMr={`${subDistricts.length} उपजिल्हे / sub-districts`}
          onClick={() => setSelectedCard('population')}
        />
        <BigStatCard
          value={(stats.activeCases.vectorBorne + stats.activeCases.waterBorne).toLocaleString()}
          labelMr="सक्रिय रुग्ण" labelEn="Active Cases"
          icon={Activity}
          status={(stats.activeCases.vectorBorne + stats.activeCases.waterBorne) > 200 ? "critical" : "warning"}
          delay={0.06}
          trend={`कीटकजन्य:${stats.activeCases.vectorBorne} जलजन्य:${stats.activeCases.waterBorne}`}
          interpretationMr="रुग्ण वाढत आहेत — कारवाई आवश्यक"
          interpretationEn="Cases increasing — action needed"
          onClick={() => setSelectedCard('cases')}
        />
        <BigStatCard
          value={`${stats.bedOccupancy.percentage}%`}
          labelMr="बेड भरणा" labelEn="Bed Occupancy"
          icon={Bed}
          status={stats.bedOccupancy.percentage > 80 ? "critical" : stats.bedOccupancy.percentage > 60 ? "warning" : "good"}
          delay={0.12}
          interpretationMr={`${stats.bedOccupancy.occupied}/${stats.bedOccupancy.total} बेड वापरात`}
          interpretationEn={`${stats.bedOccupancy.total - stats.bedOccupancy.occupied} beds available`}
          onClick={() => setSelectedCard('beds')}
        />
        <BigStatCard
          value={`${stats.immunizationRate}%`}
          labelMr="लसीकरण" labelEn="Immunization"
          icon={Syringe}
          status={stats.immunizationRate > 80 ? "good" : stats.immunizationRate > 60 ? "warning" : "critical"}
          delay={0.18}
          interpretationMr="जिल्हा सरासरी / District average"
          onClick={() => setSelectedCard('immunization')}
        />
      </div>

      {/* ── Charts Row 1: Disease Trends + Distribution ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-5">
        <SimpleChartWrapper
          icon={BarChart3}
          titleMr="रोग ट्रेंड — साप्ताहिक"
          titleEn="Disease Trend — Weekly"
          summaryMr="हा चार्ट दाखवतो: दर आठवड्याला कीटकजन्य आणि जलजन्य रोग किती वाढले/कमी झाले"
          summaryEn="This chart shows: Weekly count of vector-borne and water-borne disease cases"
          interpretationMr="रेषा वर गेल्यास रुग्ण वाढत आहेत. रेषा खाली गेल्यास रुग्ण कमी होत आहेत"
          interpretationEn="Line going up = cases increasing. Line going down = cases decreasing"
          delay={0.2}
        >
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={weeklyTrends}>
              <defs>
                <linearGradient id="fillV" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="hsl(0,72%,51%)" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="hsl(0,72%,51%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="fillW" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="hsl(217,91%,60%)" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="hsl(217,91%,60%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="week" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="vectorBorne" stroke="hsl(0,72%,51%)" fill="url(#fillV)" strokeWidth={2} name="🦟 कीटकजन्य / Vector Borne" />
              <Area type="monotone" dataKey="waterBorne" stroke="hsl(217,91%,60%)" fill="url(#fillW)" strokeWidth={2} name="💧 जलजन्य / Water Borne" />
            </AreaChart>
          </ResponsiveContainer>
        </SimpleChartWrapper>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="chart-card"
        >
          <div className="chart-card-header">
            <div className="chart-card-title">
              <Activity className="icon" />
              <h3>रोग वितरण / Composition</h3>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie 
                data={diseaseDistribution} 
                cx="50%" 
                cy="50%" 
                innerRadius={55} 
                outerRadius={85} 
                dataKey="value" 
                paddingAngle={4} 
                label={({ name, value }) => `${name}: ${value}`}
                labelLine={{ stroke: 'hsl(var(--muted-foreground))', strokeWidth: 1 }}
              >
                {diseaseDistribution.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 text-center">
            <p className="text-2xl font-display font-bold">{(stats.activeCases.vectorBorne + stats.activeCases.waterBorne).toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">एकूण सक्रिय रुग्ण / Total active cases</p>
          </div>
        </motion.div>
      </div>

      {/* ── Map + Alerts ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="chart-card"
        >
          <div className="chart-card-header">
            <div className="chart-card-title">
              <MapPin className="icon" />
              <h3>आरोग्य सुविधा नकाशा / Health Facilities Map</h3>
            </div>
            <Link to="/facilities" className="text-xs text-primary hover:underline flex items-center gap-1">
              All facilities <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="h-[380px] rounded-xl overflow-hidden border border-border/30">
            <HealthMap subDistricts={subDistricts} facilities={facilities} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="chart-card"
        >
          <div className="chart-card-header">
            <div className="chart-card-title">
              <Bell className="icon text-warning" />
              <BilingualText mr="सक्रिय सूचना" en="Active Alerts" size="md" />
            </div>
            <Link to="/alerts" className="text-xs text-primary hover:underline flex items-center gap-1">
              All alerts <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-2.5 max-h-[380px] overflow-y-auto scrollbar-thin pr-1">
            {activeAlerts.slice(0, 6).map((alert, i) => (
              <div key={alert.id} onClick={() => setSelectedAlert(alert)} className="cursor-pointer">
                <VisualAlert
                  level={alert.severity as "critical" | "high" | "medium" | "low"}
                  messageMr={alert.message}
                  messageEn={alert.message}
                  location={alert.subDistrictName + (alert.facilityName ? ` > ${alert.facilityName}` : "")}
                  tag={alert.disease || undefined}
                  date={new Date(alert.timestamp).toLocaleDateString()}
                  delay={i * 0.04}
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Facility Occupancy + Type Distribution ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="chart-card"
        >
          <div className="chart-card-header">
            <div className="chart-card-title">
              <Bed className="icon" />
              <h3>बेड दबाव / Bed Pressure — Top Facilities</h3>
            </div>
            <p className="text-xs text-muted-foreground">🔴 लाल = जवळपास भरलेले / Red = Almost full</p>
            </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topFacilities} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="occupancy" name="Occupancy %" radius={[0, 6, 6, 0]}>
                {topFacilities.map((f, i) => (
                  <Cell key={i} fill={f.occupancy > 80 ? "hsl(0,72%,51%)" : f.occupancy > 60 ? "hsl(38,92%,50%)" : "hsl(152,60%,36%)"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="chart-card"
        >
          <div className="chart-card-header">
            <div className="chart-card-title">
              <Building2 className="icon" />
              <h3>सुविधा वितरण / Facility Distribution</h3>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie 
                data={facilityTypeData} 
                cx="50%" 
                cy="50%" 
                innerRadius={60} 
                outerRadius={90} 
                dataKey="value" 
                paddingAngle={3} 
                label={({ name, value }) => `${name}: ${value}`}
                labelLine={{ stroke: 'hsl(var(--muted-foreground))', strokeWidth: 1 }}
              >
                {facilityTypeData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {facilityTypeData.map((entry, i) => (
              <div key={entry.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                {entry.name} ({entry.value})
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Sub-district Overview ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="chart-card"
      >
        <div className="chart-card-header">
          <div className="chart-card-title">
            <MapPin className="icon" />
            <h3>उपजिल्हा आरोग्य सारांश / Sub-district Health Overview</h3>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {Object.entries(riskCounts).map(([level, count]) => (
              <span key={level} className={`rounded-full px-2 py-0.5 ${RISK_BADGE[level] || RISK_BADGE.low}`}>
                {level}: {count}
              </span>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="premium-table w-full table-fixed">
            <colgroup>
              <col style={{ width: '20%' }} />
              <col style={{ width: '13%' }} />
              <col style={{ width: '11%' }} />
              <col style={{ width: '13%' }} />
              <col style={{ width: '13%' }} />
              <col style={{ width: '11%' }} />
              <col style={{ width: '13%' }} />
            </colgroup>
            <thead>
              <tr>
                <th className="text-left">Sub-district</th>
                <th className="text-right">Population</th>
                <th className="text-right">ANC</th>
                <th className="text-right">Deliveries</th>
                <th className="text-right">Immunisation</th>
                <th className="text-right">OPD</th>
                <th className="text-center">Risk</th>
              </tr>
            </thead>
            <tbody>
              {subDistricts.map((sd) => (
                <tr key={sd.id}>
                  <td className="text-left font-medium text-foreground">{sd.name}</td>
                  <td className="text-right tabular-nums text-muted-foreground">{sd.population.toLocaleString()}</td>
                  <td className="text-right tabular-nums text-muted-foreground">{sd.healthMetrics.ancRegistrations.toLocaleString()}</td>
                  <td className="text-right tabular-nums text-muted-foreground">{sd.healthMetrics.deliveriesAtFacility.toLocaleString()}</td>
                  <td className="text-right tabular-nums text-muted-foreground">{sd.healthMetrics.immunizationCoverage}%</td>
                  <td className="text-right tabular-nums text-muted-foreground">{sd.healthMetrics.opdAttendance.toLocaleString()}</td>
                  <td className="text-center">
                    <span className={`inline-block rounded-full px-2.5 py-1 text-[10px] uppercase tracking-wide font-semibold ${RISK_BADGE[sd.riskLevel] || RISK_BADGE.low}`}>
                      {sd.riskLevel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* ── HMIS Indicators ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="chart-card"
      >
        <div className="chart-card-header">
          <div className="chart-card-title">
            <Stethoscope className="icon" />
            <h3>HMIS कामगिरी निर्देशक / HMIS Performance Indicators</h3>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {indicators.map((ind, i) => (
            <div key={ind.indicator} className="rounded-xl border border-border/40 bg-card/50 p-4">
              <p className="text-sm font-medium">{ind.indicator}</p>
              <div className="flex items-baseline gap-3 mt-2">
                <p className="text-2xl font-display font-bold">{ind.currentYear.toLocaleString()}</p>
                <div className={`flex items-center gap-1 text-xs font-medium ${ind.percentageChange > 0 ? 'text-success' : ind.percentageChange < 0 ? 'text-destructive' : 'text-muted-foreground'}`}>
                  {ind.trend === "up" ? <TrendingUp className="w-3.5 h-3.5" /> : ind.trend === "down" ? <TrendingDown className="w-3.5 h-3.5" /> : null}
                  {ind.percentageChange > 0 ? "+" : ""}{ind.percentageChange}%
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">Previous: {ind.previousYear.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Slum & High-Density Community Health ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.58 }}
        className="chart-card"
      >
        <div className="chart-card-header">
          <div className="chart-card-title">
            <MapPin className="icon text-orange-500" />
            <h3>झोपडपट्टी आरोग्य निरीक्षण / Slum Health Monitor</h3>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/25 font-semibold">
            {SLUM_ZONES.filter(z => z.disease_risk === "critical").length} Critical Zones
          </span>
        </div>
        <p className="text-xs text-muted-foreground mb-4">
          Tracking disease burden, sanitation access, and immunization gaps in Solapur's densely populated communities
        </p>
        <div className="space-y-3">
          {SLUM_ZONES.map((zone, i) => {
            const riskStyle = zone.disease_risk === "critical"
              ? { border: "border-red-500/25", bg: "bg-red-500/5", badge: "bg-red-500/15 text-red-400" }
              : zone.disease_risk === "high"
              ? { border: "border-orange-500/25", bg: "bg-orange-500/5", badge: "bg-orange-500/15 text-orange-400" }
              : { border: "border-amber-500/25", bg: "bg-amber-500/5", badge: "bg-amber-500/15 text-amber-400" };
            return (
              <motion.div
                key={zone.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.04 }}
                className={`p-4 rounded-xl border ${riskStyle.border} ${riskStyle.bg}`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm">{zone.name}</p>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-semibold ${riskStyle.badge}`}>{zone.disease_risk}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{zone.ward} · Pop: {zone.population.toLocaleString()} · Density: {zone.density.toLocaleString()}/km²</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-muted-foreground">Disease Cases</p>
                    <p className="text-lg font-bold text-destructive">{zone.dengue_cases + zone.malaria_cases + zone.diarrhea_cases}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="text-center p-2 rounded-lg bg-background/60">
                    <p className="text-[10px] text-muted-foreground">Sanitation</p>
                    <p className={`text-sm font-bold ${zone.sanitation_score < 40 ? 'text-destructive' : zone.sanitation_score < 60 ? 'text-warning' : 'text-success'}`}>{zone.sanitation_score}%</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-background/60">
                    <p className="text-[10px] text-muted-foreground">Water Access</p>
                    <p className={`text-sm font-bold ${zone.water_access < 50 ? 'text-destructive' : zone.water_access < 70 ? 'text-warning' : 'text-success'}`}>{zone.water_access}%</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-background/60">
                    <p className="text-[10px] text-muted-foreground">Malnutrition</p>
                    <p className={`text-sm font-bold ${zone.malnutrition_pct > 28 ? 'text-destructive' : zone.malnutrition_pct > 18 ? 'text-warning' : 'text-success'}`}>{zone.malnutrition_pct}%</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-background/60">
                    <p className="text-[10px] text-muted-foreground">Immunized</p>
                    <p className={`text-sm font-bold ${zone.immunization_pct < 65 ? 'text-destructive' : zone.immunization_pct < 80 ? 'text-warning' : 'text-success'}`}>{zone.immunization_pct}%</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* ── Decision Support Center ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="chart-card"
      >
        <div className="chart-card-header">
          <div className="chart-card-title">
            <AlertTriangle className="icon text-destructive" />
            <h3>निर्णय सहाय्य केंद्र / Decision Support Center</h3>
          </div>
          <p className="text-sm text-muted-foreground">AI-निर्मित हस्तक्षेप — काय · कुठे · कोणासाठी / AI-generated interventions — What · Where · For Whom</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {INTERVENTION_ACTIONS.map((action, i) => {
            const iconMap: Record<string, LucideIcon> = {
              Syringe, Users, Heart, Activity, Package, AlertTriangle,
            };
            const Icon = iconMap[action.icon] ?? AlertTriangle;
            const priorityStyles = {
              critical: { border: "border-red-500/25", bg: "bg-red-500/5", badge: "bg-red-500/15 text-red-400", dot: "bg-red-500" },
              high: { border: "border-orange-500/25", bg: "bg-orange-500/5", badge: "bg-orange-500/15 text-orange-400", dot: "bg-orange-500" },
              medium: { border: "border-amber-500/25", bg: "bg-amber-500/5", badge: "bg-amber-500/15 text-amber-400", dot: "bg-amber-500" },
            };
            const style = priorityStyles[action.priority as keyof typeof priorityStyles] ?? priorityStyles.medium;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.65 + i * 0.05 }}
                className={`p-4 rounded-xl border ${style.border} ${style.bg}`}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${style.bg} border ${style.border}`}>
                    <Icon className="w-4 h-4 text-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-sm leading-snug">{action.what}</p>
                      <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] uppercase font-semibold ${style.badge}`}>
                        {action.priority}
                      </span>
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{action.metric}</p>
                  </div>
                </div>
                <div className="space-y-1.5 pl-12">
                  <div className="flex items-start gap-2 text-xs">
                    <span className="font-semibold text-muted-foreground w-16 shrink-0">कुठे:</span>
                    <span className="text-foreground">{action.where}</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs">
                    <span className="font-semibold text-muted-foreground w-16 shrink-0">कोणासाठी:</span>
                    <span className="text-foreground">{action.for_whom}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* ── Quick Nav ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {[
          { label: "Maternal Health", icon: Heart, path: "/maternal-health", color: "text-pink-500", bg: "bg-pink-500/10", gradient: "from-pink-500/20 to-rose-500/5" },
          { label: "Adolescent Health", icon: BookOpen, path: "/adolescent-health", color: "text-rose-500", bg: "bg-rose-500/10", gradient: "from-rose-500/20 to-rose-500/5" },
          { label: "Elderly & NCDs", icon: UserCheck, path: "/elderly-health", color: "text-violet-500", bg: "bg-violet-500/10", gradient: "from-violet-500/20 to-purple-500/5" },
          { label: "ML Analytics", icon: BarChart3, path: "/ml-analytics", color: "text-primary", bg: "bg-primary/10", gradient: "from-primary/20 to-primary/5" },
          { label: "Scheme Monitoring", icon: Shield, path: "/schemes", color: "text-success", bg: "bg-success/10", gradient: "from-success/20 to-success/5" },
          { label: "Resource Allocation", icon: Package, path: "/resources", color: "text-warning", bg: "bg-warning/10", gradient: "from-warning/20 to-orange-500/5" },
          { label: "ASHA Dashboard", icon: Users, path: "/asha", color: "text-amber-500", bg: "bg-amber-500/10", gradient: "from-amber-500/20 to-amber-500/5" },
          { label: "Immunization", icon: Syringe, path: "/immunization", color: "text-cyan-500", bg: "bg-cyan-500/10", gradient: "from-cyan-500/20 to-cyan-500/5" },
        ].map((nav) => (
          <Link key={nav.path} to={nav.path} className="stat-card group relative overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-br ${nav.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            <div className="relative flex items-center gap-3">
              <div className={`w-11 h-11 rounded-xl ${nav.bg} flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
                <nav.icon className={`w-5 h-5 ${nav.color} transition-transform duration-300 group-hover:scale-110`} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold group-hover:text-primary transition-colors duration-200">{nav.label}</p>
                <p className="text-[11px] text-muted-foreground font-medium flex items-center gap-1">
                  Explore <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" />
                </p>
              </div>
            </div>
          </Link>
        ))}
      </motion.div>

      {/* Detail Dialogs */}
      <Dialog open={selectedCard === 'population'} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Population Distribution Details
            </DialogTitle>
            <DialogDescription>लोकसंख्या वितरण तपशील / Sub-district wise population breakdown</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm text-muted-foreground">Total Population</p>
                <p className="text-2xl font-bold">{stats.totalPopulation.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm text-muted-foreground">Sub-districts</p>
                <p className="text-2xl font-bold">{subDistricts.length}</p>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Sub-district Population</h4>
              {subDistricts.slice(0, 10).map((sd, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="font-medium">{sd.name}</span>
                  <span className="text-sm text-muted-foreground">{sd.population.toLocaleString()} people</span>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedCard === 'cases'} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Active Cases Breakdown
            </DialogTitle>
            <DialogDescription>सक्रिय रुग्ण तपशील / Disease-wise active case details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
                <p className="text-sm text-muted-foreground">Vector-Borne Diseases</p>
                <p className="text-2xl font-bold text-destructive">{stats.activeCases.vectorBorne}</p>
                <p className="text-xs text-muted-foreground mt-1">Dengue, Malaria, Chikungunya</p>
              </div>
              <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                <p className="text-sm text-muted-foreground">Water-Borne Diseases</p>
                <p className="text-2xl font-bold text-warning">{stats.activeCases.waterBorne}</p>
                <p className="text-xs text-muted-foreground mt-1">Cholera, Typhoid, Diarrhea</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-muted/30">
              <h4 className="font-semibold text-sm mb-2">Weekly Trend</h4>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={weeklyTrends}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                  <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="vectorBorne" stackId="1" stroke="hsl(0,72%,51%)" fill="hsl(0,72%,51%)" fillOpacity={0.3} />
                  <Area type="monotone" dataKey="waterBorne" stackId="1" stroke="hsl(38,92%,50%)" fill="hsl(38,92%,50%)" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedCard === 'beds'} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Bed className="w-5 h-5" />
              Bed Occupancy Details
            </DialogTitle>
            <DialogDescription>बेड भरणा तपशील / Facility-wise bed availability</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm text-muted-foreground">Total Beds</p>
                <p className="text-2xl font-bold">{stats.bedOccupancy.total}</p>
              </div>
              <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
                <p className="text-sm text-muted-foreground">Occupied</p>
                <p className="text-2xl font-bold text-destructive">{stats.bedOccupancy.occupied}</p>
              </div>
              <div className="p-4 rounded-xl bg-success/5 border border-success/20">
                <p className="text-sm text-muted-foreground">Available</p>
                <p className="text-2xl font-bold text-success">{stats.bedOccupancy.total - stats.bedOccupancy.occupied}</p>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Top Facilities by Occupancy</h4>
              {topFacilities.map((f, i) => (
                <div key={i} className="p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">{f.name}</span>
                    <span className={`text-sm font-bold ${f.occupancy > 80 ? 'text-destructive' : f.occupancy > 60 ? 'text-warning' : 'text-success'}`}>
                      {f.occupancy}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className={`h-full ${f.occupancy > 80 ? 'bg-destructive' : f.occupancy > 60 ? 'bg-warning' : 'bg-success'}`} style={{ width: `${f.occupancy}%` }} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{f.occupiedBeds}/{f.totalBeds} beds occupied</p>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedCard === 'immunization'} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Syringe className="w-5 h-5" />
              Immunization Coverage Details
            </DialogTitle>
            <DialogDescription>लसीकरण कव्हरेज तपशील / District-wide vaccination coverage</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
              <p className="text-sm text-muted-foreground">District Average Coverage</p>
              <p className="text-3xl font-bold">{stats.immunizationRate}%</p>
              <p className="text-xs text-muted-foreground mt-1">Target: 90% full immunization</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-success/5 border border-success/20">
                <p className="text-xs text-muted-foreground">Fully Immunized</p>
                <p className="text-xl font-bold text-success">~{Math.round(stats.immunizationRate * 0.85)}%</p>
              </div>
              <div className="p-3 rounded-lg bg-warning/5 border border-warning/20">
                <p className="text-xs text-muted-foreground">Partially Immunized</p>
                <p className="text-xl font-bold text-warning">~{Math.round(stats.immunizationRate * 0.15)}%</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-muted/30">
              <h4 className="font-semibold text-sm mb-2">Key Vaccines</h4>
              <div className="space-y-2">
                {['BCG', 'DPT', 'Polio', 'Measles', 'Hepatitis B'].map((vaccine, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm">{vaccine}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-success" style={{ width: `${stats.immunizationRate - (i * 2)}%` }} />
                      </div>
                      <span className="text-xs font-medium w-12 text-right">{stats.immunizationRate - (i * 2)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Alert Detail Dialog */}
      <Dialog open={selectedAlert !== null} onOpenChange={() => setSelectedAlert(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Alert Details
            </DialogTitle>
            <DialogDescription>Complete information about this health alert</DialogDescription>
          </DialogHeader>
          {selectedAlert && (
            <div className="space-y-4 mt-4">
              <div className={`p-4 rounded-xl border ${
                selectedAlert.severity === 'critical' ? 'bg-destructive/5 border-destructive/20' :
                selectedAlert.severity === 'high' ? 'bg-warning/5 border-warning/20' :
                selectedAlert.severity === 'medium' ? 'bg-primary/5 border-primary/20' :
                'bg-success/5 border-success/20'
              }`}>
                <p className="text-sm text-muted-foreground">Severity Level</p>
                <p className={`text-4xl font-bold uppercase ${
                  selectedAlert.severity === 'critical' ? 'text-destructive' :
                  selectedAlert.severity === 'high' ? 'text-warning' :
                  selectedAlert.severity === 'medium' ? 'text-primary' :
                  'text-success'
                }`}>{selectedAlert.severity}</p>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Alert Message</h4>
                <p className="text-sm">{selectedAlert.message}</p>
              </div>

              {selectedAlert.disease && (
                <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                  <p className="text-sm text-muted-foreground">Disease/Condition</p>
                  <p className="text-2xl font-bold text-warning">{selectedAlert.disease}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-lg font-semibold">{selectedAlert.subDistrictName}</p>
                  {selectedAlert.facilityName && <p className="text-sm text-muted-foreground mt-1">{selectedAlert.facilityName}</p>}
                </div>
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">Date & Time</p>
                  <p className="text-lg font-semibold">{new Date(selectedAlert.timestamp).toLocaleDateString()}</p>
                  <p className="text-sm text-muted-foreground mt-1">{new Date(selectedAlert.timestamp).toLocaleTimeString()}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Recommended Actions</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {selectedAlert.severity === 'critical' && (
                    <>
                      <li className="flex items-start gap-2"><span className="text-destructive">•</span> Immediate intervention required - deploy emergency response team</li>
                      <li className="flex items-start gap-2"><span className="text-destructive">•</span> Notify all relevant health authorities and facilities</li>
                      <li className="flex items-start gap-2"><span className="text-destructive">•</span> Activate outbreak containment protocols</li>
                    </>
                  )}
                  {selectedAlert.severity === 'high' && (
                    <>
                      <li className="flex items-start gap-2"><span className="text-warning">•</span> Conduct immediate investigation and assessment</li>
                      <li className="flex items-start gap-2"><span className="text-warning">•</span> Deploy additional medical resources to affected area</li>
                      <li className="flex items-start gap-2"><span className="text-warning">•</span> Increase surveillance and monitoring</li>
                    </>
                  )}
                  {selectedAlert.severity === 'medium' && (
                    <>
                      <li className="flex items-start gap-2"><span className="text-primary">•</span> Monitor situation closely for any escalation</li>
                      <li className="flex items-start gap-2"><span className="text-primary">•</span> Coordinate with local health workers</li>
                    </>
                  )}
                  <li className="flex items-start gap-2"><span className="text-primary">•</span> Update alert status and maintain communication</li>
                  <li className="flex items-start gap-2"><span className="text-primary">•</span> Document all actions taken for future reference</li>
                </ul>
              </div>

              {selectedAlert.disease && (
                <div className="p-4 rounded-xl bg-info/5 border border-info/20">
                  <h4 className="font-semibold text-sm mb-2">Disease Information</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedAlert.disease === 'Dengue' && 'Vector-borne disease - ensure mosquito control measures, eliminate breeding sites, and provide preventive education.'}
                    {selectedAlert.disease === 'Malaria' && 'Parasitic infection - distribute mosquito nets, conduct indoor residual spraying, and ensure timely diagnosis and treatment.'}
                    {selectedAlert.disease === 'Diarrhea' && 'Water-borne disease - ensure safe drinking water, promote hand hygiene, and provide ORS treatment.'}
                    {selectedAlert.disease === 'Tuberculosis' && 'Airborne infection - ensure DOTS compliance, contact tracing, and infection control measures.'}
                    {!['Dengue', 'Malaria', 'Diarrhea', 'Tuberculosis'].includes(selectedAlert.disease) && 'Follow standard disease control protocols and guidelines.'}
                  </p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;
