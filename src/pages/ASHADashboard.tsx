import { FALLBACK_BENEFICIARY_DATA, FALLBACK_MATERNAL_DATA } from "@/data/realData";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { AlertCircle, Calendar, CheckCircle2, ClipboardList, Loader2, MapPin, Phone, User, Users } from "lucide-react";

const ASHADashboard = () => {
  const { data: beneficiaries, isLoading: beneficiariesLoading } = useQuery({ queryKey: ["ml-beneficiaries"], queryFn: () => api.mlBeneficiaries() });
  const { data: maternalData, isLoading: maternalLoading } = useQuery({ queryKey: ["maternal-health-asha"], queryFn: () => api.maternalHealth() });

  const rawBeneficiaries = (beneficiaries?.beneficiaries || []) as Array<{ household_id: string; sub_district: string; vulnerability_score: number; recommended_schemes: string[]; priority: string }>;
  const beneficiaryList = rawBeneficiaries.length > 0 ? rawBeneficiaries : FALLBACK_BENEFICIARY_DATA.beneficiaries;
  const highPriority = beneficiaryList.filter(b => b.priority === "high" || b.vulnerability_score > 75);
  const todayTasks = highPriority.slice(0, 8);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="page-header">
        <div className="page-header-icon bg-gradient-to-br from-amber-500 to-orange-600">
          <Users className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">ASHA Worker Dashboard</h1>
          <p className="text-muted-foreground text-sm">Field worker tools, beneficiary lists & task management</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Today's Visits", value: todayTasks.length, icon: ClipboardList, color: "text-primary", bg: "bg-primary/10" },
          { label: "Completed", value: 12, icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
          { label: "High Priority", value: highPriority.length, icon: AlertCircle, color: "text-destructive", bg: "bg-destructive/10" },
          { label: "Follow-ups", value: 5, icon: Calendar, color: "text-warning", bg: "bg-warning/10" },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="stat-card">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <div>
                <p className="text-2xl font-display font-bold">{s.value}</p>
                <p className="text-[11px] text-muted-foreground">{s.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="chart-card">
        <div className="chart-card-header">
          <div className="chart-card-title"><AlertCircle className="icon text-destructive" /><h3>Priority Visits</h3></div>
        </div>
        <div className="space-y-3">
          {todayTasks.map((task, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + i * 0.04 }}
              className="p-4 rounded-xl border border-border/30 bg-card/50 hover:bg-muted/40 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="font-semibold text-sm">Household #{task.household_id}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${task.vulnerability_score > 80 ? "bg-red-500/15 text-red-400" : "bg-orange-500/15 text-orange-400"}`}>
                      Risk: {task.vulnerability_score.toFixed(0)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />{task.sub_district}
                  </div>
                </div>
                <button className="px-4 py-2 rounded-xl gradient-primary text-white text-xs font-medium shadow-glow hover:shadow-glow-primary transition-shadow">
                  Start Visit
                </button>
              </div>
              <div className="border-t border-border/30 pt-3">
                <p className="text-[11px] text-muted-foreground mb-1.5">Recommended Schemes:</p>
                <div className="flex flex-wrap gap-1.5">
                  {task.recommended_schemes.slice(0, 3).map((scheme, j) => (
                    <span key={j} className="px-2 py-1 rounded-lg bg-primary/10 text-primary text-[10px] font-medium">{scheme}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="chart-card">
          <div className="chart-card-header"><div className="chart-card-title"><ClipboardList className="icon" /><h3>Quick Data Entry</h3></div></div>
          <div className="space-y-2.5">
            {[
              { label: "Register New Beneficiary", desc: "Add new household to system", icon: User, bg: "bg-primary/10", color: "text-primary" },
              { label: "Record Vaccination", desc: "Update immunization records", icon: CheckCircle2, bg: "bg-success/10", color: "text-success" },
              { label: "Report Health Issue", desc: "Submit complaint or alert", icon: AlertCircle, bg: "bg-warning/10", color: "text-warning" },
            ].map(action => (
              <button key={action.label} className="w-full p-4 rounded-xl border border-border/30 bg-card/50 hover:bg-muted/40 transition-colors text-left">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${action.bg} flex items-center justify-center`}>
                    <action.icon className={`w-5 h-5 ${action.color}`} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{action.label}</p>
                    <p className="text-xs text-muted-foreground">{action.desc}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="chart-card">
          <div className="chart-card-header"><div className="chart-card-title"><Phone className="icon" /><h3>Important Contacts</h3></div></div>
          <div className="space-y-2.5">
            {[
              { role: "Health Officer", name: "Dr. Rajesh Kumar", phone: "+91 98765 43210" },
              { role: "Supervisor", name: "Mrs. Priya Sharma", phone: "+91 98765 43211" },
              { role: "Emergency Helpline", name: "24/7 Support", phone: "108" },
            ].map(contact => (
              <div key={contact.role} className="p-3.5 rounded-xl border border-border/30 bg-card/50">
                <p className="font-semibold text-sm">{contact.role}</p>
                <p className="text-xs text-muted-foreground">{contact.name}</p>
                <p className={`text-xs font-medium mt-1 ${contact.phone === "108" ? 'text-destructive' : 'text-primary'}`}>{contact.phone}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="chart-card">
        <div className="chart-card-header"><div className="chart-card-title"><CheckCircle2 className="icon text-success" /><h3>This Month's Performance</h3></div></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Households Visited", value: 156, target: 78, gradient: "from-emerald-500 to-emerald-600" },
            { label: "Vaccinations Given", value: 89, target: 92, gradient: "from-blue-500 to-blue-600" },
            { label: "Schemes Enrolled", value: 42, target: 84, gradient: "from-amber-500 to-amber-600" },
          ].map(metric => (
            <div key={metric.label} className="p-4 rounded-xl bg-muted/30 border border-border/20">
              <p className="text-xs text-muted-foreground mb-1">{metric.label}</p>
              <p className="text-3xl font-display font-bold">{metric.value}</p>
              <div className="mt-2.5 h-2 bg-muted rounded-full overflow-hidden">
                <div className={`h-full bg-gradient-to-r ${metric.gradient} rounded-full transition-all duration-500`} style={{ width: `${metric.target}%` }} />
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">{metric.target}% of target</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ASHADashboard;
