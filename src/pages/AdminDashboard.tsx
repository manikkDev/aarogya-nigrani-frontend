import HealthMap from "@/components/maps/HealthMap";
import PageStatus from "@/components/PageStatus";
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

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "लोकसंख्या / Population", value: `${(stats.totalPopulation / 100000).toFixed(1)}L`, icon: Users, color: "text-primary", sub: `${subDistricts.length} उपजिल्हे / sub-districts` },
          { label: "सक्रिय रुग्ण / Active Cases", value: (stats.activeCases.vectorBorne + stats.activeCases.waterBorne).toLocaleString(), icon: Activity, color: "text-destructive", sub: `कीटकजन्य:${stats.activeCases.vectorBorne} जलजन्य:${stats.activeCases.waterBorne}` },
          { label: "बेड भरणा / Bed Occupancy", value: `${stats.bedOccupancy.percentage}%`, icon: Bed, color: "text-info", sub: `${stats.bedOccupancy.occupied}/${stats.bedOccupancy.total} बेड वापरात` },
          { label: "लसीकरण / Immunisation", value: `${stats.immunizationRate}%`, icon: Syringe, color: "text-success", sub: "जिल्हा सरासरी / District avg" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
            className="stat-card group cursor-default"
          >
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">{s.label}</p>
              <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${s.color === 'text-primary' ? 'from-primary/10 to-primary/5' : s.color === 'text-destructive' ? 'from-destructive/10 to-destructive/5' : s.color === 'text-info' ? 'from-info/10 to-info/5' : 'from-success/10 to-success/5'} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                <s.icon className={`h-4 w-4 ${s.color}`} />
              </div>
            </div>
            <p className="mt-3 text-2xl font-display font-bold tabular-nums">{s.value}</p>
            <p className="text-[11px] text-muted-foreground mt-1.5 font-medium">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* ── Charts Row 1: Disease Trends + Distribution ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="chart-card"
        >
          <div className="chart-card-header">
            <div className="chart-card-title">
              <BarChart3 className="icon" />
              <h3>रोग ट्रेंड — साप्ताहिक / Disease Trend — Weekly</h3>
            </div>
          </div>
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
              <Area type="monotone" dataKey="vectorBorne" stroke="hsl(0,72%,51%)" fill="url(#fillV)" strokeWidth={2} name="Vector Borne" />
              <Area type="monotone" dataKey="waterBorne" stroke="hsl(217,91%,60%)" fill="url(#fillW)" strokeWidth={2} name="Water Borne" />
            </AreaChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground mt-2 text-center">📈 रेषा वर गेल्यास रुग्ण वाढत आहेत / Line going up = cases increasing</p>
        </motion.div>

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
              <h3>सक्रिय सूचना / Active Alerts</h3>
            </div>
            <Link to="/alerts" className="text-xs text-primary hover:underline flex items-center gap-1">
              All alerts <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-2.5 max-h-[380px] overflow-y-auto scrollbar-thin pr-1">
            {activeAlerts.slice(0, 6).map((alert) => {
              const sev = SEVERITY_MAP[alert.severity] || SEVERITY_MAP.low;
              return (
                <div key={alert.id} className={`rounded-xl border ${sev.border} ${sev.bg} p-4 transition-colors hover:bg-muted/40`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${sev.dot}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground leading-snug">{alert.message}</p>
                      <p className="text-[11px] text-muted-foreground mt-1.5">
                        {alert.subDistrictName} • {alert.type} • {new Date(alert.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wide font-semibold ${RISK_BADGE[alert.severity] || RISK_BADGE.low}`}>
                      {alert.severity}
                    </span>
                  </div>
                </div>
              );
            })}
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
    </div>
  );
};

export default AdminDashboard;
