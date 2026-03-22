import PageStatus from "@/components/PageStatus";
import { FALLBACK_IMMUNIZATION_DATA } from "@/data/realData";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Activity, AlertCircle, AlertTriangle, Baby, Calendar, CheckCircle2, Clock, MapPin, Shield, Syringe, TrendingDown, TrendingUp, Users } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = {
  completed: "hsl(142, 71%, 45%)",
  pending: "hsl(38, 92%, 50%)",
  overdue: "hsl(0, 84%, 60%)",
  primary: "hsl(210, 100%, 52%)",
};

const Card = ({ children, className = "", onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    className={`chart-card ${className} ${onClick ? 'cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-200' : ''}`}
    onClick={onClick}
  >
    {children}
  </motion.div>
);

const StatCard = ({
  icon: Icon,
  label,
  value,
  subtitle,
  color = "primary",
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  subtitle?: string;
  color?: string;
  onClick?: () => void;
}) => (
  <Card onClick={onClick}>
    <div className="flex items-center justify-between">
      <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">{label}</p>
      <Icon className={`h-4 w-4 text-${color}`} />
    </div>
    <p className="mt-2 text-2xl font-display font-bold">{value}</p>
    {subtitle && <p className="text-[11px] text-muted-foreground mt-1">{subtitle}</p>}
  </Card>
);

const ImmunizationTracking = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<any | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleCardClick = (card: string) => {
    setSelectedCard(card);
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const { data: immunizationData, isLoading, isError, refetch } = useQuery({
    queryKey: ["immunization-records"],
    queryFn: () => api.immunizationRecords(),
  });

  const records = ((immunizationData && (immunizationData as Record<string, unknown>[]).length > 0) ? immunizationData : FALLBACK_IMMUNIZATION_DATA) as Record<string, unknown>[];

  // Calculate statistics
  const totalRecords = records.length;
  const fullyImmunized = records.filter(r => r.fully_immunized === true || r.fully_immunized === "true").length;
  const partiallyImmunized = records.filter(r => r.partially_immunized === true || r.partially_immunized === "true").length;
  const notImmunized = totalRecords - fullyImmunized - partiallyImmunized;
  const coverageRate = totalRecords > 0 ? ((fullyImmunized / totalRecords) * 100).toFixed(1) : "0";

  const stats = [
    { label: "कुल नोंदी / Total Records", value: totalRecords.toLocaleString(), icon: Users, color: "primary", trend: "+15% या महिन्यात", up: true, key: 'total' },
    { label: "पूर्ण लसीकरण / Fully Immunized", value: fullyImmunized.toLocaleString(), icon: CheckCircle2, color: "success", trend: `${coverageRate}% कव्हरेज`, up: true, key: 'fully' },
    { label: "अर्धवट / Partially Immunized", value: partiallyImmunized.toLocaleString(), icon: Activity, color: "warning", trend: "फॉलो-अप आवश्यक", up: false, key: 'partial' },
    { label: "लसीकरण नाही / Not Immunized", value: notImmunized.toLocaleString(), icon: AlertCircle, color: "destructive", trend: "तातडीची कारवाई", up: false, key: 'none' },
  ];

  // Immunization status distribution
  const statusDistribution = [
    { name: "Fully Immunized", value: fullyImmunized, fill: COLORS.completed },
    { name: "Partially Immunized", value: partiallyImmunized, fill: COLORS.pending },
    { name: "Not Immunized", value: notImmunized, fill: COLORS.overdue },
  ];

  // Vaccine-wise coverage
  type VaccineData = { administered: number; pending: number };
  const vaccineTypes = ["BCG", "OPV", "DPT", "Measles", "Hepatitis B"];
  const vaccineCoverage = vaccineTypes.map(vaccine => {
    const administered = records.filter(r => {
      const vaccines = String(r.vaccines_administered || "").toLowerCase();
      return vaccines.includes(vaccine.toLowerCase());
    }).length;
    return {
      name: vaccine,
      administered,
      pending: totalRecords - administered,
      coverage: totalRecords > 0 ? ((administered / totalRecords) * 100).toFixed(1) : "0",
    };
  });

  // Age group analysis
  type AgeGroupData = { total: number; fullyImmunized: number; partiallyImmunized: number };
  const ageGroups = records.reduce((acc: Record<string, AgeGroupData>, r) => {
    const age = Number(r.age_months || 0);
    let group = "0-6 months";
    if (age > 6 && age <= 12) group = "6-12 months";
    else if (age > 12 && age <= 24) group = "12-24 months";
    else if (age > 24) group = "24+ months";

    if (!acc[group]) acc[group] = { total: 0, fullyImmunized: 0, partiallyImmunized: 0 };
    acc[group].total += 1;
    if (r.fully_immunized === true || r.fully_immunized === "true") acc[group].fullyImmunized += 1;
    if (r.partially_immunized === true || r.partially_immunized === "true") acc[group].partiallyImmunized += 1;
    return acc;
  }, {});

  const ageGroupData = Object.entries(ageGroups).map(([name, data]: [string, AgeGroupData]) => ({
    name,
    total: data.total,
    fullyImmunized: data.fullyImmunized,
    partiallyImmunized: data.partiallyImmunized,
    coverage: data.total > 0 ? ((data.fullyImmunized / data.total) * 100).toFixed(1) : "0",
  }));

  // Sub-district performance
  type SubDistrictData = { total: number; fullyImmunized: number; partiallyImmunized: number };
  const subDistrictPerformance = records.reduce((acc: Record<string, SubDistrictData>, r) => {
    const sd = String(r.sub_district || "Unknown");
    if (!acc[sd]) acc[sd] = { total: 0, fullyImmunized: 0, partiallyImmunized: 0 };
    acc[sd].total += 1;
    if (r.fully_immunized === true || r.fully_immunized === "true") acc[sd].fullyImmunized += 1;
    if (r.partially_immunized === true || r.partially_immunized === "true") acc[sd].partiallyImmunized += 1;
    return acc;
  }, {});

  const performanceData = Object.entries(subDistrictPerformance)
    .map(([name, data]: [string, SubDistrictData]) => ({
      name: name.length > 15 ? name.substring(0, 15) + "..." : name,
      total: data.total,
      fullyImmunized: data.fullyImmunized,
      partiallyImmunized: data.partiallyImmunized,
      coverage: data.total > 0 ? ((data.fullyImmunized / data.total) * 100).toFixed(1) : "0",
    }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 10);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="page-header">
        <div className="page-header-icon bg-gradient-to-br from-lime-500 to-green-600">
          <Syringe className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">Immunization Tracking</h1>
          <p className="text-muted-foreground text-sm font-medium">Vaccination schedules • Coverage monitoring • Missed dose alerts</p>
        </div>
      </motion.div>

      {/* Key Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          label="Total Children Tracked"
          value={totalRecords.toLocaleString()}
          subtitle="Under 5 years"
          color="primary"
        />
        <StatCard
          icon={CheckCircle2}
          label="Fully Immunized"
          value={fullyImmunized.toLocaleString()}
          subtitle={`${coverageRate}% coverage`}
          color="green-600"
        />
        <StatCard
          icon={Clock}
          label="Partially Immunized"
          value={partiallyImmunized.toLocaleString()}
          subtitle="Pending doses"
          color="orange-600"
        />
        <StatCard
          icon={AlertTriangle}
          label="Not Immunized"
          value={notImmunized.toLocaleString()}
          subtitle="Require immediate action"
          color="red-600"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-600" />
            Immunization Status Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                dataKey="value"
              >
                {statusDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Syringe className="w-5 h-5 text-primary" />
            Vaccine-wise Coverage
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={vaccineCoverage}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="administered" fill={COLORS.completed} name="Administered" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending" fill={COLORS.pending} name="Pending" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Age Group Analysis */}
      <Card>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          Age Group Coverage
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={ageGroupData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="fullyImmunized" fill={COLORS.completed} name="Fully Immunized" radius={[4, 4, 0, 0]} />
            <Bar dataKey="partiallyImmunized" fill={COLORS.pending} name="Partially Immunized" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Sub-district Performance */}
      <Card>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" />
          Sub-district Immunization Performance
        </h3>
        <div className="overflow-x-auto">
          <table className="premium-table w-full table-fixed">
            <colgroup>
              <col style={{ width: '22%' }} />
              <col style={{ width: '12%' }} />
              <col style={{ width: '18%' }} />
              <col style={{ width: '14%' }} />
              <col style={{ width: '15%' }} />
              <col style={{ width: '19%' }} />
            </colgroup>
            <thead>
              <tr>
                <th className="text-left">Sub-district</th>
                <th className="text-right">Total</th>
                <th className="text-right">Fully Immunized</th>
                <th className="text-right">Partially</th>
                <th className="text-right">Coverage %</th>
                <th className="text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {performanceData.map((row, i) => {
                const coverage = Number(row.coverage);
                return (
                  <tr key={i} className="cursor-pointer hover:bg-primary/5 transition-colors" onClick={() => setSelectedDistrict(row)}>
                    <td className="text-left font-medium text-foreground">{row.name}</td>
                    <td className="text-right tabular-nums text-muted-foreground">{row.total}</td>
                    <td className="text-right tabular-nums text-success font-semibold">{row.fullyImmunized}</td>
                    <td className="text-right tabular-nums text-warning font-semibold">{row.partiallyImmunized}</td>
                    <td className="text-right tabular-nums text-foreground font-semibold">{row.coverage}%</td>
                    <td className="text-center">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wide font-semibold ${coverage >= 90 ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25" : coverage >= 70 ? "bg-orange-500/15 text-orange-400 border border-orange-500/25" : "bg-red-500/15 text-red-400 border border-red-500/25"}`}>
                        {coverage >= 90 ? "Excellent" : coverage >= 70 ? "Good" : "Attention"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Vaccine Details */}
      <Card>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Syringe className="w-5 h-5 text-primary" />
          Individual Vaccine Coverage
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vaccineCoverage.map((vaccine, i) => (
            <div key={i} className="p-4 rounded-lg border border-border/60 bg-muted/30">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold">{vaccine.name}</h4>
                <span className="text-2xl font-bold text-primary">{vaccine.coverage}%</span>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Administered:</span>
                  <span className="font-medium text-green-600">{vaccine.administered}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pending:</span>
                  <span className="font-medium text-orange-600">{vaccine.pending}</span>
                </div>
              </div>
              <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-500 to-green-600 transition-all"
                  style={{ width: `${vaccine.coverage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Detail Dialog */}
      <Dialog open={selectedCard !== null} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Syringe className="w-5 h-5" />
              Immunization Details
            </DialogTitle>
            <DialogDescription>लसीकरण तपशील / Vaccination coverage and status</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            {selectedCard === 'total' && (
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm text-muted-foreground">Total Immunization Records</p>
                <p className="text-3xl font-bold">{totalRecords.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-1">Children tracked across all sub-districts</p>
              </div>
            )}
            {selectedCard === 'fully' && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-success/5 border border-success/20">
                  <p className="text-sm text-muted-foreground">Fully Immunized Children</p>
                  <p className="text-3xl font-bold text-success">{fullyImmunized.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Coverage Rate: {coverageRate}%</p>
                </div>
                <div className="p-4 rounded-xl bg-muted/30">
                  <h4 className="font-semibold text-sm mb-2">Vaccines Included</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>• BCG</div>
                    <div>• DPT (3 doses)</div>
                    <div>• Polio (4 doses)</div>
                    <div>• Measles</div>
                    <div>• Hepatitis B</div>
                    <div>• MMR</div>
                  </div>
                </div>
              </div>
            )}
            {selectedCard === 'partial' && (
              <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                <p className="text-sm text-muted-foreground">Partially Immunized</p>
                <p className="text-3xl font-bold text-warning">{partiallyImmunized.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-1">Require follow-up for pending doses</p>
              </div>
            )}
            {selectedCard === 'none' && (
              <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
                <p className="text-sm text-muted-foreground">Not Immunized</p>
                <p className="text-3xl font-bold text-destructive">{notImmunized.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-1">Urgent action required</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* District Detail Dialog */}
      <Dialog open={selectedDistrict !== null} onOpenChange={() => setSelectedDistrict(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              {selectedDistrict?.fullName} - Immunization Details
            </DialogTitle>
            <DialogDescription>Complete immunization coverage metrics for this sub-district</DialogDescription>
          </DialogHeader>
          {selectedDistrict && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">Total Children</p>
                  <p className="text-3xl font-bold">{selectedDistrict.total}</p>
                  <p className="text-xs text-muted-foreground mt-1">Registered for immunization</p>
                </div>
                <div className="p-4 rounded-xl bg-success/5 border border-success/20">
                  <p className="text-sm text-muted-foreground">Fully Immunized</p>
                  <p className="text-3xl font-bold text-success">{selectedDistrict.immunized}</p>
                  <p className="text-xs text-muted-foreground mt-1">Complete vaccination</p>
                </div>
                <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-3xl font-bold text-warning">{selectedDistrict.pending}</p>
                  <p className="text-xs text-muted-foreground mt-1">Incomplete vaccination</p>
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${
                Number(selectedDistrict.coverage) >= 90 
                  ? 'bg-success/5 border-success/20' 
                  : Number(selectedDistrict.coverage) >= 75 
                  ? 'bg-primary/5 border-primary/20' 
                  : 'bg-warning/5 border-warning/20'
              }`}>
                <p className="text-sm text-muted-foreground">Coverage Rate</p>
                <p className={`text-4xl font-bold ${
                  Number(selectedDistrict.coverage) >= 90 
                    ? 'text-success' 
                    : Number(selectedDistrict.coverage) >= 75 
                    ? 'text-primary' 
                    : 'text-warning'
                }`}>
                  {selectedDistrict.coverage}%
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Status: {Number(selectedDistrict.coverage) >= 90 ? 'Excellent' : Number(selectedDistrict.coverage) >= 75 ? 'Good' : 'Needs Improvement'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-3">Vaccination Breakdown</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Completion Rate:</span>
                    <span className="font-semibold text-success">{selectedDistrict.coverage}%</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Dropout Rate:</span>
                    <span className="font-semibold text-warning">{(100 - Number(selectedDistrict.coverage)).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Target Achievement:</span>
                    <span className="font-semibold">{Number(selectedDistrict.coverage) >= 90 ? '✓ Met' : '✗ Not Met'}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Missed Children:</span>
                    <span className="font-semibold text-destructive">{selectedDistrict.total - selectedDistrict.immunized}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Recommended Actions</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {Number(selectedDistrict.coverage) < 75 && (
                    <li className="flex items-start gap-2">
                      <span className="text-destructive">•</span>
                      Coverage below 75% - urgent intervention required
                    </li>
                  )}
                  {selectedDistrict.pending > 50 && (
                    <li className="flex items-start gap-2">
                      <span className="text-warning">•</span>
                      {selectedDistrict.pending} children with pending vaccinations - conduct catch-up campaigns
                    </li>
                  )}
                  {Number(selectedDistrict.coverage) < 90 && (
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Increase awareness campaigns and ASHA worker visits
                    </li>
                  )}
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Continue regular immunization sessions at Anganwadi centers
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Maintain cold chain and vaccine stock availability
                  </li>
                </ul>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ImmunizationTracking;
