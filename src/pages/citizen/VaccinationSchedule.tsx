import LanguageDropdown from "@/components/citizen/LanguageDropdown";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, CheckCircle2, Clock, Info, Shield, Syringe } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

interface VaccineItem {
  age: string;
  name: string;
  prevents: string;
  doses: string;
  details: string;
  importance: string;
  sideEffects: string;
}

const CHILD_VACCINES: VaccineItem[] = [
  { age: "At Birth", name: "BCG + OPV-0 + Hep-B Birth Dose", prevents: "Tuberculosis, Polio, Hepatitis B", doses: "1 dose each", details: "Given immediately after birth at the hospital. BCG is given on the left upper arm. OPV drops are given orally.", importance: "Critical first protection for newborns against TB and Polio.", sideEffects: "Small raised bump at BCG injection site (normal). Mild fever possible." },
  { age: "6 Weeks", name: "OPV-1 + Pentavalent-1 + Rotavirus-1 + fIPV-1 + PCV-1", prevents: "Polio, Diphtheria, Pertussis, Tetanus, Hepatitis B, Hib, Rotavirus, Pneumonia", doses: "1 dose each", details: "First primary series. Pentavalent is a 5-in-1 vaccine. Rotavirus drops prevent severe diarrhea.", importance: "Builds foundation of immunity against 8 diseases.", sideEffects: "Mild fever, irritability, swelling at injection site for 1-2 days." },
  { age: "10 Weeks", name: "OPV-2 + Pentavalent-2 + Rotavirus-2", prevents: "Polio, Diphtheria, Pertussis, Tetanus, Hepatitis B, Hib, Rotavirus", doses: "1 dose each", details: "Second dose of primary series. Continue to strengthen immunity.", importance: "Second dose boosts antibody levels significantly.", sideEffects: "Similar to 6-week dose - mild fever and local swelling." },
  { age: "14 Weeks", name: "OPV-3 + Pentavalent-3 + Rotavirus-3 + fIPV-2 + PCV-2", prevents: "Polio, Diphtheria, Pertussis, Tetanus, Hepatitis B, Hib, Rotavirus, Pneumonia", doses: "1 dose each", details: "Third and final dose of primary series. Completes basic immunization schedule.", importance: "Completes primary protection series - essential for full coverage.", sideEffects: "Mild fever, irritability for 1-2 days." },
  { age: "9 Months", name: "Measles-Rubella-1 (MR-1) + JE-1 + PCV Booster", prevents: "Measles, Rubella, Japanese Encephalitis, Pneumonia", doses: "1 dose each", details: "First measles vaccine. JE vaccine for endemic areas. Very important milestone.", importance: "Measles is a leading cause of child death - this vaccine saves lives.", sideEffects: "Mild rash and fever 7-12 days after vaccination (normal immune response)." },
  { age: "16-24 Months", name: "MR-2 + OPV Booster + DPT Booster-1 + JE-2", prevents: "Measles, Rubella, Polio, Diphtheria, Pertussis, Tetanus, Japanese Encephalitis", doses: "1 dose each", details: "Booster doses to strengthen immunity. Second measles dose ensures near-complete protection.", importance: "Booster doses increase protection from 80% to 95%+.", sideEffects: "Mild fever, local pain at injection site." },
  { age: "5-6 Years", name: "DPT Booster-2", prevents: "Diphtheria, Pertussis, Tetanus", doses: "1 dose", details: "School-entry booster. Given before child starts school.", importance: "Maintains protection during school years when children are exposed to more germs.", sideEffects: "Local pain and swelling." },
  { age: "10 Years", name: "Td (Tetanus + low-dose Diphtheria)", prevents: "Tetanus, Diphtheria", doses: "1 dose", details: "Adolescent booster dose. Especially important for girls before reproductive age.", importance: "Prevents tetanus in adolescents and future pregnancies.", sideEffects: "Mild pain at injection site." },
  { age: "16 Years", name: "Td (Tetanus + low-dose Diphtheria)", prevents: "Tetanus, Diphtheria", doses: "1 dose", details: "Final adolescent booster. Completes the childhood immunization series.", importance: "Long-term protection that lasts into adulthood.", sideEffects: "Mild pain at injection site." },
];

const PREGNANT_VACCINES: VaccineItem[] = [
  { age: "Early Pregnancy", name: "Td-1 (if not previously immunized)", prevents: "Tetanus, Neonatal Tetanus", doses: "1 dose", details: "First dose if no previous vaccination. Given as early as possible in pregnancy.", importance: "Prevents neonatal tetanus which is fatal in newborns.", sideEffects: "Mild pain at injection site." },
  { age: "4 weeks after Td-1", name: "Td-2", prevents: "Tetanus, Neonatal Tetanus", doses: "1 dose", details: "Second dose given minimum 4 weeks after first dose.", importance: "Two doses provide protection for the current pregnancy.", sideEffects: "Mild pain at injection site." },
  { age: "If previously immunized", name: "Td Booster", prevents: "Tetanus, Neonatal Tetanus", doses: "1 dose", details: "Booster dose if previous pregnancy was vaccinated. Given in early pregnancy.", importance: "Maintains tetanus protection for mother and baby.", sideEffects: "Mild pain at injection site." },
];

