import HealthMap from "@/components/maps/HealthMap";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/services/api";
import { ALERTS, HEALTH_FACILITIES, SUB_DISTRICTS } from "@/data/realData";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Baby,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Droplets,
  FileText,
  Hand,
  Heart,
  Hospital,
  Info,
  Loader2,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  Send,
  ShowerHead,
  Soup,
  Sparkles,
  Syringe,
  ThermometerSun,
  Utensils,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const SEVERITY_BADGE: Record<string, string> = {
  critical: "bg-red-500/15 text-red-400 border border-red-500/25",
  high: "bg-orange-500/15 text-orange-400 border border-orange-500/25",
  medium: "bg-amber-500/15 text-amber-400 border border-amber-500/25",
  low: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
};

const CitizenPortal = () => {
  const { user, profile } = useAuth();
  const [search, setSearch] = useState("");
  const [complaintCategory, setComplaintCategory] = useState("general");
  const [complaintDesc, setComplaintDesc] = useState("");
  const [submitting, setSubmitting] = useState(false);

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
          <TabsTrigger value="health-tips" className="rounded-lg text-xs sm:text-sm font-semibold">🏥 Health Tips</TabsTrigger>
          <TabsTrigger value="map" className="rounded-lg text-xs sm:text-sm">Map</TabsTrigger>
          <TabsTrigger value="facilities" className="rounded-lg text-xs sm:text-sm">Facilities</TabsTrigger>
          <TabsTrigger value="alerts" className="rounded-lg text-xs sm:text-sm">Alerts</TabsTrigger>
          <TabsTrigger value="schemes" className="rounded-lg text-xs sm:text-sm">Schemes</TabsTrigger>
          <TabsTrigger value="feedback" className="rounded-lg text-xs sm:text-sm">Feedback</TabsTrigger>
        </TabsList>

        {/* ── HEALTH TIPS TAB (First - Most Important for Low-Literacy Citizens) ── */}
        <TabsContent value="health-tips" className="mt-5">
          <div className="space-y-5">
            {/* Emergency Numbers - VERY PROMINENT */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card rounded-3xl p-6 border-4 border-destructive/30 bg-destructive/5">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 mx-auto rounded-full bg-destructive/20 flex items-center justify-center">
                  <Phone className="w-9 h-9 text-destructive" />
                </div>
                <h2 className="text-2xl font-bold text-destructive">आपत्कालीन / Emergency</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                  <a href="tel:108" className="block p-5 rounded-2xl bg-destructive/15 hover:bg-destructive/25 transition-colors border-2 border-destructive/30">
                    <p className="text-5xl font-black text-destructive mb-2">108</p>
                    <p className="text-sm font-semibold">रुग्णवाहिका / Ambulance</p>
                  </a>
                  <a href="tel:181" className="block p-5 rounded-2xl bg-pink-500/15 hover:bg-pink-500/25 transition-colors border-2 border-pink-500/30">
                    <p className="text-5xl font-black text-pink-600 mb-2">181</p>
                    <p className="text-sm font-semibold">महिला हेल्पलाइन / Women Helpline</p>
                  </a>
                  <a href="tel:1098" className="block p-5 rounded-2xl bg-blue-500/15 hover:bg-blue-500/25 transition-colors border-2 border-blue-500/30">
                    <p className="text-5xl font-black text-blue-600 mb-2">1098</p>
                    <p className="text-sm font-semibold">बाल हेल्पलाइन / Child Helpline</p>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Basic Health & Hygiene - Large Visual Cards */}
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-primary" />
                स्वच्छता आणि आरोग्य टिप्स / Health & Hygiene Tips
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    icon: Hand,
                    titleMr: "हात धुवा",
                    titleEn: "Wash Your Hands",
                    descMr: "जेवणापूर्वी आणि शौचानंतर साबणाने हात धुवा",
                    descEn: "Use soap before eating & after toilet",
                    bg: "bg-blue-500/10",
                    iconColor: "text-blue-600",
                    border: "border-blue-500/30"
                  },
                  {
                    icon: Droplets,
                    titleMr: "स्वच्छ पाणी प्या",
                    titleEn: "Drink Clean Water",
                    descMr: "उकळलेले किंवा फिल्टर केलेले पाणी पिण्यासाठी वापरा",
                    descEn: "Boil or filter water before drinking",
                    bg: "bg-cyan-500/10",
                    iconColor: "text-cyan-600",
                    border: "border-cyan-500/30"
                  },
                  {
                    icon: ShowerHead,
                    titleMr: "दररोज आंघोळ करा",
                    titleEn: "Bathe Daily",
                    descMr: "स्वच्छ राहा, रोग लांब ठेवा",
                    descEn: "Stay clean, keep diseases away",
                    bg: "bg-teal-500/10",
                    iconColor: "text-teal-600",
                    border: "border-teal-500/30"
                  },
                  {
                    icon: Utensils,
                    titleMr: "झाकून ठेवा",
                    titleEn: "Cover Your Food",
                    descMr: "अन्न झाकून ठेवा, माशा लांब ठेवा",
                    descEn: "Cover food, keep flies away",
                    bg: "bg-amber-500/10",
                    iconColor: "text-amber-600",
                    border: "border-amber-500/30"
                  },
                  {
                    icon: Soup,
                    titleMr: "पौष्टिक आहार",
                    titleEn: "Nutritious Food",
                    descMr: "भाजीपाला, फळे आणि धान्य खा",
                    descEn: "Eat vegetables, fruits & grains",
                    bg: "bg-green-500/10",
                    iconColor: "text-green-600",
                    border: "border-green-500/30"
                  },
                  {
                    icon: Syringe,
                    titleMr: "लसीकरण करा",
                    titleEn: "Get Vaccinated",
                    descMr: "मुलांना आणि गरोदर महिलांना लस घ्या",
                    descEn: "Vaccines for children & pregnant women",
                    bg: "bg-purple-500/10",
                    iconColor: "text-purple-600",
                    border: "border-purple-500/30"
                  },
                  {
                    icon: Baby,
                    titleMr: "बाल आरोग्य",
                    titleEn: "Child Health",
                    descMr: "मुलांचे वजन तपासा, नियमित तपासणी करा",
                    descEn: "Check child weight, regular checkups",
                    bg: "bg-pink-500/10",
                    iconColor: "text-pink-600",
                    border: "border-pink-500/30"
                  },
                  {
                    icon: Heart,
                    titleMr: "गरोदरपणाची काळजी",
                    titleEn: "Pregnancy Care",
                    descMr: "गरोदर असल्यास आरोग्य केंद्रात जा",
                    descEn: "Visit health center if pregnant",
                    bg: "bg-rose-500/10",
                    iconColor: "text-rose-600",
                    border: "border-rose-500/30"
                  },
                  {
                    icon: ThermometerSun,
                    titleMr: "ताप असल्यास",
                    titleEn: "If You Have Fever",
                    descMr: "ताप असल्यास लगेच डॉक्टरांना भेटा",
                    descEn: "See doctor immediately if fever",
                    bg: "bg-orange-500/10",
                    iconColor: "text-orange-600",
                    border: "border-orange-500/30"
                  },
                ].map((tip, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={`glass-card rounded-2xl p-6 border-2 ${tip.border} ${tip.bg} hover:scale-105 transition-transform cursor-pointer`}
                  >
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div className={`w-20 h-20 rounded-full ${tip.bg} flex items-center justify-center border-2 ${tip.border}`}>
                        <tip.icon className={`w-11 h-11 ${tip.iconColor}`} />
                      </div>
                      <div>
                        <p className="text-lg font-bold text-foreground">{tip.titleMr}</p>
                        <p className="text-sm font-semibold text-muted-foreground">{tip.titleEn}</p>
                      </div>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <p className="font-medium">{tip.descMr}</p>
                        <p>{tip.descEn}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Free Government Services */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card rounded-2xl p-6 bg-success/5 border-2 border-success/30">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-success/20 flex items-center justify-center shrink-0">
                  <Info className="w-8 h-8 text-success" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-2">मोफत सरकारी सेवा / Free Government Services</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                      <span><strong>मुलांसाठी मोफत लसीकरण</strong> / Free vaccines for children at Anganwadi & PHC</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                      <span><strong>गरोदर महिलांसाठी मोफत तपासणी</strong> / Free checkup & delivery for pregnant women</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                      <span><strong>आयुष्मान भारत योजना</strong> / ₹5 lakh free hospital treatment (Ayushman Bharat)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                      <span><strong>आशा कार्यकर्त्या मदत</strong> / ASHA workers help you access all schemes</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* When to Visit Health Center */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card rounded-2xl p-6 bg-warning/5 border-2 border-warning/30">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Hospital className="w-6 h-6 text-warning" />
                आरोग्य केंद्रात कधी जावे? / When to Visit Health Center?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                {[
                  "3 दिवसांपेक्षा जास्त ताप / Fever for more than 3 days",
                  "अतिसार (जुलाब) / Diarrhea",
                  "उलट्या होत असल्यास / Continuous vomiting",
                  "श्वास घेण्यात त्रास / Difficulty breathing",
                  "गरोदरपणात रक्तस्त्राव / Bleeding during pregnancy",
                  "मुलाचे वजन वाढत नसल्यास / Child not gaining weight",
                  "लस चुकल्यास / Missed vaccination",
                  "कोणताही गंभीर आजार / Any serious illness",
                ].map((symptom, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-warning/10">
                    <AlertTriangle className="w-4 h-4 text-warning shrink-0" />
                    <span className="font-medium">{symptom}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </TabsContent>

        {/* ── Map Tab ── */}
        <TabsContent value="map" className="mt-5">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card rounded-2xl overflow-hidden"
          >
            <div className="p-4 border-b border-border/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <h3 className="font-display font-semibold text-sm">Health Facilities Near You</h3>
                </div>
                <span className="text-xs text-muted-foreground">{facilities.length} facilities</span>
              </div>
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
                  className="glass-card rounded-2xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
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
                      <span className="text-muted-foreground">Bed occupancy</span>
                      <span className={`font-semibold ${occ > 80 ? 'text-destructive' : occ > 60 ? 'text-warning' : 'text-success'}`}>{occ}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full ${occ > 80 ? 'bg-destructive' : occ > 60 ? 'bg-warning' : 'bg-success'}`}
                        style={{ width: `${occ}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      {facility.occupiedBeds}/{facility.totalBeds} beds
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
                        className={`flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full ${
                          med.status === "OK" ? "bg-success/10 text-success" :
                          med.status === "Low" ? "bg-warning/10 text-warning" :
                          "bg-destructive/10 text-destructive"
                        }`}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          med.status === "OK" ? "bg-success" :
                          med.status === "Low" ? "bg-warning" :
                          "bg-destructive"
                        }`} />
                        {med.name}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>

        {/* ── Alerts Tab ── */}
        <TabsContent value="alerts" className="mt-5">
          <div className="space-y-3">
            {alerts.filter(a => !a.isResolved).map((alert, i) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="glass-card rounded-2xl p-5"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    alert.severity === 'critical' ? 'bg-destructive/10' :
                    alert.severity === 'high' ? 'bg-warning/10' :
                    'bg-amber-500/10'
                  }`}>
                    <AlertTriangle className={`w-5 h-5 ${
                      alert.severity === 'critical' ? 'text-destructive' :
                      alert.severity === 'high' ? 'text-warning' :
                      'text-amber-500'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground">{alert.message}</p>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-2">
                      <MapPin className="w-3 h-3" /> {alert.subDistrictName}
                      {alert.facilityName && <><ChevronRight className="w-3 h-3" /> {alert.facilityName}</>}
                      <span>•</span>
                      <Calendar className="w-3 h-3" /> {new Date(alert.timestamp).toLocaleDateString()}
                    </p>
                    {alert.disease && (
                      <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-destructive/10 text-destructive border border-destructive/20">
                        {alert.disease}
                      </span>
                    )}
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] uppercase tracking-wide font-semibold shrink-0 ${SEVERITY_BADGE[alert.severity] || SEVERITY_BADGE.low}`}>
                    {alert.severity}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* ── Schemes Eligibility Tab ── */}
        <TabsContent value="schemes" className="mt-5">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <h3 className="font-display font-semibold">Government Scheme Eligibility Checker</h3>
                  <p className="text-xs text-muted-foreground">Answer a few questions to find out which schemes you qualify for</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Your Age *</label>
                  <input type="number" min="0" max="120" placeholder="e.g. 24" className="w-full h-10 rounded-xl border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" value={schemeForm.age} onChange={e => setSchemeForm(p => ({...p, age: e.target.value}))} />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Gender</label>
                  <select className="w-full h-10 rounded-xl border border-border bg-background px-3 text-sm" value={schemeForm.gender} onChange={e => setSchemeForm(p => ({...p, gender: e.target.value}))}>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Currently Pregnant?</label>
                  <select className="w-full h-10 rounded-xl border border-border bg-background px-3 text-sm" value={schemeForm.pregnant} onChange={e => setSchemeForm(p => ({...p, pregnant: e.target.value}))}>
                    <option value="no">No</option>
                    <option value="yes">Yes</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Children under 5 years</label>
                  <select className="w-full h-10 rounded-xl border border-border bg-background px-3 text-sm" value={schemeForm.children_under5} onChange={e => setSchemeForm(p => ({...p, children_under5: e.target.value}))}>
                    {["0","1","2","3+"].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Below Poverty Line (BPL)?</label>
                  <select className="w-full h-10 rounded-xl border border-border bg-background px-3 text-sm" value={schemeForm.bpl} onChange={e => setSchemeForm(p => ({...p, bpl: e.target.value}))}>
                    <option value="no">No</option>
                    <option value="yes">Yes / Have BPL card</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button onClick={checkEligibility} disabled={!schemeForm.age} className="w-full h-10 rounded-xl gradient-primary text-white text-sm font-medium disabled:opacity-50">
                    Check Eligibility
                  </button>
                </div>
              </div>
            </div>

            {schemeResults && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">Eligibility Results</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-success/15 text-success text-xs font-semibold border border-success/25">
                    {schemeResults.filter(s => s.eligible).length} schemes found
                  </span>
                </div>
                {schemeResults.map((scheme, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className={`glass-card rounded-2xl p-4 border ${
                      scheme.eligible ? "border-success/25 bg-success/5" : "border-border/30 opacity-60"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        scheme.eligible ? "bg-success/15" : "bg-muted"
                      }`}>
                        <CheckCircle2 className={`w-4 h-4 ${scheme.eligible ? "text-success" : "text-muted-foreground"}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-semibold text-sm">{scheme.name}</p>
                          <span className={`shrink-0 text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                            scheme.eligible ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
                          }`}>
                            {scheme.eligible ? "✓ Eligible" : "Not Eligible"}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{scheme.description}</p>
                        {scheme.eligible && (
                          <p className="text-xs font-medium text-success mt-1">Benefit: {scheme.benefit}</p>
                        )}
                        {!scheme.eligible && scheme.reason && (
                          <p className="text-[11px] text-muted-foreground mt-1">{scheme.reason}</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
                <p className="text-xs text-muted-foreground text-center py-2">
                  Contact your nearest ASHA worker or Anganwadi Center to enroll in eligible schemes.
                </p>
              </div>
            )}
          </motion.div>
        </TabsContent>

        {/* ── Feedback Tab ── */}
        <TabsContent value="feedback" className="mt-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-2xl p-6 max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold">Submit a Complaint</h3>
                <p className="text-xs text-muted-foreground">Your feedback helps us improve services</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Category</label>
                <select
                  value={complaintCategory}
                  onChange={(e) => setComplaintCategory(e.target.value)}
                  className="w-full h-11 rounded-xl border border-border bg-background px-3 text-sm"
                >
                  <option value="general">General</option>
                  <option value="facility">Facility Issue</option>
                  <option value="medicine">Medicine Shortage</option>
                  <option value="staff">Staff Behaviour</option>
                  <option value="sanitation">Sanitation</option>
                  <option value="disease">Disease Report</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Description</label>
                <textarea
                  value={complaintDesc}
                  onChange={(e) => setComplaintDesc(e.target.value)}
                  placeholder="Describe your concern in detail…"
                  className="w-full min-h-[120px] rounded-xl border border-border bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>
              <Button
                onClick={handleComplaint}
                disabled={submitting || !complaintDesc.trim()}
                className="w-full h-11 rounded-xl gradient-primary text-white shadow-glow hover:shadow-glow-primary transition-shadow"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Submit Complaint
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CitizenPortal;
