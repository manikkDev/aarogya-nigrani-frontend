import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { motion } from "framer-motion";
import {
  ArrowRight,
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
  UserCheck,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const faqs = [
  {
    q: "Who can use this platform?",
    a: "Any resident of the Solapur district can create a free account. Health workers, hospital staff, and administrators also have dedicated portals with additional features.",
  },
  {
    q: "Is my health data kept private?",
    a: "Yes. All personal health information is encrypted and stored securely. Only you and your authorized healthcare providers can access your records. We comply with all government data protection guidelines.",
  },
  {
    q: "How do I report a health issue in my area?",
    a: "Log in to the Citizen Portal and use the 'Report an Issue' feature. You can describe the problem, add a location, and track the status of your complaint in real time.",
  },
  {
    q: "What government health schemes are available?",
    a: "The platform covers major schemes including JSY (Janani Suraksha Yojana), RBSK (Rashtriya Bal Swasthya Karyakram), PMMVY, and more. Check your eligibility instantly through the Citizen Portal.",
  },
  {
    q: "How can I contact support?",
    a: "You can reach us via the helpline at 1800-XXX-XXXX (toll-free), email at health@solapur.gov.in, or visit your nearest health center for in-person assistance.",
  },
];

const quickActions = [
  {
    icon: Bell,
    title: "Health Alerts",
    desc: "Stay updated on disease outbreaks, vaccination drives, and health advisories in your area.",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    border: "border-amber-200 dark:border-amber-500/20",
  },
  {
    icon: Building2,
    title: "Find Facilities",
    desc: "Locate hospitals, primary health centers, and clinics near you with real-time bed availability.",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    border: "border-blue-200 dark:border-blue-500/20",
  },
  {
    icon: Syringe,
    title: "Vaccination Records",
    desc: "Track immunization schedules for your family. Get reminders for upcoming and missed doses.",
    color: "text-teal-600 dark:text-teal-400",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    border: "border-teal-200 dark:border-teal-500/20",
  },
  {
    icon: ClipboardList,
    title: "Report an Issue",
    desc: "Submit health complaints and track their resolution. Your feedback drives improvement.",
    color: "text-rose-600 dark:text-rose-400",
    bg: "bg-rose-50 dark:bg-rose-500/10",
    border: "border-rose-200 dark:border-rose-500/20",
  },
];

const services = [
  { icon: Heart, title: "Maternal Health", desc: "Pregnancy monitoring, antenatal care tracking, high-risk detection, and institutional delivery support.", color: "text-pink-600 dark:text-pink-400", bg: "bg-pink-50 dark:bg-pink-500/10", border: "border-pink-200 dark:border-pink-500/20" },
  { icon: Baby, title: "Child Health", desc: "Growth monitoring, malnutrition screening, vaccination tracking, and early intervention for children under 5.", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10", border: "border-blue-200 dark:border-blue-500/20" },
  { icon: Syringe, title: "Immunization", desc: "Complete vaccination coverage tracking, missed dose alerts, and Mission Indradhanush campaign support.", color: "text-cyan-600 dark:text-cyan-400", bg: "bg-cyan-50 dark:bg-cyan-500/10", border: "border-cyan-200 dark:border-cyan-500/20" },
  { icon: HeartPulse, title: "Disease Surveillance", desc: "Real-time monitoring of dengue, malaria, TB, and waterborne diseases with AI-powered outbreak prediction.", color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10", border: "border-red-200 dark:border-red-500/20" },
  { icon: FileText, title: "Government Schemes", desc: "Track JSY, RBSK, PMMVY and other health schemes. Check eligibility and monitor beneficiary coverage.", color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-500/10", border: "border-indigo-200 dark:border-indigo-500/20" },
  { icon: Stethoscope, title: "Elderly Care & NCDs", desc: "Diabetes, hypertension, and chronic disease monitoring for the 60+ population with follow-up management.", color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-500/10", border: "border-violet-200 dark:border-violet-500/20" },
];

const trustItems = [
  { icon: Shield, title: "Government Backed", desc: "An official initiative by the Solapur Municipal Corporation under the SAMVED program." },
  { icon: Lock, title: "Data Privacy", desc: "Your health data is encrypted and protected following government security standards." },
  { icon: CheckCircle2, title: "Always Available", desc: "Access the platform 24/7 from any device with an internet connection." },
  { icon: Users, title: "For Everyone", desc: "Designed for citizens, health workers, and administrators with role-based interfaces." },
];

const steps = [
  { step: "1", title: "Create Your Account", desc: "Sign up with your name and phone number. It is free and takes under a minute.", icon: UserCheck },
  { step: "2", title: "Access Health Services", desc: "Browse facilities, check alerts, view vaccination schedules, and explore government schemes.", icon: Search },
  { step: "3", title: "Stay Connected", desc: "Receive health updates, appointment reminders, and important advisories for your area.", icon: Bell },
];

const Index = () => {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50/50 to-white dark:from-slate-900 dark:via-indigo-950/30 dark:to-slate-950" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-400/5 blur-[100px] translate-y-1/3 -translate-x-1/4" />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm text-primary font-medium mb-6">
              <Shield className="h-4 w-4" />
              Solapur Municipal Corporation
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-display font-bold leading-[1.12] text-foreground">
              Your Gateway to{" "}
              <span className="text-gradient">Better Public Health</span>
            </h1>

            <p className="mt-5 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Access health services, track vaccinations, find nearby facilities,
              and stay informed about health alerts in Solapur — all in one place.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/login">
                <Button size="lg" className="gap-2 gradient-primary text-white shadow-glow-primary hover:shadow-glow transition-shadow text-base px-6 h-12">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login?role=citizen">
                <Button size="lg" variant="outline" className="gap-2 text-base px-6 h-12 border-border">
                  <Search className="h-4 w-4" />
                  Explore Services
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }} className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { value: "12", label: "Sub-districts Covered", icon: MapPin },
              { value: "50+", label: "Health Facilities", icon: Building2 },
              { value: "9", label: "Health Programs", icon: Heart },
              { value: "24/7", label: "Platform Access", icon: CheckCircle2 },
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
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">What would you like to do?</h2>
          <p className="mt-3 text-muted-foreground text-lg max-w-xl mx-auto">Choose from common health services — no prior experience needed.</p>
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
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">How It Works</h2>
            <p className="mt-3 text-muted-foreground text-lg max-w-xl mx-auto">Getting started takes less than two minutes.</p>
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

      {/* HEALTH SERVICES */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Comprehensive Health Coverage</h2>
          <p className="mt-3 text-muted-foreground text-lg max-w-2xl mx-auto">
            From maternal care to elderly health — our platform covers every stage of life
            with data-driven insights and actionable support.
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
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Built for Trust and Reliability</h2>
            <p className="mt-3 text-muted-foreground text-lg max-w-xl mx-auto">
              A government-backed platform designed with your safety and convenience in mind.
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
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Frequently Asked Questions</h2>
          <p className="mt-3 text-muted-foreground text-lg">Have questions? We have answers.</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-20px" }} transition={{ delay: i * 0.05, duration: 0.3 }}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full text-left p-5 rounded-xl border border-border/60 bg-card hover:bg-card/80 transition-colors"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <HelpCircle className="h-5 w-5 text-primary shrink-0" />
                    <span className="font-medium text-foreground">{faq.q}</span>
                  </div>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`} />
                </div>
                {openFaq === i && (
                  <p className="mt-3 ml-8 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                )}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="mt-10 p-6 rounded-2xl border border-primary/20 bg-primary/5 text-center">
          <p className="font-display font-semibold text-foreground mb-1">Still need help?</p>
          <p className="text-sm text-muted-foreground mb-4">Our support team is available to assist you with any questions.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <div className="inline-flex items-center gap-2 text-sm text-foreground font-medium bg-white dark:bg-card px-4 py-2.5 rounded-lg border border-border/60 shadow-sm">
              <Phone className="h-4 w-4 text-primary" />
              1800-XXX-XXXX (Toll-free)
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-foreground font-medium bg-white dark:bg-card px-4 py-2.5 rounded-lg border border-border/60 shadow-sm">
              <MessageCircle className="h-4 w-4 text-primary" />
              health@solapur.gov.in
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
              Ready to Take Charge of<br className="hidden sm:block" /> Your Health?
            </h2>
            <p className="mt-4 text-lg text-white/60 max-w-xl mx-auto leading-relaxed">
              Join thousands of Solapur residents already using Aarogya Nigrani
              to access better health services.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/login">
                <Button size="lg" variant="secondary" className="gap-2 shadow-lg text-base px-6 h-12">
                  Create Free Account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="gap-2 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white text-base px-6 h-12">
                  Login to Your Account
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
