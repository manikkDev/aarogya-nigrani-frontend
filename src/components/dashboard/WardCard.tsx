import { motion } from "framer-motion";
import { Ward } from "@/data/mockData";
import { MapPin, Users, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const riskColors = {
  low: "risk-badge-low",
  medium: "risk-badge-medium",
  high: "risk-badge-high",
};

const WardCard = ({ ward, index = 0 }: { ward: Ward; index?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.06 }}
  >
    <Link
      to={`/ward/${ward.id}`}
      className="block stat-card group cursor-pointer"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary" />
          <h3 className="font-display font-semibold text-sm text-foreground">{ward.name}</h3>
        </div>
        <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${riskColors[ward.riskLevel]}`}>
          {ward.riskLevel}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <p className="text-xs text-muted-foreground">Active</p>
          <p className="text-lg font-display font-bold text-foreground">{ward.activeCases}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="text-lg font-display font-bold text-foreground">{ward.totalCases}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3" /></p>
          <p className="text-lg font-display font-bold text-foreground">{(ward.population / 1000).toFixed(0)}K</p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1 text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
        <TrendingUp className="w-3 h-3" /> View Details →
      </div>
    </Link>
  </motion.div>
);

export default WardCard;
