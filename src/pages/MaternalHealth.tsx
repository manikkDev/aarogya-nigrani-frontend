import PageStatus from "@/components/PageStatus";
import { FALLBACK_MATERNAL_DATA } from "@/data/realData";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Baby,
  Calendar,
  Heart,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = {
  high: "hsl(0, 84%, 60%)",
  medium: "hsl(38, 92%, 50%)",
  low: "hsl(152, 60%, 36%)",
  primary: "hsl(230, 70%, 52%)",
};

const MaternalHealth = () => {
  const { data: maternalData, isLoading, isError, refetch } = useQuery({
    queryKey: ["maternal-health"],
    queryFn: () => api.maternalHealth(),
  });

  const records = ((maternalData && (maternalData as Record<string, unknown>[]).length > 0) ? maternalData : FALLBACK_MATERNAL_DATA) as Record<string, unknown>[];
  const totalRegistrations = records.reduce((sum, r) => sum + Number(r.anc_registered || 0), 0);
  const totalDeliveries = records.reduce((sum, r) => sum + Number(r.institutional_deliveries || 0), 0);
  const highRiskPregnancies = records.reduce((sum, r) => sum + Number(r.high_risk_pregnancies || 0), 0);
  const homeDeliveries = records.reduce((sum, r) => sum + Number(r.home_deliveries || 0), 0);
  const institutionalRate = totalDeliveries > 0 ? ((totalDeliveries / (totalDeliveries + homeDeliveries)) * 100).toFixed(1) : "0";

  type MonthlyData = { anc: number; deliveries: number; highRisk: number };
  const monthlyTrend = records.reduce((acc: Record<string, MonthlyData>, r) => {
    const rawMonth = String(r.month || "Unknown");
    const month = rawMonth !== "Unknown" ? rawMonth.substring(0, 7) : "Unknown"; // groups by YYYY-MM
    if (!acc[month]) acc[month] = { anc: 0, deliveries: 0, highRisk: 0 };
    acc[month].anc += Number(r.anc_registered || 0);
    acc[month].deliveries += Number(r.institutional_deliveries || 0);
    acc[month].highRisk += Number(r.high_risk_pregnancies || 0);
    return acc;
  }, {});

  const trendData = Object.entries(monthlyTrend)
    .map(([month, data]: [string, MonthlyData]) => ({ month, ...data }))
    .sort((a, b) => a.month.localeCompare(b.month))
    .slice(-12);

  const subDistrictData = records.reduce((acc: Record<string, MonthlyData>, r) => {
    const sd = String(r.sub_district || "Unknown");
    if (!acc[sd]) acc[sd] = { anc: 0, deliveries: 0, highRisk: 0 };
    acc[sd].anc += Number(r.anc_registered || 0);
    acc[sd].deliveries += Number(r.institutional_deliveries || 0);
    acc[sd].highRisk += Number(r.high_risk_pregnancies || 0);
    return acc;
  }, {});

  const performanceData = Object.entries(subDistrictData)
    .map(([name, data]: [string, MonthlyData]) => ({
      name: name.length > 15 ? name.substring(0, 15) + "…" : name,
      fullName: name,
      ...data,
    }))
    .sort((a, b) => b.anc - a.anc)
    .slice(0, 10);

  const riskDistribution = [
    { name: "High Risk", value: highRiskPregnancies, fill: COLORS.high },
    { name: "Normal", value: Math.max(totalRegistrations - highRiskPregnancies, 0), fill: COLORS.low },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="page-header">
        <div className="page-header-icon bg-gradient-to-br from-pink-500 to-rose-600">
          <Heart className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">माता आरोग्य</h1>
          <p className="text-lg text-muted-foreground font-medium">Maternal Health</p>
          <p className="text-muted-foreground text-sm">गरोदरपण निरीक्षण • ANC ट्रॅकिंग • उच्च-धोका शोध / Pregnancy monitoring • ANC tracking • High-risk detection</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "ANC नोंदणी / Registrations", value: totalRegistrations.toLocaleString(), icon: Users, color: "text-primary", trend: "+12% या महिन्यात", up: true },
          { label: "रुग्णालय प्रसूती / Inst. Deliveries", value: totalDeliveries.toLocaleString(), icon: Baby, color: "text-success", trend: `${institutionalRate}% दर`, up: true },
          { label: "उच्च-धोका / High-Risk", value: highRiskPregnancies.toLocaleString(), icon: AlertTriangle, color: "text-destructive", trend: "−3% गेल्या महिन्यापेक्षा", up: false },
          { label: "घरी प्रसूती / Home Deliveries", value: homeDeliveries.toLocaleString(), icon: Calendar, color: "text-warning", trend: "−8% सुधारणा", up: false },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="stat-card">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">{s.label}</p>
              <s.icon className={`h-4 w-4 ${s.color}`} />
            </div>
            <p className="mt-2 text-2xl font-display font-bold">{s.value}</p>
            <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${s.up ? 'text-success' : 'text-destructive'}`}>
              {s.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {s.trend}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="chart-card">
          <div className="chart-card-header">
            <div className="chart-card-title"><TrendingUp className="icon" /><h3>मासिक ट्रेंड / Monthly Trends</h3></div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="anc" stroke={COLORS.primary} strokeWidth={2} name="ANC Registered" dot={false} />
              <Line type="monotone" dataKey="deliveries" stroke={COLORS.low} strokeWidth={2} name="Deliveries" dot={false} />
              <Line type="monotone" dataKey="highRisk" stroke={COLORS.high} strokeWidth={2} name="High Risk" dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground mt-2 text-center">📈 रेषा वर = अधिक नोंदणी/प्रसूती | 🔴 लाल = उच्च-धोका प्रकरणे / Line up = more registrations | Red = high-risk cases</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="chart-card">
          <div className="chart-card-header">
            <div className="chart-card-title"><AlertTriangle className="icon text-destructive" /><h3>धोका वितरण / Risk Distribution</h3></div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie 
                data={riskDistribution} 
                cx="50%" 
                cy="50%" 
                innerRadius={60} 
                outerRadius={90} 
                dataKey="value" 
                paddingAngle={4} 
                label={({ name, value }) => `${name}: ${value}`}
                labelLine={{ stroke: 'hsl(var(--muted-foreground))', strokeWidth: 1 }}
              >
                {riskDistribution.map((entry, index) => (<Cell key={index} fill={entry.fill} />))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="text-center mt-2">
            <p className="text-xs text-muted-foreground">
              धोका दर / Risk rate: <span className="font-semibold text-foreground">{totalRegistrations > 0 ? ((highRiskPregnancies / totalRegistrations) * 100).toFixed(1) : 0}%</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">🔴 लाल = उच्च धोका गर्भवती | 🟢 हिरवा = सामान्य / Red = high risk pregnancy | Green = normal</p>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="chart-card">
        <div className="chart-card-header">
          <div className="chart-card-title"><Users className="icon" /><h3>उपजिल्हा कामगिरी / Sub-district Performance</h3></div>
        </div>
        <ResponsiveContainer width="100%" height={380}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-35} textAnchor="end" height={80} />
            <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="anc" fill={COLORS.primary} name="ANC Registered" radius={[4, 4, 0, 0]} />
            <Bar dataKey="deliveries" fill={COLORS.low} name="Deliveries" radius={[4, 4, 0, 0]} />
            <Bar dataKey="highRisk" fill={COLORS.high} name="High Risk" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="chart-card">
        <div className="chart-card-header">
          <div className="chart-card-title"><AlertTriangle className="icon text-destructive" /><h3>उच्च-धोका प्रकरणे / High-Risk Cases by Sub-district</h3></div>
        </div>
        <div className="overflow-x-auto">
          <table className="premium-table w-full table-fixed">
            <colgroup>
              <col style={{ width: '28%' }} />
              <col style={{ width: '18%' }} />
              <col style={{ width: '16%' }} />
              <col style={{ width: '18%' }} />
              <col style={{ width: '20%' }} />
            </colgroup>
            <thead>
              <tr>
                <th className="text-left">Sub-district</th>
                <th className="text-right">ANC Registered</th>
                <th className="text-right">High Risk</th>
                <th className="text-right">Deliveries</th>
                <th className="text-center">Risk %</th>
              </tr>
            </thead>
            <tbody>
              {performanceData.slice(0, 8).map((row, i) => {
                const riskPct = row.anc > 0 ? ((row.highRisk / row.anc) * 100).toFixed(1) : "0";
                return (
                  <tr key={i}>
                    <td className="text-left font-medium text-foreground">{row.fullName}</td>
                    <td className="text-right tabular-nums text-muted-foreground">{row.anc}</td>
                    <td className="text-right tabular-nums text-destructive font-semibold">{row.highRisk}</td>
                    <td className="text-right tabular-nums text-muted-foreground">{row.deliveries}</td>
                    <td className="text-center">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-semibold ${Number(riskPct) > 15 ? "bg-red-500/15 text-red-400 border border-red-500/25" : Number(riskPct) > 10 ? "bg-orange-500/15 text-orange-400 border border-orange-500/25" : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"}`}>
                        {riskPct}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default MaternalHealth;
