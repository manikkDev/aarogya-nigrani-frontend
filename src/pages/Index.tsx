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
              Solapur Municipal Corporation
            </motion.div>
            <motion.h1 variants={fadeUp} custom={1} className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.1]">
              <span className="text-gradient-hero">Aarogya Nigrani</span>
              <span className="block text-xl sm:text-2xl lg:text-3xl font-semibold text-white/60 mt-3">
                Smart Public Health Management System
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} custom={2} className="mt-6 text-base lg:text-lg text-white/50 leading-relaxed max-w-2xl">
              A unified intelligence layer for disease surveillance, infrastructure readiness, and citizen engagement
              across Solapur — powered by live HMIS data and real‑time alerts.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="mt-8 flex flex-wrap gap-3">
              <Link to="/dashboard">
                <Button
                  size="lg"
                  className="gap-2 gradient-primary text-white shadow-glow-primary hover:shadow-glow transition-shadow"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Launch Command Center
                </Button>
              </Link>
              <Link to="/citizen">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm"
                >
                  <MapPin className="h-4 w-4" />
                  Citizen Services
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
                  <p className="text-[11px] uppercase tracking-[0.15em] text-white/40 font-medium">Live Disease Trend</p>
                  <h2 className="text-lg font-display font-semibold text-white/90 mt-1">Weekly case signals</h2>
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
                  <p className="text-[11px] uppercase tracking-[0.15em] text-white/40 font-medium">Alert Stack</p>
                  <h2 className="text-lg font-display font-semibold text-white/90 mt-1">Active warnings</h2>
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
                { label: "Population", value: `${(stats.totalPopulation / 100000).toFixed(1)}L`, sub: "Tracked across Solapur", icon: Users, color: "text-primary" },
                { label: "Active Cases", value: (stats.activeCases.vectorBorne + stats.activeCases.waterBorne).toLocaleString(), sub: `V:${stats.activeCases.vectorBorne} • W:${stats.activeCases.waterBorne}`, icon: Activity, color: "text-destructive" },
                { label: "Bed Occupancy", value: `${stats.bedOccupancy.percentage}%`, sub: `${stats.bedOccupancy.occupied}/${stats.bedOccupancy.total}`, icon: Bed, color: "text-info" },
                { label: "Immunisation", value: `${stats.immunizationRate}%`, sub: "Latest HMIS update", icon: Stethoscope, color: "text-success" },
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
              Decision Intelligence
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold text-foreground leading-tight">
              Ward‑wise visibility with real‑time readiness signals
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Aarogya Nigrani brings disease trends, infrastructure load, and citizen feedback into one operational
              view. Officers can spot hotspots, review ward readiness, and prioritize response in minutes.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase text-muted-foreground font-medium">Sub‑districts</p>
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">{subDistricts.length}</p>
                <p className="text-[11px] text-muted-foreground mt-1">Risk‑tagged by alerts</p>
              </div>
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase text-muted-foreground font-medium">Facilities</p>
                  <Building2 className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">{facilities.length}</p>
                <p className="text-[11px] text-muted-foreground mt-1">Beds & supplies tracked</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-[11px] uppercase text-muted-foreground font-medium">High‑risk focus</p>
                <h3 className="text-lg font-display font-semibold text-foreground mt-0.5">Priority sub‑districts</h3>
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
                <p className="text-[11px] uppercase text-muted-foreground font-medium">Infrastructure</p>
                <h3 className="text-lg font-display font-semibold text-foreground mt-0.5">Bed pressure watch</h3>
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
                      {facility.occupiedBeds} / {facility.totalBeds} occupied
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
              Citizen‑first services
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold text-foreground leading-tight">
              Alerts, facility access, and feedback in one flow
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Citizens view nearby facilities, receive health bulletins, request appointments, and report issues.
              Every signal feeds back into the command center for faster response.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase text-muted-foreground font-medium">Active alerts</p>
                  <Bell className="h-4 w-4 text-warning" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">{activeAlerts.length}</p>
                <p className="text-[11px] text-muted-foreground mt-1">Live warning feed</p>
              </div>
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase text-muted-foreground font-medium">Campaign reach</p>
                  <Activity className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">
                  {stats ? stats.ancRegistrations.toLocaleString() : "—"}
                </p>
                <p className="text-[11px] text-muted-foreground mt-1">ANC registrations</p>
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
                Role‑based workspaces
              </div>
              <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold text-foreground">
                A clear experience for every role
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Aarogya Nigrani is built around responsibility. Citizens get access and transparency, hospital staff
                manage flow, and SMC admin coordinate response with live intelligence.
              </p>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {[
                {
                  role: "Citizen Portal",
                  title: "Find care, stay informed",
                  icon: MapPin,
                  iconBg: "bg-primary/10",
                  iconColor: "text-primary",
                  features: ["Discover nearby facilities and live availability.", "Receive ward‑level alerts and advisories.", "Submit complaints with transparent tracking."],
                  link: "/login?role=citizen",
                  btnLabel: "Continue as Citizen",
                  btnVariant: "default" as const,
                },
                {
                  role: "Hospital Staff",
                  title: "Manage beds & critical supplies",
                  icon: Stethoscope,
                  iconBg: "bg-success/10",
                  iconColor: "text-success",
                  features: ["Track occupancy, stock levels, and inpatient flow.", "Respond to alerts with rapid facility actions.", "Report service disruptions and demand spikes."],
                  link: "/login?role=staff",
                  btnLabel: "Continue as Staff",
                  btnVariant: "outline" as const,
                },
                {
                  role: "SMC Admin",
                  title: "Orchestrate district response",
                  icon: Shield,
                  iconBg: "bg-warning/10",
                  iconColor: "text-warning",
                  features: ["Decision Support Center — What, Where & For Whom.", "Monitor maternal, child, adolescent & elderly health.", "ML-powered outbreak prediction & slum health alerts.", "Allocate resources, track schemes, identify beneficiaries."],
                  link: "/login?role=admin",
                  btnLabel: "Continue as Admin",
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
              <p className="text-[11px] uppercase text-muted-foreground font-medium">HMIS Indicators</p>
              <h3 className="text-2xl font-display font-semibold text-foreground mt-1">Performance signals</h3>
            </div>
            <Link to="/dashboard">
              <Button variant="outline" size="sm" className="gap-2">
                View full analytics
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
            Comprehensive Health Coverage
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
            All health focus areas, one platform
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Covering every population group — from maternal care to elderly NCDs — with data-driven insights and actionable interventions.
          </p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: Heart, label: "Maternal Health", desc: "ANC tracking, high-risk pregnancy detection, institutional deliveries", path: "/maternal-health", color: "text-pink-500", bg: "bg-pink-500/10", border: "border-pink-500/20" },
            { icon: Baby, label: "Child Health", desc: "Growth monitoring, malnutrition detection, child vaccination tracking", path: "/child-health", color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
            { icon: BookOpen, label: "Adolescent Health", desc: "Anemia screening, nutrition awareness, menstrual hygiene, health education", path: "/adolescent-health", color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20" },
            { icon: Syringe, label: "Immunization", desc: "Vaccine coverage, missed vaccination alerts, immunization drives", path: "/immunization", color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
            { icon: Activity, label: "Disease Surveillance", desc: "Dengue, malaria, typhoid, water-borne disease outbreak prediction", path: "/ml-analytics", color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20" },
            { icon: UserCheck, label: "Elderly & NCDs", desc: "Diabetes, hypertension, chronic disease monitoring for 60+ population", path: "/elderly-health", color: "text-violet-500", bg: "bg-violet-500/10", border: "border-violet-500/20" },
            { icon: Users, label: "ASHA Field Workers", desc: "Beneficiary identification, home visit planning, data entry tools", path: "/asha", color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
            { icon: Shield, label: "Scheme Monitoring", desc: "JSY, RBSK, PMMVY scheme coverage gaps and beneficiary targeting", path: "/schemes", color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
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
              Faster outbreak response. Smarter allocation.
            </h2>
            <p className="mt-4 text-white/50 max-w-3xl mx-auto leading-relaxed">
              SAMVED unifies disease surveillance, facility capacity, and citizen reports into one operational layer so
              SMC teams can act early, allocate resources, and keep communities informed.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/dashboard">
                <Button size="lg" variant="secondary" className="gap-2 shadow-lg">
                  <LayoutDashboard className="h-4 w-4" />
                  Explore Command Center
                </Button>
              </Link>
              <Link to="/alerts">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                >
                  <Bell className="h-4 w-4" />
                  View Alerts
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
