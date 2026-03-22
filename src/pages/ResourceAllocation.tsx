import PageStatus from "@/components/PageStatus";
import { FALLBACK_RESOURCE_DATA } from "@/data/realData";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Activity, AlertTriangle, MapPin, Package, Stethoscope, Syringe, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const COLORS = { allocated: "hsl(152, 60%, 36%)", required: "hsl(230, 70%, 52%)", deficit: "hsl(0, 84%, 60%)" };

const ResourceAllocation = () => {
  const [selectedResource, setSelectedResource] = useState<any | null>(null);
  const { data: resourceData, isLoading, isError, refetch } = useQuery({ queryKey: ["ml-resource-optimization"], queryFn: () => api.mlResourceOptimization() });

  const fallback = FALLBACK_RESOURCE_DATA;
  const allocation = (resourceData?.allocation || fallback.allocation) as Record<string, unknown>;
  const recommendations = (resourceData?.recommendations || fallback.recommendations) as Array<{ sub_district: string; action: string; priority: string; resource_type: string; quantity: number }>;
  const doctors = (allocation.doctors || {}) as Record<string, number>;
  const vaccines = (allocation.vaccines || {}) as Record<string, number>;
  const medicines = (allocation.medicines || {}) as Record<string, number>;
  const fieldWorkers = (allocation.field_workers || {}) as Record<string, number>;
  const totalDoctors = Object.values(doctors).reduce((s, v) => s + (v as number), 0);
  const totalVaccines = Object.values(vaccines).reduce((s, v) => s + (v as number), 0);
  const totalMedicines = Object.values(medicines).reduce((s, v) => s + (v as number), 0);
  const totalFieldWorkers = Object.values(fieldWorkers).reduce((s, v) => s + (v as number), 0);

  const allocationData = Object.keys(doctors).map(sd => ({
    name: sd.length > 15 ? sd.substring(0, 15) + "…" : sd,
    doctors: doctors[sd] || 0, 
    vaccines: Math.round((vaccines[sd] || 0) / 100), // Display in hundreds
    medicines: Math.round((medicines[sd] || 0) / 100), // Display in hundreds for better scaling
    fieldWorkers: fieldWorkers[sd] || 0,
  })).slice(0, 10);

  const highPriority = recommendations.filter(r => r.priority === "high" || r.priority === "critical");
  const mediumPriority = recommendations.filter(r => r.priority === "medium");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="page-header">
        <div className="page-header-icon bg-gradient-to-br from-emerald-500 to-teal-600">
          <Package className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">साधनसामग्री वाटप</h1>
          <p className="text-lg text-muted-foreground font-medium">Resource Allocation</p>
          <p className="text-muted-foreground text-sm">AI-आधारित डॉक्टर, लसी, औषधी व क्षेत्रीय कर्मचारी वाटप / AI-powered optimization for doctors, vaccines, medicines & field workers</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "डॉक्टर / Doctors", value: totalDoctors, icon: Stethoscope, color: "text-primary", sub: "सर्व उपजिल्ह्यात / Across sub-districts" },
          { label: "लस डोस / Vaccine Doses", value: totalVaccines.toLocaleString(), icon: Syringe, color: "text-success", sub: "वितरणास तयार / Ready for distribution" },
          { label: "औषधी युनिट / Medicine Units", value: totalMedicines.toLocaleString(), icon: Package, color: "text-info", sub: "वाटप साठा / Allocated inventory" },
          { label: "क्षेत्रीय कर्मचारी / Field Workers", value: totalFieldWorkers, icon: Users, color: "text-warning", sub: "आशा व आरोग्य कर्मचारी / ASHA & health staff" },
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

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="chart-card">
        <div className="chart-card-header"><div className="chart-card-title"><MapPin className="icon" /><h3>उपजिल्हा वितरण / Sub-district Distribution</h3></div></div>
        <ResponsiveContainer width="100%" height={380}>
          <BarChart data={allocationData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-35} textAnchor="end" height={80} />
            <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="doctors" fill={COLORS.allocated} name="Doctors" radius={[4, 4, 0, 0]} />
            <Bar dataKey="vaccines" fill={COLORS.required} name="Vaccines (100s)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="fieldWorkers" fill="hsl(38, 92%, 50%)" name="Field Workers" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {highPriority.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="chart-card">
          <div className="chart-card-header"><div className="chart-card-title"><AlertTriangle className="icon text-destructive" /><h3>तात्काळ शिफारसी / Critical Recommendations</h3></div></div>
          <div className="space-y-3">
            {highPriority.map((rec, i) => (
              <div key={i} className="p-4 rounded-xl border border-destructive/20 bg-destructive/5">
                <div className="flex items-start justify-between mb-2">
                  <div><h4 className="font-semibold text-sm">{rec.sub_district}</h4><p className="text-xs text-muted-foreground mt-1">{rec.action}</p></div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-500/15 text-red-400 uppercase">{rec.priority}</span>
                </div>
                <div className="flex gap-4 text-xs mt-2">
                  <span className="text-muted-foreground">Resource: <span className="font-medium text-foreground">{rec.resource_type}</span></span>
                  <span className="text-muted-foreground">Qty: <span className="font-medium text-foreground">{rec.quantity}</span></span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {mediumPriority.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="chart-card">
          <div className="chart-card-header"><div className="chart-card-title"><Activity className="icon text-warning" /><h3>मध्यम प्राधान्य / Medium Priority</h3></div></div>
          <div className="space-y-3">
            {mediumPriority.slice(0, 5).map((rec, i) => (
              <div key={i} className="p-4 rounded-xl border border-warning/20 bg-warning/5">
                <div className="flex items-start justify-between mb-2">
                  <div><h4 className="font-semibold text-sm">{rec.sub_district}</h4><p className="text-xs text-muted-foreground mt-1">{rec.action}</p></div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-orange-500/15 text-orange-400">MEDIUM</span>
                </div>
                <div className="flex gap-4 text-xs mt-2">
                  <span className="text-muted-foreground">Resource: <span className="font-medium text-foreground">{rec.resource_type}</span></span>
                  <span className="text-muted-foreground">Qty: <span className="font-medium text-foreground">{rec.quantity}</span></span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="chart-card">
        <div className="chart-card-header"><div className="chart-card-title"><MapPin className="icon" /><h3>तपशीलवार वाटप / Detailed Allocation</h3></div></div>
        <div className="overflow-x-auto">
          <table className="premium-table w-full table-fixed">
            <colgroup>
              <col style={{ width: '22%' }} />
              <col style={{ width: '13%' }} />
              <col style={{ width: '15%' }} />
              <col style={{ width: '15%' }} />
              <col style={{ width: '16%' }} />
              <col style={{ width: '19%' }} />
            </colgroup>
            <thead>
              <tr>
                <th className="text-left">Sub-district</th>
                <th className="text-right">Doctors</th>
                <th className="text-right">Vaccines</th>
                <th className="text-right">Medicines</th>
                <th className="text-right">Field Workers</th>
                <th className="text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {allocationData.map((row, i) => {
                const total = row.doctors + row.fieldWorkers;
                const status = total > 15 ? "Well Staffed" : total > 8 ? "Adequate" : "Understaffed";
                return (
                  <tr key={i} className="cursor-pointer hover:bg-primary/5 transition-colors" onClick={() => setSelectedResource(row)}>
                    <td className="text-left font-medium text-foreground">{row.name}</td>
                    <td className="text-right tabular-nums text-muted-foreground">{row.doctors}</td>
                    <td className="text-right tabular-nums text-muted-foreground">{row.vaccines.toLocaleString()}</td>
                    <td className="text-right tabular-nums text-muted-foreground">{row.medicines.toLocaleString()}</td>
                    <td className="text-right tabular-nums text-muted-foreground">{row.fieldWorkers}</td>
                    <td className="text-center">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wide font-semibold ${status === "Well Staffed" ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25" : status === "Adequate" ? "bg-orange-500/15 text-orange-400 border border-orange-500/25" : "bg-red-500/15 text-red-400 border border-red-500/25"}`}>{status}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Resource Detail Dialog */}
      <Dialog open={selectedResource !== null} onOpenChange={() => setSelectedResource(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              {selectedResource?.name} - Resource Allocation Details
            </DialogTitle>
            <DialogDescription>Complete resource allocation and staffing information</DialogDescription>
          </DialogHeader>
          {selectedResource && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">Medical Staff</p>
                  <p className="text-3xl font-bold">{selectedResource.doctors}</p>
                  <p className="text-xs text-muted-foreground mt-1">Doctors allocated</p>
                </div>
                <div className="p-4 rounded-xl bg-success/5 border border-success/20">
                  <p className="text-sm text-muted-foreground">Field Workers</p>
                  <p className="text-3xl font-bold text-success">{selectedResource.fieldWorkers}</p>
                  <p className="text-xs text-muted-foreground mt-1">ASHA & ANM workers</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-info/5 border border-info/20">
                  <p className="text-sm text-muted-foreground">Vaccine Doses</p>
                  <p className="text-3xl font-bold text-info">{selectedResource.vaccines.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Available stock</p>
                </div>
                <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                  <p className="text-sm text-muted-foreground">Medicine Units</p>
                  <p className="text-3xl font-bold text-warning">{selectedResource.medicines.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Essential medicines</p>
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${
                (selectedResource.doctors + selectedResource.fieldWorkers) > 15 
                  ? 'bg-success/5 border-success/20' 
                  : (selectedResource.doctors + selectedResource.fieldWorkers) > 8 
                  ? 'bg-primary/5 border-primary/20' 
                  : 'bg-destructive/5 border-destructive/20'
              }`}>
                <p className="text-sm text-muted-foreground">Staffing Status</p>
                <p className={`text-4xl font-bold ${
                  (selectedResource.doctors + selectedResource.fieldWorkers) > 15 
                    ? 'text-success' 
                    : (selectedResource.doctors + selectedResource.fieldWorkers) > 8 
                    ? 'text-primary' 
                    : 'text-destructive'
                }`}>
                  {(selectedResource.doctors + selectedResource.fieldWorkers) > 15 ? 'Well Staffed' : 
                   (selectedResource.doctors + selectedResource.fieldWorkers) > 8 ? 'Adequate' : 'Understaffed'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Total: {selectedResource.doctors + selectedResource.fieldWorkers} staff members
                </p>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-3">Resource Breakdown</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Doctor-Population Ratio:</span>
                    <span className="font-semibold">1:{Math.round(10000 / selectedResource.doctors)}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Worker-Population Ratio:</span>
                    <span className="font-semibold">1:{Math.round(10000 / selectedResource.fieldWorkers)}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Vaccine Coverage:</span>
                    <span className="font-semibold text-success">{selectedResource.vaccines > 5000 ? 'Adequate' : 'Low'}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-background/60">
                    <span className="text-muted-foreground">Medicine Stock:</span>
                    <span className="font-semibold text-warning">{selectedResource.medicines > 3000 ? 'Sufficient' : 'Needs Replenishment'}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Recommended Actions</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {(selectedResource.doctors + selectedResource.fieldWorkers) <= 8 && (
                    <li className="flex items-start gap-2">
                      <span className="text-destructive">•</span>
                      Critical understaffing - deploy additional medical personnel immediately
                    </li>
                  )}
                  {selectedResource.vaccines < 5000 && (
                    <li className="flex items-start gap-2">
                      <span className="text-warning">•</span>
                      Low vaccine stock - arrange for immediate replenishment
                    </li>
                  )}
                  {selectedResource.medicines < 3000 && (
                    <li className="flex items-start gap-2">
                      <span className="text-warning">•</span>
                      Medicine stock running low - coordinate with supply chain
                    </li>
                  )}
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Regular monitoring of resource utilization and wastage
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Optimize distribution based on population density and health needs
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

export default ResourceAllocation;