const VaccinationSchedule = () => {
  const { t } = useLanguage();
  const [selectedVaccine, setSelectedVaccine] = useState<VaccineItem | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Link to="/citizen" className="p-2 rounded-lg hover:bg-muted transition"><ArrowLeft className="w-5 h-5" /></Link>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
            <Syringe className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">{t("vaccine.title")}</h1>
            <p className="text-muted-foreground text-sm">{t("vaccine.subtitle")}</p>
          </div>
        </div>
        <LanguageDropdown />
      </motion.div>

      {/* Why Important */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="rounded-2xl p-5 bg-emerald-50 dark:bg-emerald-500/5 border-2 border-emerald-200 dark:border-emerald-500/25">
        <div className="flex items-center gap-2 mb-3">
          <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h2 className="font-bold text-lg text-emerald-700 dark:text-emerald-400">{t("vaccine.whyImportant")}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[t("vaccine.tip1"), t("vaccine.tip2"), t("vaccine.tip3"), t("vaccine.tip4"), t("vaccine.free"), t("vaccine.contactAsha")].map((tip, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-emerald-700/80 dark:text-emerald-400/70">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Child Vaccination Schedule */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
          <h2 className="font-bold text-lg">{t("vaccine.childSchedule")}</h2>
        </div>
        <div className="space-y-3">
          {CHILD_VACCINES.map((vaccine, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.03 }}
              className="rounded-xl border border-border/50 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer bg-background/50"
              onClick={() => setSelectedVaccine(vaccine)}>
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500/15 to-emerald-500/15 border border-green-500/20 flex flex-col items-center justify-center shrink-0">
                  <Syringe className="w-5 h-5 text-green-600 dark:text-green-400" />
                  <span className="text-[10px] font-bold text-green-600 dark:text-green-400 mt-0.5 text-center leading-tight">{vaccine.age}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm">{vaccine.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{t("vaccine.disease")}: {vaccine.prevents}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/15 text-green-600 dark:text-green-400 font-semibold border border-green-500/20">
                      {vaccine.doses}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Pregnant Women Schedule */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass-card rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-pink-600 dark:text-pink-400" />
          <h2 className="font-bold text-lg">{t("vaccine.adultSchedule")}</h2>
        </div>
        <div className="space-y-3">
          {PREGNANT_VACCINES.map((vaccine, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.18 + i * 0.03 }}
              className="rounded-xl border border-border/50 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer bg-background/50"
              onClick={() => setSelectedVaccine(vaccine)}>
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-pink-500/15 to-rose-500/15 border border-pink-500/20 flex flex-col items-center justify-center shrink-0">
                  <Syringe className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                  <span className="text-[10px] font-bold text-pink-600 dark:text-pink-400 mt-0.5 text-center leading-tight">{vaccine.age}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm">{vaccine.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{t("vaccine.disease")}: {vaccine.prevents}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Missed Dose Alert */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="rounded-2xl p-5 bg-amber-50 dark:bg-amber-500/5 border-2 border-amber-200 dark:border-amber-500/25 text-center">
        <AlertTriangle className="w-8 h-8 text-amber-600 dark:text-amber-400 mx-auto mb-2" />
        <p className="font-bold text-lg text-amber-700 dark:text-amber-400">{t("vaccine.missedDose")}</p>
        <p className="text-sm text-amber-600/80 dark:text-amber-400/70 mt-1">{t("vaccine.contactAsha")}</p>
      </motion.div>

      {/* Vaccine Detail Dialog */}
      <Dialog open={selectedVaccine !== null} onOpenChange={() => setSelectedVaccine(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Syringe className="w-5 h-5" /> {selectedVaccine?.name}</DialogTitle>
            <DialogDescription>{t("vaccine.age")}: {selectedVaccine?.age}</DialogDescription>
          </DialogHeader>
          {selectedVaccine && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/20">
                  <p className="text-sm text-muted-foreground">{t("vaccine.disease")}</p>
                  <p className="text-sm font-bold mt-1">{selectedVaccine.prevents}</p>
                </div>
                <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                  <p className="text-sm text-muted-foreground">{t("vaccine.doses")}</p>
                  <p className="text-sm font-bold mt-1">{selectedVaccine.doses}</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Info className="w-4 h-4 text-primary" /> Details</h4>
                <p className="text-sm text-muted-foreground">{selectedVaccine.details}</p>
              </div>
              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> {t("vaccine.whyImportant")}</h4>
                <p className="text-sm text-emerald-700/80 dark:text-emerald-400/70">{selectedVaccine.importance}</p>
              </div>
              <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Clock className="w-4 h-4 text-amber-500" /> Side Effects</h4>
                <p className="text-sm text-amber-700/80 dark:text-amber-400/70">{selectedVaccine.sideEffects}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default VaccinationSchedule;
