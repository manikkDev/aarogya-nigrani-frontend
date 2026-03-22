import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { SUB_DISTRICTS } from "@/data/realData";
import { useAuth } from "@/hooks/useAuth";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  Award,
  Baby,
  Bed,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  Droplets,
  Edit3,
  FileText,
  GraduationCap,
  Heart,
  Hospital,
  Mail,
  MapPin,
  Phone,
  Plus,
  Save,
  Shield,
  Stethoscope,
  Syringe,
  Trash2,
  User,
  UserCircle,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

/* ═══════════════════════════════════════════
   Storage helpers
   ═══════════════════════════════════════════ */

const PROFILE_STORAGE_KEY = "samved-profile-data";

const loadProfile = (uid: string) => {
  try {
    const raw = localStorage.getItem(`${PROFILE_STORAGE_KEY}-${uid}`);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
};

const saveProfile = (uid: string, data: any) => {
  localStorage.setItem(`${PROFILE_STORAGE_KEY}-${uid}`, JSON.stringify(data));
};

/* ═══════════════════════════════════════════
   Types
   ═══════════════════════════════════════════ */

interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  age: string;
  gender: string;
  bloodGroup: string;
  chronicConditions: string;
}

interface VaccinationRecord {
  id: string;
  vaccineName: string;
  dateAdministered: string;
  facility: string;
  doseNumber: string;
}

interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
}

interface CitizenProfile {
  // Personal
  fullName: string;
  dateOfBirth: string;
  age: string;
  gender: string;
  phone: string;
  alternatePhone: string;
  address: string;
  ward: string;
  subDistrict: string;
  aadhaarLast4: string;
  // Health
  bloodGroup: string;
  height: string;
  weight: string;
  chronicConditions: string[];
  allergies: string;
  disabilities: string;
  // Family
  familyMembers: FamilyMember[];
  // Vaccinations
  vaccinations: VaccinationRecord[];
  // Maternal
  isPregnant: boolean;
  expectedDeliveryDate: string;
  ancVisits: string;
  highRiskPregnancy: boolean;
  maternalNotes: string;
  // Schemes
  enrolledSchemes: string[];
  healthInsurance: string;
  insuranceId: string;
  // Emergency
  emergencyContacts: EmergencyContact[];
}

interface AdminProfile {
  fullName: string;
  employeeId: string;
  designation: string;
  department: string;
  phone: string;
  officePhone: string;
  email: string;
  officeAddress: string;
  qualification: string;
  specialization: string;
  yearsOfExperience: string;
  assignedSubDistricts: string[];
  responsibilities: string;
  bio: string;
}

interface StaffProfile {
  fullName: string;
  employeeId: string;
  designation: string;
  qualification: string;
  phone: string;
  email: string;
  assignedSubDistrict: string;
  assignedFacility: string;
  wardCoverage: string;
  specialization: string;
  shiftTimings: string;
  beneficiaryCount: string;
  certifications: string;
  trainingCompleted: string;
  joiningDate: string;
  bio: string;
}

/* ═══════════════════════════════════════════
   Default values
   ═══════════════════════════════════════════ */

const defaultCitizen: CitizenProfile = {
  fullName: "", dateOfBirth: "", age: "", gender: "", phone: "", alternatePhone: "",
  address: "", ward: "", subDistrict: "", aadhaarLast4: "",
  bloodGroup: "", height: "", weight: "", chronicConditions: [], allergies: "", disabilities: "",
  familyMembers: [], vaccinations: [],
  isPregnant: false, expectedDeliveryDate: "", ancVisits: "", highRiskPregnancy: false, maternalNotes: "",
  enrolledSchemes: [], healthInsurance: "", insuranceId: "",
  emergencyContacts: [],
};

const defaultAdmin: AdminProfile = {
  fullName: "", employeeId: "", designation: "", department: "", phone: "", officePhone: "",
  email: "", officeAddress: "", qualification: "", specialization: "", yearsOfExperience: "",
  assignedSubDistricts: [], responsibilities: "", bio: "",
};

const defaultStaff: StaffProfile = {
  fullName: "", employeeId: "", designation: "", qualification: "", phone: "", email: "",
  assignedSubDistrict: "", assignedFacility: "", wardCoverage: "", specialization: "",
  shiftTimings: "", beneficiaryCount: "", certifications: "", trainingCompleted: "", joiningDate: "", bio: "",
};

/* ═══════════════════════════════════════════
   Constants
   ═══════════════════════════════════════════ */

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const GENDERS = ["Male", "Female", "Other"];
const CHRONIC_CONDITIONS = [
  "Diabetes", "Hypertension", "Asthma", "Heart Disease", "Tuberculosis",
  "Thyroid", "Anemia", "Arthritis", "Kidney Disease", "Cancer",
];
const GOV_SCHEMES = [
  "JSY (Janani Suraksha Yojana)", "PMMVY (Pradhan Mantri Matru Vandana Yojana)",
  "RBSK (Rashtriya Bal Swasthya Karyakram)", "JSSK (Janani Shishu Suraksha Karyakram)",
  "NHM (National Health Mission)", "PMJAY (Ayushman Bharat)",
  "RSBY (Rashtriya Swasthya Bima Yojana)", "ICDS (Integrated Child Development Services)",
  "NRHM (National Rural Health Mission)",
];
const RELATIONS = ["Spouse", "Son", "Daughter", "Father", "Mother", "Brother", "Sister", "Grandparent", "Other"];

const genId = () => Math.random().toString(36).slice(2, 10);

/* ═══════════════════════════════════════════
   Tab config per role
   ═══════════════════════════════════════════ */

const CITIZEN_TABS = [
  { key: "personal", label: "Personal Info", icon: User },
  { key: "health", label: "Health Info", icon: Heart },
  { key: "family", label: "Family Members", icon: Users },
  { key: "vaccinations", label: "Vaccinations", icon: Syringe },
  { key: "maternal", label: "Maternal Health", icon: Baby },
  { key: "schemes", label: "Schemes & Insurance", icon: FileText },
  { key: "emergency", label: "Emergency Contacts", icon: Phone },
];

