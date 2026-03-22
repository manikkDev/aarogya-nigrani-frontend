import { FALLBACK_ELDERLY_DATA, NCD_MONTHLY_TRENDS } from "@/data/realData";
import { motion } from "framer-motion";
import { Activity, AlertCircle, AlertTriangle, CheckCircle2, Heart, MapPin, Pill, TrendingDown, TrendingUp, UserCheck, Users } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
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
  diabetes: "hsl(38,92%,50%)",
  hypertension: "hsl(0,84%,60%)",
  heart: "hsl(262,83%,58%)",
  normal: "hsl(142,71%,45%)",
  comorbid: "hsl(210,100%,52%)",
};

const RISK_BADGE: Record<string, string> = {
  high: "bg-red-500/15 text-red-400 border border-red-500/25",
  medium: "bg-amber-500/15 text-amber-400 border border-amber-500/25",
  low: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
};

const ElderlyHealth = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<any | null>(null);
  const data = FALLBACK_ELDERLY_DATA;

  const totalElderly = data.reduce((s, d) => s + d.total_elderly, 0);
  const totalDiabetes = data.reduce((s, d) => s + d.diabetes_cases, 0);
  const totalHypertension = data.reduce((s, d) => s + d.hypertension_cases, 0);
  const totalComorbid = data.reduce((s, d) => s + d.comorbid_cases, 0);
  const totalHeartDisease = data.reduce((s, d) => s + d.heart_disease, 0);
  const totalOnMedication = data.reduce((s, d) => s + d.on_medication, 0);
  const totalFollowUpPending = data.reduce((s, d) => s + d.follow_up_pending, 0);
  const totalHomeVisit = data.reduce((s, d) => s + d.home_visit_needed, 0);
  const avgScreening = Math.round(data.reduce((s, d) => s + d.screening_coverage, 0) / data.length);

  const highRisk = data.filter(d => d.risk_level === "high");
  const riskCounts = { high: 0, medium: 0, low: 0 };
  data.forEach(d => riskCounts[d.risk_level as keyof typeof riskCounts]++);

  const ncdDistribution = [
    { name: "Diabetes Only", value: totalDiabetes - totalComorbid, fill: COLORS.diabetes },
    { name: "Hypertension Only", value: totalHypertension - totalComorbid, fill: COLORS.hypertension },
    { name: "Both (Comorbid)", value: totalComorbid, fill: COLORS.comorbid },
    { name: "Heart Disease", value: totalHeartDisease, fill: COLORS.heart },
  ];

  const barData = data.map(d => ({
    name: d.sub_district.split(" ")[0],
    fullName: d.sub_district,
    diabetes: d.diabetes_cases,
    hypertension: d.hypertension_cases,
    comorbid: d.comorbid_cases,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Header */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="page-header">
        <div className="page-header-icon bg-gradient-to-br from-violet-500 to-indigo-600">
          <Heart className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">Elderly Health & NCDs</h1>
          <p className="text-muted-foreground text-sm">
            Non-communicable disease monitoring for elderly population (60+) across Solapur district
          </p>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            label: "वयोवृद्ध (60+) / Elderly",
            value: totalElderly.toLocaleString(),
            icon: Users,
            color: "text-primary",
            trend: "+4% या वर्षी",
            up: true,
            key: 'total'
          },
          {
            label: "मधुमेह / Diabetes",
            value: `${(totalDiabetes / totalElderly * 100).toFixed(1)}%`,
            icon: Activity,
            color: "text-destructive",
            trend: `${totalDiabetes.toLocaleString()} प्रकरणे`,
            up: false,
            key: 'diabetes'
          },
          {
            label: "उच्च रक्तदाब / Hypertension",
            value: `${(totalHypertension / totalElderly * 100).toFixed(1)}%`,
            icon: Heart,
            color: "text-warning",
            trend: `${totalHypertension.toLocaleString()} प्रकरणे`,
            up: false,
            key: 'hypertension'
          },
          {
            label: "सह-रुग्णता / Comorbidity",
            value: `${(totalComorbid / totalElderly * 100).toFixed(1)}%`,
            icon: Pill,
            color: "text-success",
            trend: "दोन्ही स्थिती / Both conditions",
            up: false,
            key: 'comorbidity'
          },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="stat-card cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            onClick={() => setSelectedCard(s.key)}
          >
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

      {/* Alert Banner */}
      {highRisk.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-4 rounded-xl border border-red-500/30 bg-red-500/5 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm text-red-400">
              {highRisk.length} sub-district{highRisk.length > 1 ? "s" : ""} with critically high NCD burden — immediate screening scale-up required
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {highRisk.map(d => d.sub_district).join(", ")} — {totalFollowUpPending.toLocaleString()} patients have pending follow-ups and {totalHomeVisit.toLocaleString()} need home visits.
            </p>
          </div>
        </motion.div>
      )}

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* NCD Trend */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="chart-card">
          <div className="chart-card-header">
            <div className="chart-card-title"><TrendingUp className="icon" /><h3>NCD Prevalence — 6 Month Trend</h3></div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={NCD_MONTHLY_TRENDS}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} unit="%" />
              <Tooltip formatter={(v) => [`${v}%`, ""]} />
              <Legend />
              <Line type="monotone" dataKey="diabetes" stroke={COLORS.diabetes} strokeWidth={2} name="Diabetes %" dot={{ r: 3 }} />
              <Line type="monotone" dataKey="hypertension" stroke={COLORS.hypertension} strokeWidth={2} name="Hypertension %" dot={{ r: 3 }} />
              <Line type="monotone" dataKey="heart" stroke={COLORS.heart} strokeWidth={2} name="Heart Disease %" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* NCD Distribution Pie */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="chart-card">
          <div className="chart-card-header">
            <div className="chart-card-title"><Activity className="icon" /><h3>NCD Distribution</h3></div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={ncdDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={95}
                dataKey="value"
                paddingAngle={4}
                label={({ name, value }) => `${name.split(" ")[0]}: ${value.toLocaleString()}`}
                labelLine={{ stroke: "hsl(var(--muted-foreground))", strokeWidth: 1 }}
              >
                {ncdDistribution.map((entry, i) => (<Cell key={i} fill={entry.fill} />))}
              </Pie>
              <Tooltip formatter={(v: number) => v.toLocaleString()} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Diabetes & Hypertension by Sub-district */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="chart-card">
        <div className="chart-card-header">
          <div className="chart-card-title"><Heart className="icon text-destructive" /><h3>Diabetes & Hypertension by Sub-district</h3></div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="diabetes" fill={COLORS.diabetes} name="Diabetes" radius={[4, 4, 0, 0]} />
            <Bar dataKey="hypertension" fill={COLORS.hypertension} name="Hypertension" radius={[4, 4, 0, 0]} />
            <Bar dataKey="comorbid" fill={COLORS.comorbid} name="Both (Comorbid)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            icon: CheckCircle2,
            label: "Patients on Medication",
            value: totalOnMedication.toLocaleString(),
            desc: `${((totalOnMedication / (totalDiabetes + totalHypertension)) * 100).toFixed(0)}% of diagnosed patients receiving treatment`,
            color: "text-success",
            bg: "bg-success/10",
          },
          {
            icon: AlertCircle,
            label: "Pending Follow-ups",
            value: totalFollowUpPending.toLocaleString(),
            desc: "Patients who missed scheduled medication review",
            color: "text-warning",
            bg: "bg-warning/10",
          },
          {
            icon: Users,
            label: "Home Visits Needed",
            value: totalHomeVisit.toLocaleString(),
            desc: "Immobile/bedridden elderly requiring ASHA home visits",
            color: "text-destructive",
            bg: "bg-destructive/10",
          },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 + i * 0.05 }}
            className="chart-card"
          >
            <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-3`}>
              <item.icon className={`w-6 h-6 ${item.color}`} />
            </div>
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">{item.label}</p>
            <p className="text-3xl font-display font-bold mt-1">{item.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Sub-district Table */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="chart-card">
        <div className="chart-card-header">
          <div className="chart-card-title"><Activity className="icon" /><h3>Sub-district NCD Metrics</h3></div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {Object.entries(riskCounts).map(([level, count]) => (
              <span key={level} className={`rounded-full px-2 py-0.5 ${RISK_BADGE[level]}`}>
                {level}: {count}
              </span>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="premium-table w-full table-fixed">
            <colgroup>
              <col style={{ width: "18%" }} />
              <col style={{ width: "11%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "9%" }} />
            </colgroup>
            <thead>
              <tr>
                <th className="text-left">Sub-district</th>
                <th className="text-right">Elderly</th>
                <th className="text-right">Diabetes</th>
                <th className="text-right">Hypertension</th>
                <th className="text-right">Comorbid</th>
                <th className="text-right">Screening %</th>
                <th className="text-right">Follow-ups</th>
                <th className="text-center">Risk</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i} className="cursor-pointer hover:bg-primary/5 transition-colors" onClick={() => setSelectedDistrict(row)}>
                  <td className="text-left font-medium text-foreground">{row.sub_district}</td>
                  <td className="text-right tabular-nums text-muted-foreground">{row.total_elderly.toLocaleString()}</td>
                  <td className="text-right tabular-nums text-warning font-semibold">{row.diabetes_cases.toLocaleString()}</td>
                  <td className="text-right tabular-nums text-destructive font-semibold">{row.hypertension_cases.toLocaleString()}</td>
                  <td className="text-right tabular-nums text-muted-foreground">{row.comorbid_cases.toLocaleString()}</td>
                  <td
                    className="text-right tabular-nums font-semibold"
                    style={{ color: row.screening_coverage >= 75 ? "hsl(142,71%,45%)" : row.screening_coverage >= 60 ? "hsl(38,92%,50%)" : "hsl(0,84%,60%)" }}
                  >
                    {row.screening_coverage}%
                  </td>
                  <td className="text-right tabular-nums text-warning">{row.follow_up_pending.toLocaleString()}</td>
                  <td className="text-center">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wide font-semibold ${RISK_BADGE[row.risk_level]}`}>
                      {row.risk_level}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Recommended Interventions */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="chart-card">
        <div className="chart-card-header">
          <div className="chart-card-title"><CheckCircle2 className="icon text-primary" /><h3>Recommended Interventions</h3></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            {
              action: "Scale up NCD screening camps (BP + Blood Sugar)",
              where: "Pandharpur, Sangole, Mangalvedhe (screening <60%)",
              for_whom: "All adults 40+ years; priority: elderly 60+",
              priority: "critical",
            },
            {
              action: "Ensure uninterrupted medicine supply for chronic patients",
              where: "All PHCs and CHCs across 12 sub-districts",
              for_whom: `${totalOnMedication.toLocaleString()} patients on diabetes/hypertension medication`,
              priority: "critical",
            },
            {
              action: "Dispatch ASHA workers for home visits",
              where: "All high-risk sub-districts",
              for_whom: `${totalHomeVisit.toLocaleString()} bedridden/immobile elderly patients`,
              priority: "high",
            },
            {
              action: "Clear pending follow-up appointments",
              where: "CHC & SDH level facilities",
              for_whom: `${totalFollowUpPending.toLocaleString()} patients with missed medication reviews`,
              priority: "high",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl border ${
                item.priority === "critical"
                  ? "border-red-500/25 bg-red-500/5"
                  : "border-orange-500/25 bg-orange-500/5"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <p className="font-semibold text-sm">{item.action}</p>
                <span
                  className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] uppercase font-semibold ${
                    item.priority === "critical"
                      ? "bg-red-500/15 text-red-400"
                      : "bg-orange-500/15 text-orange-400"
                  }`}
                >
                  {item.priority}
                </span>
              </div>
              <p className="text-xs text-muted-foreground"><span className="font-medium text-foreground">Where:</span> {item.where}</p>
              <p className="text-xs text-muted-foreground mt-0.5"><span className="font-medium text-foreground">For whom:</span> {item.for_whom}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Detail Dialogs */}
      <Dialog open={selectedCard === 'total'} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Users className="w-5 h-5" />Elderly Population Details</DialogTitle>
            <DialogDescription>वयोवृद्ध लोकसंख्या तपशील / Age 60+ population breakdown</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
              <p className="text-sm text-muted-foreground">Total Elderly Population</p>
              <p className="text-3xl font-bold">{totalElderly.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground mt-1">Age 60+ years across all sub-districts</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-success/5 border border-success/20">
                <p className="text-sm text-muted-foreground">On Medication</p>
                <p className="text-2xl font-bold text-success">{totalOnMedication.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                <p className="text-sm text-muted-foreground">Follow-up Pending</p>
                <p className="text-2xl font-bold text-warning">{totalFollowUpPending.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedCard === 'diabetes'} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Activity className="w-5 h-5" />Diabetes Cases Details</DialogTitle>
            <DialogDescription>मधुमेह प्रकरणे / Diabetes prevalence and management</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
                <p className="text-sm text-muted-foreground">Total Diabetes Cases</p>
                <p className="text-2xl font-bold text-destructive">{totalDiabetes.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm text-muted-foreground">Prevalence Rate</p>
                <p className="text-2xl font-bold">{(totalDiabetes / totalElderly * 100).toFixed(1)}%</p>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">High-Prevalence Sub-districts</h4>
              {data.filter(d => d.diabetes_rate > 25).slice(0, 6).map((d, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="font-medium">{d.sub_district}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-destructive font-bold">{d.diabetes_cases} cases</span>
                    <span className="text-xs px-2 py-1 rounded-full bg-destructive/15 text-destructive">{d.diabetes_rate}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedCard === 'hypertension'} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Heart className="w-5 h-5" />Hypertension Cases Details</DialogTitle>
            <DialogDescription>उच्च रक्तदाब प्रकरणे / High blood pressure prevalence</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                <p className="text-sm text-muted-foreground">Total Hypertension Cases</p>
                <p className="text-2xl font-bold text-warning">{totalHypertension.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm text-muted-foreground">Prevalence Rate</p>
                <p className="text-2xl font-bold">{(totalHypertension / totalElderly * 100).toFixed(1)}%</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-muted/30">
              <h4 className="font-semibold text-sm mb-2">Management Guidelines</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li className="flex items-start gap-2"><span className="text-warning">•</span> Regular blood pressure monitoring</li>
                <li className="flex items-start gap-2"><span className="text-warning">•</span> Medication adherence</li>
                <li className="flex items-start gap-2"><span className="text-warning">•</span> Low-salt diet</li>
                <li className="flex items-start gap-2"><span className="text-warning">•</span> Regular physical activity</li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedCard === 'comorbidity'} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Pill className="w-5 h-5" />Comorbidity Details</DialogTitle>
            <DialogDescription>सह-रुग्णता / Patients with both diabetes and hypertension</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
              <p className="text-sm text-muted-foreground">Comorbid Cases</p>
              <p className="text-3xl font-bold text-destructive">{totalComorbid.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground mt-1">Patients with both conditions require intensive management</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm text-muted-foreground">Comorbidity Rate</p>
                <p className="text-2xl font-bold">{(totalComorbid / totalElderly * 100).toFixed(1)}%</p>
              </div>
              <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                <p className="text-sm text-muted-foreground">Heart Disease</p>
                <p className="text-2xl font-bold text-warning">{totalHeartDisease.toLocaleString()}</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
              <h4 className="font-semibold text-sm mb-2">Risk Factors</h4>
              <p className="text-sm text-muted-foreground">Comorbidity increases risk of cardiovascular events, stroke, kidney disease, and other complications. Requires comprehensive care and regular monitoring.</p>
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
              {selectedDistrict?.sub_district} - Elderly Health & NCD Details
            </DialogTitle>
            <DialogDescription>Complete NCD metrics for elderly population in this sub-district</DialogDescription>
          </DialogHeader>
          {selectedDistrict && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">Total Elderly (60+)</p>
                  <p className="text-3xl font-bold">{selectedDistrict.total_elderly.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Population aged 60 years and above</p>
                </div>
                <div className={`p-4 rounded-xl border ${selectedDistrict.risk_level === 'high' ? 'bg-destructive/5 border-destructive/20' : selectedDistrict.risk_level === 'medium' ? 'bg-warning/5 border-warning/20' : 'bg-success/5 border-success/20'}`}>
                  <p className="text-sm text-muted-foreground">Risk Level</p>
                  <p className={`text-3xl font-bold uppercase ${selectedDistrict.risk_level === 'high' ? 'text-destructive' : selectedDistrict.risk_level === 'medium' ? 'text-warning' : 'text-success'}`}>{selectedDistrict.risk_level}</p>
                  <p className="text-xs text-muted-foreground mt-2">Based on NCD prevalence rates</p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                  <p className="text-sm text-muted-foreground">Diabetes Cases</p>
                  <p className="text-2xl font-bold text-warning">{selectedDistrict.diabetes_cases.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Rate: {selectedDistrict.diabetes_rate}%</p>
                </div>
                <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
                  <p className="text-sm text-muted-foreground">Hypertension</p>
                  <p className="text-2xl font-bold text-destructive">{selectedDistrict.hypertension_cases.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Rate: {selectedDistrict.hypertension_rate}%</p>
                </div>
                <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
                  <p className="text-sm text-muted-foreground">Comorbid</p>
                  <p className="text-2xl font-bold text-destructive">{selectedDistrict.comorbid_cases.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Both conditions</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-success/5 border border-success/20">
                  <p className="text-sm text-muted-foreground">On Medication</p>
                  <p className="text-2xl font-bold text-success">{selectedDistrict.on_medication.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Receiving regular treatment</p>
                </div>
                <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                  <p className="text-sm text-muted-foreground">Follow-up Pending</p>
                  <p className="text-2xl font-bold text-warning">{selectedDistrict.follow_up_pending.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Missed scheduled reviews</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">Screening Coverage</p>
                  <p className="text-2xl font-bold text-primary">{selectedDistrict.screening_coverage}%</p>
                  <p className="text-xs text-muted-foreground mt-1">NCD screening completion rate</p>
                </div>
                <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
                  <p className="text-sm text-muted-foreground">Home Visits Needed</p>
                  <p className="text-2xl font-bold text-destructive">{selectedDistrict.home_visit_needed.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Immobile/bedridden patients</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Recommended Actions</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {selectedDistrict.diabetes_rate > 25 && <li className="flex items-start gap-2"><span className="text-warning">•</span> Intensify diabetes screening and management programs</li>}
                  {selectedDistrict.hypertension_rate > 30 && <li className="flex items-start gap-2"><span className="text-destructive">•</span> Conduct blood pressure monitoring camps</li>}
                  {selectedDistrict.follow_up_pending > 500 && <li className="flex items-start gap-2"><span className="text-warning">•</span> Schedule follow-up visits for pending patients</li>}
                  {selectedDistrict.home_visit_needed > 100 && <li className="flex items-start gap-2"><span className="text-destructive">•</span> Deploy ASHA workers for home visits</li>}
                  {selectedDistrict.screening_coverage < 70 && <li className="flex items-start gap-2"><span className="text-primary">•</span> Expand NCD screening coverage</li>}
                </ul>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ElderlyHealth;
