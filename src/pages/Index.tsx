import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  Baby,
  Bell,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileText,
  Heart,
  HeartPulse,
  HelpCircle,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Shield,
  Stethoscope,
  Syringe,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Index = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  useEffect(() => {
    if (user && profile) {
      navigate(profile.role === "citizen" ? "/citizen" : "/dashboard");
    }
  }, [user, profile, navigate]);

  const faqs = [
    { q: t("landing.faq.q1"), a: t("landing.faq.a1") },
    { q: t("landing.faq.q2"), a: t("landing.faq.a2") },
    { q: t("landing.faq.q3"), a: t("landing.faq.a3") },
    { q: t("landing.faq.q4"), a: t("landing.faq.a4") },
    { q: t("landing.faq.q5"), a: t("landing.faq.a5") },
  ];

  const quickActions = [
    {
      icon: Bell,
      title: t("landing.quickActions.healthAlerts"),
      desc: t("landing.quickActions.healthAlerts.desc"),
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-50 dark:bg-amber-500/10",
      border: "border-amber-200 dark:border-amber-500/20",
    },
    {
      icon: Building2,
      title: t("landing.quickActions.findFacilities"),
      desc: t("landing.quickActions.findFacilities.desc"),
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50 dark:bg-blue-500/10",
      border: "border-blue-200 dark:border-blue-500/20",
    },
    {
      icon: Syringe,
      title: t("landing.quickActions.vaccination"),
      desc: t("landing.quickActions.vaccination.desc"),
      color: "text-teal-600 dark:text-teal-400",
      bg: "bg-teal-50 dark:bg-teal-500/10",
      border: "border-teal-200 dark:border-teal-500/20",
    },
    {
      icon: ClipboardList,
      title: t("landing.quickActions.reportIssue"),
      desc: t("landing.quickActions.reportIssue.desc"),
      color: "text-rose-600 dark:text-rose-400",
      bg: "bg-rose-50 dark:bg-rose-500/10",
      border: "border-rose-200 dark:border-rose-500/20",
    },
  ];

  const services = [
    { icon: Heart, title: t("landing.services.maternal"), desc: t("landing.services.maternal.desc"), color: "text-pink-600 dark:text-pink-400", bg: "bg-pink-50 dark:bg-pink-500/10", border: "border-pink-200 dark:border-pink-500/20" },
    { icon: Baby, title: t("landing.services.child"), desc: t("landing.services.child.desc"), color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10", border: "border-blue-200 dark:border-blue-500/20" },
    { icon: Syringe, title: t("landing.services.immunization"), desc: t("landing.services.immunization.desc"), color: "text-cyan-600 dark:text-cyan-400", bg: "bg-cyan-50 dark:bg-cyan-500/10", border: "border-cyan-200 dark:border-cyan-500/20" },
    { icon: HeartPulse, title: t("landing.services.surveillance"), desc: t("landing.services.surveillance.desc"), color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10", border: "border-red-200 dark:border-red-500/20" },
    { icon: FileText, title: t("landing.services.schemes"), desc: t("landing.services.schemes.desc"), color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-500/10", border: "border-indigo-200 dark:border-indigo-500/20" },
    { icon: Stethoscope, title: t("landing.services.elderly"), desc: t("landing.services.elderly.desc"), color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-500/10", border: "border-violet-200 dark:border-violet-500/20" },
  ];

  const trustItems = [
    { icon: Shield, title: t("landing.trust.government"), desc: t("landing.trust.government.desc") },
  { icon: Lock, title: t("landing.trust.privacy"), desc: t("landing.trust.privacy.desc") },
  { icon: CheckCircle2, title: t("landing.trust.available"), desc: t("landing.trust.available.desc") },
  { icon: Users, title: t("landing.trust.forEveryone"), desc: t("landing.trust.forEveryone.desc") },
];

const steps = [
  { step: "1", title: t("landing.howItWorks.step1.title"), desc: t("landing.howItWorks.step1.desc"), icon: UserCheck },
  { step: "2", title: t("landing.howItWorks.step2.title"), desc: t("landing.howItWorks.step2.desc"), icon: Search },
  { step: "3", title: t("landing.howItWorks.step3.title"), desc: t("landing.howItWorks.step3.desc"), icon: Bell },
];

  return (
    <div className="min-h-screen bg-background">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50/50 to-white dark:from-slate-900 dark:via-indigo-950/30 dark:to-slate-950" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-400/5 blur-[100px] translate-y-1/3 -translate-x-1/4" />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm text-primary font-medium mb-6">
              <Shield className="h-4 w-4" />
              {t("landing.badge")}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-display font-bold leading-[1.12] text-foreground">
              {t("landing.hero.title")}{" "}
              <span className="text-gradient">{t("landing.hero.titleGradient")}</span>
            </h1>

            <p className="mt-5 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {t("landing.hero.subtitle")}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/login">
                <Button size="lg" className="gap-2 gradient-primary text-white shadow-glow-primary hover:shadow-glow transition-shadow text-base px-6 h-12">
                  {t("landing.cta.getStarted")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login?role=citizen">
                <Button size="lg" variant="outline" className="gap-2 text-base px-6 h-12 border-border">
                  <Search className="h-4 w-4" />
                  {t("landing.cta.explore")}
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }} className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { value: "12", label: t("landing.stats.subdistricts"), icon: MapPin },
              { value: "50+", label: t("landing.stats.facilities"), icon: Building2 },
              { value: "9", label: t("landing.stats.programs"), icon: Heart },
              { value: "24/7", label: t("landing.stats.access"), icon: CheckCircle2 },
            ].map((item, i) => (
              <div key={i} className="text-center p-4 rounded-xl bg-white/60 dark:bg-card/40 backdrop-blur-sm border border-border/40">
                <item.icon className="h-5 w-5 text-primary mx-auto mb-2" />
                <p className="text-2xl font-display font-bold text-foreground">{item.value}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{item.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section id="services" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">{t("landing.quickActions.title")}</h2>
          <p className="mt-3 text-muted-foreground text-lg max-w-xl mx-auto">{t("landing.quickActions.subtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((card, i) => (
            <motion.div key={card.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: i * 0.08, duration: 0.4 }}>
              <Link to="/login" className="block h-full">
                <div className={`h-full p-6 rounded-2xl border ${card.border} ${card.bg} hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer`}>
                  <div className={`w-12 h-12 rounded-xl bg-white dark:bg-background flex items-center justify-center mb-4 border ${card.border} shadow-sm group-hover:scale-105 transition-transform`}>
                    <card.icon className={`w-6 h-6 ${card.color}`} />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2">{card.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-muted/40 dark:bg-card/30 border-y border-border/40">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">{t("landing.howItWorks.title")}</h2>
            <p className="mt-3 text-muted-foreground text-lg max-w-xl mx-auto">{t("landing.howItWorks.subtitle")}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((item, i) => (
              <motion.div key={item.step} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: i * 0.12, duration: 0.5 }} className="relative text-center">
                <div className="w-14 h-14 rounded-2xl gradient-primary text-white flex items-center justify-center mx-auto mb-5 shadow-glow-primary">
                  <span className="text-xl font-display font-bold">{item.step}</span>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-7 left-[calc(50%+40px)] w-[calc(100%-80px)] border-t-2 border-dashed border-primary/20" />
                )}
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DATA & IMPACT STATISTICS */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">{t("landing.impact.title")}</h2>
          <p className="mt-3 text-muted-foreground text-lg max-w-xl mx-auto">
            {t("landing.impact.subtitle")}
          </p>
        </motion.div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: Users, value: "45,000+", label: t("landing.impact.citizens"), color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10", trend: t("landing.impact.trend.citizens") },
            { icon: Baby, value: "3,200+", label: t("landing.impact.vaccinated"), color: "text-pink-600 dark:text-pink-400", bg: "bg-pink-50 dark:bg-pink-500/10", trend: t("landing.impact.trend.vaccinated") },
            { icon: Heart, value: "1,800+", label: t("landing.impact.pregnancies"), color: "text-rose-600 dark:text-rose-400", bg: "bg-rose-50 dark:bg-rose-500/10", trend: t("landing.impact.trend.pregnancies") },
            { icon: Stethoscope, value: "850+", label: t("landing.impact.workers"), color: "text-teal-600 dark:text-teal-400", bg: "bg-teal-50 dark:bg-teal-500/10", trend: t("landing.impact.trend.workers") },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className={`p-5 rounded-2xl border border-border/60 ${stat.bg} hover:shadow-md transition-shadow`}
            >
              <div className={`w-10 h-10 rounded-xl bg-white dark:bg-background flex items-center justify-center mb-3 border border-border/40 shadow-sm`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-3xl font-display font-bold text-foreground mb-1">{stat.value}</p>
              <p className="text-sm font-medium text-foreground/90 mb-1.5">{stat.label}</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {stat.trend}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Simple Visual Stats */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Health Programs Coverage */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="p-6 rounded-2xl border border-border/60 bg-card shadow-sm"
          >
            <h3 className="font-display font-semibold text-lg text-foreground mb-4">{t("landing.impact.coverage.title")}</h3>
            <div className="space-y-4">
              {[
                { name: t("landing.impact.coverage.maternal"), percentage: 85, count: t("landing.impact.coverage.maternal.count"), color: "bg-pink-500" },
                { name: t("landing.impact.coverage.child"), percentage: 92, count: t("landing.impact.coverage.child.count"), color: "bg-blue-500" },
                { name: t("landing.impact.coverage.elderly"), percentage: 78, count: t("landing.impact.coverage.elderly.count"), color: "bg-violet-500" },
                { name: t("landing.impact.coverage.surveillance"), percentage: 95, count: t("landing.impact.coverage.surveillance.count"), color: "bg-teal-500" },
              ].map((program, i) => (
                <div key={program.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{program.name}</span>
                    <span className="text-sm font-bold text-foreground">{program.percentage}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${program.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                      className={`h-full ${program.color}`}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{program.count}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Service Utilization */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="p-6 rounded-2xl border border-border/60 bg-card shadow-sm"
          >
            <h3 className="font-display font-semibold text-lg text-foreground mb-4">{t("landing.impact.services.title")}</h3>
            <div className="space-y-3">
              {[
                { service: t("landing.impact.services.alerts"), users: t("landing.impact.services.alerts.count"), icon: Bell, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-500/10" },
                { service: t("landing.impact.services.facilities"), users: t("landing.impact.services.facilities.count"), icon: Building2, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
                { service: t("landing.impact.services.vaccination"), users: t("landing.impact.services.vaccination.count"), icon: Syringe, color: "text-teal-600 dark:text-teal-400", bg: "bg-teal-50 dark:bg-teal-500/10" },
                { service: t("landing.impact.services.schemes"), users: t("landing.impact.services.schemes.count"), icon: FileText, color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-500/10" },
                { service: t("landing.impact.services.report"), users: t("landing.impact.services.report.count"), icon: ClipboardList, color: "text-rose-600 dark:text-rose-400", bg: "bg-rose-50 dark:bg-rose-500/10" },
              ].map((item, i) => (
                <div key={item.service} className={`flex items-center gap-3 p-3 rounded-xl ${item.bg} border border-border/40`}>
                  <div className={`w-10 h-10 rounded-lg bg-white dark:bg-background flex items-center justify-center border border-border/40 shrink-0`}>
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{item.service}</p>
                    <p className="text-xs text-muted-foreground">{item.users}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1 text-success">
                      <ArrowUp className="w-3 h-3" />
                      <span className="text-xs font-semibold">{t("landing.impact.services.active")}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* HEALTH SERVICES */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">{t("landing.services.title")}</h2>
          <p className="mt-3 text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("landing.services.subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className={`p-5 rounded-xl border ${item.border} ${item.bg} hover:shadow-md hover:-translate-y-0.5 transition-all duration-300`}
            >
              <div className={`w-10 h-10 rounded-lg bg-white dark:bg-background flex items-center justify-center mb-3 border ${item.border}`}>
                <item.icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-1.5">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TRUST & CREDIBILITY */}
      <section className="bg-muted/40 dark:bg-card/30 border-y border-border/40">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">{t("landing.trust.title")}</h2>
            <p className="mt-3 text-muted-foreground text-lg max-w-xl mx-auto">
              {t("landing.trust.subtitle")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trustItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="text-center p-6 rounded-2xl bg-white dark:bg-card border border-border/60 shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & HELP */}
      <section id="help" className="max-w-3xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">{t("landing.faq.title")}</h2>
          <p className="mt-3 text-muted-foreground text-lg">{t("landing.faq.subtitle")}</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-20px" }} transition={{ delay: i * 0.05, duration: 0.3 }}>
              <button
                onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                className="w-full text-left p-5 rounded-xl border border-border/60 bg-card hover:bg-card/80 transition-colors"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <HelpCircle className="h-5 w-5 text-primary shrink-0" />
                    <span className="font-medium text-foreground">{faq.q}</span>
                  </div>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 ${openFAQ === i ? "rotate-180" : ""}`} />
                </div>
                {openFAQ === i && (
                  <p className="mt-3 ml-8 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                )}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="mt-10 p-6 rounded-2xl border border-primary/20 bg-primary/5 text-center">
          <p className="font-display font-semibold text-foreground mb-1">{t("landing.faq.needHelp")}</p>
          <p className="text-sm text-muted-foreground mb-4">{t("landing.faq.needHelp.desc")}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <div className="inline-flex items-center gap-2 text-sm text-foreground font-medium bg-white dark:bg-card px-4 py-2.5 rounded-lg border border-border/60 shadow-sm">
              <Phone className="h-4 w-4 text-primary" />
              {t("landing.faq.phone")}
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-foreground font-medium bg-white dark:bg-card px-4 py-2.5 rounded-lg border border-border/60 shadow-sm">
              <MessageCircle className="h-4 w-4 text-primary" />
              {t("landing.faq.email")}
            </div>
          </div>
        </motion.div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.15),_transparent_70%)]" />
        <div className="relative max-w-3xl mx-auto px-5 sm:px-8 py-16 lg:py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white leading-tight">
              {t("landing.cta.final.title")}
            </h2>
            <p className="mt-4 text-lg text-white/60 max-w-xl mx-auto leading-relaxed">
              {t("landing.cta.final.subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/login">
                <Button size="lg" variant="secondary" className="gap-2 shadow-lg text-base px-6 h-12">
                  {t("landing.cta.createAccount")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="gap-2 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white text-base px-6 h-12">
                  {t("landing.cta.login")}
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
