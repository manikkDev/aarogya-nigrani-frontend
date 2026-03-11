import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
    Activity,
    AlertTriangle,
    ArrowRight,
    BarChart3,
    Bed,
    Bell,
    Building2,
    Globe,
    LayoutDashboard,
    LineChart,
    MapPin,
    Shield,
    Stethoscope,
    Users,
} from "lucide-react";
import { useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

const riskOrder = { critical: 4, high: 3, medium: 2, low: 1 };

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

  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900 text-primary-foreground">
        <div className="absolute inset-0">
          <div className="absolute -top-48 -right-48 h-[520px] w-[520px] rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute -bottom-48 -left-48 h-[520px] w-[520px] rounded-full bg-info/20 blur-[140px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),_transparent_55%)]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-primary-foreground/70">
              <Shield className="h-4 w-4" />
              Solapur Municipal Corporation
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-tight">
              Aarogya Nigrani
              <span className="block text-xl sm:text-2xl lg:text-3xl font-semibold text-primary-foreground/75 mt-3">
                Smart Public Health Management System
              </span>
            </h1>
            <p className="mt-6 text-lg text-primary-foreground/70 leading-relaxed">
              A unified intelligence layer for disease surveillance, infrastructure readiness, and citizen engagement
              across Solapur — powered by live HMIS‑style data and real‑time alerts.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/dashboard">
                <Button
                  size="lg"
                  className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Launch Command Center
                </Button>
              </Link>
              <Link to="/citizen">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-white/30 bg-white/10 text-primary-foreground hover:bg-white/20 hover:text-primary-foreground"
                >
                  <MapPin className="h-4 w-4" />
                  Citizen Services
                </Button>
              </Link>
            </div>
          </motion.div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-primary-foreground/50">Live Disease Trend</p>
                  <h2 className="text-xl font-display font-semibold">Weekly case signals</h2>
                </div>
                <LineChart className="h-5 w-5 text-primary-foreground/60" />
              </div>
              <div className="mt-6 h-52">
                {weeklyTrends.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklyTrends}>
                      <defs>
                        <linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="rgba(59,130,246,0.55)" />
                          <stop offset="100%" stopColor="rgba(59,130,246,0)" />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="week" stroke="rgba(255,255,255,0.4)" tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          background: "rgba(15,23,42,0.9)",
                          border: "1px solid rgba(148,163,184,0.3)",
                          borderRadius: "12px",
                          color: "white",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="vectorBorne"
                        stroke="rgba(248,113,113,0.9)"
                        fill="url(#trendFill)"
                        strokeWidth={2}
                      />
                      <Area
                        type="monotone"
                        dataKey="waterBorne"
                        stroke="rgba(56,189,248,0.9)"
                        fill="rgba(56,189,248,0.15)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full rounded-xl bg-white/5 animate-pulse" />
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-primary-foreground/50">Alert Stack</p>
                  <h2 className="text-xl font-display font-semibold">Active warnings</h2>
                </div>
                <AlertTriangle className="h-5 w-5 text-warning" />
              </div>
              <div className="mt-6 space-y-3">
                {activeAlerts.length > 0 ? (
                  activeAlerts.map((alert) => (
                    <motion.div
                      key={alert.id}
                      whileHover={{ scale: 1.01 }}
                      className="rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <p className="text-sm font-medium text-primary-foreground">{alert.message}</p>
                      <p className="text-xs text-primary-foreground/60 mt-1">
                        {alert.subDistrictName ?? "Solapur"} • {new Date(alert.timestamp).toLocaleDateString()}
                      </p>
                    </motion.div>
                  ))
                ) : (
                  <div className="h-36 rounded-xl bg-white/5 animate-pulse" />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative -mt-10 z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats ? (
            <>
              <motion.div whileHover={{ y: -4 }} className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase text-muted-foreground">Population</p>
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">
                  {(stats.totalPopulation / 100000).toFixed(1)}L
                </p>
                <p className="text-xs text-muted-foreground">Tracked across Solapur</p>
              </motion.div>
              <motion.div whileHover={{ y: -4 }} className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase text-muted-foreground">Active Cases</p>
                  <Activity className="h-4 w-4 text-danger" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">
                  {(stats.activeCases.vectorBorne + stats.activeCases.waterBorne).toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  Vector: {stats.activeCases.vectorBorne} • Water: {stats.activeCases.waterBorne}
                </p>
              </motion.div>
              <motion.div whileHover={{ y: -4 }} className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase text-muted-foreground">Bed Occupancy</p>
                  <Bed className="h-4 w-4 text-info" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">{stats.bedOccupancy.percentage}%</p>
                <p className="text-xs text-muted-foreground">
                  {stats.bedOccupancy.occupied} / {stats.bedOccupancy.total} occupied
                </p>
              </motion.div>
              <motion.div whileHover={{ y: -4 }} className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase text-muted-foreground">Immunisation</p>
                  <Stethoscope className="h-4 w-4 text-success" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">{stats.immunizationRate}%</p>
                <p className="text-xs text-muted-foreground">Latest HMIS update</p>
              </motion.div>
            </>
          ) : (
            Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-28 rounded-2xl bg-muted animate-pulse" />
            ))
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
              <BarChart3 className="h-4 w-4" />
              Decision Intelligence
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold text-foreground">
              Ward‑wise visibility with real‑time readiness signals
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Aarogya Nigrani brings disease trends, infrastructure load, and citizen feedback into one operational
              view. Officers can spot hotspots, review ward readiness, and prioritize response in minutes.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase text-muted-foreground">Sub‑districts</p>
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">{subDistricts.length}</p>
                <p className="text-xs text-muted-foreground">Risk‑tagged by alerts</p>
              </div>
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase text-muted-foreground">Facilities</p>
                  <Building2 className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">{facilities.length}</p>
                <p className="text-xs text-muted-foreground">Beds & supplies tracked</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase text-muted-foreground">High‑risk focus</p>
                <h3 className="text-lg font-display font-semibold text-foreground">Priority sub‑districts</h3>
              </div>
              <Bell className="h-5 w-5 text-warning" />
            </div>
            <div className="mt-6 space-y-3">
              {topRiskSubDistricts.length > 0 ? (
                topRiskSubDistricts.map((district) => (
                  <motion.div
                    key={district.id}
                    whileHover={{ scale: 1.01 }}
                    className="flex items-center justify-between rounded-xl border border-border/60 bg-card/60 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">{district.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Population {district.population.toLocaleString()}
                      </p>
                    </div>
                    <span className="rounded-full px-3 py-1 text-xs uppercase tracking-wide bg-muted text-foreground">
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

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start"
        >
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase text-muted-foreground">Infrastructure</p>
                <h3 className="text-lg font-display font-semibold text-foreground">Bed pressure watch</h3>
              </div>
              <Bed className="h-5 w-5 text-primary" />
            </div>
            <div className="mt-6 space-y-3">
              {facilitySnapshot.length > 0 ? (
                facilitySnapshot.map((facility) => (
                  <motion.div
                    key={facility.id}
                    whileHover={{ scale: 1.01 }}
                    className="rounded-xl border border-border/60 bg-card/60 px-4 py-3"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">{facility.name}</p>
                      <span className="text-xs text-muted-foreground">{facility.occupancy}%</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-muted">
                      <div
                        className="h-2 rounded-full bg-primary"
                        style={{ width: `${facility.occupancy}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {facility.occupiedBeds} / {facility.totalBeds} occupied
                    </p>
                  </motion.div>
                ))
              ) : (
                <div className="h-40 rounded-xl bg-muted animate-pulse" />
              )}
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
              <Globe className="h-4 w-4" />
              Citizen‑first services
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold text-foreground">
              Alerts, facility access, and feedback in one flow
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Citizens view nearby facilities, receive health bulletins, request appointments, and report issues.
              Every signal feeds back into the command center for faster response.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase text-muted-foreground">Active alerts</p>
                  <Bell className="h-4 w-4 text-warning" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">{activeAlerts.length}</p>
                <p className="text-xs text-muted-foreground">Live warning feed</p>
              </div>
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase text-muted-foreground">Campaign reach</p>
                  <Activity className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-2 text-2xl font-display font-bold">
                  {stats ? stats.ancRegistrations.toLocaleString() : "—"}
                </p>
                <p className="text-xs text-muted-foreground">ANC registrations</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/70 p-8 lg:p-10"
        >
          <div className="absolute -top-24 right-0 h-56 w-56 rounded-full bg-primary/10 blur-[90px]" />
          <div className="absolute -bottom-28 left-0 h-60 w-60 rounded-full bg-info/10 blur-[110px]" />
          <div className="relative space-y-8">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-primary">
                <Users className="h-4 w-4" />
                Role‑based workspaces
              </div>
              <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold text-foreground">
                A clear, organized experience for every role
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Aarogya Nigrani is built around responsibility. Citizens get access and transparency, hospital staff
                manage operational flow, and SMC admin coordinate district‑wide response with live intelligence.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-2xl border border-border/60 bg-background/80 p-6 shadow-sm flex flex-col">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase text-muted-foreground">Citizen Portal</p>
                    <p className="mt-2 text-lg font-display font-semibold text-foreground">Find care, stay informed</p>
                  </div>
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
                  <p>Discover nearby facilities, services, and live availability.</p>
                  <p>Receive ward‑level alerts and verified health advisories.</p>
                  <p>Submit complaints with transparent status tracking.</p>
                </div>
                <div className="mt-6">
                  <Link to="/login?role=citizen">
                    <Button size="sm" className="gap-2">
                      Continue as Citizen
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background/80 p-6 shadow-sm flex flex-col">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase text-muted-foreground">Hospital Staff</p>
                    <p className="mt-2 text-lg font-display font-semibold text-foreground">
                      Manage beds & critical supplies
                    </p>
                  </div>
                  <div className="h-10 w-10 rounded-xl bg-success/10 flex items-center justify-center">
                    <Stethoscope className="h-5 w-5 text-success" />
                  </div>
                </div>
                <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
                  <p>Track occupancy, stock levels, and inpatient flow.</p>
                  <p>Respond to alerts with rapid facility‑level actions.</p>
                  <p>Report service disruptions and demand spikes.</p>
                </div>
                <div className="mt-6">
                  <Link to="/login?role=staff">
                    <Button size="sm" variant="outline" className="gap-2">
                      Continue as Staff
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background/80 p-6 shadow-sm flex flex-col">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase text-muted-foreground">SMC Admin</p>
                    <p className="mt-2 text-lg font-display font-semibold text-foreground">
                      Orchestrate district response
                    </p>
                  </div>
                  <div className="h-10 w-10 rounded-xl bg-warning/10 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-warning" />
                  </div>
                </div>
                <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
                  <p>Monitor ward‑level risk, outbreaks, and readiness.</p>
                  <p>Allocate resources based on live HMIS signals.</p>
                  <p>Review citizen feedback and performance KPIs.</p>
                </div>
                <div className="mt-6">
                  <Link to="/login?role=admin">
                    <Button size="sm" variant="outline" className="gap-2">
                      Continue as Admin
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase text-muted-foreground">HMIS Indicators</p>
              <h3 className="text-2xl font-display font-semibold text-foreground">Performance signals</h3>
            </div>
            <Link to="/dashboard">
              <Button variant="outline" size="sm" className="gap-2">
                View full analytics
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {indicatorSnapshot.length > 0 ? (
              indicatorSnapshot.map((indicator) => (
                <motion.div
                  key={indicator.indicator}
                  whileHover={{ y: -4 }}
                  className="rounded-xl border border-border/60 bg-card/60 p-4"
                >
                  <p className="text-sm font-medium text-foreground">{indicator.indicator}</p>
                  <p className="mt-2 text-2xl font-display font-bold">{indicator.currentYear}</p>
                  <p className="text-xs text-muted-foreground">
                    {indicator.percentageChange}% vs last year • {indicator.trend}
                  </p>
                </motion.div>
              ))
            ) : (
              <div className="h-40 rounded-xl bg-muted animate-pulse md:col-span-2 lg:col-span-3" />
            )}
          </div>
        </motion.div>
      </section>

      <section className="bg-gradient-to-br from-primary to-primary-foreground/20 py-16">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-xs uppercase tracking-widest text-primary-foreground/70">
              {isError ? "Live feed interrupted" : "Live system readiness"}
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold">
              Faster outbreak response. Smarter infrastructure allocation.
            </h2>
            <p className="mt-4 text-primary-foreground/75 max-w-3xl mx-auto">
              SAMVED unifies disease surveillance, facility capacity, and citizen reports into one operational layer so
              SMC teams can act early, allocate resources, and keep communities informed.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/dashboard">
                <Button size="lg" variant="secondary" className="gap-2">
                  <LayoutDashboard className="h-4 w-4" />
                  Explore Command Center
                </Button>
              </Link>
              <Link to="/alerts">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-white/40 bg-white/10 text-primary-foreground hover:bg-white/20 hover:text-primary-foreground"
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
