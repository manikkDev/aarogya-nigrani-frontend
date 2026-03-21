import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
    Activity,
    AlertTriangle,
    ArrowRight,
    Baby,
    BarChart3,
    Bed,
    Bell,
    BookOpen,
    Building2,
    Globe,
    Heart,
    LayoutDashboard,
    LineChart,
    MapPin,
    Shield,
    Stethoscope,
    Syringe,
    UserCheck,
    Users,
} from "lucide-react";
import { useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

const riskOrder = { critical: 4, high: 3, medium: 2, low: 1 };

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const AnimatedNumber = ({ value, suffix = "" }: { value: number; suffix?: string }) => (
  <span className="tabular-nums">{value.toLocaleString()}{suffix}</span>
);

const Index = () => {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();
  const { data, isError } = useQuery({
    queryKey: ["landing-dashboard"],
    queryFn: api.dashboard,
  });

  const stats = data?.stats;
  const alerts = useMemo(() => data?.alerts ?? [], [data?.alerts]);
  const weeklyTrends = useMemo(() => data?.weeklyTrends ?? [], [data?.weeklyTrends]);
  const subDistricts = useMemo(() => data?.subDistricts ?? [], [data?.subDistricts]);
  const facilities = useMemo(() => data?.facilities ?? [], [data?.facilities]);
  const indicators = useMemo(() => data?.indicators ?? [], [data?.indicators]);

  const activeAlerts = useMemo(
    () => alerts.filter((alert) => !alert.isResolved).slice(0, 4),
    [alerts],
  );
  const topRiskSubDistricts = useMemo(
    () =>
      [...subDistricts]
        .sort((a, b) => (riskOrder[b.riskLevel] ?? 0) - (riskOrder[a.riskLevel] ?? 0))
        .slice(0, 6),
    [subDistricts],
  );
  const facilitySnapshot = useMemo(
    () =>
      facilities
        .map((facility) => ({
          ...facility,
          occupancy:
            facility.totalBeds > 0 ? Math.round((facility.occupiedBeds / facility.totalBeds) * 100) : 0,
        }))
        .sort((a, b) => b.occupancy - a.occupancy)
        .slice(0, 4),
    [facilities],
  );
  const indicatorSnapshot = useMemo(() => indicators.slice(0, 6), [indicators]);

  useEffect(() => {
    if (!loading && user && profile) {
      const target = profile.role === "citizen" ? "/citizen" : "/dashboard";
      navigate(target, { replace: true });
    }
  }, [loading, user, profile, navigate]);

  if (loading) {
    return <div className="min-h-screen" />;
  }

  const riskBadgeClass = (level: string) => {
    if (level === "critical") return "bg-red-500/15 text-red-400 border border-red-500/25";
    if (level === "high") return "bg-orange-500/15 text-orange-400 border border-orange-500/25";
    if (level === "medium") return "bg-amber-500/15 text-amber-400 border border-amber-500/25";
    return "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/15 blur-[120px]" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-info/15 blur-[140px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[200px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.1),_transparent_60%)]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 lg:py-28">
          <motion.div
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/60">
              <Shield className="h-3.5 w-3.5" />
              सोलापूर महानगरपालिका / Solapur Municipal Corporation
            </motion.div>
            <motion.h1 variants={fadeUp} custom={1} className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.1]">
              <span className="text-gradient-hero">आरोग्य निगराणी</span>
              <span className="block text-xl sm:text-2xl lg:text-3xl font-semibold text-white/60 mt-3">
                Aarogya Nigrani — Smart Public Health System
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} custom={2} className="mt-6 text-base lg:text-lg text-white/50 leading-relaxed max-w-2xl">
              सोलापूर जिल्ह्यासाठी रोग निरीक्षण, आरोग्य सुविधा तत्परता आणि नागरिक सेवा — रिअल-टाइम HMIS डेटा आणि AI-आधारित अलर्ट्स
              <span className="block mt-2 text-sm text-white/40">Disease surveillance, infrastructure readiness & citizen engagement — powered by live HMIS data and AI alerts</span>
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="mt-8 flex flex-wrap gap-3">
              <Link to="/dashboard">
                <Button
                  size="lg"
                  className="gap-2 gradient-primary text-white shadow-glow-primary hover:shadow-glow transition-shadow"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  डॅशबोर्ड / Dashboard
                </Button>
              </Link>
              <Link to="/citizen">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm"
                >
                  <MapPin className="h-4 w-4" />
                  नागरिक सेवा / Citizen Services
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Live Data Cards in Hero */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-md p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-white/40 font-medium">रोग ट्रेंड / Live Disease Trend</p>
                  <h2 className="text-lg font-display font-semibold text-white/90 mt-1">साप्ताहिक रुग्ण / Weekly cases</h2>
                </div>
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center">
                  <LineChart className="h-4 w-4 text-white/40" />
                </div>
              </div>
              <div className="mt-5 h-48">
                {weeklyTrends.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklyTrends}>
                      <defs>
                        <linearGradient id="trendFillV" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="rgba(248,113,113,0.3)" />
                          <stop offset="100%" stopColor="rgba(248,113,113,0)" />
                        </linearGradient>
                        <linearGradient id="trendFillW" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="rgba(56,189,248,0.3)" />
                          <stop offset="100%" stopColor="rgba(56,189,248,0)" />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="week" stroke="rgba(255,255,255,0.2)" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{
                          background: "rgba(15,23,42,0.95)",
                          border: "1px solid rgba(148,163,184,0.15)",
                          borderRadius: "12px",
                          color: "white",
                          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                        }}
                      />
                      <Area type="monotone" dataKey="vectorBorne" stroke="rgba(248,113,113,0.9)" fill="url(#trendFillV)" strokeWidth={2} name="Vector Borne" />
                      <Area type="monotone" dataKey="waterBorne" stroke="rgba(56,189,248,0.9)" fill="url(#trendFillW)" strokeWidth={2} name="Water Borne" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full rounded-xl bg-white/[0.03] animate-pulse" />
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-md p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-white/40 font-medium">सूचना / Alert Stack</p>
                  <h2 className="text-lg font-display font-semibold text-white/90 mt-1">सक्रिय इशारे / Active warnings</h2>
                </div>
                <div className="w-9 h-9 rounded-xl bg-warning/10 flex items-center justify-center">
                  <AlertTriangle className="h-4 w-4 text-warning" />
                </div>
              </div>
              <div className="mt-5 space-y-2.5">
                {activeAlerts.length > 0 ? (
                  activeAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="rounded-xl border border-white/6 bg-white/[0.03] px-4 py-3 hover:bg-white/[0.05] transition-colors"
                    >
                      <p className="text-sm font-medium text-white/85 leading-snug">{alert.message}</p>
                      <p className="text-[11px] text-white/40 mt-1.5">
                        {alert.subDistrictName ?? "Solapur"} • {new Date(alert.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="h-36 rounded-xl bg-white/[0.03] animate-pulse" />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── STAT STRIP ─── */}
      <section className="relative -mt-8 z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats ? (
            <>
              {[
                { label: "लोकसंख्या / Population", value: `${(stats.totalPopulation / 100000).toFixed(1)}L`, sub: "सोलापूर जिल्हा", icon: Users, color: "text-primary" },
                { label: "सक्रिय रुग्ण / Active Cases", value: (stats.activeCases.vectorBorne + stats.activeCases.waterBorne).toLocaleString(), sub: `कीटकजन्य:${stats.activeCases.vectorBorne} • जलजन्य:${stats.activeCases.waterBorne}`, icon: Activity, color: "text-destructive" },
                { label: "बेड भरणा / Bed Occupancy", value: `${stats.bedOccupancy.percentage}%`, sub: `${stats.bedOccupancy.occupied}/${stats.bedOccupancy.total} वापरात`, icon: Bed, color: "text-info" },
                { label: "लसीकरण / Immunisation", value: `${stats.immunizationRate}%`, sub: "HMIS अपडेट", icon: Stethoscope, color: "text-success" },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  className="stat-card"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">{s.label}</p>
                    <s.icon className={`h-4 w-4 ${s.color}`} />
                  </div>
                  <p className="mt-2 text-2xl font-display font-bold">{s.value}</p>
                  <p className="text-[11px] text-muted-foreground mt-1">{s.sub}</p>
                </motion.div>
              ))}
            </>
          ) : (
            Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-28 rounded-2xl bg-muted animate-pulse" />
            ))
          )}
        </div>
      </section>

      {/* ─── CONTENT SECTIONS ─── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 space-y-14">
        {/* Decision Intelligence + Sub-Districts */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/8 border border-primary/15 px-3 py-1.5 text-xs text-primary font-medium">
              <BarChart3 className="h-3.5 w-3.5" />
              निर्णय बुद्धिमत्ता / Decision Intelligence
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold text-foreground leading-tight">
              वार्डनिहाय रिअल-टाइम तत्परता संकेत
            </h2>
            <p className="text-lg text-muted-foreground font-medium">Ward-wise visibility with real-time readiness signals</p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              रोग ट्रेंड, आरोग्य सुविधा भार आणि नागरिक अभिप्राय एकाच ठिकाणी पाहा / Disease trends, facility load & citizen feedback in one operational view.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase text-muted-foreground font-medium">उपजिल्हे / Sub-districts</p>
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">{subDistricts.length}</p>
                <p className="text-[11px] text-muted-foreground mt-1">धोका-चिन्हांकित / Risk-tagged</p>
              </div>
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase text-muted-foreground font-medium">सुविधा / Facilities</p>
                  <Building2 className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">{facilities.length}</p>
                <p className="text-[11px] text-muted-foreground mt-1">बेड व साधनसामग्री / Beds & supplies</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-[11px] uppercase text-muted-foreground font-medium">उच्च-धोका / High-risk focus</p>
                <h3 className="text-lg font-display font-semibold text-foreground mt-0.5">प्राधान्य उपजिल्हे / Priority sub-districts</h3>
              </div>
              <div className="w-9 h-9 rounded-xl bg-warning/10 flex items-center justify-center">
                <Bell className="h-4 w-4 text-warning" />
              </div>
            </div>
            <div className="space-y-2">
              {topRiskSubDistricts.length > 0 ? (
                topRiskSubDistricts.map((district, i) => (
                  <motion.div
                    key={district.id}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center justify-between rounded-xl border border-border/40 bg-card/50 px-4 py-3 hover:bg-card/80 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">{district.name}</p>
                      <p className="text-[11px] text-muted-foreground">
                        Pop {district.population.toLocaleString()}
                      </p>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] uppercase tracking-wide font-semibold ${riskBadgeClass(district.riskLevel)}`}>
                      {district.riskLevel}
                    </span>
                  </motion.div>
                ))
              ) : (
                <div className="h-40 rounded-xl bg-muted animate-pulse" />
              )}
            </div>
          </div>
        </motion.div>

        {/* Infrastructure + Citizen Services */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start"
        >
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-[11px] uppercase text-muted-foreground font-medium">पायाभूत सुविधा / Infrastructure</p>
                <h3 className="text-lg font-display font-semibold text-foreground mt-0.5">बेड दबाव निरीक्षण / Bed pressure watch</h3>
              </div>
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <Bed className="h-4 w-4 text-primary" />
              </div>
            </div>
            <div className="space-y-3">
              {facilitySnapshot.length > 0 ? (
                facilitySnapshot.map((facility) => (
                  <div
                    key={facility.id}
                    className="rounded-xl border border-border/40 bg-card/50 px-4 py-3"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">{facility.name}</p>
                      <span className={`text-xs font-semibold ${facility.occupancy > 80 ? 'text-destructive' : facility.occupancy > 60 ? 'text-warning' : 'text-success'}`}>
                        {facility.occupancy}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          facility.occupancy > 80 ? 'bg-gradient-to-r from-destructive to-red-400' :
                          facility.occupancy > 60 ? 'bg-gradient-to-r from-warning to-amber-400' :
                          'bg-gradient-to-r from-success to-emerald-400'
                        }`}
                        style={{ width: `${facility.occupancy}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] text-muted-foreground">
                      {facility.occupiedBeds} / {facility.totalBeds} वापरात / occupied
                    </p>
                  </div>
                ))
              ) : (
                <div className="h-40 rounded-xl bg-muted animate-pulse" />
              )}
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/8 border border-primary/15 px-3 py-1.5 text-xs text-primary font-medium">
              <Globe className="h-3.5 w-3.5" />
              नागरिक-प्रथम सेवा / Citizen-first services
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold text-foreground leading-tight">
              सूचना, सुविधा आणि अभिप्राय एकाच ठिकाणी
            </h2>
            <p className="text-lg text-muted-foreground font-medium">Alerts, facility access & feedback in one flow</p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              नागरिक जवळच्या सुविधा पाहू शकतात, आरोग्य सूचना मिळवू शकतात आणि तक्रारी नोंदवू शकतात / Citizens view facilities, get health alerts & report issues.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase text-muted-foreground font-medium">सक्रिय सूचना / Active alerts</p>
                  <Bell className="h-4 w-4 text-warning" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">{activeAlerts.length}</p>
                <p className="text-[11px] text-muted-foreground mt-1">रिअल-टाइम इशारे / Live warnings</p>
              </div>
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase text-muted-foreground font-medium">मोहीम पोहोच / Campaign reach</p>
                  <Activity className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">
                  {stats ? stats.ancRegistrations.toLocaleString() : "—"}
                </p>
                <p className="text-[11px] text-muted-foreground mt-1">ANC नोंदणी / registrations</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Role-based Workspaces */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-border/30 bg-card/60 backdrop-blur-sm p-8 lg:p-10"
        >
          <div className="absolute -top-24 right-0 h-56 w-56 rounded-full bg-primary/8 blur-[90px]" />
          <div className="absolute -bottom-28 left-0 h-60 w-60 rounded-full bg-info/8 blur-[110px]" />
          <div className="relative space-y-8">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/8 px-3 py-1.5 text-xs text-primary font-medium">
                <Users className="h-3.5 w-3.5" />
                भूमिका-आधारित कार्यक्षेत्र / Role-based workspaces
              </div>
              <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold text-foreground">
                प्रत्येक भूमिकेसाठी स्पष्ट अनुभव
              </h2>
              <p className="text-lg text-muted-foreground font-medium">A clear experience for every role</p>
              <p className="mt-3 text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                नागरिकांना पारदर्शकता, रुग्णालय कर्मचाऱ्यांना व्यवस्थापन साधने, आणि प्रशासनाला रिअल-टाइम बुद्धिमत्ता / Citizens get transparency, staff manage operations, admin coordinate with live intelligence.
              </p>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {[
                {
                  role: "नागरिक पोर्टल / Citizen Portal",
                  title: "सेवा शोधा, माहिती मिळवा / Find care, stay informed",
                  icon: MapPin,
                  iconBg: "bg-primary/10",
                  iconColor: "text-primary",
                  features: ["जवळच्या सुविधा शोधा / Discover nearby facilities.", "वार्ड सूचना मिळवा / Receive ward-level alerts.", "तक्रारी नोंदवा / Submit complaints with tracking."],
                  link: "/login?role=citizen",
                  btnLabel: "नागरिक म्हणून / As Citizen",
                  btnVariant: "default" as const,
                },
                {
                  role: "रुग्णालय कर्मचारी / Hospital Staff",
                  title: "बेड व साधनसामग्री व्यवस्थापन / Manage beds & supplies",
                  icon: Stethoscope,
                  iconBg: "bg-success/10",
                  iconColor: "text-success",
                  features: ["भरणा, साठा व रुग्ण प्रवाह / Track occupancy & inpatient flow.", "सूचनांना जलद प्रतिसाद / Respond to alerts rapidly.", "सेवा व्यत्यय नोंदवा / Report service disruptions."],
                  link: "/login?role=staff",
                  btnLabel: "कर्मचारी म्हणून / As Staff",
                  btnVariant: "outline" as const,
                },
                {
                  role: "SMC प्रशासन / SMC Admin",
                  title: "जिल्हा प्रतिसाद समन्वय / Orchestrate district response",
                  icon: Shield,
                  iconBg: "bg-warning/10",
                  iconColor: "text-warning",
                  features: ["निर्णय सहाय्य केंद्र / Decision Support Center.", "माता, बाल, किशोर व ज्येष्ठ आरोग्य / All health programs.", "AI उद्रेक अंदाज व झोपडपट्टी सूचना / ML outbreak & slum alerts.", "साधनसामग्री, योजना, लाभार्थी / Resources, schemes, beneficiaries."],
                  link: "/login?role=admin",
                  btnLabel: "प्रशासन म्हणून / As Admin",
                  btnVariant: "outline" as const,
                },
              ].map((card, index) => (
                <motion.div
                  key={card.role}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-border/40 bg-background/80 backdrop-blur-sm p-6 shadow-sm flex flex-col hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] uppercase text-muted-foreground font-medium">{card.role}</p>
                      <p className="mt-1.5 text-lg font-display font-semibold text-foreground">{card.title}</p>
                    </div>
                    <div className={`h-10 w-10 rounded-xl ${card.iconBg} flex items-center justify-center`}>
                      <card.icon className={`h-5 w-5 ${card.iconColor}`} />
                    </div>
                  </div>
                  <div className="mt-4 grid gap-2 text-sm text-muted-foreground flex-1">
                    {card.features.map((f, i) => (
                      <p key={i}>{f}</p>
                    ))}
                  </div>
                  <div className="mt-5">
                    <Link to={card.link}>
                      <Button size="sm" variant={card.btnVariant} className="gap-2">
                        {card.btnLabel}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* HMIS Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase text-muted-foreground font-medium">HMIS निर्देशक / HMIS Indicators</p>
              <h3 className="text-2xl font-display font-semibold text-foreground mt-1">कामगिरी संकेत / Performance signals</h3>
            </div>
            <Link to="/dashboard">
              <Button variant="outline" size="sm" className="gap-2">
                संपूर्ण विश्लेषण / Full analytics
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
          <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {indicatorSnapshot.length > 0 ? (
              indicatorSnapshot.map((indicator, i) => (
                <motion.div
                  key={indicator.indicator}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="rounded-xl border border-border/40 bg-card/50 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <p className="text-sm font-medium text-foreground">{indicator.indicator}</p>
                  <p className="mt-2 text-2xl font-display font-bold">{indicator.currentYear}</p>
                  <p className={`text-xs mt-1 font-medium ${indicator.percentageChange > 0 ? 'text-success' : indicator.percentageChange < 0 ? 'text-destructive' : 'text-muted-foreground'}`}>
                    {indicator.percentageChange > 0 ? '+' : ''}{indicator.percentageChange}% vs last year • {indicator.trend === 'up' ? '↑' : indicator.trend === 'down' ? '↓' : '→'}
                  </p>
                </motion.div>
              ))
            ) : (
              <div className="h-40 rounded-xl bg-muted animate-pulse md:col-span-2 lg:col-span-3" />
            )}
          </div>
        </motion.div>
      </section>

      {/* ─── HEALTH PROGRAMS SECTION ─── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/8 border border-primary/15 px-3 py-1.5 text-xs text-primary font-medium mb-4">
            <Shield className="h-3.5 w-3.5" />
            सर्वसमावेशक आरोग्य कव्हरेज / Comprehensive Health Coverage
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
            सर्व आरोग्य क्षेत्रे, एकच व्यासपीठ
          </h2>
          <p className="text-lg text-muted-foreground font-medium">All health focus areas, one platform</p>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            माता आरोग्यपासून ज्येष्ठ NCD पर्यंत — डेटा-आधारित अंतर्दृष्टी आणि कार्यक्षम हस्तक्षेप / From maternal care to elderly NCDs — data-driven insights & actionable interventions.
          </p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: Heart, label: "माता आरोग्य / Maternal", desc: "ANC ट्रॅकिंग, उच्च-धोका गर्भधारणा, रुग्णालय प्रसूती", path: "/maternal-health", color: "text-pink-500", bg: "bg-pink-500/10", border: "border-pink-500/20" },
            { icon: Baby, label: "बाल आरोग्य / Child", desc: "वाढ निरीक्षण, कुपोषण शोध, लसीकरण ट्रॅकिंग", path: "/child-health", color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
            { icon: BookOpen, label: "किशोर आरोग्य / Adolescent", desc: "अनिमिया, पोषण, मासिक स्वच्छता, आरोग्य शिक्षण", path: "/adolescent-health", color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20" },
            { icon: Syringe, label: "लसीकरण / Immunization", desc: "लस कव्हरेज, चुकलेल्या लसी सूचना, लसीकरण मोहीम", path: "/immunization", color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
            { icon: Activity, label: "रोग निरीक्षण / Surveillance", desc: "डेंग्यू, मलेरिया, टायफॉइड, जलजन्य रोग उद्रेक अंदाज", path: "/ml-analytics", color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20" },
            { icon: UserCheck, label: "ज्येष्ठ व NCD / Elderly", desc: "मधुमेह, रक्तदाब, दीर्घकालीन रोग निरीक्षण 60+ वयोगट", path: "/elderly-health", color: "text-violet-500", bg: "bg-violet-500/10", border: "border-violet-500/20" },
            { icon: Users, label: "आशा कार्यकर्त्या / ASHA", desc: "लाभार्थी शोध, घरभेटी, डेटा एंट्री साधने", path: "/asha", color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
            { icon: Shield, label: "योजना निरीक्षण / Schemes", desc: "JSY, RBSK, PMMVY योजना कव्हरेज व लाभार्थी लक्ष्यीकरण", path: "/schemes", color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-xl border ${item.border} ${item.bg} p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group`}
            >
              <div className={`w-10 h-10 rounded-xl bg-background flex items-center justify-center mb-3 border ${item.border}`}>
                <item.icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <p className="font-semibold text-sm text-foreground mb-1">{item.label}</p>
              <p className="text-[11px] text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── CTA SECTION ─── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(99,102,241,0.12),_transparent_60%)]" />
        <div className="relative max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 py-16 text-white">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-[11px] uppercase tracking-[0.15em] text-white/50 font-medium">
              {isError ? "Live feed interrupted" : "Live system readiness"}
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold">
              जलद उद्रेक प्रतिसाद. स्मार्ट साधनसामग्री वाटप.
            </h2>
            <p className="text-lg text-white/60 font-medium">Faster outbreak response. Smarter allocation.</p>
            <p className="mt-3 text-white/50 max-w-3xl mx-auto leading-relaxed">
              SAMVED रोग निरीक्षण, सुविधा क्षमता आणि नागरिक अहवाल एकाच व्यासपीठावर एकत्र करते / Unifies disease surveillance, facility capacity & citizen reports for faster response.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/dashboard">
                <Button size="lg" variant="secondary" className="gap-2 shadow-lg">
                  <LayoutDashboard className="h-4 w-4" />
                  डॅशबोर्ड पाहा / Explore Dashboard
                </Button>
              </Link>
              <Link to="/alerts">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                >
                  <Bell className="h-4 w-4" />
                  सूचना पाहा / View Alerts
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
