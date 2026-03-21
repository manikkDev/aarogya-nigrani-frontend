import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Phone } from "lucide-react";
import { HEALTH_CATEGORIES, EMERGENCY_NUMBERS, ASHA_SERVICES } from "@/data/healthTipsData";
import type { HealthCategory } from "@/data/healthTipsData";
import PhotoGuideCard from "@/components/shared/PhotoGuideCard";
import BilingualText from "@/components/shared/BilingualText";
import { CheckCircle2, Info } from "lucide-react";

const HealthTipsSection = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const category = activeCategory ? HEALTH_CATEGORIES.find(c => c.id === activeCategory) : null;

  return (
    <div className="space-y-5">
      <AnimatePresence mode="wait">
        {!activeCategory ? (
          <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
            {/* Emergency Numbers — Always Visible */}
            <EmergencySection />

            {/* Category Selector Grid */}
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Info className="w-6 h-6 text-primary" />
                <BilingualText mr="आरोग्य मार्गदर्शक निवडा" en="Choose a Health Guide" size="lg" inline />
              </h3>
              <div className="health-category-grid">
                {HEALTH_CATEGORIES.map((cat, i) => (
                  <CategoryButton key={cat.id} category={cat} delay={i * 0.04} onClick={() => setActiveCategory(cat.id)} />
                ))}
              </div>
            </div>

            {/* Free Government Services */}
            <FreeServicesCard />

            {/* When to Visit Health Center */}
            <WhenToVisitCard />
          </motion.div>
        ) : (
          <motion.div key="detail" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            {/* Back button */}
            <button
              onClick={() => setActiveCategory(null)}
              className="flex items-center gap-2 text-sm font-semibold text-primary mb-4 touch-target hover:underline"
            >
              <ArrowLeft className="w-5 h-5" /> मागे जा / Go Back
            </button>

            {/* Category Detail View */}
            {category && <CategoryDetail category={category} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ── Emergency Numbers ── */
const EmergencySection = () => (
  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl p-6 border-4 border-red-300 dark:border-red-500/30 bg-red-50 dark:bg-red-500/5 stripe-urgent">
    <div className="text-center space-y-3">
      <div className="w-16 h-16 mx-auto rounded-full bg-red-100 dark:bg-red-500/20 flex items-center justify-center">
        <Phone className="w-9 h-9 text-red-600 dark:text-red-400" />
      </div>
      <BilingualText mr="आपत्कालीन क्रमांक" en="Emergency Numbers — Tap to Call" size="xl" className="text-center" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        {EMERGENCY_NUMBERS.map(num => {
          const colorMap: Record<string, string> = {
            red: "bg-red-100 dark:bg-red-500/15 hover:bg-red-200 border-red-300 dark:border-red-500/30 text-red-700 dark:text-red-400",
            pink: "bg-pink-100 dark:bg-pink-500/15 hover:bg-pink-200 border-pink-300 dark:border-pink-500/30 text-pink-700 dark:text-pink-400",
            blue: "bg-blue-100 dark:bg-blue-500/15 hover:bg-blue-200 border-blue-300 dark:border-blue-500/30 text-blue-700 dark:text-blue-400",
            amber: "bg-amber-100 dark:bg-amber-500/15 hover:bg-amber-200 border-amber-300 dark:border-amber-500/30 text-amber-700 dark:text-amber-400",
          };
          return (
            <a key={num.number} href={`tel:${num.number}`} className={`block p-4 rounded-2xl border-2 transition-colors touch-target ${colorMap[num.color]}`}>
              <p className="text-huge text-center">{num.number}</p>
              <p className="text-sm font-semibold text-center mt-1">{num.labelMr}</p>
              <p className="text-xs text-center opacity-75">{num.labelEn}</p>
            </a>
          );
        })}
      </div>
    </div>
  </motion.div>
);

/* ── Category Button ── */
const CategoryButton = ({ category: cat, delay, onClick }: { category: HealthCategory; delay: number; onClick: () => void }) => {
  const colorMap: Record<string, string> = {
    red: "bg-red-50 dark:bg-red-500/8 border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-400",
    blue: "bg-blue-50 dark:bg-blue-500/8 border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400",
    pink: "bg-pink-50 dark:bg-pink-500/8 border-pink-200 dark:border-pink-500/30 text-pink-600 dark:text-pink-400",
    purple: "bg-purple-50 dark:bg-purple-500/8 border-purple-200 dark:border-purple-500/30 text-purple-600 dark:text-purple-400",
    amber: "bg-amber-50 dark:bg-amber-500/8 border-amber-200 dark:border-amber-500/30 text-amber-600 dark:text-amber-400",
    green: "bg-emerald-50 dark:bg-emerald-500/8 border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
    teal: "bg-teal-50 dark:bg-teal-500/8 border-teal-200 dark:border-teal-500/30 text-teal-600 dark:text-teal-400",
    orange: "bg-orange-50 dark:bg-orange-500/8 border-orange-200 dark:border-orange-500/30 text-orange-600 dark:text-orange-400",
    cyan: "bg-cyan-50 dark:bg-cyan-500/8 border-cyan-200 dark:border-cyan-500/30 text-cyan-600 dark:text-cyan-400",
    rose: "bg-rose-50 dark:bg-rose-500/8 border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-400",
  };
  const Icon = cat.icon;

  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      onClick={onClick}
      className={`health-category-btn ${colorMap[cat.color]}`}
    >
      <div className="w-14 h-14 rounded-full bg-white/60 dark:bg-white/10 flex items-center justify-center">
        <Icon className="w-8 h-8" />
      </div>
      <p className="font-bold text-sm text-foreground">{cat.titleMr}</p>
      <p className="text-xs text-muted-foreground">{cat.titleEn}</p>
    </motion.button>
  );
};

/* ── Category Detail View ── */
const CategoryDetail = ({ category }: { category: HealthCategory }) => {
  const Icon = category.icon;

  // Special rendering for emergency (already shown on main page)
  if (category.id === "emergency") {
    return <EmergencySection />;
  }

  // Special rendering for schemes (redirect to schemes tab)
  if (category.id === "schemes") {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-100 dark:bg-cyan-500/15 flex items-center justify-center">
            <Icon className="w-7 h-7 text-cyan-600 dark:text-cyan-400" />
          </div>
          <BilingualText mr={category.titleMr} en={category.titleEn} size="xl" />
        </div>
        <div className="rounded-2xl border-2 border-cyan-200 dark:border-cyan-500/30 bg-cyan-50 dark:bg-cyan-500/8 p-6 text-center">
          <p className="text-lg font-bold mb-2">📋 योजना टॅबवर जा</p>
          <p className="text-sm text-muted-foreground mb-4">Go to the Schemes tab to check your eligibility for government health schemes</p>
          <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">⬆️ वरील "योजना / Schemes" टॅबवर टॅप करा</p>
        </div>
      </div>
    );
  }

  // Special rendering for ASHA
  if (category.id === "asha") {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-rose-100 dark:bg-rose-500/15 flex items-center justify-center">
            <Icon className="w-7 h-7 text-rose-600 dark:text-rose-400" />
          </div>
          <BilingualText mr="तुमची आशा कार्यकर्ती तुम्हाला मदत करू शकते" en="Your ASHA Worker Can Help You With" size="xl" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ASHA_SERVICES.map((svc, i) => {
            const SvcIcon = svc.icon;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-4 rounded-xl border-2 border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/8">
                <div className="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-500/15 flex items-center justify-center shrink-0">
                  <SvcIcon className="w-6 h-6 text-rose-600 dark:text-rose-400" />
                </div>
                <BilingualText mr={svc.titleMr} en={svc.titleEn} size="sm" />
              </motion.div>
            );
          })}
        </div>
        {/* Standard items */}
        {category.items.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            {category.items.map((item, i) => (
              <PhotoGuideCard key={i} icon={item.icon} titleMr={item.titleMr} titleEn={item.titleEn} descMr={item.descMr} descEn={item.descEn} color={item.color} delay={i * 0.05} />
            ))}
          </div>
        )}
        <div className="rounded-2xl p-4 border-2 border-primary/20 bg-primary/5 text-center mt-4">
          <p className="text-sm font-semibold">📞 आशा कार्यकर्तीशी संपर्क: जवळच्या अंगणवाडी / PHC ला भेट द्या</p>
          <p className="text-xs text-muted-foreground mt-1">Contact ASHA: Visit nearest Anganwadi or Primary Health Center</p>
        </div>
      </div>
    );
  }

  // Standard category with items
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <Icon className="w-7 h-7 text-primary" />
        </div>
        <BilingualText mr={category.titleMr} en={category.titleEn} size="xl" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {category.items.map((item, i) => (
          <PhotoGuideCard key={i} icon={item.icon} titleMr={item.titleMr} titleEn={item.titleEn} descMr={item.descMr} descEn={item.descEn} color={item.color} delay={i * 0.05} />
        ))}
      </div>
    </div>
  );
};

