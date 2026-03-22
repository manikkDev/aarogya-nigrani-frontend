import HealthMap from "@/components/maps/HealthMap";
import HealthTipsSection from "@/components/citizen/HealthTipsSection";
import VisualAlert from "@/components/shared/VisualAlert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/services/api";
import { ALERTS, HEALTH_FACILITIES, SUB_DISTRICTS } from "@/data/realData";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  FileText,
  Heart,
  Hospital,
  Loader2,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  Send,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";


const CitizenPortal = () => {
  const { user, profile } = useAuth();
  const [search, setSearch] = useState("");
  const [complaintCategory, setComplaintCategory] = useState("general");
  const [complaintDesc, setComplaintDesc] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [selectedFacility, setSelectedFacility] = useState<any | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<any | null>(null);

  const [schemeForm, setSchemeForm] = useState({ age: "", gender: "female", pregnant: "no", children_under5: "0", bpl: "no", category: "general", disability: "no" });
  const [schemeResults, setSchemeResults] = useState<null | Array<{ name: string; description: string; benefit: string; eligible: boolean; reason?: string }>>(null);

  const checkEligibility = () => {
    const age = Number(schemeForm.age);
    const pregnant = schemeForm.pregnant === "yes";
    const children = Number(schemeForm.children_under5);
    const bpl = schemeForm.bpl === "yes";
    const female = schemeForm.gender === "female";

    const results = [
      { name: "Janani Suraksha Yojana (JSY)", description: "Cash benefit for institutional delivery to reduce maternal mortality", benefit: "₹1,400 (urban) / ₹700 (rural) per delivery", eligible: female && (pregnant || age < 45), reason: !female ? "For pregnant women only" : undefined },
      { name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)", description: "Maternity benefit for first child to promote proper nutrition", benefit: "₹5,000 in 3 instalments", eligible: female && pregnant, reason: !pregnant ? "Only for pregnant women" : undefined },
      { name: "JSSK (Janani Shishu Suraksha Karyakram)", description: "Free delivery, C-section and newborn care at govt. hospitals", benefit: "Free hospital delivery & newborn services", eligible: female && (pregnant || children > 0) },
      { name: "Rashtriya Bal Swasthya Karyakram (RBSK)", description: "Free health screening & treatment for children 0–18 years", benefit: "Free screening & treatment up to ₹1 lakh", eligible: children > 0 || age < 18 },
      { name: "Mission Indradhanush", description: "Free routine immunization for children and pregnant women", benefit: "Free vaccines for all 12 vaccine-preventable diseases", eligible: children > 0 || pregnant },
      { name: "POSHAN Abhiyaan", description: "Nutrition support to reduce malnutrition in women & children", benefit: "Nutrition supplements, counseling, monitoring", eligible: female && (pregnant || children > 0 || age < 19) },
      { name: "PM Ujjwala Yojana", description: "Free LPG connection for BPL households to reduce indoor pollution", benefit: "Free LPG connection + 1 refill", eligible: bpl && female },
      { name: "Kishori Shakti Yojana", description: "Adolescent girls program — nutrition, health education, life skills", benefit: "Nutrition supplements, health education, vocational training", eligible: female && age >= 11 && age <= 18 },
      { name: "Ayushman Bharat PM-JAY", description: "Health insurance coverage for hospitalization expenses", benefit: "₹5 lakh health cover per family per year", eligible: bpl },
    ];
    setSchemeResults(results);
  };

  const { data: facilityData } = useQuery({
    queryKey: ["citizen-facilities"],
    queryFn: api.facilities,
  });

  const { data: alertData } = useQuery({
    queryKey: ["citizen-alerts"],
    queryFn: api.activeAlerts,
  });

  const facilities = facilityData || HEALTH_FACILITIES;
  const alerts = alertData || ALERTS.filter((a) => !a.isResolved);
  const subDistricts = SUB_DISTRICTS;

  const filteredFacilities = search
    ? facilities.filter(
        (f) =>
          f.name.toLowerCase().includes(search.toLowerCase()) ||
          f.subDistrictName.toLowerCase().includes(search.toLowerCase()) ||
          f.services.some((s) => s.toLowerCase().includes(search.toLowerCase()))
      )
    : facilities;

  const handleComplaint = async () => {
    if (!complaintDesc.trim()) {
      toast.error("Please describe your concern.");
      return;
    }
    setSubmitting(true);
    try {
      await api.createComplaint({
        citizenName: profile?.displayName || profile?.email || "Anonymous",
        citizenEmail: profile?.email,
        subDistrictId: "solapur-urban",
        category: complaintCategory,
        description: complaintDesc,
        priority: "medium",
      });
      toast.success("Complaint submitted successfully!");
      setComplaintDesc("");
    } catch {
      toast.error("Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="page-header"
      >
        <div className="page-header-icon bg-gradient-to-br from-emerald-500 to-teal-600">
          <Heart className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">नागरिक पोर्टल / Citizen Portal</h1>
          <p className="text-muted-foreground text-sm">आरोग्य माहिती, आपत्कालीन क्रमांक आणि सेवा / Health tips, emergency numbers & services</p>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search facilities, services, or locations…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-11 h-12 rounded-2xl text-sm glass-card border-border/30"
        />
      </motion.div>

      {/* Tabs */}
      <Tabs defaultValue="health-tips" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 h-11 rounded-xl bg-muted/60">
          <TabsTrigger value="health-tips" className="rounded-lg text-xs sm:text-sm font-semibold">🏥 आरोग्य टिप्स / Health</TabsTrigger>
          <TabsTrigger value="map" className="rounded-lg text-xs sm:text-sm">🗺️ नकाशा / Map</TabsTrigger>
          <TabsTrigger value="facilities" className="rounded-lg text-xs sm:text-sm">🏥 सुविधा / Facilities</TabsTrigger>
          <TabsTrigger value="alerts" className="rounded-lg text-xs sm:text-sm">⚠️ सूचना / Alerts</TabsTrigger>
          <TabsTrigger value="schemes" className="rounded-lg text-xs sm:text-sm">📋 योजना / Schemes</TabsTrigger>
          <TabsTrigger value="feedback" className="rounded-lg text-xs sm:text-sm">💬 अभिप्राय / Feedback</TabsTrigger>
        </TabsList>

        {/* ── HEALTH TIPS TAB (First - Most Important for Low-Literacy Citizens) ── */}
        <TabsContent value="health-tips" className="mt-5">
          <HealthTipsSection />
        </TabsContent>

        {/* ── Map Tab ── */}
        <TabsContent value="map" className="mt-5">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card rounded-2xl overflow-hidden"
          >
            <div className="p-4 border-b border-border/30 bg-gradient-to-r from-primary/5 to-info/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <h3 className="font-display font-semibold text-sm">जवळच्या आरोग्य सुविधा / Health Facilities Near You</h3>
                </div>
                <span className="text-xs text-muted-foreground">{facilities.length} सुविधा / facilities</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">🗺️ नकाशावर बसा व सुविधा पाहा / Tap on map to see facilities</p>
            </div>
            <div className="h-[420px]">
              <HealthMap subDistricts={subDistricts} facilities={filteredFacilities} />
            </div>
          </motion.div>
        </TabsContent>

        {/* ── Facilities Tab ── */}
        <TabsContent value="facilities" className="mt-5">
          <div className="grid gap-3 md:grid-cols-2">
            {filteredFacilities.map((facility, i) => {
              const occ = facility.totalBeds > 0 ? Math.round((facility.occupiedBeds / facility.totalBeds) * 100) : 0;
              return (
                <motion.div
                  key={facility.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="glass-card rounded-2xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedFacility(facility)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Hospital className="w-4 h-4 text-primary" />
                        <h3 className="font-display font-semibold text-sm">{facility.name}</h3>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {facility.subDistrictName}
                      </p>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">{facility.type}</span>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-muted-foreground font-medium">🛏️ बेड उपलब्धता / Bed availability</span>
                      <span className={`font-semibold ${occ > 80 ? 'text-destructive' : occ > 60 ? 'text-warning' : 'text-success'}`}>{occ}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full ${occ > 80 ? 'bg-destructive' : occ > 60 ? 'bg-warning' : 'bg-success'}`}
                        style={{ width: `${occ}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      {facility.totalBeds - facility.occupiedBeds} रिक्त / {facility.totalBeds} एकूण beds available
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {facility.services.slice(0, 4).map((s) => (
                      <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-muted/60 text-muted-foreground">{s}</span>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-border/30 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Phone className="w-3 h-3" />
                      {facility.contact.phone}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {facility.contact.timings}
                    </div>
                  </div>

                  {/* Medicine stock */}
                  <div className="mt-3 flex items-center gap-2">
                    {facility.medicineStock.map((med) => (
                      <div
                        key={med.name}
                        className={`flex items-center gap-1.5 text-[10px] px-2 py-1 rounded-full border ${
                          med.status === "OK" ? "bg-success/15 text-success border-success/25" :
                          med.status === "Low" ? "bg-warning/15 text-warning border-warning/25" :
                          "bg-destructive/15 text-destructive border-destructive/25"
                        }`}
                      >
                        <div className={`w-2 h-2 rounded-full ${
                          med.status === "OK" ? "bg-success" :
                          med.status === "Low" ? "bg-warning" :
                          "bg-destructive"
                        }`} />
                        {med.name} — {med.status === "OK" ? "उपलब्ध" : med.status === "Low" ? "कमी / Low" : "संपले / Out"}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>

        {/* ── Alerts Tab — Visual Full-Width Banners ── */}
        <TabsContent value="alerts" className="mt-5">
          <div className="space-y-3">
            {alerts.filter(a => !a.isResolved).map((alert, i) => (
              <div key={alert.id} onClick={() => setSelectedAlert(alert)} className="cursor-pointer">
                <VisualAlert
                  level={alert.severity as "critical" | "high" | "medium" | "low"}
                  messageMr={alert.message}
                  messageEn={alert.message}
                  location={alert.subDistrictName + (alert.facilityName ? ` > ${alert.facilityName}` : "")}
                  tag={alert.disease || undefined}
                  date={new Date(alert.timestamp).toLocaleDateString()}
                  delay={i * 0.04}
                />
              </div>
            ))}
          </div>
        </TabsContent>

        {/* ── Schemes Eligibility Tab ── */}
        <TabsContent value="schemes" className="mt-5">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
            <div className="glass-card rounded-2xl p-6 border border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-teal-500/5">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center border border-emerald-500/25">
                  <FileText className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">सरकारी योजना पात्रता तपासा</h3>
                  <p className="text-sm text-muted-foreground">Government Scheme Eligibility Checker — आपण कोणत्या योजनांसाठी पात्र आहात ते तपासा</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">वय / Age *</label>
                  <input type="number" min="0" max="120" placeholder="उदा. 24 / e.g. 24" className="w-full h-11 rounded-xl border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" value={schemeForm.age} onChange={e => setSchemeForm(p => ({...p, age: e.target.value}))} />
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">लिंग / Gender</label>
                  <select className="w-full h-11 rounded-xl border border-border bg-background px-3 text-sm" value={schemeForm.gender} onChange={e => setSchemeForm(p => ({...p, gender: e.target.value}))}>
                    <option value="female">स्त्री / Female</option>
                    <option value="male">पुरुष / Male</option>
                    <option value="other">इतर / Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">गरोदर आहात? / Pregnant?</label>
                  <select className="w-full h-11 rounded-xl border border-border bg-background px-3 text-sm" value={schemeForm.pregnant} onChange={e => setSchemeForm(p => ({...p, pregnant: e.target.value}))}>
                    <option value="no">नाही / No</option>
                    <option value="yes">होय / Yes</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">5 वर्षांखालील मुले / Children under 5</label>
                  <select className="w-full h-11 rounded-xl border border-border bg-background px-3 text-sm" value={schemeForm.children_under5} onChange={e => setSchemeForm(p => ({...p, children_under5: e.target.value}))}>
                    {["0","1","2","3+"].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">BPL कार्ड आहे? / BPL card?</label>
                  <select className="w-full h-11 rounded-xl border border-border bg-background px-3 text-sm" value={schemeForm.bpl} onChange={e => setSchemeForm(p => ({...p, bpl: e.target.value}))}>
                    <option value="no">नाही / No</option>
                    <option value="yes">होय / Have BPL card</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button onClick={checkEligibility} disabled={!schemeForm.age} className="w-full h-11 rounded-xl gradient-primary text-white text-sm font-medium disabled:opacity-50">
                    ✅ पात्रता तपासा / Check Eligibility
                  </button>
                </div>
              </div>
            </div>

            {schemeResults && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 p-3 rounded-xl bg-success/10 border border-success/20">
                  <h3 className="font-semibold text-lg">पात्रता निकाल / Eligibility Results</h3>
                  <span className="px-3 py-1 rounded-full bg-success/15 text-success text-sm font-bold border border-success/25">
                    {schemeResults.filter(s => s.eligible).length} योजना / schemes
                  </span>
                </div>
                {schemeResults.map((scheme, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className={`glass-card rounded-2xl p-4 border-2 ${
                      scheme.eligible ? "border-success/30 bg-success/5" : "border-border/30 opacity-60"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        scheme.eligible ? "bg-success/20" : "bg-muted"
                      }`}>
                        {scheme.eligible ? (
                          <CheckCircle2 className="w-6 h-6 text-success" />
                        ) : (
                          <span className="text-muted-foreground text-lg">✗</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-bold text-base">{scheme.name}</p>
                          <span className={`shrink-0 text-xs px-3 py-1.5 rounded-full font-bold ${
                            scheme.eligible ? "bg-success/15 text-success border border-success/25" : "bg-muted text-muted-foreground"
                          }`}>
                            {scheme.eligible ? "✓ पात्र / Eligible" : "पात्र नाही / Not Eligible"}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{scheme.description}</p>
                        {scheme.eligible && (
                          <p className="text-sm font-semibold text-success mt-2">🎁 लाभ / Benefit: {scheme.benefit}</p>
                        )}
                        {!scheme.eligible && scheme.reason && (
                          <p className="text-xs text-muted-foreground mt-2">ℹ️ {scheme.reason}</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
                <div className="glass-card rounded-2xl p-4 text-center border border-primary/20 bg-primary/5">
                  <p className="text-sm text-muted-foreground">
                    📞 पात्र योजनांसाठी जवळच्या आशा कार्यकर्ती किंवा अंगणवाडी केंद्राशी संपर्क साधा / Contact your nearest ASHA worker or Anganwadi Center to enroll in eligible schemes.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </TabsContent>

        {/* ── Feedback Tab ── */}
        <TabsContent value="feedback" className="mt-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-2xl p-6 max-w-2xl mx-auto border border-primary/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center border border-primary/25">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg">तक्रार दाखल करा / Submit a Complaint</h3>
                <p className="text-sm text-muted-foreground">आपला अभिप्राय सेवा सुधारण्यास मदत करतो / Your feedback helps us improve services</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">प्रकार / Category</label>
                <select
                  value={complaintCategory}
                  onChange={(e) => setComplaintCategory(e.target.value)}
                  className="w-full h-12 rounded-xl border border-border bg-background px-3 text-sm"
                >
                  <option value="general">सामान्य / General</option>
                  <option value="facility">सुविधा समस्या / Facility Issue</option>
                  <option value="medicine">औषधी कमतरता / Medicine Shortage</option>
                  <option value="staff">कर्मचारी वागणूक / Staff Behaviour</option>
                  <option value="sanitation">स्वच्छता / Sanitation</option>
                  <option value="disease">रोग अहवाल / Disease Report</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">तपशील / Description</label>
                <textarea
                  value={complaintDesc}
                  onChange={(e) => setComplaintDesc(e.target.value)}
                  placeholder="तुमची समस्या तपशीलवार वर्णन करा... / Describe your concern in detail..."
                  className="w-full min-h-[140px] rounded-xl border border-border bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>
              <Button
                onClick={handleComplaint}
                disabled={submitting || !complaintDesc.trim()}
                className="w-full h-12 rounded-xl gradient-primary text-white shadow-glow hover:shadow-glow-primary transition-shadow text-base font-semibold"
              >
                {submitting ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <Send className="h-5 w-5 mr-2" />
                    📤 तक्रार पाठवा / Submit Complaint
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>

      {/* Facility Detail Dialog */}
      <Dialog open={selectedFacility !== null} onOpenChange={() => setSelectedFacility(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Hospital className="w-5 h-5" />
              {selectedFacility?.name}
            </DialogTitle>
            <DialogDescription>Complete facility information and services</DialogDescription>
          </DialogHeader>
          {selectedFacility && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">Facility Type</p>
                  <p className="text-2xl font-bold">{selectedFacility.type}</p>
                </div>
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-lg font-semibold">{selectedFacility.subDistrictName}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Bed Availability</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Beds:</span>
                    <span className="font-semibold">{selectedFacility.totalBeds}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Occupied:</span>
                    <span className="font-semibold text-warning">{selectedFacility.occupiedBeds}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Available:</span>
                    <span className="font-semibold text-success">{selectedFacility.totalBeds - selectedFacility.occupiedBeds}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Occupancy:</span>
                    <span className="font-semibold">{selectedFacility.totalBeds > 0 ? Math.round((selectedFacility.occupiedBeds / selectedFacility.totalBeds) * 100) : 0}%</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Services Available</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedFacility.services.map((service: string) => (
                    <span key={service} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Medicine Stock Status</h4>
                <div className="space-y-2">
                  {selectedFacility.medicineStock.map((med: any) => (
                    <div key={med.name} className="flex items-center justify-between">
                      <span className="text-sm">{med.name}</span>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        med.status === 'OK' ? 'bg-success/15 text-success' :
                        med.status === 'Low' ? 'bg-warning/15 text-warning' :
                        'bg-destructive/15 text-destructive'
                      }`}>
                        {med.status === 'OK' ? 'Available' : med.status === 'Low' ? 'Low Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <h4 className="font-semibold text-sm mb-2">Contact Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary" />
                    <span>{selectedFacility.contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{selectedFacility.contact.timings}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{selectedFacility.address}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Alert Detail Dialog */}
      <Dialog open={selectedAlert !== null} onOpenChange={() => setSelectedAlert(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Alert Details
            </DialogTitle>
            <DialogDescription>Complete information about this health alert</DialogDescription>
          </DialogHeader>
          {selectedAlert && (
            <div className="space-y-4 mt-4">
              <div className={`p-4 rounded-xl border ${
                selectedAlert.severity === 'critical' ? 'bg-destructive/5 border-destructive/20' :
                selectedAlert.severity === 'high' ? 'bg-warning/5 border-warning/20' :
                selectedAlert.severity === 'medium' ? 'bg-primary/5 border-primary/20' :
                'bg-success/5 border-success/20'
              }`}>
                <p className="text-sm text-muted-foreground">Severity Level</p>
                <p className={`text-2xl font-bold uppercase ${
                  selectedAlert.severity === 'critical' ? 'text-destructive' :
                  selectedAlert.severity === 'high' ? 'text-warning' :
                  selectedAlert.severity === 'medium' ? 'text-primary' :
                  'text-success'
                }`}>{selectedAlert.severity}</p>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Alert Message</h4>
                <p className="text-sm">{selectedAlert.message}</p>
              </div>

              {selectedAlert.disease && (
                <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                  <p className="text-sm text-muted-foreground">Disease/Condition</p>
                  <p className="text-xl font-bold text-warning">{selectedAlert.disease}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-sm font-semibold">{selectedAlert.subDistrictName}</p>
                  {selectedAlert.facilityName && <p className="text-xs text-muted-foreground mt-1">{selectedAlert.facilityName}</p>}
                </div>
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="text-sm font-semibold">{new Date(selectedAlert.timestamp).toLocaleDateString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">{new Date(selectedAlert.timestamp).toLocaleTimeString()}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Recommended Actions</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {selectedAlert.severity === 'critical' && (
                    <>
                      <li className="flex items-start gap-2"><span className="text-destructive">•</span> Seek immediate medical attention</li>
                      <li className="flex items-start gap-2"><span className="text-destructive">•</span> Follow all safety protocols</li>
                      <li className="flex items-start gap-2"><span className="text-destructive">•</span> Contact emergency services if needed</li>
                    </>
                  )}
                  {selectedAlert.severity === 'high' && (
                    <>
                      <li className="flex items-start gap-2"><span className="text-warning">•</span> Visit nearest health facility for checkup</li>
                      <li className="flex items-start gap-2"><span className="text-warning">•</span> Take preventive measures</li>
                    </>
                  )}
                  <li className="flex items-start gap-2"><span className="text-primary">•</span> Stay informed about updates</li>
                  <li className="flex items-start gap-2"><span className="text-primary">•</span> Contact ASHA worker for guidance</li>
                </ul>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CitizenPortal;
