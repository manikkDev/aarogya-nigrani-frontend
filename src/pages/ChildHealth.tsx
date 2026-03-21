import PageStatus from "@/components/PageStatus";
import { FALLBACK_IMMUNIZATION_DATA, FALLBACK_NUTRITION_DATA } from "@/data/realData";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Activity, AlertCircle, Baby, Heart, Shield, TrendingUp, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const COLORS = { severe: "hsl(0, 84%, 60%)", moderate: "hsl(38, 92%, 50%)", normal: "hsl(152, 60%, 36%)", primary: "hsl(230, 70%, 52%)" };

const ChildHealth = () => {
  const { data: nutritionData, isLoading: nutritionLoading, isError: nutritionError, refetch: refetchNutrition } = useQuery({ queryKey: ["nutrition-data"], queryFn: () => api.nutritionData() });
  const { data: immunizationData, isLoading: immunizationLoading, isError: immunizationError, refetch: refetchImmunization } = useQuery({ queryKey: ["immunization-records"], queryFn: () => api.immunizationRecords() });

  const nutritionRecords = ((nutritionData && (nutritionData as Record<string, unknown>[]).length > 0) ? nutritionData : FALLBACK_NUTRITION_DATA) as Record<string, unknown>[];
  const immunizationRecords = ((immunizationData && (immunizationData as Record<string, unknown>[]).length > 0) ? immunizationData : FALLBACK_IMMUNIZATION_DATA) as Record<string, unknown>[];
  const totalChildren = nutritionRecords.length;
  const severelyMalnourished = nutritionRecords.filter(r => String(r.nutrition_status).toLowerCase().includes("severe")).length;
  const moderatelyMalnourished = nutritionRecords.filter(r => String(r.nutrition_status).toLowerCase().includes("moderate")).length;
  const normalNutrition = totalChildren - severelyMalnourished - moderatelyMalnourished;
  const totalImmunizations = immunizationRecords.length;
  const fullyImmunized = immunizationRecords.filter(r => r.fully_immunized === true || r.fully_immunized === "true").length;
  const immunizationRate = totalImmunizations > 0 ? ((fullyImmunized / totalImmunizations) * 100).toFixed(1) : "0";

  const nutritionDistribution = [
    { name: "Severe", value: severelyMalnourished, fill: COLORS.severe },
    { name: "Moderate", value: moderatelyMalnourished, fill: COLORS.moderate },
    { name: "Normal", value: normalNutrition, fill: COLORS.normal },
  ];

  type AgeData = { total: number; malnourished: number; immunized: number };
  const ageGroups = nutritionRecords.reduce<Record<string, AgeData>>((acc, r: any) => {
    const age = Number(r.age_months || 0);
    let group = "0-6m";
    if (age > 6 && age <= 12) group = "6-12m";
    else if (age > 12 && age <= 24) group = "12-24m";
    else if (age > 24) group = "24+m";
    if (!acc[group]) acc[group] = { total: 0, malnourished: 0, immunized: 0 };
    acc[group].total += 1;
    if (String(r.nutrition_status).toLowerCase().includes("severe") || String(r.nutrition_status).toLowerCase().includes("moderate")) acc[group].malnourished += 1;
    return acc;
  }, {});

  immunizationRecords.forEach((r: any) => {
    const age = Number(r.age_months || 0);
    let group = "0-6m";
    if (age > 6 && age <= 12) group = "6-12m";
    else if (age > 12 && age <= 24) group = "12-24m";
    else if (age > 24) group = "24+m";
    if (ageGroups[group] && (r.fully_immunized === true || r.fully_immunized === "true")) ageGroups[group].immunized += 1;
  });

  const ageGroupData = Object.entries(ageGroups).map(([name, data]: [string, AgeData]) => ({ name, ...data }));

  type SubDistrictData = { children: number; malnourished: number; immunized: number };
  const subDistrictPerformance = nutritionRecords.reduce<Record<string, SubDistrictData>>((acc, r: any) => {
    const sd = String(r.sub_district || "Unknown");
    if (!acc[sd]) acc[sd] = { children: 0, malnourished: 0, immunized: 0 };
    acc[sd].children += 1;
    if (String(r.nutrition_status).toLowerCase().includes("severe") || String(r.nutrition_status).toLowerCase().includes("moderate")) acc[sd].malnourished += 1;
    return acc;
  }, {});

  immunizationRecords.forEach((r: any) => {
    const sd = String(r.sub_district || "Unknown");
    if (subDistrictPerformance[sd] && (r.fully_immunized === true || r.fully_immunized === "true")) subDistrictPerformance[sd].immunized += 1;
  });

  const performanceData = Object.entries(subDistrictPerformance)
    .map(([name, data]: [string, SubDistrictData]) => ({
      name: name.length > 15 ? name.substring(0, 15) + "…" : name,
      fullName: name,
      ...data,
      malnutritionRate: data.children > 0 ? ((data.malnourished / data.children) * 100).toFixed(1) : "0",
    }))
    .sort((a, b) => b.children - a.children)
    .slice(0, 10);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="page-header">
        <div className="page-header-icon bg-gradient-to-br from-sky-500 to-blue-600">
          <Baby className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">बाल आरोग्य</h1>
          <p className="text-lg text-muted-foreground font-medium">Child Health</p>
          <p className="text-muted-foreground text-sm">वाढ ट्रॅकिंग • पोषण निरीक्षण • लसीकरण नोंदी / Growth tracking • Nutrition monitoring • Vaccination records</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "मुले निरीक्षणात / Monitored", value: totalChildren.toLocaleString(), icon: Users, color: "text-primary", sub: "5 वर्षाखालील / Under 5 years" },
          { label: "कुपोषित / Malnourished", value: (severelyMalnourished + moderatelyMalnourished).toLocaleString(), icon: AlertCircle, color: "text-destructive", sub: totalChildren > 0 ? `एकूणच्या ${((severelyMalnourished + moderatelyMalnourished) / totalChildren * 100).toFixed(1)}%` : "0%" },
          { label: "पूर्ण लसीकरण / Fully Immunized", value: fullyImmunized.toLocaleString(), icon: Shield, color: "text-success", sub: `${immunizationRate}% कव्हरेज` },
          { label: "गंभीर प्रकरणे / Severe Cases", value: severelyMalnourished.toLocaleString(), icon: Activity, color: "text-warning", sub: "हस्तक्षेप आवश्यक / Require intervention" },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="stat-card">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">{s.label}</p>
              <s.icon className={`h-4 w-4 ${s.color}`} />
            </div>
            <p className="mt-2 text-2xl font-display font-bold">{s.value}</p>
            <p className="text-[11px] text-muted-foreground mt-1">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="chart-card">
          <div className="chart-card-header"><div className="chart-card-title"><Heart className="icon text-destructive" /><h3>पोषण स्थिती / Nutrition Status</h3></div></div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie 
                data={nutritionDistribution} 
                cx="50%" 
                cy="50%" 
                innerRadius={60} 
                outerRadius={90} 
                dataKey="value" 
                paddingAngle={4} 
                label={({ name, value }) => `${name}: ${value}`}
                labelLine={{ stroke: 'hsl(var(--muted-foreground))', strokeWidth: 1 }}
              >
                {nutritionDistribution.map((entry, i) => (<Cell key={i} fill={entry.fill} />))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground mt-2 text-center">🔴 लाल = गंभीर कुपोषण | 🟡 पिवळा = मध्यम | 🟢 हिरवा = सामान्य / Red = severe | Yellow = moderate | Green = normal</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="chart-card">
          <div className="chart-card-header"><div className="chart-card-title"><TrendingUp className="icon" /><h3>वयोगट विश्लेषण / Age Group Analysis</h3></div></div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={ageGroupData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="total" fill={COLORS.primary} name="Total" radius={[4, 4, 0, 0]} />
              <Bar dataKey="malnourished" fill={COLORS.severe} name="Malnourished" radius={[4, 4, 0, 0]} />
              <Bar dataKey="immunized" fill={COLORS.normal} name="Immunized" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="chart-card">
        <div className="chart-card-header"><div className="chart-card-title"><Users className="icon" /><h3>उपजिल्हा कामगिरी / Sub-district Performance</h3></div></div>
        <ResponsiveContainer width="100%" height={380}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-35} textAnchor="end" height={80} />
            <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="children" fill={COLORS.primary} name="Total" radius={[4, 4, 0, 0]} />
            <Bar dataKey="malnourished" fill={COLORS.severe} name="Malnourished" radius={[4, 4, 0, 0]} />
            <Bar dataKey="immunized" fill={COLORS.normal} name="Immunized" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="chart-card">
        <div className="chart-card-header"><div className="chart-card-title"><AlertCircle className="icon text-destructive" /><h3>उपजिल्हा आरोग्य मापदंड / Sub-district Health Metrics</h3></div></div>
        <div className="overflow-x-auto">
          <table className="premium-table w-full table-fixed">
            <colgroup>
              <col style={{ width: '24%' }} />
              <col style={{ width: '13%' }} />
              <col style={{ width: '16%' }} />
              <col style={{ width: '14%' }} />
              <col style={{ width: '16%' }} />
              <col style={{ width: '17%' }} />
            </colgroup>
            <thead>
              <tr>
                <th className="text-left">Sub-district</th>
                <th className="text-right">Children</th>
                <th className="text-right">Malnourished</th>
                <th className="text-right">Immunized</th>
                <th className="text-right">Malnutrition %</th>
                <th className="text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {performanceData.map((row, i) => {
                const rate = Number(row.malnutritionRate);
                return (
                  <tr key={i}>
                    <td className="text-left font-medium text-foreground">{row.fullName}</td>
                    <td className="text-right tabular-nums text-muted-foreground">{row.children}</td>
                    <td className="text-right tabular-nums text-destructive font-semibold">{row.malnourished}</td>
                    <td className="text-right tabular-nums text-success font-semibold">{row.immunized}</td>
                    <td className="text-right tabular-nums text-muted-foreground">{row.malnutritionRate}%</td>
                    <td className="text-center">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wide font-semibold ${rate > 30 ? "bg-red-500/15 text-red-400 border border-red-500/25" : rate > 15 ? "bg-orange-500/15 text-orange-400 border border-orange-500/25" : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"}`}>
                        {rate > 30 ? "Critical" : rate > 15 ? "Alert" : "Good"}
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

export default ChildHealth;
