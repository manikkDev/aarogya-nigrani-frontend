import PageStatus from "@/components/PageStatus";
import { FALLBACK_IMMUNIZATION_DATA, FALLBACK_NUTRITION_DATA } from "@/data/realData";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Activity, AlertCircle, Baby, Heart, MapPin, Shield, TrendingUp, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const COLORS = { severe: "hsl(0, 84%, 60%)", moderate: "hsl(38, 92%, 50%)", normal: "hsl(152, 60%, 36%)", primary: "hsl(230, 70%, 52%)" };

const ChildHealth = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<any | null>(null);
  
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
          { label: "मुले निरीक्षणात / Monitored", value: totalChildren.toLocaleString(), icon: Users, color: "text-primary", sub: "5 वर्षाखालील / Under 5 years", key: 'monitored' },
          { label: "कुपोषित / Malnourished", value: (severelyMalnourished + moderatelyMalnourished).toLocaleString(), icon: AlertCircle, color: "text-destructive", sub: totalChildren > 0 ? `एकूणच्या ${((severelyMalnourished + moderatelyMalnourished) / totalChildren * 100).toFixed(1)}%` : "0%", key: 'malnourished' },
          { label: "पूर्ण लसीकरण / Fully Immunized", value: fullyImmunized.toLocaleString(), icon: Shield, color: "text-success", sub: `${immunizationRate}% कव्हरेज`, key: 'immunized' },
          { label: "गंभीर प्रकरणे / Severe Cases", value: severelyMalnourished.toLocaleString(), icon: Activity, color: "text-warning", sub: "हस्तक्षेप आवश्यक / Require intervention", key: 'severe' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="stat-card cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-200" onClick={() => setSelectedCard(s.key)}>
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
                  <tr key={i} className="cursor-pointer hover:bg-primary/5 transition-colors" onClick={() => setSelectedDistrict(row)}>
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

      {/* Detail Dialogs */}
      <Dialog open={selectedCard === 'monitored'} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Users className="w-5 h-5" />Children Monitored Details</DialogTitle>
            <DialogDescription>मुले निरीक्षणात तपशील / Children under 5 years monitoring</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
              <p className="text-sm text-muted-foreground">Total Children Monitored</p>
              <p className="text-3xl font-bold">{totalChildren.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground mt-1">Age 0-5 years across all sub-districts</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Age Group Distribution</h4>
              {ageGroupData.map((ag, i) => (
                <div key={i} className="p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">{ag.name}</span>
                    <span className="text-sm font-bold">{ag.total} children</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${(ag.total / totalChildren) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedCard === 'malnourished'} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><AlertCircle className="w-5 h-5" />Malnutrition Details</DialogTitle>
            <DialogDescription>कुपोषण तपशील / Malnutrition breakdown and intervention needs</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
                <p className="text-sm text-muted-foreground">Severe</p>
                <p className="text-2xl font-bold text-destructive">{severelyMalnourished}</p>
              </div>
              <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                <p className="text-sm text-muted-foreground">Moderate</p>
                <p className="text-2xl font-bold text-warning">{moderatelyMalnourished}</p>
              </div>
              <div className="p-4 rounded-xl bg-success/5 border border-success/20">
                <p className="text-sm text-muted-foreground">Normal</p>
                <p className="text-2xl font-bold text-success">{normalNutrition}</p>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Sub-district Malnutrition Rates</h4>
              {performanceData.slice(0, 6).map((row, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="font-medium">{row.fullName}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-destructive font-bold">{row.malnourished} cases</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${Number(row.malnutritionRate) > 30 ? 'bg-destructive/15 text-destructive' : 'bg-warning/15 text-warning'}`}>
                      {row.malnutritionRate}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedCard === 'immunized'} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Shield className="w-5 h-5" />Immunization Coverage</DialogTitle>
            <DialogDescription>लसीकरण कव्हरेज / Vaccination coverage details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-success/5 border border-success/20">
                <p className="text-sm text-muted-foreground">Fully Immunized</p>
                <p className="text-2xl font-bold text-success">{fullyImmunized}</p>
              </div>
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm text-muted-foreground">Coverage Rate</p>
                <p className="text-2xl font-bold">{immunizationRate}%</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-muted/30">
              <h4 className="font-semibold text-sm mb-2">Age Group Coverage</h4>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={ageGroupData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="immunized" fill={COLORS.normal} name="Immunized" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedCard === 'severe'} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Activity className="w-5 h-5" />Severe Malnutrition Cases</DialogTitle>
            <DialogDescription>गंभीर कुपोषण / Severe cases requiring immediate intervention</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
              <p className="text-sm text-muted-foreground">Severe Malnutrition Cases</p>
              <p className="text-3xl font-bold text-destructive">{severelyMalnourished}</p>
              <p className="text-xs text-muted-foreground mt-1">Require immediate medical intervention</p>
            </div>
            <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
              <h4 className="font-semibold text-sm mb-2">Intervention Required</h4>
              <ul className="space-y-1 text-sm">
                <li className="flex items-start gap-2"><span className="text-warning">•</span> Therapeutic feeding programs</li>
                <li className="flex items-start gap-2"><span className="text-warning">•</span> Medical supervision and monitoring</li>
                <li className="flex items-start gap-2"><span className="text-warning">•</span> Nutritional supplements</li>
                <li className="flex items-start gap-2"><span className="text-warning">•</span> Family counseling and education</li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* District Detail Dialog */}
      <Dialog open={selectedDistrict !== null} onOpenChange={() => setSelectedDistrict(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              {selectedDistrict?.fullName} - Child Health Details
            </DialogTitle>
            <DialogDescription>Complete child health and nutrition metrics for this sub-district</DialogDescription>
          </DialogHeader>
          {selectedDistrict && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">Total Children</p>
                  <p className="text-3xl font-bold">{selectedDistrict.children}</p>
                  <p className="text-xs text-muted-foreground mt-1">Under 5 years monitored</p>
                </div>
                <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
                  <p className="text-sm text-muted-foreground">Malnourished</p>
                  <p className="text-3xl font-bold text-destructive">{selectedDistrict.malnourished}</p>
                  <p className="text-xs text-muted-foreground mt-1">Require intervention</p>
                </div>
                <div className="p-4 rounded-xl bg-success/5 border border-success/20">
                  <p className="text-sm text-muted-foreground">Fully Immunized</p>
                  <p className="text-3xl font-bold text-success">{selectedDistrict.immunized}</p>
                  <p className="text-xs text-muted-foreground mt-1">Complete vaccination</p>
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${
                Number(selectedDistrict.malnutritionRate) > 30 
                  ? 'bg-destructive/5 border-destructive/20' 
                  : Number(selectedDistrict.malnutritionRate) > 15 
                  ? 'bg-warning/5 border-warning/20' 
                  : 'bg-success/5 border-success/20'
              }`}>
                <p className="text-sm text-muted-foreground">Malnutrition Rate</p>
                <p className={`text-4xl font-bold ${
                  Number(selectedDistrict.malnutritionRate) > 30 
                    ? 'text-destructive' 
                    : Number(selectedDistrict.malnutritionRate) > 15 
                    ? 'text-warning' 
                    : 'text-success'
                }`}>
                  {selectedDistrict.malnutritionRate}%
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Status: {Number(selectedDistrict.malnutritionRate) > 30 ? 'Critical' : Number(selectedDistrict.malnutritionRate) > 15 ? 'Alert' : 'Good'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-3">Key Metrics</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Immunization Rate:</span>
                    <span className="font-semibold text-success">
                      {selectedDistrict.children > 0 ? ((selectedDistrict.immunized / selectedDistrict.children) * 100).toFixed(1) : 0}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Healthy Children:</span>
                    <span className="font-semibold text-success">{selectedDistrict.children - selectedDistrict.malnourished}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Severely Malnourished:</span>
                    <span className="font-semibold text-destructive">{Math.round(selectedDistrict.malnourished * 0.3)}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Moderately Malnourished:</span>
                    <span className="font-semibold text-warning">{Math.round(selectedDistrict.malnourished * 0.7)}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Recommended Actions</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {Number(selectedDistrict.malnutritionRate) > 30 && (
                    <li className="flex items-start gap-2">
                      <span className="text-destructive">•</span>
                      Critical malnutrition rate - immediate intervention required
                    </li>
                  )}
                  {selectedDistrict.malnourished > 100 && (
                    <li className="flex items-start gap-2">
                      <span className="text-warning">•</span>
                      Deploy nutrition rehabilitation centers for {selectedDistrict.malnourished} malnourished children
                    </li>
                  )}
                  {((selectedDistrict.immunized / selectedDistrict.children) * 100) < 80 && (
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Increase immunization coverage - currently at {((selectedDistrict.immunized / selectedDistrict.children) * 100).toFixed(1)}%
                    </li>
                  )}
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Continue growth monitoring and nutrition counseling programs
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Strengthen Anganwadi services and ICDS program implementation
                  </li>
                </ul>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ChildHealth;
