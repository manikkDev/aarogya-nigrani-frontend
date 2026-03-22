import PageStatus from "@/components/PageStatus";
import { FALLBACK_SCHEME_DATA } from "@/data/realData";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, FileText, MapPin, Target, TrendingUp, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const COLORS = { high: "hsl(152, 60%, 36%)", medium: "hsl(38, 92%, 50%)", low: "hsl(0, 84%, 60%)", primary: "hsl(230, 70%, 52%)" };

const SchemeMonitoring = () => {
  const [selectedScheme, setSelectedScheme] = useState<any | null>(null);
  const { data: mlPredictions, isLoading, isError, refetch } = useQuery({ queryKey: ["ml-scheme-monitoring"], queryFn: () => api.mlSchemeMonitoring() });

  const rawSchemes = (mlPredictions?.schemes || []) as Array<{ scheme_name: string; target_beneficiaries: number; current_coverage: number; coverage_gap: number; performance_score: number; kpis: Record<string, number>; anomalies: string[] }>;
  const schemes = rawSchemes.length > 0 ? rawSchemes : FALLBACK_SCHEME_DATA.schemes;
  const totalSchemes = schemes.length;
  const avgCoverage = schemes.length > 0 ? (schemes.reduce((sum, s) => sum + s.current_coverage, 0) / schemes.length).toFixed(1) : "0";
  const totalBeneficiaries = schemes.reduce((sum, s) => sum + s.current_coverage, 0);
  const totalGaps = schemes.reduce((sum, s) => sum + s.coverage_gap, 0);

  const performanceCategories = schemes.reduce((acc, s) => {
    if (s.performance_score >= 80) acc.high++;
    else if (s.performance_score >= 60) acc.medium++;
    else acc.low++;
    return acc;
  }, { high: 0, medium: 0, low: 0 });

  const performanceData = [
    { name: "High (≥80%)", value: performanceCategories.high, fill: COLORS.high },
    { name: "Medium (60-79%)", value: performanceCategories.medium, fill: COLORS.medium },
    { name: "Low (<60%)", value: performanceCategories.low, fill: COLORS.low },
  ];

  const schemePerformance = schemes.map(s => ({
    name: s.scheme_name.length > 20 ? s.scheme_name.substring(0, 20) + "…" : s.scheme_name,
    coverage: s.current_coverage, target: s.target_beneficiaries, gap: s.coverage_gap, score: s.performance_score,
  })).sort((a, b) => b.score - a.score);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="page-header">
        <div className="page-header-icon bg-gradient-to-br from-indigo-500 to-violet-600">
          <FileText className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">योजना निरीक्षण</h1>
          <p className="text-lg text-muted-foreground font-medium">Scheme Monitoring</p>
          <p className="text-muted-foreground text-sm">सरकारी आरोग्य योजना ट्रॅकिंग व लाभार्थी कव्हरेज / Government health scheme tracking & beneficiary coverage</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "सक्रिय योजना / Active Schemes", value: totalSchemes, icon: FileText, color: "text-primary", sub: "सरकारी कार्यक्रम / Govt programs" },
          { label: "लाभार्थी / Beneficiaries", value: totalBeneficiaries.toLocaleString(), icon: Users, color: "text-success", sub: "सध्या नोंदणीकृत / Currently enrolled" },
          { label: "सरासरी कव्हरेज / Avg Coverage", value: `${avgCoverage}%`, icon: Target, color: "text-info", sub: "सर्व योजनांमध्ये / Across all schemes" },
          { label: "कव्हरेज अंतर / Coverage Gap", value: totalGaps.toLocaleString(), icon: AlertCircle, color: "text-warning", sub: "पात्र पण नोंदणी नाही / Eligible not enrolled" },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="stat-card">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">{s.label}</p>
              <s.icon className={`h-4 w-4 ${s.color}`} />
            </div>
            <p className="mt-2 text-2xl font-display font-bold">{s.value}</p>
            <p className="text-[11px] text-muted-foreground mt-1">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="chart-card">
          <div className="chart-card-header"><div className="chart-card-title"><TrendingUp className="icon" /><h3>कामगिरी वितरण / Performance Distribution</h3></div></div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {performanceData.map((entry, i) => (<Cell key={i} fill={entry.fill} />))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="chart-card">
          <div className="chart-card-header"><div className="chart-card-title"><Target className="icon" /><h3>कव्हरेज विरुद्ध अंतर / Coverage vs Gap</h3></div></div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={schemePerformance.slice(0, 6)}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-25} textAnchor="end" height={80} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="coverage" fill={COLORS.high} name="Coverage" radius={[4, 4, 0, 0]} />
              <Bar dataKey="gap" fill={COLORS.low} name="Gap" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="chart-card">
        <div className="chart-card-header"><div className="chart-card-title"><FileText className="icon" /><h3>योजना तपशील / Scheme Details</h3></div></div>
        <div className="overflow-x-auto">
          <table className="premium-table w-full table-fixed">
            <colgroup>
              <col style={{ width: '26%' }} />
              <col style={{ width: '13%' }} />
              <col style={{ width: '18%' }} />
              <col style={{ width: '12%' }} />
              <col style={{ width: '11%' }} />
              <col style={{ width: '20%' }} />
            </colgroup>
            <thead>
              <tr>
                <th className="text-left">Scheme</th>
                <th className="text-right">Target</th>
                <th className="text-right">Coverage</th>
                <th className="text-right">Gap</th>
                <th className="text-right">Score</th>
                <th className="text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {schemes.map((s, i) => {
                const coveragePct = s.target_beneficiaries > 0 ? ((s.current_coverage / s.target_beneficiaries) * 100).toFixed(1) : "0";
                return (
                  <tr key={i} className="cursor-pointer hover:bg-primary/5 transition-colors" onClick={() => setSelectedScheme(s)}>
                    <td className="text-left font-medium text-foreground">{s.scheme_name}</td>
                    <td className="text-right tabular-nums text-muted-foreground">{s.target_beneficiaries.toLocaleString()}</td>
                    <td className="text-right tabular-nums text-success font-semibold">{s.current_coverage.toLocaleString()} <span className="text-xs text-muted-foreground">({coveragePct}%)</span></td>
                    <td className="text-right tabular-nums text-warning font-semibold">{s.coverage_gap.toLocaleString()}</td>
                    <td className="text-right tabular-nums text-foreground font-bold">{s.performance_score.toFixed(1)}</td>
                    <td className="text-center">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wide font-semibold ${s.performance_score >= 80 ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25" : s.performance_score >= 60 ? "bg-orange-500/15 text-orange-400 border border-orange-500/25" : "bg-red-500/15 text-red-400 border border-red-500/25"}`}>
                        {s.performance_score >= 80 ? "Excellent" : s.performance_score >= 60 ? "Good" : "Attention"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {schemes.some(s => s.anomalies?.length > 0) && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="chart-card">
          <div className="chart-card-header"><div className="chart-card-title"><AlertCircle className="icon text-destructive" /><h3>आढळलेल्या विसंगती / Detected Anomalies</h3></div></div>
          <div className="space-y-3">
            {schemes.filter(s => s.anomalies?.length > 0).map((s, i) => (
              <div key={i} className="p-4 rounded-xl border border-destructive/20 bg-destructive/5">
                <h4 className="font-semibold text-sm mb-2">{s.scheme_name}</h4>
                <ul className="space-y-1">
                  {s.anomalies.map((a, j) => (
                    <li key={j} className="text-xs text-muted-foreground flex items-start gap-2"><AlertCircle className="w-3.5 h-3.5 mt-0.5 text-destructive shrink-0" />{a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="chart-card">
        <div className="chart-card-header"><div className="chart-card-title"><CheckCircle2 className="icon text-success" /><h3>AI शिफारसी / AI Recommendations</h3></div></div>
        <div className="space-y-3">
          {schemes.slice(0, 5).map((s, i) => {
            const coveragePct = s.target_beneficiaries > 0 ? ((s.current_coverage / s.target_beneficiaries) * 100) : 0;
            const recommendation = coveragePct < 50 ? `Critical: Deploy ASHA workers to identify ${s.coverage_gap} eligible beneficiaries.` : coveragePct < 75 ? `Moderate: Awareness campaigns needed to bridge gap of ${s.coverage_gap} beneficiaries.` : `Good progress: Maintain current efforts, focus on service quality.`;
            return (
              <div key={i} className="p-4 rounded-xl border border-border/30 bg-card/50">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-sm">{s.scheme_name}</h4>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${coveragePct >= 75 ? "bg-emerald-500/15 text-emerald-400" : coveragePct >= 50 ? "bg-orange-500/15 text-orange-400" : "bg-red-500/15 text-red-400"}`}>{coveragePct.toFixed(1)}%</span>
                </div>
                <p className="text-xs text-muted-foreground">{recommendation}</p>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Scheme Detail Dialog */}
      <Dialog open={selectedScheme !== null} onOpenChange={() => setSelectedScheme(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              {selectedScheme?.scheme_name}
            </DialogTitle>
            <DialogDescription>Complete scheme performance and beneficiary details</DialogDescription>
          </DialogHeader>
          {selectedScheme && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">Target Beneficiaries</p>
                  <p className="text-3xl font-bold">{selectedScheme.target_beneficiaries.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Total eligible population</p>
                </div>
                <div className="p-4 rounded-xl bg-success/5 border border-success/20">
                  <p className="text-sm text-muted-foreground">Current Coverage</p>
                  <p className="text-3xl font-bold text-success">{selectedScheme.current_coverage.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Enrolled beneficiaries</p>
                </div>
                <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                  <p className="text-sm text-muted-foreground">Coverage Gap</p>
                  <p className="text-3xl font-bold text-warning">{selectedScheme.coverage_gap.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Not yet enrolled</p>
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${
                selectedScheme.performance_score >= 80 
                  ? 'bg-success/5 border-success/20' 
                  : selectedScheme.performance_score >= 60 
                  ? 'bg-primary/5 border-primary/20' 
                  : 'bg-warning/5 border-warning/20'
              }`}>
                <p className="text-sm text-muted-foreground">Performance Score</p>
                <p className={`text-4xl font-bold ${
                  selectedScheme.performance_score >= 80 
                    ? 'text-success' 
                    : selectedScheme.performance_score >= 60 
                    ? 'text-primary' 
                    : 'text-warning'
                }`}>
                  {selectedScheme.performance_score}%
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Status: {selectedScheme.performance_score >= 80 ? 'Excellent' : selectedScheme.performance_score >= 60 ? 'Good' : 'Needs Improvement'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-3">Key Metrics</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Coverage Rate:</span>
                    <span className="font-semibold">
                      {selectedScheme.target_beneficiaries > 0 ? ((selectedScheme.current_coverage / selectedScheme.target_beneficiaries) * 100).toFixed(1) : 0}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Enrollment Rate:</span>
                    <span className="font-semibold text-success">
                      {selectedScheme.target_beneficiaries > 0 ? ((selectedScheme.current_coverage / selectedScheme.target_beneficiaries) * 100).toFixed(0) : 0}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Gap Percentage:</span>
                    <span className="font-semibold text-warning">
                      {selectedScheme.target_beneficiaries > 0 ? ((selectedScheme.coverage_gap / selectedScheme.target_beneficiaries) * 100).toFixed(1) : 0}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Performance Level:</span>
                    <span className={`font-semibold ${
                      selectedScheme.performance_score >= 80 ? 'text-success' : 
                      selectedScheme.performance_score >= 60 ? 'text-primary' : 'text-warning'
                    }`}>
                      {selectedScheme.performance_score >= 80 ? 'High' : selectedScheme.performance_score >= 60 ? 'Medium' : 'Low'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Recommended Actions</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {selectedScheme.coverage_gap > 1000 && (
                    <li className="flex items-start gap-2">
                      <span className="text-warning">•</span>
                      Large coverage gap of {selectedScheme.coverage_gap.toLocaleString()} - intensify outreach programs
                    </li>
                  )}
                  {selectedScheme.performance_score < 60 && (
                    <li className="flex items-start gap-2">
                      <span className="text-destructive">•</span>
                      Low performance score - review implementation strategy and barriers
                    </li>
                  )}
                  {((selectedScheme.current_coverage / selectedScheme.target_beneficiaries) * 100) < 70 && (
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Coverage below 70% - conduct awareness campaigns and door-to-door surveys
                    </li>
                  )}
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Coordinate with ASHA workers for beneficiary identification and enrollment
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Regular monitoring and follow-up with enrolled beneficiaries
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

export default SchemeMonitoring;
