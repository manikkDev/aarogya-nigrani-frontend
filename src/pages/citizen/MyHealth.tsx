import LanguageDropdown from "@/components/citizen/LanguageDropdown";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Baby,
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  Plus,
  Trash2,
  User,
  Users,
  Weight,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

interface FamilyMember {
  id: string;
  name: string;
  age: number;
  gender: string;
  relation: string;
  bloodGroup: string;
  conditions: string[];
  vaccinations: string[];
  lastCheckup: string;
}

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const RELATIONS = ["self", "spouse", "child", "parent", "sibling", "other"];
const CONDITIONS = ["Diabetes", "Hypertension", "Asthma", "Heart Disease", "Thyroid", "Anemia", "None"];

const STORAGE_KEY = "aarogya-family-health";

const MyHealth = () => {
  const { t } = useLanguage();
  const [members, setMembers] = useState<FamilyMember[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [showAdd, setShowAdd] = useState(false);
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [form, setForm] = useState({ name: "", age: "", gender: "male", relation: "self", bloodGroup: "O+", conditions: [] as string[], lastCheckup: "" });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
  }, [members]);

  const addMember = () => {
    if (!form.name.trim() || !form.age) return;
    const newMember: FamilyMember = {
      id: Date.now().toString(),
      name: form.name,
      age: Number(form.age),
      gender: form.gender,
      relation: form.relation,
      bloodGroup: form.bloodGroup,
      conditions: form.conditions,
      vaccinations: [],
      lastCheckup: form.lastCheckup || "Not recorded",
    };
    setMembers(prev => [...prev, newMember]);
    setForm({ name: "", age: "", gender: "male", relation: "self", bloodGroup: "O+", conditions: [], lastCheckup: "" });
    setShowAdd(false);
  };

  const removeMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
    setSelectedMember(null);
  };

  const getRelationIcon = (relation: string) => {
    switch (relation) {
      case "child": return <Baby className="w-5 h-5" />;
      case "spouse": return <Heart className="w-5 h-5" />;
      case "parent": return <Users className="w-5 h-5" />;
      default: return <User className="w-5 h-5" />;
    }
  };

  const getHealthScore = (member: FamilyMember) => {
    let score = 100;
    if (member.conditions.length > 0 && !member.conditions.includes("None")) score -= member.conditions.length * 15;
    if (member.lastCheckup === "Not recorded") score -= 10;
    if (member.age > 60) score -= 10;
    return Math.max(30, Math.min(100, score));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Link to="/citizen" className="p-2 rounded-lg hover:bg-muted transition"><ArrowLeft className="w-5 h-5" /></Link>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-lg">
            <Users className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">{t("myHealth.title")}</h1>
            <p className="text-muted-foreground text-sm">{t("myHealth.subtitle")}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <LanguageDropdown />
          <Button onClick={() => setShowAdd(true)} className="rounded-xl gradient-primary text-white gap-2">
            <Plus className="w-4 h-4" /> {t("myHealth.addMember")}
          </Button>
        </div>
      </motion.div>

      {/* Summary Cards */}
      {members.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl p-4 bg-blue-50 dark:bg-blue-500/8 border-2 border-blue-200 dark:border-blue-500/25 text-center">
            <p className="text-3xl font-black text-blue-600 dark:text-blue-400">{members.length}</p>
            <p className="text-xs font-semibold text-blue-600/70 dark:text-blue-400/70 mt-1">{t("myHealth.familyMembers")}</p>
          </div>
          <div className="rounded-xl p-4 bg-green-50 dark:bg-green-500/8 border-2 border-green-200 dark:border-green-500/25 text-center">
            <p className="text-3xl font-black text-green-600 dark:text-green-400">
              {members.filter(m => m.conditions.includes("None") || m.conditions.length === 0).length}
            </p>
            <p className="text-xs font-semibold text-green-600/70 dark:text-green-400/70 mt-1">{t("myHealth.healthy")}</p>
          </div>
          <div className="rounded-xl p-4 bg-amber-50 dark:bg-amber-500/8 border-2 border-amber-200 dark:border-amber-500/25 text-center">
            <p className="text-3xl font-black text-amber-600 dark:text-amber-400">
              {members.filter(m => m.conditions.length > 0 && !m.conditions.includes("None")).length}
            </p>
            <p className="text-xs font-semibold text-amber-600/70 dark:text-amber-400/70 mt-1">{t("myHealth.conditions")}</p>
          </div>
          <div className="rounded-xl p-4 bg-rose-50 dark:bg-rose-500/8 border-2 border-rose-200 dark:border-rose-500/25 text-center">
            <p className="text-3xl font-black text-rose-600 dark:text-rose-400">
              {members.filter(m => m.age < 5).length}
            </p>
            <p className="text-xs font-semibold text-rose-600/70 dark:text-rose-400/70 mt-1">{t("myHealth.children")}</p>
          </div>
        </motion.div>
      )}

      {/* Family Members Grid */}
      {members.length === 0 ? (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-12 text-center">
          <Users className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="font-bold text-lg text-muted-foreground">{t("myHealth.empty")}</h3>
          <p className="text-sm text-muted-foreground/70 mt-1 mb-4">{t("myHealth.emptyDesc")}</p>
          <Button onClick={() => setShowAdd(true)} className="rounded-xl gradient-primary text-white gap-2">
            <Plus className="w-4 h-4" /> {t("myHealth.addMember")}
          </Button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {members.map((member, i) => {
            const score = getHealthScore(member);
            return (
              <motion.div key={member.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.04 }}
                className="glass-card rounded-2xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedMember(member)}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      member.gender === "female" ? "bg-pink-500/15 text-pink-600 dark:text-pink-400" : "bg-blue-500/15 text-blue-600 dark:text-blue-400"
                    }`}>
                      {getRelationIcon(member.relation)}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{member.name}</h3>
                      <p className="text-xs text-muted-foreground">{member.age} yrs | {member.relation} | {member.bloodGroup}</p>
                    </div>
                  </div>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-black ${
                    score >= 80 ? "bg-green-500/15 text-green-600 dark:text-green-400" :
                    score >= 60 ? "bg-amber-500/15 text-amber-600 dark:text-amber-400" :
                    "bg-red-500/15 text-red-600 dark:text-red-400"
                  }`}>
                    {score}
                  </div>
                </div>

                {member.conditions.length > 0 && !member.conditions.includes("None") && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {member.conditions.map(c => (
                      <span key={c} className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 font-semibold border border-amber-500/20">{c}</span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/30">
                  <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {t("myHealth.lastCheckup")}: {member.lastCheckup}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Health Tips Based on Family */}
      {members.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="rounded-2xl p-5 bg-emerald-50 dark:bg-emerald-500/5 border-2 border-emerald-200 dark:border-emerald-500/25">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-bold text-sm text-emerald-700 dark:text-emerald-400">{t("myHealth.tips")}</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {members.some(m => m.age < 5) && (
              <div className="flex items-start gap-2 text-xs text-emerald-700/80 dark:text-emerald-400/70">
                <Baby className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{t("myHealth.tipChild")}</span>
              </div>
            )}
            {members.some(m => m.conditions.includes("Diabetes")) && (
              <div className="flex items-start gap-2 text-xs text-emerald-700/80 dark:text-emerald-400/70">
                <Weight className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{t("myHealth.tipDiabetes")}</span>
              </div>
            )}
            {members.some(m => m.conditions.includes("Hypertension")) && (
              <div className="flex items-start gap-2 text-xs text-emerald-700/80 dark:text-emerald-400/70">
                <Heart className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{t("myHealth.tipBP")}</span>
              </div>
            )}
            {members.some(m => m.age > 60) && (
              <div className="flex items-start gap-2 text-xs text-emerald-700/80 dark:text-emerald-400/70">
                <Clock className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{t("myHealth.tipElderly")}</span>
              </div>
            )}
            <div className="flex items-start gap-2 text-xs text-emerald-700/80 dark:text-emerald-400/70">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{t("myHealth.tipGeneral")}</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Add Member Dialog */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Plus className="w-5 h-5" /> {t("myHealth.addMember")}</DialogTitle>
            <DialogDescription>{t("myHealth.addDesc")}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium mb-2 block">{t("myHealth.name")} *</label>
              <input type="text" className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} placeholder={t("myHealth.namePlaceholder")} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">{t("myHealth.age")} *</label>
                <input type="number" min="0" max="120" className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  value={form.age} onChange={e => setForm(p => ({...p, age: e.target.value}))} />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">{t("myHealth.gender")}</label>
                <select className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm"
                  value={form.gender} onChange={e => setForm(p => ({...p, gender: e.target.value}))}>
                  <option value="male">{t("scheme.male")}</option>
                  <option value="female">{t("scheme.female")}</option>
                  <option value="other">{t("scheme.other")}</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">{t("myHealth.relation")}</label>
                <select className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm"
                  value={form.relation} onChange={e => setForm(p => ({...p, relation: e.target.value}))}>
                  {RELATIONS.map(r => <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">{t("myHealth.bloodGroup")}</label>
                <select className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm"
                  value={form.bloodGroup} onChange={e => setForm(p => ({...p, bloodGroup: e.target.value}))}>
                  {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">{t("myHealth.conditions")}</label>
              <div className="flex flex-wrap gap-2">
                {CONDITIONS.map(c => (
                  <button key={c} type="button"
                    onClick={() => {
                      if (c === "None") { setForm(p => ({...p, conditions: ["None"]})); return; }
                      setForm(p => ({...p, conditions: p.conditions.includes(c) ? p.conditions.filter(x => x !== c) : [...p.conditions.filter(x => x !== "None"), c]}));
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                      form.conditions.includes(c) ? "bg-primary/15 text-primary border-primary/30" : "bg-muted text-muted-foreground border-border"
                    }`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">{t("myHealth.lastCheckup")}</label>
              <input type="date" className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                value={form.lastCheckup} onChange={e => setForm(p => ({...p, lastCheckup: e.target.value}))} />
            </div>
            <Button onClick={addMember} disabled={!form.name.trim() || !form.age}
              className="w-full h-12 rounded-xl gradient-primary text-white text-base font-semibold">
              <Plus className="w-5 h-5 mr-2" /> {t("myHealth.addMember")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Member Detail Dialog */}
      <Dialog open={selectedMember !== null} onOpenChange={() => setSelectedMember(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><User className="w-5 h-5" /> {selectedMember?.name}</DialogTitle>
            <DialogDescription>{selectedMember?.relation} | {selectedMember?.age} yrs | {selectedMember?.bloodGroup}</DialogDescription>
          </DialogHeader>
          {selectedMember && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-center">
                  <p className="text-sm text-muted-foreground">{t("myHealth.age")}</p>
                  <p className="text-2xl font-bold">{selectedMember.age}</p>
                </div>
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-center">
                  <p className="text-sm text-muted-foreground">{t("myHealth.bloodGroup")}</p>
                  <p className="text-2xl font-bold">{selectedMember.bloodGroup}</p>
                </div>
                <div className="p-4 rounded-xl text-center" style={{
                  background: getHealthScore(selectedMember) >= 80 ? 'rgba(34,197,94,0.05)' : getHealthScore(selectedMember) >= 60 ? 'rgba(234,179,8,0.05)' : 'rgba(239,68,68,0.05)',
                  border: `1px solid ${getHealthScore(selectedMember) >= 80 ? 'rgba(34,197,94,0.2)' : getHealthScore(selectedMember) >= 60 ? 'rgba(234,179,8,0.2)' : 'rgba(239,68,68,0.2)'}`,
                }}>
                  <p className="text-sm text-muted-foreground">{t("myHealth.healthScore")}</p>
                  <p className={`text-2xl font-bold ${
                    getHealthScore(selectedMember) >= 80 ? 'text-green-600' : getHealthScore(selectedMember) >= 60 ? 'text-amber-600' : 'text-red-600'
                  }`}>{getHealthScore(selectedMember)}</p>
                </div>
              </div>

              {selectedMember.conditions.length > 0 && !selectedMember.conditions.includes("None") && (
                <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                  <h4 className="font-semibold text-sm mb-2">{t("myHealth.conditions")}</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.conditions.map(c => (
                      <span key={c} className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-medium">{c}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">{t("myHealth.lastCheckup")}</h4>
                <p className="text-sm">{selectedMember.lastCheckup}</p>
              </div>

              <Button variant="destructive" onClick={() => removeMember(selectedMember.id)}
                className="w-full rounded-xl gap-2">
                <Trash2 className="w-4 h-4" /> {t("myHealth.removeMember")}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MyHealth;
