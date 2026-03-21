import { api } from "@/services/api";
import { 
  ML_OUTBREAK_FALLBACK, 
  ML_RISK_FALLBACK, 
  ML_MALNUTRITION_FALLBACK, 
  ML_ANOMALY_FALLBACK, 
  ML_SCHEME_FALLBACK 
} from "@/data/realData";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  Baby,
  Brain,
  Bug,
  HeartPulse,
  Loader2,
  MessageSquare,
  Send,
  Shield,
  ShieldAlert,
  Syringe,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = [
  "hsl(210, 100%, 52%)",
  "hsl(38, 92%, 50%)",
  "hsl(142, 71%, 45%)",
  "hsl(0, 84%, 60%)",
  "hsl(262, 83%, 58%)",
  "hsl(192, 91%, 36%)",
];

/* ------------------------------------------------------------------ */
/*  Small reusable card                                                */
/* ------------------------------------------------------------------ */
const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`chart-card ${className}`}>
    {children}
  </div>
);

const SectionTitle = ({
  icon: Icon,
  title,
  titleMr,
  subtitle,
  summary,
}: {
  icon: React.ElementType;
  title: string;
  titleMr?: string;
  subtitle?: string;
  summary?: string;
}) => (
  <div className="mb-4">
    <div className="flex items-center gap-3 mb-2">
      <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        {titleMr && <h2 className="text-lg font-bold">{titleMr}</h2>}
        <h2 className={`${titleMr ? 'text-sm text-muted-foreground' : 'text-lg font-semibold'}`}>{title}</h2>
        {subtitle && (
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
    {summary && (
      <div className="rounded-xl bg-primary/5 border border-primary/15 p-3 text-sm">
        <span className="font-semibold text-primary">सारांश / Summary:</span> {summary}
      </div>
    )}
  </div>
);

const Loader = () => (
  <div className="flex items-center justify-center py-12 text-muted-foreground gap-2">
    <Loader2 className="w-5 h-5 animate-spin" />
    Running ML model…
  </div>
);

const ErrorMsg = ({ message }: { message: string }) => (
  <div className="flex items-center gap-2 text-destructive text-sm py-4">
    <AlertTriangle className="w-4 h-4" />
    {message}
  </div>
);

/* ------------------------------------------------------------------ */
/*  Outbreak Prediction Section                                        */
/* ------------------------------------------------------------------ */
const OutbreakSection = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["ml-outbreaks"],
    queryFn: () => api.mlOutbreaks(),
    retry: false,
  });

  if (isLoading) return <Loader />;

  const predictions = (data?.disease_predictions && Object.keys(data.disease_predictions).length > 0 
    ? data.disease_predictions 
    : ML_OUTBREAK_FALLBACK.disease_predictions) as Record<string, Record<string, unknown>>;
  const districtRisks = (data?.district_risks && Array.isArray(data.district_risks) && data.district_risks.length > 0 
    ? data.district_risks 
    : ML_OUTBREAK_FALLBACK.district_risks) as Record<string, unknown>[];

  const chartData = Object.entries(predictions).map(([key, val]) => ({
    name: key.replace(/_/g, " "),
    cases: Number(val.current_cases ?? 0),
    probability: Math.round(Number(val.outbreak_probability ?? 0) * 100),
    warning: String(val.warning_level ?? "low"),
  }));

  const riskChart = districtRisks.slice(0, 8).map((d) => ({
    name: String(d.sub_district ?? ""),
    risk: Math.round(Number(d.risk_score ?? 0) * 100),
  }));

  return (
    <Card>
      <SectionTitle
        icon={Bug}
        title="Outbreak Prediction"
        titleMr="रोग उद्रेक अंदाज"
        subtitle="AI-powered disease prediction"
        summary={`${chartData.filter(d => d.probability > 50).length} diseases have HIGH outbreak risk. ${chartData.length > 0 ? `Most at-risk: ${chartData.sort((a,b) => b.probability - a.probability)[0]?.name}` : ''}`}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="text-sm font-semibold mb-2">
            रोग उद्रेक शक्यता / Disease Risk Level
          </p>
          <p className="text-xs text-muted-foreground mb-2">उंच बार = जास्त धोका / Taller bar = Higher risk</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="probability" radius={[6, 6, 0, 0]}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div>
          <p className="text-sm font-semibold mb-2">
            उपजिल्हा धोका पातळी / Area-wise Risk
          </p>
          <p className="text-xs text-muted-foreground mb-2">लाल = तात्काळ कार्यवाही / Red = Urgent action needed</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={riskChart} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
              <YAxis
                type="category"
                dataKey="name"
                width={100}
                tick={{ fontSize: 11 }}
              />
              <Tooltip />
              <Bar dataKey="risk" fill="hsl(0, 84%, 60%)" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
};

