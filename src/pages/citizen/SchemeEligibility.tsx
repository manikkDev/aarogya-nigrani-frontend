import LanguageDropdown from "@/components/citizen/LanguageDropdown";
import { useLanguage } from "@/contexts/LanguageContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, FileText, Info, Phone, XCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

interface SchemeResult {
  name: string;
  nameLocal: Record<string, string>;
  description: string;
  descLocal: Record<string, string>;
  benefit: string;
  benefitLocal: Record<string, string>;
  eligible: boolean;
  reason?: string;
  howToApply: string;
  documents: string[];
  helpline: string;
}

const SchemeEligibility = () => {
  const { t, lang } = useLanguage();
  const [schemeForm, setSchemeForm] = useState({ age: "", gender: "female", pregnant: "no", children_under5: "0", bpl: "no" });
  const [schemeResults, setSchemeResults] = useState<SchemeResult[] | null>(null);
  const [selectedScheme, setSelectedScheme] = useState<SchemeResult | null>(null);

  const checkEligibility = () => {
    const age = Number(schemeForm.age);
    const pregnant = schemeForm.pregnant === "yes";
    const children = Number(schemeForm.children_under5);
    const bpl = schemeForm.bpl === "yes";
    const female = schemeForm.gender === "female";

    const results: SchemeResult[] = [
      {
        name: "Janani Suraksha Yojana (JSY)",
        nameLocal: { mr: "जननी सुरक्षा योजना (JSY)", hi: "जननी सुरक्षा योजना (JSY)" },
        description: "Cash benefit for institutional delivery to reduce maternal mortality",
        descLocal: { mr: "संस्थात्मक प्रसूतीसाठी रोख लाभ - माता मृत्यू कमी करण्यासाठी", hi: "संस्थागत प्रसव के लिए नकद लाभ - मातृ मृत्यु दर कम करने के लिए" },
        benefit: "₹1,400 (urban) / ₹700 (rural) per delivery",
        benefitLocal: { mr: "₹१,४०० (शहरी) / ₹७०० (ग्रामीण) प्रत्येक प्रसूतीसाठी", hi: "₹1,400 (शहरी) / ₹700 (ग्रामीण) प्रत्येक प्रसव के लिए" },
        eligible: female && (pregnant || age < 45),
        reason: !female ? "For pregnant women only" : undefined,
        howToApply: "Visit nearest Anganwadi Center or PHC. Register through ASHA worker.",
        documents: ["Aadhaar Card", "BPL Card (if applicable)", "Bank Passbook", "MCP Card"],
        helpline: "104",
      },
      {
        name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
        nameLocal: { mr: "प्रधानमंत्री मातृ वंदना योजना (PMMVY)", hi: "प्रधानमंत्री मातृ वंदना योजना (PMMVY)" },
        description: "Maternity benefit for first child to promote proper nutrition",
        descLocal: { mr: "पहिल्या मुलासाठी मातृत्व लाभ - योग्य पोषणासाठी", hi: "पहले बच्चे के लिए मातृत्व लाभ - उचित पोषण को बढ़ावा देने के लिए" },
        benefit: "₹5,000 in 3 instalments",
        benefitLocal: { mr: "₹५,००० तीन हप्त्यांमध्ये", hi: "₹5,000 तीन किस्तों में" },
        eligible: female && pregnant,
        reason: !pregnant ? "Only for pregnant women" : undefined,
        howToApply: "Register at Anganwadi Center within 150 days of pregnancy.",
        documents: ["Aadhaar Card", "Bank Passbook", "MCP Card", "Pregnancy Proof"],
        helpline: "7998799804",
      },
      {
        name: "JSSK (Janani Shishu Suraksha Karyakram)",
        nameLocal: { mr: "जननी शिशू सुरक्षा कार्यक्रम (JSSK)", hi: "जननी शिशु सुरक्षा कार्यक्रम (JSSK)" },
        description: "Free delivery, C-section and newborn care at govt. hospitals",
        descLocal: { mr: "सरकारी रुग्णालयांमध्ये मोफत प्रसूती, सी-सेक्शन आणि नवजात शिशू काळजी", hi: "सरकारी अस्पतालों में मुफ्त प्रसव, सी-सेक्शन और नवजात शिशु देखभाल" },
        benefit: "Free hospital delivery & newborn services",
        benefitLocal: { mr: "मोफत रुग्णालय प्रसूती आणि नवजात सेवा", hi: "मुफ्त अस्पताल प्रसव और नवजात सेवाएं" },
        eligible: female && (pregnant || children > 0),
        howToApply: "Visit any government hospital. Services are automatically available.",
        documents: ["Aadhaar Card", "Any ID Proof"],
        helpline: "108",
      },
      {
        name: "Rashtriya Bal Swasthya Karyakram (RBSK)",
        nameLocal: { mr: "राष्ट्रीय बाल स्वास्थ्य कार्यक्रम (RBSK)", hi: "राष्ट्रीय बाल स्वास्थ्य कार्यक्रम (RBSK)" },
        description: "Free health screening & treatment for children 0-18 years",
        descLocal: { mr: "०-१८ वर्षे वयोगटातील मुलांसाठी मोफत आरोग्य तपासणी आणि उपचार", hi: "0-18 वर्ष के बच्चों के लिए मुफ्त स्वास्थ्य जांच और उपचार" },
        benefit: "Free screening & treatment up to ₹1 lakh",
        benefitLocal: { mr: "₹१ लाखापर्यंत मोफत तपासणी आणि उपचार", hi: "₹1 लाख तक मुफ्त जांच और उपचार" },
        eligible: children > 0 || age < 18,
        howToApply: "Mobile health teams visit schools and Anganwadi Centers.",
        documents: ["Birth Certificate", "School ID", "Aadhaar Card"],
        helpline: "104",
      },
      {
        name: "Mission Indradhanush",
        nameLocal: { mr: "मिशन इंद्रधनुष", hi: "मिशन इंद्रधनुष" },
        description: "Free routine immunization for children and pregnant women",
        descLocal: { mr: "मुले आणि गर्भवती महिलांसाठी मोफत नियमित लसीकरण", hi: "बच्चों और गर्भवती महिलाओं के लिए मुफ्त नियमित टीकाकरण" },
        benefit: "Free vaccines for all 12 vaccine-preventable diseases",
        benefitLocal: { mr: "सर्व १२ लस-प्रतिबंधित रोगांसाठी मोफत लसी", hi: "सभी 12 टीका-रोकथाम योग्य बीमारियों के लिए मुफ्त टीके" },
        eligible: children > 0 || pregnant,
        howToApply: "Visit nearest PHC or Anganwadi on immunization day (usually Wednesday).",
        documents: ["MCP Card", "Immunization Card", "Aadhaar Card"],
        helpline: "104",
      },
      {
        name: "POSHAN Abhiyaan",
        nameLocal: { mr: "पोषण अभियान", hi: "पोषण अभियान" },
        description: "Nutrition support to reduce malnutrition in women & children",
        descLocal: { mr: "महिला आणि मुलांमधील कुपोषण कमी करण्यासाठी पोषण सहाय्य", hi: "महिलाओं और बच्चों में कुपोषण कम करने के लिए पोषण सहायता" },
        benefit: "Nutrition supplements, counseling, monitoring",
        benefitLocal: { mr: "पोषण पूरक, समुपदेशन, देखरेख", hi: "पोषण पूरक, परामर्श, निगरानी" },
        eligible: female && (pregnant || children > 0 || age < 19),
        howToApply: "Register at nearest Anganwadi Center.",
        documents: ["Aadhaar Card", "Address Proof"],
        helpline: "104",
      },
      {
        name: "PM Ujjwala Yojana",
        nameLocal: { mr: "पीएम उज्ज्वला योजना", hi: "पीएम उज्ज्वला योजना" },
        description: "Free LPG connection for BPL households to reduce indoor pollution",
        descLocal: { mr: "बीपीएल कुटुंबांसाठी मोफत एलपीजी जोडणी - घरातील प्रदूषण कमी करण्यासाठी", hi: "BPL परिवारों के लिए मुफ्त LPG कनेक्शन - इनडोर प्रदूषण कम करने के लिए" },
        benefit: "Free LPG connection + 1 refill",
        benefitLocal: { mr: "मोफत एलपीजी जोडणी + १ रिफिल", hi: "मुफ्त LPG कनेक्शन + 1 रिफिल" },
        eligible: bpl && female,
        howToApply: "Apply at nearest LPG distributor with BPL certificate.",
        documents: ["BPL Card", "Aadhaar Card", "Bank Passbook", "Address Proof"],
        helpline: "1906",
      },
      {
        name: "Kishori Shakti Yojana",
        nameLocal: { mr: "किशोरी शक्ती योजना", hi: "किशोरी शक्ति योजना" },
        description: "Adolescent girls program — nutrition, health education, life skills",
        descLocal: { mr: "किशोरवयीन मुलींचा कार्यक्रम — पोषण, आरोग्य शिक्षण, जीवन कौशल्ये", hi: "किशोर लड़कियों का कार्यक्रम — पोषण, स्वास्थ्य शिक्षा, जीवन कौशल" },
        benefit: "Nutrition supplements, health education, vocational training",
        benefitLocal: { mr: "पोषण पूरक, आरोग्य शिक्षण, व्यावसायिक प्रशिक्षण", hi: "पोषण पूरक, स्वास्थ्य शिक्षा, व्यावसायिक प्रशिक्षण" },
        eligible: female && age >= 11 && age <= 18,
        howToApply: "Register at Anganwadi Center. Programs are conducted regularly.",
        documents: ["School ID", "Aadhaar Card", "Age Proof"],
        helpline: "104",
      },
      {
        name: "Ayushman Bharat PM-JAY",
        nameLocal: { mr: "आयुष्मान भारत पीएम-जय", hi: "आयुष्मान भारत पीएम-जय" },
        description: "Health insurance coverage for hospitalization expenses",
        descLocal: { mr: "रुग्णालयातील खर्चासाठी आरोग्य विमा कवच", hi: "अस्पताल खर्चों के लिए स्वास्थ्य बीमा कवरेज" },
        benefit: "₹5 lakh health cover per family per year",
        benefitLocal: { mr: "प्रति कुटुंब प्रति वर्ष ₹५ लाख आरोग्य कवर", hi: "प्रति परिवार प्रति वर्ष ₹5 लाख स्वास्थ्य कवर" },
        eligible: bpl,
        howToApply: "Visit nearest Ayushman Bharat Kiosk or empanelled hospital.",
        documents: ["Aadhaar Card", "Ration Card / BPL Card", "Family ID"],
        helpline: "14555",
      },
    ];
    setSchemeResults(results);
  };

  const getLocalText = (enText: string, localMap?: Record<string, string>) => {
    if (lang === "en" || !localMap) return enText;
    return localMap[lang] || enText;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Link to="/citizen" className="p-2 rounded-lg hover:bg-muted transition"><ArrowLeft className="w-5 h-5" /></Link>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-lg">
            <FileText className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">{t("scheme.title")}</h1>
            <p className="text-muted-foreground text-sm">{t("scheme.subtitle")}</p>
          </div>
        </div>
        <LanguageDropdown />
      </motion.div>

      {/* Form */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="glass-card rounded-2xl p-6 border border-teal-500/20 bg-gradient-to-br from-teal-500/5 to-cyan-500/5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">{t("scheme.age")} *</label>
            <input type="number" min="0" max="120" placeholder="e.g. 24"
              className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              value={schemeForm.age} onChange={e => setSchemeForm(p => ({...p, age: e.target.value}))} />
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">{t("scheme.gender")}</label>
            <select className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm"
              value={schemeForm.gender} onChange={e => setSchemeForm(p => ({...p, gender: e.target.value}))}>
              <option value="female">{t("scheme.female")}</option>
              <option value="male">{t("scheme.male")}</option>
              <option value="other">{t("scheme.other")}</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">{t("scheme.pregnant")}</label>
            <select className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm"
              value={schemeForm.pregnant} onChange={e => setSchemeForm(p => ({...p, pregnant: e.target.value}))}>
              <option value="no">{t("scheme.no")}</option>
              <option value="yes">{t("scheme.yes")}</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">{t("scheme.children")}</label>
            <select className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm"
              value={schemeForm.children_under5} onChange={e => setSchemeForm(p => ({...p, children_under5: e.target.value}))}>
              {["0","1","2","3+"].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">{t("scheme.bpl")}</label>
            <select className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm"
              value={schemeForm.bpl} onChange={e => setSchemeForm(p => ({...p, bpl: e.target.value}))}>
              <option value="no">{t("scheme.no")}</option>
              <option value="yes">{t("scheme.haveBpl")}</option>
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={checkEligibility} disabled={!schemeForm.age}
              className="w-full h-12 rounded-xl gradient-primary text-white text-sm font-bold disabled:opacity-50 hover:shadow-lg transition-shadow">
              {t("scheme.checkEligibility")}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Results */}
      {schemeResults && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-success/10 border border-success/20">
            <CheckCircle2 className="w-6 h-6 text-success" />
            <h3 className="font-bold text-lg">{t("scheme.results")}</h3>
            <span className="px-3 py-1 rounded-full bg-success/15 text-success text-sm font-bold border border-success/25">
              {schemeResults.filter(s => s.eligible).length} {t("scheme.schemesFound")}
            </span>
          </div>

          {schemeResults.map((scheme, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
              className={`glass-card rounded-2xl p-5 border-2 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all ${
                scheme.eligible ? "border-success/30 bg-success/5" : "border-border/30 opacity-60"
              }`}
              onClick={() => setSelectedScheme(scheme)}>
              <div className="flex items-start gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${scheme.eligible ? "bg-success/20" : "bg-muted"}`}>
                  {scheme.eligible ? <CheckCircle2 className="w-7 h-7 text-success" /> : <XCircle className="w-7 h-7 text-muted-foreground" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <p className="font-bold text-base">{getLocalText(scheme.name, scheme.nameLocal)}</p>
                    <span className={`shrink-0 text-xs px-3 py-1.5 rounded-full font-bold ${
                      scheme.eligible ? "bg-success/15 text-success border border-success/25" : "bg-muted text-muted-foreground"
                    }`}>
                      {scheme.eligible ? `✓ ${t("scheme.eligible")}` : t("scheme.notEligible")}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{getLocalText(scheme.description, scheme.descLocal)}</p>
                  {scheme.eligible && (
                    <p className="text-sm font-semibold text-success mt-2">{t("scheme.benefit")}: {getLocalText(scheme.benefit, scheme.benefitLocal)}</p>
                  )}
                  {!scheme.eligible && scheme.reason && (
                    <p className="text-xs text-muted-foreground mt-2">{scheme.reason}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          <div className="glass-card rounded-2xl p-4 text-center border border-primary/20 bg-primary/5">
            <p className="text-sm font-medium">{t("scheme.contact")}</p>
          </div>
        </motion.div>
      )}

      {/* Scheme Detail Dialog */}
      <Dialog open={selectedScheme !== null} onOpenChange={() => setSelectedScheme(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              {selectedScheme ? getLocalText(selectedScheme.name, selectedScheme.nameLocal) : ""}
            </DialogTitle>
            <DialogDescription>
              {selectedScheme ? getLocalText(selectedScheme.description, selectedScheme.descLocal) : ""}
            </DialogDescription>
          </DialogHeader>
          {selectedScheme && (
            <div className="space-y-4 mt-4">
              <div className={`p-4 rounded-xl border ${selectedScheme.eligible ? 'bg-success/5 border-success/20' : 'bg-muted/30 border-border'}`}>
                <p className="text-sm text-muted-foreground">{t("vaccine.status")}</p>
                <p className={`text-2xl font-bold ${selectedScheme.eligible ? 'text-success' : 'text-muted-foreground'}`}>
                  {selectedScheme.eligible ? `✓ ${t("scheme.eligible")}` : t("scheme.notEligible")}
                </p>
              </div>
              {selectedScheme.eligible && (
                <div className="p-4 rounded-xl bg-success/5 border border-success/20">
                  <p className="text-sm text-muted-foreground">{t("scheme.benefit")}</p>
                  <p className="text-lg font-bold text-success mt-1">{getLocalText(selectedScheme.benefit, selectedScheme.benefitLocal)}</p>
                </div>
              )}
              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Info className="w-4 h-4 text-primary" /> How to Apply</h4>
                <p className="text-sm text-muted-foreground">{selectedScheme.howToApply}</p>
              </div>
              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Required Documents</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedScheme.documents.map(doc => (
                    <span key={doc} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">{doc}</span>
                  ))}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> Helpline</h4>
                <a href={`tel:${selectedScheme.helpline}`} className="text-lg font-bold text-primary hover:underline">{selectedScheme.helpline}</a>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SchemeEligibility;