/* ── Free Government Services ── */
const FreeServicesCard = () => (
  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-2xl p-6 bg-emerald-50 dark:bg-emerald-500/5 border-2 border-emerald-200 dark:border-emerald-500/30">
    <div className="flex items-start gap-4">
      <div className="w-14 h-14 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center shrink-0">
        <Info className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
      </div>
      <div className="flex-1">
        <BilingualText mr="मोफत सरकारी सेवा" en="Free Government Services" size="lg" className="mb-3" />
        <ul className="space-y-2 text-sm">
          {[
            { mr: "मुलांसाठी मोफत लसीकरण", en: "Free vaccines for children at Anganwadi & PHC" },
            { mr: "गरोदर महिलांसाठी मोफत तपासणी", en: "Free checkup & delivery for pregnant women" },
            { mr: "आयुष्मान भारत — ₹5 लाख मोफत उपचार", en: "Ayushman Bharat — ₹5 lakh free hospital treatment" },
            { mr: "आशा कार्यकर्त्या सर्व योजनांमध्ये मदत करतात", en: "ASHA workers help with all scheme enrollments" },
          ].map((svc, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>{svc.mr}</strong> / {svc.en}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </motion.div>
);

/* ── When to Visit Health Center ── */
const WhenToVisitCard = () => (
  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="rounded-2xl p-6 bg-amber-50 dark:bg-amber-500/5 border-2 border-amber-200 dark:border-amber-500/30">
    <BilingualText mr="🏥 आरोग्य केंद्रात कधी जावे?" en="When to Visit Health Center?" size="lg" className="mb-4" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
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
        <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-amber-100/50 dark:bg-amber-500/10 touch-target">
          <span className="text-amber-600 dark:text-amber-400 text-lg">⚠</span>
          <span className="font-medium">{symptom}</span>
        </div>
      ))}
    </div>
  </motion.div>
);

export default HealthTipsSection;
