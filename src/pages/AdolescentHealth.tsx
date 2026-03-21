import { ADOLESCENT_MONTHLY_TRENDS, FALLBACK_ADOLESCENT_DATA } from "@/data/realData";
import { motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  BookOpen,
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
  primary: "hsl(230,70%,52%)",
  anemia: "hsl(0,84%,60%)",
  nutrition: "hsl(38,92%,50%)",
  health_ed: "hsl(142,71%,45%)",
  girls: "hsl(330,80%,60%)",
  boys: "hsl(210,100%,52%)",
};

const RISK_BADGE: Record<string, string> = {
  high: "bg-red-500/15 text-red-400 border border-red-500/25",
  medium: "bg-amber-500/15 text-amber-400 border border-amber-500/25",
  low: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
};

const AdolescentHealth = () => {
  const data = FALLBACK_ADOLESCENT_DATA;

  const totalAdolescents = data.reduce((s, d) => s + d.total_adolescents, 0);
  const totalAnemiacases = data.reduce((s, d) => s + d.anemia_cases, 0);
  const avgAnemiaRate = (data.reduce((s, d) => s + d.anemia_rate, 0) / data.length).toFixed(1);
  const totalNutritionRisk = data.reduce((s, d) => s + d.nutrition_risk, 0);
  const avgHealthEd = Math.round(data.reduce((s, d) => s + d.health_ed_coverage, 0) / data.length);
  const totalIronFolic = data.reduce((s, d) => s + d.iron_folic_covered, 0);
  const totalOutOfSchool = data.reduce((s, d) => s + d.out_of_school, 0);
  const totalGirls = data.reduce((s, d) => s + d.girls, 0);
  const totalMenstrual = data.reduce((s, d) => s + d.menstrual_hygiene_covered, 0);

  const anemiaChartData = data.map(d => ({
    name: d.sub_district.replace(" ", "\n"),
    fullName: d.sub_district,
    anemia: d.anemia_cases,
    iron_folic: d.iron_folic_covered,
    gap: d.anemia_cases - d.iron_folic_covered,
  }));

  const genderData = [
    { name: "Girls", value: totalGirls, fill: COLORS.girls },
    { name: "Boys", value: totalAdolescents - totalGirls, fill: COLORS.boys },
  ];

  const nutritionStatusData = [
    { name: "Normal", value: totalAdolescents - totalNutritionRisk - data.reduce((s, d) => s + d.underweight, 0), fill: COLORS.health_ed },
    { name: "Nutrition Risk", value: totalNutritionRisk, fill: COLORS.nutrition },
    { name: "Underweight", value: data.reduce((s, d) => s + d.underweight, 0), fill: COLORS.anemia },
  ];

  const highRiskDistricts = data.filter(d => d.risk_level === "high");
  const riskCounts = { high: 0, medium: 0, low: 0 };
  data.forEach(d => riskCounts[d.risk_level as keyof typeof riskCounts]++);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

      {/* Page Header */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="page-header">
        <div className="page-header-icon bg-gradient-to-br from-pink-500 to-rose-600">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">Adolescent Health</h1>
          <p className="text-muted-foreground text-sm">
            Monitoring anemia, nutrition & health education for 10–19 year olds across Solapur
          </p>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            label: "Total Adolescents",
            value: (totalAdolescents / 1000).toFixed(0) + "K",
            icon: Users,
            color: "text-primary",
            trend: "20% of total population",
            up: true,
          },
          {
            label: "Anemia Cases",
            value: totalAnemiacases.toLocaleString(),
            icon: Heart,
            color: "text-destructive",
            trend: `${avgAnemiaRate}% avg. rate`,
            up: false,
          },
          {
            label: "Nutrition Risk",
            value: totalNutritionRisk.toLocaleString(),
            icon: Activity,
            color: "text-warning",
            trend: "18% of adolescents",
            up: false,
          },
          {
            label: "Health Ed. Coverage",
            value: avgHealthEd + "%",
            icon: BookOpen,
            color: "text-success",
            trend: "+6% vs last quarter",
            up: true,
          },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="stat-card"
          >
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">{s.label}</p>
              <s.icon className={`h-4 w-4 ${s.color}`} />
            </div>
            <p className="mt-2 text-2xl font-display font-bold">{s.value}</p>
            <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${s.up ? "text-success" : "text-destructive"}`}>
              {s.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {s.trend}
            </div>
          </motion.div>
        ))}
      </div>

      {/* High Risk Alert Banner */}
      {highRiskDistricts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-4 rounded-xl border border-red-500/30 bg-red-500/5 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm text-red-400">
              {highRiskDistricts.length} sub-district{highRiskDistricts.length > 1 ? "s" : ""} with HIGH anemia burden require immediate intervention
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {highRiskDistricts.map(d => d.sub_district).join(", ")} — Initiate Iron & Folic Acid supplementation camps and screen all adolescent girls.
            </p>
          </div>
        </motion.div>
      )}

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Anemia Trend */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="chart-card">
          <div className="chart-card-header">
            <div className="chart-card-title"><TrendingUp className="icon" /><h3>Anemia Rate — 6 Month Trend</h3></div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={ADOLESCENT_MONTHLY_TRENDS}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} unit="%" />
              <Tooltip formatter={(v) => [`${v}%`, ""]} />
              <Legend />
              <Line type="monotone" dataKey="anemia" stroke={COLORS.anemia} strokeWidth={2} name="Anemia Rate %" dot={{ r: 3 }} />
              <Line type="monotone" dataKey="nutrition_risk" stroke={COLORS.nutrition} strokeWidth={2} name="Nutrition Risk %" dot={{ r: 3 }} />
              <Line type="monotone" dataKey="health_ed" stroke={COLORS.health_ed} strokeWidth={2} name="Health Ed Coverage %" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Gender & Nutrition Distribution */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="chart-card">
          <div className="chart-card-header">
            <div className="chart-card-title"><Users className="icon" /><h3>Nutrition Status Distribution</h3></div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={nutritionStatusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={95}
                dataKey="value"
                paddingAngle={4}
                label={({ name, value }) => `${name}: ${(value / 1000).toFixed(1)}K`}
                labelLine={{ stroke: "hsl(var(--muted-foreground))", strokeWidth: 1 }}
              >
                {nutritionStatusData.map((entry, i) => (<Cell key={i} fill={entry.fill} />))}
              </Pie>
              <Tooltip formatter={(v: number) => v.toLocaleString()} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Anemia vs IFA Coverage by Sub-district */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="chart-card">
        <div className="chart-card-header">
          <div className="chart-card-title"><Heart className="icon text-destructive" /><h3>Anemia Cases vs Iron & Folic Acid Coverage</h3></div>
        </div>
        <p className="text-xs text-muted-foreground mb-3">Gap between anemia cases and IFA supplement coverage — larger gap indicates unmet need</p>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={anemiaChartData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={70} />
            <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="anemia" fill={COLORS.anemia} name="Anemia Cases" radius={[4, 4, 0, 0]} />
            <Bar dataKey="iron_folic" fill={COLORS.health_ed} name="IFA Covered" radius={[4, 4, 0, 0]} />
            <Bar dataKey="gap" fill={COLORS.nutrition} name="Coverage Gap" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Key Indicators Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            icon: Heart,
            label: "Menstrual Hygiene Coverage",
            value: Math.round((totalMenstrual / totalGirls) * 100) + "%",
            desc: `${totalMenstrual.toLocaleString()} of ${totalGirls.toLocaleString()} girls covered`,
            color: "text-pink-400",
            bg: "bg-pink-500/10",
          },
          {
            icon: BookOpen,
            label: "Iron & Folic Acid Supplementation",
            value: Math.round((totalIronFolic / totalAnemiacases) * 100) + "%",
            desc: `${totalIronFolic.toLocaleString()} of ${totalAnemiacases.toLocaleString()} anemia cases treated`,
            color: "text-primary",
            bg: "bg-primary/10",
          },
          {
            icon: AlertCircle,
            label: "Out-of-School Adolescents",
            value: totalOutOfSchool.toLocaleString(),
            desc: `${((totalOutOfSchool / totalAdolescents) * 100).toFixed(1)}% — high health education risk`,
            color: "text-warning",
            bg: "bg-warning/10",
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

      {/* Sub-district Performance Table */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="chart-card">
        <div className="chart-card-header">
          <div className="chart-card-title"><Activity className="icon" /><h3>Sub-district Adolescent Health Metrics</h3></div>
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
              <col style={{ width: "22%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "13%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "13%" }} />
            </colgroup>
            <thead>
              <tr>
                <th className="text-left">Sub-district</th>
                <th className="text-right">Adolescents</th>
                <th className="text-right">Anemia Cases</th>
                <th className="text-right">Anemia %</th>
                <th className="text-right">Nutrition Risk</th>
                <th className="text-right">Health Ed %</th>
                <th className="text-center">Risk</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i}>
                  <td className="text-left font-medium text-foreground">{row.sub_district}</td>
                  <td className="text-right tabular-nums text-muted-foreground">{row.total_adolescents.toLocaleString()}</td>
                  <td className="text-right tabular-nums text-destructive font-semibold">{row.anemia_cases.toLocaleString()}</td>
                  <td className="text-right tabular-nums font-semibold"
                    style={{ color: row.anemia_rate > 35 ? "hsl(0,84%,60%)" : row.anemia_rate > 28 ? "hsl(38,92%,50%)" : "hsl(142,71%,45%)" }}
                  >
                    {row.anemia_rate}%
                  </td>
                  <td className="text-right tabular-nums text-warning font-semibold">{row.nutrition_risk.toLocaleString()}</td>
                  <td className="text-right tabular-nums text-muted-foreground">{row.health_ed_coverage}%</td>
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
          <div className="chart-card-title"><AlertCircle className="icon text-primary" /><h3>Recommended Interventions</h3></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            {
              action: "Launch anemia screening & IFA distribution camp",
              where: "Barshi, Karmala, Madha (high anemia rate)",
              for_whom: "All adolescent girls 10–19 years",
              priority: "critical",
            },
            {
              action: "Conduct Menstrual Hygiene Management (MHM) sessions",
              where: "All sub-districts — priority: Solapur Urban, Pandharpur",
              for_whom: "Adolescent girls in schools & AWC centers",
              priority: "high",
            },
            {
              action: "Enroll out-of-school adolescents in Kishori Shakti Yojana",
              where: "Malshiras, Sangole (highest dropout rates)",
              for_whom: `${totalOutOfSchool.toLocaleString()} out-of-school adolescents`,
              priority: "high",
            },
            {
              action: "Organize nutrition counseling & SABLA scheme awareness",
              where: "All 12 sub-districts via AWC network",
              for_whom: "Underweight & at-risk adolescents",
              priority: "medium",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl border ${
                item.priority === "critical"
                  ? "border-red-500/25 bg-red-500/5"
                  : item.priority === "high"
                  ? "border-orange-500/25 bg-orange-500/5"
                  : "border-border/40 bg-muted/20"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <p className="font-semibold text-sm">{item.action}</p>
                <span
                  className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] uppercase font-semibold ${
                    item.priority === "critical"
                      ? "bg-red-500/15 text-red-400"
                      : item.priority === "high"
                      ? "bg-orange-500/15 text-orange-400"
                      : "bg-blue-500/15 text-blue-400"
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
    </div>
  );
};

export default AdolescentHealth;
