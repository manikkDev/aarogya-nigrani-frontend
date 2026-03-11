import { Hospital } from "@/data/mockData";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Bed } from "lucide-react";

const stockClasses = {
  OK: "text-success bg-success/10",
  Low: "text-warning bg-warning/10",
  Out: "text-destructive bg-destructive/10",
};

const HospitalCard = ({ hospital, index = 0 }: { hospital: Hospital; index?: number }) => {
  const occupancyPct = Math.round((hospital.occupiedBeds / hospital.totalBeds) * 100);
  const barColor = occupancyPct > 85 ? "bg-destructive" : occupancyPct > 60 ? "bg-warning" : "bg-success";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="stat-card"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-display font-semibold text-sm text-foreground">{hospital.name}</h3>
          <p className="text-xs text-muted-foreground">{hospital.type}</p>
        </div>
        <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
          {hospital.totalBeds - hospital.occupiedBeds} free
        </span>
      </div>

      {/* Bed occupancy bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-muted-foreground flex items-center gap-1"><Bed className="w-3 h-3" /> Beds</span>
          <span className="font-medium text-foreground">{hospital.occupiedBeds}/{hospital.totalBeds} ({occupancyPct}%)</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div className={`h-full rounded-full transition-all ${barColor}`} style={{ width: `${occupancyPct}%` }} />
        </div>
      </div>

      {/* Medicine status */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {hospital.medicines.map((m) => (
          <span key={m.name} className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${stockClasses[m.status]}`}>
            {m.name}: {m.status}
          </span>
        ))}
      </div>

      {/* Info row */}
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {hospital.timings}</span>
        <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {hospital.phone}</span>
      </div>
    </motion.div>
  );
};

export default HospitalCard;
