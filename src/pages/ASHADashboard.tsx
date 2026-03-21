import { FALLBACK_BENEFICIARY_DATA, SUB_DISTRICTS } from "@/data/realData";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle, Calendar, CheckCircle2, ChevronDown, ChevronUp,
  ClipboardList, MapPin, Phone, Plus, Syringe, User, Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const SUB_DISTRICT_NAMES = SUB_DISTRICTS.map(sd => sd.name);
const VACCINES = ["BCG", "OPV (0)", "Hepatitis B (Birth)", "DPT-1", "OPV-1", "DPT-2", "OPV-2", "DPT-3", "OPV-3", "Measles-1", "Vitamin A-1", "MMR", "DPT Booster"];
const SCHEMES = ["Janani Suraksha Yojana (JSY)", "RBSK", "PMMVY", "Mission Indradhanush", "JSSK", "POSHAN Abhiyaan", "Kishori Shakti Yojana"];

type FormType = "beneficiary" | "vaccination" | "health" | null;

const ASHADashboard = () => {
  const [activeForm, setActiveForm] = useState<FormType>(null);
  const [visitedIds, setVisitedIds] = useState<Set<number>>(new Set());

  const [benefForm, setBenefForm] = useState({ name: "", age: "", sub_district: "", address: "", phone: "", schemes: [] as string[], pregnant: false, children_under5: "0" });
  const [vacForm, setVacForm] = useState({ child_name: "", age_months: "", parent_name: "", sub_district: "", vaccine: "", date: new Date().toISOString().split("T")[0], facility: "" });
  const [healthForm, setHealthForm] = useState({ location: "", sub_district: "", issue_type: "Sanitation", description: "", severity: "medium", affected_count: "" });

  const { data: beneficiaries } = useQuery({ queryKey: ["ml-beneficiaries"], queryFn: () => api.mlBeneficiaries() });
  const rawBeneficiaries = (beneficiaries?.beneficiaries || []) as Array<{ household_id: string; sub_district: string; vulnerability_score: number; recommended_schemes: string[]; priority: string }>;
  const beneficiaryList = rawBeneficiaries.length > 0 ? rawBeneficiaries : FALLBACK_BENEFICIARY_DATA.beneficiaries;
  const highPriority = beneficiaryList.filter(b => b.priority === "high" || b.vulnerability_score > 75);
  const todayTasks = highPriority.slice(0, 8);

  const handleSubmitBeneficiary = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Beneficiary "${benefForm.name}" registered successfully`, { description: `Household enrolled in ${benefForm.schemes.length} scheme(s)` });
    setBenefForm({ name: "", age: "", sub_district: "", address: "", phone: "", schemes: [], pregnant: false, children_under5: "0" });
    setActiveForm(null);
  };

  const handleSubmitVaccination = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Vaccination recorded for ${vacForm.child_name}`, { description: `${vacForm.vaccine} administered on ${vacForm.date}` });
    setVacForm({ child_name: "", age_months: "", parent_name: "", sub_district: "", vaccine: "", date: new Date().toISOString().split("T")[0], facility: "" });
    setActiveForm(null);
  };

  const handleSubmitHealthIssue = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Health issue reported successfully", { description: `${healthForm.issue_type} alert raised for ${healthForm.sub_district}` });
    setHealthForm({ location: "", sub_district: "", issue_type: "Sanitation", description: "", severity: "medium", affected_count: "" });
    setActiveForm(null);
  };

  const inputCls = "w-full rounded-xl border-2 border-border bg-background px-4 py-3.5 text-base focus:outline-none focus:ring-2 focus:ring-primary/40 min-h-[48px]";
  const labelCls = "block text-sm font-semibold text-foreground mb-1.5";
  const selectCls = `${inputCls} cursor-pointer`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="page-header">
        <div className="page-header-icon bg-gradient-to-br from-amber-500 to-orange-600">
          <Users className="w-7 h-7 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">आशा कार्यकर्ती डॅशबोर्ड</h1>
          <p className="text-lg text-muted-foreground font-medium">ASHA Worker Dashboard</p>
          <p className="text-sm text-muted-foreground">घरभेटी, नोंदणी आणि डेटा एन्ट्री / Home visits, registration & data entry</p>
        </div>
      </motion.div>

      {/* Stat Cards — Large, Touch-Friendly */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { labelMr: "आजच्या भेटी", labelEn: "Today's Visits", value: todayTasks.length, icon: ClipboardList, color: "text-primary", bg: "bg-primary/10" },
          { labelMr: "पूर्ण झाले", labelEn: "Completed", value: visitedIds.size + 12, icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
          { labelMr: "उच्च प्राधान्य", labelEn: "High Priority", value: highPriority.length, icon: AlertCircle, color: "text-destructive", bg: "bg-destructive/10" },
          { labelMr: "पाठपुरावा बाकी", labelEn: "Follow-ups", value: Math.max(0, 5 - visitedIds.size), icon: Calendar, color: "text-warning", bg: "bg-warning/10" },
        ].map((s, i) => (
          <motion.div key={s.labelEn} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="stat-card">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center`}>
                <s.icon className={`w-6 h-6 ${s.color}`} />
              </div>
              <div>
                <p className="text-3xl font-display font-bold">{s.value}</p>
                <p className="text-sm font-semibold">{s.labelMr}</p>
                <p className="text-[11px] text-muted-foreground">{s.labelEn}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Data Entry — Big Buttons */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="chart-card">
        <div className="chart-card-header">
          <div className="chart-card-title"><Plus className="icon" /><h3>डेटा एन्ट्री / Quick Data Entry</h3></div>
          <p className="text-sm text-muted-foreground">फॉर्म उघडण्यासाठी बटणावर टॅप करा / Tap button to open form</p>
        </div>
        <div className="space-y-3">

          {/* Register Beneficiary */}
          <div className="rounded-xl border border-border/40 overflow-hidden">
            <button
              onClick={() => setActiveForm(activeForm === "beneficiary" ? null : "beneficiary")}
              className="w-full p-5 bg-primary/5 hover:bg-primary/10 transition-colors text-left flex items-center justify-between min-h-[72px]"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center border-2 border-primary/25">
                  <User className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-base">नवीन लाभार्थी नोंदणी</p>
                  <p className="text-sm text-muted-foreground">Register New Beneficiary</p>
                </div>
              </div>
              {activeForm === "beneficiary" ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
            </button>
            <AnimatePresence>
              {activeForm === "beneficiary" && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <form onSubmit={handleSubmitBeneficiary} className="p-4 pt-0 border-t border-border/30 space-y-3 bg-muted/20">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3">
                      <div><label className={labelCls}>पूर्ण नाव / Full Name *</label><input required className={inputCls} placeholder="उदा. सुनिता पाटील" value={benefForm.name} onChange={e => setBenefForm(p => ({...p, name: e.target.value}))} /></div>
                      <div><label className={labelCls}>वय / Age *</label><input required type="number" min="0" max="120" className={inputCls} placeholder="वय वर्षात / Age in years" value={benefForm.age} onChange={e => setBenefForm(p => ({...p, age: e.target.value}))} /></div>
                      <div><label className={labelCls}>उपजिल्हा / Sub-district *</label>
                        <select required className={selectCls} value={benefForm.sub_district} onChange={e => setBenefForm(p => ({...p, sub_district: e.target.value}))}>
                          <option value="">Select sub-district</option>
                          {SUB_DISTRICT_NAMES.map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                      </div>
                      <div><label className={labelCls}>मोबाईल नंबर / Mobile Number</label><input className={inputCls} placeholder="+91 XXXXX XXXXX" value={benefForm.phone} onChange={e => setBenefForm(p => ({...p, phone: e.target.value}))} /></div>
                      <div className="md:col-span-2"><label className={labelCls}>पत्ता / Address / Locality</label><input className={inputCls} placeholder="वॉर्ड / झोपडपट्टी / कॉलनी नाव" value={benefForm.address} onChange={e => setBenefForm(p => ({...p, address: e.target.value}))} /></div>
                      <div><label className={labelCls}>5 वर्षांखालील मुले / Children under 5</label><input type="number" min="0" className={inputCls} value={benefForm.children_under5} onChange={e => setBenefForm(p => ({...p, children_under5: e.target.value}))} /></div>
                      <div className="flex items-center gap-3 pt-5">
                        <input type="checkbox" id="pregnant" checked={benefForm.pregnant} onChange={e => setBenefForm(p => ({...p, pregnant: e.target.checked}))} className="w-4 h-4 rounded" />
                        <label htmlFor="pregnant" className="text-sm cursor-pointer">गरोदर महिला / Pregnant woman / expecting mother</label>
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>पात्र योजना निवडा / Eligible Schemes (select all that apply)</label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {SCHEMES.map(s => (
                          <button type="button" key={s}
                            onClick={() => setBenefForm(p => ({ ...p, schemes: p.schemes.includes(s) ? p.schemes.filter(x => x !== s) : [...p.schemes, s] }))}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                              benefForm.schemes.includes(s) ? "bg-primary/15 text-primary border-primary/30" : "bg-muted border-border/30 text-muted-foreground hover:bg-muted/60"
                            }`}
                          >{s}</button>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2 pt-1">
                      <button type="submit" className="px-6 py-3 rounded-xl gradient-primary text-white text-sm font-bold min-h-[48px]">✓ नोंदणी करा / Register Beneficiary</button>
                      <button type="button" onClick={() => setActiveForm(null)} className="px-5 py-3 rounded-xl border border-border text-sm min-h-[48px]">रद्द / Cancel</button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Record Vaccination */}
          <div className="rounded-xl border border-border/40 overflow-hidden">
            <button
              onClick={() => setActiveForm(activeForm === "vaccination" ? null : "vaccination")}
              className="w-full p-5 bg-success/5 hover:bg-success/10 transition-colors text-left flex items-center justify-between min-h-[72px]"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-success/15 flex items-center justify-center border-2 border-success/25">
                  <Syringe className="w-7 h-7 text-success" />
                </div>
                <div>
                  <p className="font-bold text-base">लसीकरण नोंद</p>
                  <p className="text-sm text-muted-foreground">Record Vaccination</p>
                </div>
              </div>
              {activeForm === "vaccination" ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
            </button>
            <AnimatePresence>
              {activeForm === "vaccination" && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <form onSubmit={handleSubmitVaccination} className="p-4 pt-0 border-t border-border/30 space-y-3 bg-muted/20">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3">
                      <div><label className={labelCls}>मुलाचे नाव / Child's Name *</label><input required className={inputCls} placeholder="पूर्ण नाव" value={vacForm.child_name} onChange={e => setVacForm(p => ({...p, child_name: e.target.value}))} /></div>
                      <div><label className={labelCls}>वय (महिने) / Age (months) *</label><input required type="number" min="0" max="216" className={inputCls} placeholder="उदा. 9" value={vacForm.age_months} onChange={e => setVacForm(p => ({...p, age_months: e.target.value}))} /></div>
                      <div><label className={labelCls}>पालक / आई-वडिलांचे नाव / Parent Name *</label><input required className={inputCls} placeholder="आई / वडिलांचे नाव" value={vacForm.parent_name} onChange={e => setVacForm(p => ({...p, parent_name: e.target.value}))} /></div>
                      <div><label className={labelCls}>उपजिल्हा / Sub-district *</label>
                        <select required className={selectCls} value={vacForm.sub_district} onChange={e => setVacForm(p => ({...p, sub_district: e.target.value}))}>
                          <option value="">Select sub-district</option>
                          {SUB_DISTRICT_NAMES.map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                      </div>
                      <div><label className={labelCls}>लस / Vaccine Administered *</label>
                        <select required className={selectCls} value={vacForm.vaccine} onChange={e => setVacForm(p => ({...p, vaccine: e.target.value}))}>
                          <option value="">Select vaccine</option>
                          {VACCINES.map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                      </div>
                      <div><label className={labelCls}>लसीकरण तारीख / Date of Vaccination *</label><input required type="date" className={inputCls} value={vacForm.date} onChange={e => setVacForm(p => ({...p, date: e.target.value}))} /></div>
                      <div className="md:col-span-2"><label className={labelCls}>सुविधा / AWC नाव / Facility Name</label><input className={inputCls} placeholder="उदा. PHC Akkalkot" value={vacForm.facility} onChange={e => setVacForm(p => ({...p, facility: e.target.value}))} /></div>
                    </div>
                    <div className="flex gap-2 pt-1">
                      <button type="submit" className="px-6 py-3 rounded-xl gradient-primary text-white text-sm font-bold min-h-[48px]">✓ लसीकरण जतन करा / Save Vaccination</button>
                      <button type="button" onClick={() => setActiveForm(null)} className="px-5 py-3 rounded-xl border border-border text-sm min-h-[48px]">रद्द / Cancel</button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Report Health Issue */}
          <div className="rounded-xl border border-border/40 overflow-hidden">
            <button
              onClick={() => setActiveForm(activeForm === "health" ? null : "health")}
              className="w-full p-5 bg-warning/5 hover:bg-warning/10 transition-colors text-left flex items-center justify-between min-h-[72px]"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-warning/15 flex items-center justify-center border-2 border-warning/25">
                  <AlertCircle className="w-7 h-7 text-warning" />
                </div>
                <div>
                  <p className="font-bold text-base">आरोग्य / स्वच्छता तक्रार</p>
                  <p className="text-sm text-muted-foreground">Report Health / Sanitation Issue</p>
                </div>
              </div>
              {activeForm === "health" ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
            </button>
            <AnimatePresence>
              {activeForm === "health" && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <form onSubmit={handleSubmitHealthIssue} className="p-4 pt-0 border-t border-border/30 space-y-3 bg-muted/20">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3">
                      <div><label className={labelCls}>Issue Type *</label>
                        <select required className={selectCls} value={healthForm.issue_type} onChange={e => setHealthForm(p => ({...p, issue_type: e.target.value}))}>
                          {["Sanitation","Waterborne Disease","Vector-Borne Disease","Malnutrition","Outbreak Suspicion","Medicine Shortage","Facility Issue"].map(t => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                      <div><label className={labelCls}>Severity *</label>
                        <select required className={selectCls} value={healthForm.severity} onChange={e => setHealthForm(p => ({...p, severity: e.target.value}))}>
                          <option value="low">Low – Awareness needed</option>
                          <option value="medium">Medium – Action required</option>
                          <option value="high">High – Urgent response needed</option>
                          <option value="critical">Critical – Emergency!</option>
                        </select>
                      </div>
                      <div><label className={labelCls}>Sub-district *</label>
                        <select required className={selectCls} value={healthForm.sub_district} onChange={e => setHealthForm(p => ({...p, sub_district: e.target.value}))}>
                          <option value="">Select sub-district</option>
                          {SUB_DISTRICT_NAMES.map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                      </div>
                      <div><label className={labelCls}>Specific Location / Ward</label><input className={inputCls} placeholder="Ward no., colony, slum name" value={healthForm.location} onChange={e => setHealthForm(p => ({...p, location: e.target.value}))} /></div>
                      <div><label className={labelCls}>Estimated Affected Count</label><input type="number" min="1" className={inputCls} placeholder="No. of people affected" value={healthForm.affected_count} onChange={e => setHealthForm(p => ({...p, affected_count: e.target.value}))} /></div>
                      <div className="md:col-span-2"><label className={labelCls}>Description *</label><textarea required rows={3} className={inputCls} placeholder="Describe the health issue in detail..." value={healthForm.description} onChange={e => setHealthForm(p => ({...p, description: e.target.value}))} /></div>
                    </div>
                    <div className="flex gap-2 pt-1">
                      <button type="submit" className="px-5 py-2 rounded-xl gradient-primary text-white text-sm font-medium">Submit Report</button>
                      <button type="button" onClick={() => setActiveForm(null)} className="px-4 py-2 rounded-xl border border-border text-sm">Cancel</button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Priority Visit List */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="chart-card">
        <div className="chart-card-header">
          <div className="chart-card-title"><AlertCircle className="icon text-destructive" /><h3>आजच्या प्राधान्य भेटी / Today's Priority Visits</h3></div>
          <span className="text-sm font-semibold text-muted-foreground">{visitedIds.size}/{todayTasks.length} पूर्ण</span>
        </div>
        <div className="space-y-3">
          {todayTasks.map((task, i) => {
            const done = visitedIds.has(i);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.04 }}
                className={`p-4 rounded-xl border transition-all duration-200 ${
                  done ? "border-success/20 bg-success/5 opacity-60" : "border-border/30 bg-card/50 hover:bg-muted/40"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <User className="w-5 h-5 text-muted-foreground" />
                      <span className={`font-bold text-base ${done ? "line-through text-muted-foreground" : ""}`}>कुटुंब / Household #{task.household_id}</span>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        task.vulnerability_score > 80 ? "bg-red-500/15 text-red-400" : "bg-orange-500/15 text-orange-400"
                      }`}>{task.vulnerability_score > 80 ? "उच्च धोका" : "मध्यम"} ({task.vulnerability_score.toFixed(0)})</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-2">
                      <MapPin className="w-4 h-4" />{task.sub_district}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {task.recommended_schemes.slice(0, 3).map((scheme, j) => (
                        <span key={j} className="px-2 py-0.5 rounded-lg bg-primary/10 text-primary text-[10px] font-medium">{scheme}</span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => setVisitedIds(prev => { const n = new Set(prev); done ? n.delete(i) : n.add(i); return n; })}
                    className={`shrink-0 px-5 py-3 rounded-xl text-sm font-bold transition-colors min-w-[120px] ${
                      done
                        ? "bg-success/15 text-success border-2 border-success/25 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/25"
                        : "gradient-primary text-white shadow-glow"
                    }`}
                  >
                    {done ? "✓ पूर्ण / Done" : "पूर्ण करा / Complete"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Bottom Row: Contacts + Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="chart-card">
          <div className="chart-card-header"><div className="chart-card-title"><Phone className="icon" /><h3>आपत्कालीन संपर्क / Emergency Contacts</h3></div></div>
          <div className="space-y-2.5">
            {[
              { role: "Health Officer (SMC)", name: "Dr. Arunati Harakar", phone: "+91 98765 43210", type: "officer" },
              { role: "ASHA Supervisor", name: "Mrs. Priya Sharma", phone: "+91 98765 43211", type: "officer" },
              { role: "Blood Bank (Civil Hosp.)", name: "24×7 Blood Bank", phone: "0217-2728122", type: "officer" },
              { role: "National Emergency Helpline", name: "Ambulance / Emergency", phone: "108", type: "emergency" },
              { role: "Women Helpline", name: "Mahila Helpline", phone: "181", type: "emergency" },
              { role: "Child Helpline", name: "Childline India", phone: "1098", type: "emergency" },
            ].map(contact => (
              <div key={contact.role} className="flex items-center justify-between p-3 rounded-xl border border-border/30 bg-card/50">
                <div>
                  <p className="font-semibold text-sm">{contact.role}</p>
                  <p className="text-xs text-muted-foreground">{contact.name}</p>
                </div>
                <a href={`tel:${contact.phone}`} className={`text-sm font-bold ${contact.type === "emergency" ? "text-destructive" : "text-primary"}`}>{contact.phone}</a>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="chart-card">
          <div className="chart-card-header"><div className="chart-card-title"><CheckCircle2 className="icon text-success" /><h3>मासिक कामगिरी / Monthly Performance</h3></div></div>
          <div className="space-y-4">
            {[
              { label: "Households Visited", value: 156 + visitedIds.size, target: 200, gradient: "from-emerald-500 to-emerald-600" },
              { label: "Vaccinations Given", value: 89, target: 120, gradient: "from-blue-500 to-blue-600" },
              { label: "Beneficiaries Enrolled", value: 42, target: 80, gradient: "from-violet-500 to-violet-600" },
              { label: "Health Issues Reported", value: 18, target: 25, gradient: "from-amber-500 to-amber-600" },
            ].map(metric => {
              const pct = Math.min(100, Math.round((metric.value / metric.target) * 100));
              return (
                <div key={metric.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{metric.label}</span>
                    <span className="font-semibold">{metric.value}<span className="text-muted-foreground font-normal">/{metric.target}</span></span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${metric.gradient} rounded-full`} style={{ width: `${pct}%` }} />
                  </div>
                  <p className="text-[11px] text-muted-foreground">{pct}% of monthly target</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ASHADashboard;