/* ------------------------------------------------------------------ */
/*  Risk Scores Section                                                */
/* ------------------------------------------------------------------ */
const RiskSection = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["ml-risk"],
    queryFn: () => api.mlRiskScores(),
    retry: false,
  });

  if (isLoading) return <Loader />;

  const scores = (data?.ward_risk_scores && Array.isArray(data.ward_risk_scores) && data.ward_risk_scores.length > 0 
    ? data.ward_risk_scores 
    : ML_RISK_FALLBACK.ward_risk_scores) as Record<string, unknown>[];
  const clusters = (data?.hotspot_clusters && Array.isArray(data.hotspot_clusters) && data.hotspot_clusters.length > 0 
    ? data.hotspot_clusters 
    : ML_RISK_FALLBACK.hotspot_clusters) as Record<string, unknown>[];

  const chartData = scores.slice(0, 12).map((s) => ({
    name: String(s.sub_district_name ?? ""),
    risk: Math.round(Number(s.composite_risk_index ?? s.risk_score ?? 0) * 100),
  }));

  const clusterPie = clusters.map((c, i) => ({
    name: `Cluster ${i + 1} (${String(c.risk_level ?? "")})`,
    value: (c.members as string[] | undefined)?.length ?? 1,
  }));

  return (
    <Card>
      <SectionTitle
        icon={ShieldAlert}
        title="Ward Risk Scores"
        titleMr="वार्ड धोका स्कोअर"
        subtitle="AI risk analysis by area"
        summary={`${chartData.filter(d => d.risk > 70).length} areas are HIGH RISK (red). ${chartData.filter(d => d.risk <= 40).length} areas are SAFE (green). Focus resources on red areas.`}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="text-sm font-semibold mb-2">
            क्षेत्रनिहाय धोका / Area Risk Level
          </p>
          <p className="text-xs text-muted-foreground mb-2">🔴 लाल = उच्च धोका | 🟡 पिवळा = मध्यम | 🟢 हिरवा = सुरक्षित</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 10 }}
                angle={-35}
                textAnchor="end"
                height={60}
              />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="risk" radius={[6, 6, 0, 0]}>
                {chartData.map((d, i) => (
                  <Cell
                    key={i}
                    fill={
                      d.risk > 70
                        ? "hsl(0, 84%, 60%)"
                        : d.risk > 40
                        ? "hsl(38, 92%, 50%)"
                        : "hsl(142, 71%, 45%)"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div>
          <p className="text-sm font-semibold mb-2">
            हॉटस्पॉट क्लस्टर / Disease Hotspots
          </p>
          <p className="text-xs text-muted-foreground mb-2">मोठा भाग = अधिक प्रभावित / Larger section = More affected</p>
          {clusterPie.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={clusterPie}
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  dataKey="value"
                  label={({ name }) => name}
                >
                  {clusterPie.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-muted-foreground py-8 text-center">
              No cluster data available
            </p>
          )}
        </div>
      </div>
    </Card>
  );
};

/* ------------------------------------------------------------------ */
/*  Malnutrition Prediction Section                                    */
/* ------------------------------------------------------------------ */
const MalnutritionSection = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["ml-malnutrition"],
    queryFn: () => api.mlMalnutrition(),
    retry: false,
  });

  if (isLoading) return <Loader />;

  const riskAssessments = (data?.risk_assessments && Array.isArray(data.risk_assessments) && data.risk_assessments.length > 0 
    ? data.risk_assessments 
    : ML_MALNUTRITION_FALLBACK.risk_assessments) as Record<string, unknown>[];

  const chartData = riskAssessments.slice(0, 12).map((r) => ({
    name: String(r.sub_district ?? ""),
    risk: Math.round(Number(r.risk_score ?? 0) * 100),
    category: String(r.risk_category ?? ""),
  }));

  return (
    <Card>
      <SectionTitle
        icon={Baby}
        title="Malnutrition Risk"
        titleMr="कुपोषण धोका"
        subtitle="AI child nutrition analysis"
        summary={`${chartData.filter(d => d.risk > 60).length} areas have SEVERE malnutrition risk. ${chartData.filter(d => d.risk <= 35).length} areas are in good condition. Send nutrition kits to high-risk areas.`}
      />
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 10 }}
            angle={-35}
            textAnchor="end"
            height={60}
          />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
          <Tooltip />
          <Bar dataKey="risk" name="Risk %" radius={[6, 6, 0, 0]}>
            {chartData.map((d, i) => (
              <Cell
                key={i}
                fill={
                  d.risk > 60
                    ? "hsl(0, 84%, 60%)"
                    : d.risk > 35
                    ? "hsl(38, 92%, 50%)"
                    : "hsl(142, 71%, 45%)"
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

/* ------------------------------------------------------------------ */
/*  Anomaly Detection Section                                          */
/* ------------------------------------------------------------------ */
const AnomalySection = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["ml-anomalies"],
    queryFn: () => api.mlAnomalies(),
    retry: false,
  });

  if (isLoading) return <Loader />;

  const summary = (data?.summary && Object.keys(data.summary).length > 0 
    ? data.summary 
    : ML_ANOMALY_FALLBACK.summary) as Record<string, unknown>;
  const anomalies = (data?.all_anomalies_ranked && Array.isArray(data.all_anomalies_ranked) && data.all_anomalies_ranked.length > 0 
    ? data.all_anomalies_ranked 
    : ML_ANOMALY_FALLBACK.all_anomalies_ranked) as Record<string, unknown>[];

  const severityData = [
    { name: "Critical", value: Number(summary.critical ?? 0), fill: "hsl(0, 84%, 60%)" },
    { name: "High", value: Number(summary.high ?? 0), fill: "hsl(38, 92%, 50%)" },
    { name: "Medium", value: Number(summary.medium ?? 0), fill: "hsl(210, 100%, 52%)" },
    { name: "Low", value: Number(summary.low ?? 0), fill: "hsl(142, 71%, 45%)" },
  ].filter((d) => d.value > 0);

  return (
    <Card>
      <SectionTitle
        icon={AlertTriangle}
        title="Anomaly Detection"
        titleMr="असामान्य घटना शोध"
        subtitle="AI finds unusual health patterns"
        summary={`Found ${Number(summary.critical ?? 0)} CRITICAL and ${Number(summary.high ?? 0)} HIGH priority unusual events. These need immediate investigation.`}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="text-sm font-semibold mb-2">
            गंभीरता वितरण / Severity Breakdown
          </p>
          <p className="text-xs text-muted-foreground mb-2">🔴 गंभीर | 🟠 उच्च | 🔵 मध्यम | 🟢 कमी</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={severityData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {severityData.map((d, i) => (
                  <Cell key={i} fill={d.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div>
          <p className="text-sm font-semibold mb-2">
            मुख्य असामान्य घटना / Key Issues ({anomalies.length} total)
          </p>
          <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
            {anomalies.slice(0, 8).map((a, i) => (
              <div
                key={i}
                className="flex items-start gap-2 text-xs p-2 rounded-lg bg-muted/50"
              >
                <span
                  className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${
                    a.severity === "critical"
                      ? "bg-red-500"
                      : a.severity === "high"
                      ? "bg-orange-500"
                      : a.severity === "medium"
                      ? "bg-blue-500"
                      : "bg-green-500"
                  }`}
                />
                <span className="text-muted-foreground leading-relaxed">
                  {String(a.description ?? a.type ?? "")}
                </span>
              </div>
            ))}
            {anomalies.length === 0 && (
              <p className="text-muted-foreground text-center py-4">
                No anomalies detected
              </p>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

/* ------------------------------------------------------------------ */
/*  Scheme Monitoring Section                                          */
/* ------------------------------------------------------------------ */
const SchemeSection = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["ml-schemes"],
    queryFn: () => api.mlSchemes(),
    retry: false,
  });

  if (isLoading) return <Loader />;

  const schemeTracking = (data?.scheme_tracking && Object.keys(data.scheme_tracking).length > 0 
    ? data.scheme_tracking 
    : ML_SCHEME_FALLBACK.scheme_tracking) as Record<string, Record<string, unknown>>;

  const chartData = Object.entries(schemeTracking).map(([key, val]) => ({
    name: String(val.scheme_name ?? key)
      .replace(/National |Pradhan Mantri |Programme for /g, "")
      .substring(0, 25),
    achievement: Number(val.overall_achievement_pct ?? 0),
    status: String(val.status ?? ""),
  }));

  return (
    <Card>
      <SectionTitle
        icon={Shield}
        title="Scheme Monitoring"
        titleMr="योजना निरीक्षण"
        subtitle="Government scheme progress tracking"
        summary={`${chartData.filter(d => d.status === 'on_track').length} schemes ON TRACK (green). ${chartData.filter(d => d.status !== 'on_track').length} schemes NEED ATTENTION (yellow/red). Review underperforming schemes.`}
      />
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 9 }}
            angle={-30}
            textAnchor="end"
            height={70}
          />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
          <Tooltip />
          <Bar dataKey="achievement" name="Achievement %" radius={[6, 6, 0, 0]}>
            {chartData.map((d, i) => (
              <Cell
                key={i}
                fill={
                  d.status === "on_track"
                    ? "hsl(142, 71%, 45%)"
                    : d.status === "at_risk"
                    ? "hsl(38, 92%, 50%)"
                    : "hsl(0, 84%, 60%)"
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

/* ------------------------------------------------------------------ */
/*  AI Health Advisor Section                                          */
/* ------------------------------------------------------------------ */
const AIAdvisorSection = () => {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setResponse(null);
    try {
      const result = await api.mlAiQuery(query);
      setResponse(String(result.response ?? result.answer ?? JSON.stringify(result)));
    } catch (err) {
      setError("AI advisor unavailable. Ensure ML server is running with Gemini API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <SectionTitle
        icon={Brain}
        title="AI Health Advisor"
        titleMr="AI आरोग्य सल्लागार"
        subtitle="Ask any health question in English or Marathi"
      />
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. What is the immunization status in Pandharpur?"
          className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="rounded-lg gradient-primary px-4 py-2 text-white text-sm font-medium disabled:opacity-50 flex items-center gap-1.5"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          Ask
        </button>
      </form>
      {error && <ErrorMsg message={error} />}
      {response && (
        <div className="bg-muted/50 rounded-lg p-4 text-sm leading-relaxed whitespace-pre-wrap max-h-64 overflow-y-auto">
          {response}
        </div>
      )}
    </Card>
  );
};

/* ------------------------------------------------------------------ */
/*  Main Page                                                          */
/* ------------------------------------------------------------------ */
const MLAnalytics = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      className="page-header"
    >
      <div className="page-header-icon bg-gradient-to-br from-violet-500 to-purple-600">
        <Brain className="w-7 h-7 text-white" />
      </div>
      <div>
        <h1 className="text-3xl font-display font-bold tracking-tight">
          AI आरोग्य विश्लेषण
        </h1>
        <p className="text-lg text-muted-foreground font-medium">
          ML Analytics — AI Health Intelligence
        </p>
        <p className="text-sm text-muted-foreground">
          सोलापूर जिल्ह्यासाठी AI-आधारित आरोग्य अंदाज / AI-powered health predictions for Solapur
        </p>
      </div>
    </motion.div>

    {/* Quick Summary Strip */}
    <div className="rounded-2xl border-2 border-primary/20 bg-primary/5 p-4">
      <p className="text-sm font-semibold text-center">📊 हे पृष्ठ AI वापरून रोग, धोका आणि योजना यांचे विश्लेषण दर्शवते / This page shows AI analysis of diseases, risks & schemes</p>
      <p className="text-xs text-muted-foreground text-center mt-1">🔴 लाल = धोका | 🟡 पिवळा = सावध | 🟢 हिरवा = सुरक्षित — प्रत्येक चार्टखाली सारांश वाचा / Read summary below each chart</p>
    </div>

    <OutbreakSection />
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <RiskSection />
      <MalnutritionSection />
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <AnomalySection />
      <SchemeSection />
    </div>
    <AIAdvisorSection />
  </div>
);

export default MLAnalytics;