const ADMIN_TABS = [
  { key: "personal", label: "Personal Info", icon: User },
  { key: "contact", label: "Contact & Office", icon: Mail },
  { key: "professional", label: "Professional", icon: GraduationCap },
  { key: "scope", label: "Administrative Scope", icon: MapPin },
];

const STAFF_TABS = [
  { key: "personal", label: "Personal Info", icon: User },
  { key: "assignment", label: "Assignment", icon: MapPin },
  { key: "work", label: "Work Details", icon: Briefcase },
  { key: "training", label: "Training & Certs", icon: Award },
];

/* ═══════════════════════════════════════════
   Reusable field component
   ═══════════════════════════════════════════ */

const Field = ({ label, icon: Icon, children, className = "" }: { label: string; icon?: React.ElementType; children: React.ReactNode; className?: string }) => (
  <div className={`space-y-1.5 ${className}`}>
    <Label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
      {Icon && <Icon className="w-3.5 h-3.5" />} {label}
    </Label>
    {children}
  </div>
);

/* ═══════════════════════════════════════════
   Main Component
   ═══════════════════════════════════════════ */

const ProfilePage = () => {
  const { user, profile: authProfile } = useAuth();
  const role = authProfile?.role || "citizen";
  const uid = user?.uid || "anonymous";

  const [activeTab, setActiveTab] = useState("personal");
  const [citizenData, setCitizenData] = useState<CitizenProfile>(defaultCitizen);
  const [adminData, setAdminData] = useState<AdminProfile>(defaultAdmin);
  const [staffData, setStaffData] = useState<StaffProfile>(defaultStaff);
  const [dirty, setDirty] = useState(false);
  const [showFamilyDialog, setShowFamilyDialog] = useState(false);
  const [showVaccDialog, setShowVaccDialog] = useState(false);
  const [showEmergencyDialog, setShowEmergencyDialog] = useState(false);
  const [editingFamily, setEditingFamily] = useState<FamilyMember | null>(null);
  const [editingVacc, setEditingVacc] = useState<VaccinationRecord | null>(null);
  const [editingEmergency, setEditingEmergency] = useState<EmergencyContact | null>(null);
  const [completionPct, setCompletionPct] = useState(0);

  // Load saved data
  useEffect(() => {
    const saved = loadProfile(uid);
    if (saved) {
      if (role === "citizen") setCitizenData({ ...defaultCitizen, ...saved });
      else if (role === "admin") setAdminData({ ...defaultAdmin, ...saved });
      else setStaffData({ ...defaultStaff, ...saved });
    }
  }, [uid, role]);

  // Compute completion percentage
  useEffect(() => {
    const computeCompletion = () => {
      if (role === "citizen") {
        const fields = [citizenData.fullName, citizenData.dateOfBirth, citizenData.gender, citizenData.phone, citizenData.address, citizenData.subDistrict, citizenData.bloodGroup, citizenData.height, citizenData.weight];
        const filled = fields.filter(f => f && f.trim() !== "").length;
        const hasFamily = citizenData.familyMembers.length > 0 ? 1 : 0;
        const hasEmergency = citizenData.emergencyContacts.length > 0 ? 1 : 0;
        return Math.round(((filled + hasFamily + hasEmergency) / (fields.length + 2)) * 100);
      } else if (role === "admin") {
        const fields = [adminData.fullName, adminData.employeeId, adminData.designation, adminData.department, adminData.phone, adminData.email, adminData.qualification];
        const filled = fields.filter(f => f && f.trim() !== "").length;
        return Math.round((filled / fields.length) * 100);
      } else {
        const fields = [staffData.fullName, staffData.employeeId, staffData.designation, staffData.phone, staffData.assignedSubDistrict, staffData.assignedFacility, staffData.qualification];
        const filled = fields.filter(f => f && f.trim() !== "").length;
        return Math.round((filled / fields.length) * 100);
      }
    };
    setCompletionPct(computeCompletion());
  }, [role, citizenData, adminData, staffData]);

  // Save handler
  const handleSave = useCallback(() => {
    const data = role === "citizen" ? citizenData : role === "admin" ? adminData : staffData;
    saveProfile(uid, data);
    setDirty(false);
    toast.success("Profile saved successfully!");
  }, [role, uid, citizenData, adminData, staffData]);

  // Citizen updater
  const updateCitizen = <K extends keyof CitizenProfile>(key: K, value: CitizenProfile[K]) => {
    setCitizenData(prev => ({ ...prev, [key]: value }));
    setDirty(true);
  };

  // Admin updater
  const updateAdmin = <K extends keyof AdminProfile>(key: K, value: AdminProfile[K]) => {
    setAdminData(prev => ({ ...prev, [key]: value }));
    setDirty(true);
  };

  // Staff updater
  const updateStaff = <K extends keyof StaffProfile>(key: K, value: StaffProfile[K]) => {
    setStaffData(prev => ({ ...prev, [key]: value }));
    setDirty(true);
  };

  // Family member CRUD
  const saveFamilyMember = (member: FamilyMember) => {
    if (editingFamily) {
      updateCitizen("familyMembers", citizenData.familyMembers.map(m => m.id === member.id ? member : m));
    } else {
      updateCitizen("familyMembers", [...citizenData.familyMembers, { ...member, id: genId() }]);
    }
    setShowFamilyDialog(false);
    setEditingFamily(null);
  };

  const deleteFamilyMember = (id: string) => {
    updateCitizen("familyMembers", citizenData.familyMembers.filter(m => m.id !== id));
  };

  // Vaccination CRUD
  const saveVaccination = (vacc: VaccinationRecord) => {
    if (editingVacc) {
      updateCitizen("vaccinations", citizenData.vaccinations.map(v => v.id === vacc.id ? vacc : v));
    } else {
      updateCitizen("vaccinations", [...citizenData.vaccinations, { ...vacc, id: genId() }]);
    }
    setShowVaccDialog(false);
    setEditingVacc(null);
  };

  const deleteVaccination = (id: string) => {
    updateCitizen("vaccinations", citizenData.vaccinations.filter(v => v.id !== id));
  };

  // Emergency contact CRUD
  const saveEmergencyContact = (contact: EmergencyContact) => {
    if (editingEmergency) {
      updateCitizen("emergencyContacts", citizenData.emergencyContacts.map(c => c.id === contact.id ? contact : c));
    } else {
      updateCitizen("emergencyContacts", [...citizenData.emergencyContacts, { ...contact, id: genId() }]);
    }
    setShowEmergencyDialog(false);
    setEditingEmergency(null);
  };

  const deleteEmergencyContact = (id: string) => {
    updateCitizen("emergencyContacts", citizenData.emergencyContacts.filter(c => c.id !== id));
  };

  const tabs = role === "citizen" ? CITIZEN_TABS : role === "admin" ? ADMIN_TABS : STAFF_TABS;

  /* ═══ Render ═══ */
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
      {/* ── Header ── */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
            <UserCircle className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">
              My Profile
              <Badge variant="outline" className="ml-3 text-xs align-middle">
                {role === "citizen" ? "Citizen" : role === "admin" ? "SMC Admin" : "Hospital Staff"}
              </Badge>
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              {role === "citizen"
                ? "Manage your personal health information, family members, and medical records"
                : role === "admin"
                ? "Manage your administrative profile and organizational details"
                : "Manage your professional profile, assignments, and certifications"}
            </p>
          </div>
        </div>

        <button onClick={handleSave} disabled={!dirty}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
            dirty
              ? "bg-primary text-primary-foreground shadow-md hover:opacity-90"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          }`}>
          <Save className="w-4 h-4" /> Save Profile
        </button>
      </motion.div>

      {/* ── Completion bar ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="rounded-xl p-4 bg-muted/30 border border-border/50">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold">Profile Completion</span>
          <span className={`text-sm font-black ${completionPct >= 80 ? "text-emerald-600" : completionPct >= 50 ? "text-amber-600" : "text-red-600"}`}>
            {completionPct}%
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-muted overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${completionPct}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`h-full rounded-full ${completionPct >= 80 ? "bg-emerald-500" : completionPct >= 50 ? "bg-amber-500" : "bg-red-500"}`}
          />
        </div>
        {completionPct < 80 && (
          <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" /> Complete your profile to enable personalized health recommendations and scheme eligibility
          </p>
        )}
      </motion.div>

      {/* ── Sidebar + Content Layout ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="grid lg:grid-cols-[240px_1fr] gap-5">
        
        {/* Vertical Sidebar Navigation */}
        <div className="space-y-1">
          {tabs.map(tab => {
            const isActive = activeTab === tab.key;
            return (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all text-left ${
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "bg-muted/30 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}>
                <tab.icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{tab.label}</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-foreground" />}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div key={activeTab}
            initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-border/50 bg-background/50 p-5 sm:p-6">

          {/* ═══════════════════════════════════════
             CITIZEN TABS
             ═══════════════════════════════════════ */}

          {role === "citizen" && activeTab === "personal" && (
            <div className="space-y-5">
              <SectionHeader icon={User} title="Personal Information" desc="Your basic identity and contact details" />
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full Name" icon={User}>
                  <Input value={citizenData.fullName} onChange={e => updateCitizen("fullName", e.target.value)} placeholder="Enter your full name" />
                </Field>
                <Field label="Date of Birth" icon={Calendar}>
                  <Input type="date" value={citizenData.dateOfBirth} onChange={e => updateCitizen("dateOfBirth", e.target.value)} />
                </Field>
                <Field label="Age">
                  <Input value={citizenData.age} onChange={e => updateCitizen("age", e.target.value)} placeholder="e.g. 32" type="number" />
                </Field>
                <Field label="Gender">
                  <Select value={citizenData.gender} onValueChange={v => updateCitizen("gender", v)}>
                    <SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger>
                    <SelectContent>{GENDERS.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
                  </Select>
                </Field>
                <Field label="Phone Number" icon={Phone}>
                  <Input value={citizenData.phone} onChange={e => updateCitizen("phone", e.target.value)} placeholder="+91 XXXXX XXXXX" />
                </Field>
                <Field label="Alternate Phone" icon={Phone}>
                  <Input value={citizenData.alternatePhone} onChange={e => updateCitizen("alternatePhone", e.target.value)} placeholder="Optional" />
                </Field>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Address" icon={MapPin} className="sm:col-span-2">
                  <Textarea value={citizenData.address} onChange={e => updateCitizen("address", e.target.value)} placeholder="House no, street, area, city" rows={2} />
                </Field>
                <Field label="Ward / Area">
                  <Input value={citizenData.ward} onChange={e => updateCitizen("ward", e.target.value)} placeholder="e.g. Ward 17" />
                </Field>
                <Field label="Sub-District" icon={MapPin}>
                  <Select value={citizenData.subDistrict} onValueChange={v => updateCitizen("subDistrict", v)}>
                    <SelectTrigger><SelectValue placeholder="Select sub-district" /></SelectTrigger>
                    <SelectContent>
                      {SUB_DISTRICTS.map(sd => <SelectItem key={sd.id} value={sd.name}>{sd.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Aadhaar (Last 4 digits)" icon={Shield}>
                  <Input value={citizenData.aadhaarLast4} onChange={e => updateCitizen("aadhaarLast4", e.target.value.slice(0, 4))} placeholder="XXXX" maxLength={4} />
                </Field>
              </div>
            </div>
          )}

          {role === "citizen" && activeTab === "health" && (
            <div className="space-y-5">
              <SectionHeader icon={Heart} title="Health Information" desc="Your vital health data for better medical care" />
              <div className="grid sm:grid-cols-3 gap-4">
                <Field label="Blood Group" icon={Droplets}>
                  <Select value={citizenData.bloodGroup} onValueChange={v => updateCitizen("bloodGroup", v)}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>{BLOOD_GROUPS.map(bg => <SelectItem key={bg} value={bg}>{bg}</SelectItem>)}</SelectContent>
                  </Select>
                </Field>
                <Field label="Height (cm)">
                  <Input type="number" value={citizenData.height} onChange={e => updateCitizen("height", e.target.value)} placeholder="e.g. 165" />
                </Field>
                <Field label="Weight (kg)">
                  <Input type="number" value={citizenData.weight} onChange={e => updateCitizen("weight", e.target.value)} placeholder="e.g. 62" />
                </Field>
              </div>
              {citizenData.height && citizenData.weight && (
                <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-sm">
                  <span className="font-semibold text-primary">BMI: </span>
                  <span className="font-black text-foreground">
                    {(parseFloat(citizenData.weight) / ((parseFloat(citizenData.height) / 100) ** 2)).toFixed(1)}
                  </span>
                  <span className="text-muted-foreground ml-2">
                    ({(() => {
                      const bmi = parseFloat(citizenData.weight) / ((parseFloat(citizenData.height) / 100) ** 2);
                      return bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese";
                    })()})
                  </span>
                </div>
              )}
              <div className="space-y-3">
                <Label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <Activity className="w-3.5 h-3.5" /> Chronic Conditions
                </Label>
                <div className="flex flex-wrap gap-2">
                  {CHRONIC_CONDITIONS.map(condition => {
                    const selected = citizenData.chronicConditions.includes(condition);
                    return (
                      <button key={condition} onClick={() => {
                        updateCitizen("chronicConditions", selected
                          ? citizenData.chronicConditions.filter(c => c !== condition)
                          : [...citizenData.chronicConditions, condition]);
                      }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          selected
                            ? "bg-red-100 text-red-700 border-red-300 dark:bg-red-500/15 dark:text-red-400 dark:border-red-500/30"
                            : "bg-muted/50 text-muted-foreground border-border hover:bg-muted"
                        }`}>
                        {selected && <CheckCircle2 className="w-3 h-3 inline mr-1" />}
                        {condition}
                      </button>
                    );
                  })}
                </div>
              </div>
              <Field label="Allergies" icon={AlertTriangle}>
                <Textarea value={citizenData.allergies} onChange={e => updateCitizen("allergies", e.target.value)} placeholder="List any known allergies (food, medicine, environmental...)" rows={2} />
              </Field>
              <Field label="Disabilities">
                <Input value={citizenData.disabilities} onChange={e => updateCitizen("disabilities", e.target.value)} placeholder="If any (e.g. visual impairment, mobility)" />
              </Field>
            </div>
          )}

          {role === "citizen" && activeTab === "family" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <SectionHeader icon={Users} title="Family Members" desc="Add family members for comprehensive health tracking" />
                <button onClick={() => { setEditingFamily(null); setShowFamilyDialog(true); }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition">
                  <UserPlus className="w-4 h-4" /> Add Member
                </button>
              </div>
              {citizenData.familyMembers.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Users className="w-12 h-12 mx-auto mb-3 text-primary/20" />
                  <p className="font-semibold">No family members added yet</p>
                  <p className="text-sm">Add family members to track their health information</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {citizenData.familyMembers.map(member => (
                    <div key={member.id} className="flex items-center gap-3 p-3.5 rounded-xl bg-muted/30 border border-border/50">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.relation} • {member.age} yrs • {member.gender} {member.bloodGroup && `• ${member.bloodGroup}`}</p>
                        {member.chronicConditions && <p className="text-xs text-red-500 mt-0.5">{member.chronicConditions}</p>}
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => { setEditingFamily(member); setShowFamilyDialog(true); }}
                          className="p-2 rounded-lg hover:bg-muted transition"><Edit3 className="w-4 h-4 text-muted-foreground" /></button>
                        <button onClick={() => deleteFamilyMember(member.id)}
                          className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition"><Trash2 className="w-4 h-4 text-red-500" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {role === "citizen" && activeTab === "vaccinations" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <SectionHeader icon={Syringe} title="Vaccination Records" desc="Track your vaccination history" />
                <button onClick={() => { setEditingVacc(null); setShowVaccDialog(true); }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition">
                  <Plus className="w-4 h-4" /> Add Record
                </button>
              </div>
              {citizenData.vaccinations.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Syringe className="w-12 h-12 mx-auto mb-3 text-primary/20" />
                  <p className="font-semibold">No vaccination records</p>
                  <p className="text-sm">Add your vaccination history for complete health records</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {citizenData.vaccinations.map(vacc => (
                    <div key={vacc.id} className="flex items-center gap-3 p-3.5 rounded-xl bg-muted/30 border border-border/50">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-500/15 flex items-center justify-center shrink-0">
                        <Syringe className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm">{vacc.vaccineName}</p>
                        <p className="text-xs text-muted-foreground">
                          {vacc.dateAdministered && new Date(vacc.dateAdministered).toLocaleDateString("en-IN")} • Dose {vacc.doseNumber} {vacc.facility && `• ${vacc.facility}`}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => { setEditingVacc(vacc); setShowVaccDialog(true); }}
                          className="p-2 rounded-lg hover:bg-muted transition"><Edit3 className="w-4 h-4 text-muted-foreground" /></button>
                        <button onClick={() => deleteVaccination(vacc.id)}
                          className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition"><Trash2 className="w-4 h-4 text-red-500" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {role === "citizen" && activeTab === "maternal" && (
            <div className="space-y-5">
              <SectionHeader icon={Baby} title="Maternal Health" desc="Pregnancy and antenatal care tracking (if applicable)" />
              <div className="flex items-center gap-3 p-4 rounded-xl bg-pink-50 dark:bg-pink-500/8 border border-pink-200 dark:border-pink-500/25">
                <Switch checked={citizenData.isPregnant} onCheckedChange={v => updateCitizen("isPregnant", v)} />
                <div>
                  <p className="font-semibold text-sm">Currently Pregnant</p>
                  <p className="text-xs text-muted-foreground">Toggle if you or a family member is currently expecting</p>
                </div>
              </div>
              {citizenData.isPregnant && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Expected Delivery Date" icon={Calendar}>
                      <Input type="date" value={citizenData.expectedDeliveryDate} onChange={e => updateCitizen("expectedDeliveryDate", e.target.value)} />
                    </Field>
                    <Field label="ANC Visits Completed">
                      <Input type="number" value={citizenData.ancVisits} onChange={e => updateCitizen("ancVisits", e.target.value)} placeholder="e.g. 3" />
                    </Field>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-500/8 border border-amber-200 dark:border-amber-500/25">
                    <Switch checked={citizenData.highRiskPregnancy} onCheckedChange={v => updateCitizen("highRiskPregnancy", v)} />
                    <div>
                      <p className="font-semibold text-sm text-amber-700 dark:text-amber-400">High-Risk Pregnancy</p>
                      <p className="text-xs text-muted-foreground">Mark if identified as high-risk by a healthcare professional</p>
                    </div>
                  </div>
                  <Field label="Additional Notes" icon={ClipboardList}>
                    <Textarea value={citizenData.maternalNotes} onChange={e => updateCitizen("maternalNotes", e.target.value)} placeholder="Any complications, medication, special requirements..." rows={3} />
                  </Field>
                </motion.div>
              )}
            </div>
          )}

          {role === "citizen" && activeTab === "schemes" && (
            <div className="space-y-5">
              <SectionHeader icon={FileText} title="Government Schemes & Insurance" desc="Track your enrolled health schemes and insurance details" />
              <div className="space-y-3">
                <Label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <Shield className="w-3.5 h-3.5" /> Enrolled Government Schemes
                </Label>
                <div className="flex flex-wrap gap-2">
                  {GOV_SCHEMES.map(scheme => {
                    const selected = citizenData.enrolledSchemes.includes(scheme);
                    return (
                      <button key={scheme} onClick={() => {
                        updateCitizen("enrolledSchemes", selected
                          ? citizenData.enrolledSchemes.filter(s => s !== scheme)
                          : [...citizenData.enrolledSchemes, scheme]);
                      }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          selected
                            ? "bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/30"
                            : "bg-muted/50 text-muted-foreground border-border hover:bg-muted"
                        }`}>
                        {selected && <CheckCircle2 className="w-3 h-3 inline mr-1" />}
                        {scheme}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Health Insurance Provider" icon={Shield}>
                  <Input value={citizenData.healthInsurance} onChange={e => updateCitizen("healthInsurance", e.target.value)} placeholder="e.g. Ayushman Bharat, Star Health" />
                </Field>
                <Field label="Insurance / Policy ID">
                  <Input value={citizenData.insuranceId} onChange={e => updateCitizen("insuranceId", e.target.value)} placeholder="Policy number" />
                </Field>
              </div>
            </div>
          )}

          {role === "citizen" && activeTab === "emergency" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <SectionHeader icon={Phone} title="Emergency Contacts" desc="People to contact in case of medical emergency" />
                <button onClick={() => { setEditingEmergency(null); setShowEmergencyDialog(true); }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700 transition">
                  <Plus className="w-4 h-4" /> Add Contact
                </button>
              </div>
              {citizenData.emergencyContacts.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Phone className="w-12 h-12 mx-auto mb-3 text-red-300" />
                  <p className="font-semibold">No emergency contacts</p>
                  <p className="text-sm">Add at least one emergency contact for your safety</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {citizenData.emergencyContacts.map(contact => (
                    <div key={contact.id} className="flex items-center gap-3 p-3.5 rounded-xl bg-red-50 dark:bg-red-500/5 border border-red-200 dark:border-red-500/20">
                      <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-500/15 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-red-600 dark:text-red-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm">{contact.name}</p>
                        <p className="text-xs text-muted-foreground">{contact.relation} • <a href={`tel:${contact.phone}`} className="text-primary hover:underline">{contact.phone}</a></p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => { setEditingEmergency(contact); setShowEmergencyDialog(true); }}
                          className="p-2 rounded-lg hover:bg-muted transition"><Edit3 className="w-4 h-4 text-muted-foreground" /></button>
                        <button onClick={() => deleteEmergencyContact(contact.id)}
                          className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition"><Trash2 className="w-4 h-4 text-red-500" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ═══════════════════════════════════════
             ADMIN TABS
             ═══════════════════════════════════════ */}

          {role === "admin" && activeTab === "personal" && (
            <div className="space-y-5">
              <SectionHeader icon={User} title="Personal Information" desc="Your identity and basic details" />
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full Name" icon={User}>
                  <Input value={adminData.fullName} onChange={e => updateAdmin("fullName", e.target.value)} placeholder="Enter your full name" />
                </Field>
                <Field label="Employee ID" icon={Shield}>
                  <Input value={adminData.employeeId} onChange={e => updateAdmin("employeeId", e.target.value)} placeholder="e.g. SMC-ADM-001" />
                </Field>
                <Field label="Designation" icon={Briefcase}>
                  <Input value={adminData.designation} onChange={e => updateAdmin("designation", e.target.value)} placeholder="e.g. District Health Officer" />
                </Field>
                <Field label="Department" icon={Building2}>
                  <Select value={adminData.department} onValueChange={v => updateAdmin("department", v)}>
                    <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                    <SelectContent>
                      {["Health Department", "Municipal Corporation", "Public Health Engineering", "ICDS", "NHM Cell", "Epidemiology Unit", "Data & Analytics"].map(d => (
                        <SelectItem key={d} value={d}>{d}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <Field label="Short Bio">
                <Textarea value={adminData.bio} onChange={e => updateAdmin("bio", e.target.value)} placeholder="Brief professional summary..." rows={3} />
              </Field>
            </div>
          )}

          {role === "admin" && activeTab === "contact" && (
            <div className="space-y-5">
              <SectionHeader icon={Mail} title="Contact & Office Details" desc="Official contact information" />
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Personal Phone" icon={Phone}>
                  <Input value={adminData.phone} onChange={e => updateAdmin("phone", e.target.value)} placeholder="+91 XXXXX XXXXX" />
                </Field>
                <Field label="Office Phone" icon={Phone}>
                  <Input value={adminData.officePhone} onChange={e => updateAdmin("officePhone", e.target.value)} placeholder="Office landline" />
                </Field>
                <Field label="Email" icon={Mail}>
                  <Input type="email" value={adminData.email} onChange={e => updateAdmin("email", e.target.value)} placeholder="official@smc.gov.in" />
                </Field>
              </div>
              <Field label="Office Address" icon={MapPin}>
                <Textarea value={adminData.officeAddress} onChange={e => updateAdmin("officeAddress", e.target.value)} placeholder="Complete office address" rows={2} />
              </Field>
            </div>
          )}

          {role === "admin" && activeTab === "professional" && (
            <div className="space-y-5">
              <SectionHeader icon={GraduationCap} title="Professional Details" desc="Qualifications and experience" />
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Highest Qualification" icon={GraduationCap}>
                  <Select value={adminData.qualification} onValueChange={v => updateAdmin("qualification", v)}>
                    <SelectTrigger><SelectValue placeholder="Select qualification" /></SelectTrigger>
                    <SelectContent>
                      {["MBBS", "MD", "MPH", "MBA (Health Admin)", "MHA", "PhD", "BDS", "BAMS", "MSW", "B.Tech", "M.Tech", "Other"].map(q => (
                        <SelectItem key={q} value={q}>{q}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Specialization" icon={Stethoscope}>
                  <Input value={adminData.specialization} onChange={e => updateAdmin("specialization", e.target.value)} placeholder="e.g. Public Health, Epidemiology" />
                </Field>
                <Field label="Years of Experience" icon={Clock}>
                  <Input type="number" value={adminData.yearsOfExperience} onChange={e => updateAdmin("yearsOfExperience", e.target.value)} placeholder="e.g. 15" />
                </Field>
              </div>
              <Field label="Key Responsibilities" icon={ClipboardList}>
                <Textarea value={adminData.responsibilities} onChange={e => updateAdmin("responsibilities", e.target.value)}
                  placeholder="Describe your primary responsibilities (e.g. Oversee disease surveillance, manage health facilities...)" rows={4} />
              </Field>
            </div>
          )}

          {role === "admin" && activeTab === "scope" && (
            <div className="space-y-5">
              <SectionHeader icon={MapPin} title="Administrative Scope" desc="Sub-districts and areas under your jurisdiction" />
              <div className="space-y-3">
                <Label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5" /> Assigned Sub-Districts
                </Label>
                <div className="flex flex-wrap gap-2">
                  {SUB_DISTRICTS.map(sd => {
                    const selected = adminData.assignedSubDistricts.includes(sd.name);
                    return (
                      <button key={sd.id} onClick={() => {
                        updateAdmin("assignedSubDistricts", selected
                          ? adminData.assignedSubDistricts.filter(s => s !== sd.name)
                          : [...adminData.assignedSubDistricts, sd.name]);
                      }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          selected
                            ? "bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-500/15 dark:text-blue-400 dark:border-blue-500/30"
                            : "bg-muted/50 text-muted-foreground border-border hover:bg-muted"
                        }`}>
                        {selected && <CheckCircle2 className="w-3 h-3 inline mr-1" />}
                        {sd.name}
                        <span className="ml-1 opacity-60">({(sd.population / 1000).toFixed(0)}K)</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              {adminData.assignedSubDistricts.length > 0 && (
                <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-500/8 border border-blue-200 dark:border-blue-500/25">
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 mb-1">Coverage Summary</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
                    <div className="text-center p-2 rounded-lg bg-background">
                      <p className="text-lg font-black">{adminData.assignedSubDistricts.length}</p>
                      <p className="text-[10px] text-muted-foreground">Sub-Districts</p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-background">
                      <p className="text-lg font-black">
                        {(SUB_DISTRICTS.filter(sd => adminData.assignedSubDistricts.includes(sd.name)).reduce((s, sd) => s + sd.population, 0) / 1000).toFixed(0)}K
                      </p>
                      <p className="text-[10px] text-muted-foreground">Population</p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-background">
                      <p className="text-lg font-black">
                        {SUB_DISTRICTS.filter(sd => adminData.assignedSubDistricts.includes(sd.name) && (sd.riskLevel === "high" || sd.riskLevel === "critical")).length}
                      </p>
                      <p className="text-[10px] text-muted-foreground">High-Risk Areas</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ═══════════════════════════════════════
             STAFF / ASHA TABS
             ═══════════════════════════════════════ */}

          {role === "staff" && activeTab === "personal" && (
            <div className="space-y-5">
              <SectionHeader icon={User} title="Personal Information" desc="Your basic identity details" />
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full Name" icon={User}>
                  <Input value={staffData.fullName} onChange={e => updateStaff("fullName", e.target.value)} placeholder="Enter your full name" />
                </Field>
                <Field label="Employee ID" icon={Shield}>
                  <Input value={staffData.employeeId} onChange={e => updateStaff("employeeId", e.target.value)} placeholder="e.g. SMC-ASHA-042" />
                </Field>
                <Field label="Designation" icon={Briefcase}>
                  <Select value={staffData.designation} onValueChange={v => updateStaff("designation", v)}>
                    <SelectTrigger><SelectValue placeholder="Select designation" /></SelectTrigger>
                    <SelectContent>
                      {["ASHA Worker", "ANM (Auxiliary Nurse Midwife)", "Staff Nurse", "Lab Technician", "Pharmacist", "Medical Officer", "Health Inspector", "Data Entry Operator", "Other"].map(d => (
                        <SelectItem key={d} value={d}>{d}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Qualification" icon={GraduationCap}>
                  <Select value={staffData.qualification} onValueChange={v => updateStaff("qualification", v)}>
                    <SelectTrigger><SelectValue placeholder="Select qualification" /></SelectTrigger>
                    <SelectContent>
                      {["10th Pass", "12th Pass", "GNM", "B.Sc Nursing", "ANM Diploma", "DMLT", "D.Pharm", "B.Pharm", "MBBS", "BAMS", "Other"].map(q => (
                        <SelectItem key={q} value={q}>{q}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Phone" icon={Phone}>
                  <Input value={staffData.phone} onChange={e => updateStaff("phone", e.target.value)} placeholder="+91 XXXXX XXXXX" />
                </Field>
                <Field label="Email" icon={Mail}>
                  <Input type="email" value={staffData.email} onChange={e => updateStaff("email", e.target.value)} placeholder="your@email.com" />
                </Field>
              </div>
              <Field label="Short Bio">
                <Textarea value={staffData.bio} onChange={e => updateStaff("bio", e.target.value)} placeholder="Brief description about your role and experience..." rows={3} />
              </Field>
            </div>
          )}

          {role === "staff" && activeTab === "assignment" && (
            <div className="space-y-5">
              <SectionHeader icon={MapPin} title="Assignment Details" desc="Your posted location and coverage area" />
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Assigned Sub-District" icon={MapPin}>
                  <Select value={staffData.assignedSubDistrict} onValueChange={v => updateStaff("assignedSubDistrict", v)}>
                    <SelectTrigger><SelectValue placeholder="Select sub-district" /></SelectTrigger>
                    <SelectContent>
                      {SUB_DISTRICTS.map(sd => <SelectItem key={sd.id} value={sd.name}>{sd.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Assigned Facility" icon={Hospital}>
                  <Input value={staffData.assignedFacility} onChange={e => updateStaff("assignedFacility", e.target.value)} placeholder="e.g. CHC Mohol, PHC Nazare" />
                </Field>
                <Field label="Ward Coverage" icon={MapPin}>
                  <Input value={staffData.wardCoverage} onChange={e => updateStaff("wardCoverage", e.target.value)} placeholder="e.g. Wards 12, 13, 15" />
                </Field>
                <Field label="Beneficiary Count" icon={Users}>
                  <Input type="number" value={staffData.beneficiaryCount} onChange={e => updateStaff("beneficiaryCount", e.target.value)} placeholder="e.g. 250" />
                </Field>
              </div>
              {staffData.assignedSubDistrict && (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/8 border border-emerald-200 dark:border-emerald-500/25">
                  <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Posted at: {staffData.assignedSubDistrict}
                    {staffData.assignedFacility && ` → ${staffData.assignedFacility}`}
                  </p>
                  {staffData.beneficiaryCount && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Managing {staffData.beneficiaryCount} beneficiaries in {staffData.wardCoverage || "assigned area"}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {role === "staff" && activeTab === "work" && (
            <div className="space-y-5">
              <SectionHeader icon={Briefcase} title="Work Details" desc="Specialization, shift, and professional info" />
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Specialization" icon={Stethoscope}>
                  <Input value={staffData.specialization} onChange={e => updateStaff("specialization", e.target.value)} placeholder="e.g. Immunization, ANC, NCD Screening" />
                </Field>
                <Field label="Shift Timings" icon={Clock}>
                  <Select value={staffData.shiftTimings} onValueChange={v => updateStaff("shiftTimings", v)}>
                    <SelectTrigger><SelectValue placeholder="Select shift" /></SelectTrigger>
                    <SelectContent>
                      {["Morning (8 AM - 2 PM)", "Afternoon (2 PM - 8 PM)", "Night (8 PM - 8 AM)", "General (9 AM - 5 PM)", "24x7 Rotating", "Field Duty"].map(s => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Joining Date" icon={Calendar}>
                  <Input type="date" value={staffData.joiningDate} onChange={e => updateStaff("joiningDate", e.target.value)} />
                </Field>
              </div>
            </div>
          )}

          {role === "staff" && activeTab === "training" && (
            <div className="space-y-5">
              <SectionHeader icon={Award} title="Training & Certifications" desc="Professional development records" />
              <Field label="Certifications" icon={Award}>
                <Textarea value={staffData.certifications} onChange={e => updateStaff("certifications", e.target.value)}
                  placeholder="List your certifications (e.g., ASHA Training Module 1-7, ANC Certification, NCD Screening...)" rows={4} />
              </Field>
              <Field label="Training Programs Completed" icon={BookOpen}>
                <Textarea value={staffData.trainingCompleted} onChange={e => updateStaff("trainingCompleted", e.target.value)}
                  placeholder="List training programs you've attended (e.g., IMNCI Training, HBNC Training, NSSK...)" rows={4} />
              </Field>
              {(staffData.certifications || staffData.trainingCompleted) && (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-500/8 border border-amber-200 dark:border-amber-500/25">
                  <p className="text-sm font-semibold text-amber-700 dark:text-amber-400 flex items-center gap-1">
                    <Award className="w-4 h-4" /> Professional Development Summary
                  </p>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <div className="text-center p-2 rounded-lg bg-background">
                      <p className="text-lg font-black">{staffData.certifications ? staffData.certifications.split("\n").filter(Boolean).length : 0}</p>
                      <p className="text-[10px] text-muted-foreground">Certifications</p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-background">
                      <p className="text-lg font-black">{staffData.trainingCompleted ? staffData.trainingCompleted.split("\n").filter(Boolean).length : 0}</p>
                      <p className="text-[10px] text-muted-foreground">Training Programs</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

        </motion.div>
      </AnimatePresence>
      </motion.div>

      {/* ═══ Family Member Dialog ═══ */}
      <FamilyMemberDialog
        open={showFamilyDialog}
        onClose={() => { setShowFamilyDialog(false); setEditingFamily(null); }}
        onSave={saveFamilyMember}
        initial={editingFamily}
      />

      {/* ═══ Vaccination Record Dialog ═══ */}
      <VaccinationDialog
        open={showVaccDialog}
        onClose={() => { setShowVaccDialog(false); setEditingVacc(null); }}
        onSave={saveVaccination}
        initial={editingVacc}
      />

      {/* ═══ Emergency Contact Dialog ═══ */}
      <EmergencyContactDialog
        open={showEmergencyDialog}
        onClose={() => { setShowEmergencyDialog(false); setEditingEmergency(null); }}
        onSave={saveEmergencyContact}
        initial={editingEmergency}
      />
    </div>
  );
};

/* ═══════════════════════════════════════════
   Sub-components
   ═══════════════════════════════════════════ */

const SectionHeader = ({ icon: Icon, title, desc }: { icon: React.ElementType; title: string; desc: string }) => (
  <div className="flex items-center gap-3 mb-1">
    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
      <Icon className="w-5 h-5 text-primary" />
    </div>
    <div>
      <h3 className="font-bold text-base">{title}</h3>
      <p className="text-xs text-muted-foreground">{desc}</p>
    </div>
  </div>
);

/* ── Family Member Dialog ── */
const FamilyMemberDialog = ({ open, onClose, onSave, initial }: {
  open: boolean; onClose: () => void; onSave: (m: FamilyMember) => void; initial: FamilyMember | null;
}) => {
  const [form, setForm] = useState<FamilyMember>({ id: "", name: "", relation: "", age: "", gender: "", bloodGroup: "", chronicConditions: "" });

  useEffect(() => {
    if (initial) setForm(initial);
    else setForm({ id: "", name: "", relation: "", age: "", gender: "", bloodGroup: "", chronicConditions: "" });
  }, [initial, open]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><UserPlus className="w-5 h-5 text-primary" /> {initial ? "Edit" : "Add"} Family Member</DialogTitle>
          <DialogDescription>Enter details of the family member</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 mt-2">
          <Field label="Full Name"><Input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Member's name" /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Relation">
              <Select value={form.relation} onValueChange={v => setForm(p => ({ ...p, relation: v }))}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>{RELATIONS.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Age"><Input type="number" value={form.age} onChange={e => setForm(p => ({ ...p, age: e.target.value }))} placeholder="Years" /></Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Gender">
              <Select value={form.gender} onValueChange={v => setForm(p => ({ ...p, gender: v }))}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>{GENDERS.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Blood Group">
              <Select value={form.bloodGroup} onValueChange={v => setForm(p => ({ ...p, bloodGroup: v }))}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>{BLOOD_GROUPS.map(bg => <SelectItem key={bg} value={bg}>{bg}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
          </div>
          <Field label="Chronic Conditions (if any)">
            <Input value={form.chronicConditions} onChange={e => setForm(p => ({ ...p, chronicConditions: e.target.value }))} placeholder="e.g. Diabetes, Asthma" />
          </Field>
          <button onClick={() => { if (form.name) onSave(form); }}
            disabled={!form.name}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition disabled:opacity-40">
            <Save className="w-4 h-4" /> {initial ? "Update" : "Add"} Member
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

/* ── Vaccination Dialog ── */
const VaccinationDialog = ({ open, onClose, onSave, initial }: {
  open: boolean; onClose: () => void; onSave: (v: VaccinationRecord) => void; initial: VaccinationRecord | null;
}) => {
  const [form, setForm] = useState<VaccinationRecord>({ id: "", vaccineName: "", dateAdministered: "", facility: "", doseNumber: "" });

  useEffect(() => {
    if (initial) setForm(initial);
    else setForm({ id: "", vaccineName: "", dateAdministered: "", facility: "", doseNumber: "" });
  }, [initial, open]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><Syringe className="w-5 h-5 text-emerald-600" /> {initial ? "Edit" : "Add"} Vaccination Record</DialogTitle>
          <DialogDescription>Enter vaccination details</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 mt-2">
          <Field label="Vaccine Name">
            <Select value={form.vaccineName} onValueChange={v => setForm(p => ({ ...p, vaccineName: v }))}>
              <SelectTrigger><SelectValue placeholder="Select vaccine" /></SelectTrigger>
              <SelectContent>
                {["BCG", "OPV (Oral Polio)", "Hepatitis B", "DPT", "Measles", "MMR", "TT (Tetanus)", "Td/Tdap", "COVID-19 (Covishield)", "COVID-19 (Covaxin)", "COVID-19 (Booster)", "Influenza", "Typhoid", "Hepatitis A", "HPV", "Pneumococcal", "Rotavirus", "Other"].map(v => (
                  <SelectItem key={v} value={v}>{v}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date Administered"><Input type="date" value={form.dateAdministered} onChange={e => setForm(p => ({ ...p, dateAdministered: e.target.value }))} /></Field>
            <Field label="Dose Number"><Input value={form.doseNumber} onChange={e => setForm(p => ({ ...p, doseNumber: e.target.value }))} placeholder="e.g. 1, 2, Booster" /></Field>
          </div>
          <Field label="Facility Name">
            <Input value={form.facility} onChange={e => setForm(p => ({ ...p, facility: e.target.value }))} placeholder="Where was it administered?" />
          </Field>
          <button onClick={() => { if (form.vaccineName) onSave(form); }}
            disabled={!form.vaccineName}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 transition disabled:opacity-40">
            <Save className="w-4 h-4" /> {initial ? "Update" : "Add"} Record
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

/* ── Emergency Contact Dialog ── */
const EmergencyContactDialog = ({ open, onClose, onSave, initial }: {
  open: boolean; onClose: () => void; onSave: (c: EmergencyContact) => void; initial: EmergencyContact | null;
}) => {
  const [form, setForm] = useState<EmergencyContact>({ id: "", name: "", relation: "", phone: "" });

  useEffect(() => {
    if (initial) setForm(initial);
    else setForm({ id: "", name: "", relation: "", phone: "" });
  }, [initial, open]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><Phone className="w-5 h-5 text-red-600" /> {initial ? "Edit" : "Add"} Emergency Contact</DialogTitle>
          <DialogDescription>Emergency contact details</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 mt-2">
          <Field label="Full Name"><Input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Contact person's name" /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Relation">
              <Select value={form.relation} onValueChange={v => setForm(p => ({ ...p, relation: v }))}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>{[...RELATIONS, "Doctor", "Neighbor", "Friend"].map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Phone Number"><Input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+91 XXXXX XXXXX" /></Field>
          </div>
          <button onClick={() => { if (form.name && form.phone) onSave(form); }}
            disabled={!form.name || !form.phone}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-600 text-white font-bold text-sm hover:bg-red-700 transition disabled:opacity-40">
            <Save className="w-4 h-4" /> {initial ? "Update" : "Add"} Contact
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProfilePage;
