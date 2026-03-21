import FacilityCard from "@/components/dashboard/FacilityCard";
import HealthMap from "@/components/maps/HealthMap";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { HEALTH_FACILITIES, SUB_DISTRICTS } from "@/data/realData";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Building2, Search } from "lucide-react";
import { useState } from "react";

const FacilitiesPage = () => {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const { data: facilitiesData } = useQuery({
    queryKey: ["facilities"],
    queryFn: api.facilities,
  });
  const { data: subDistrictsData } = useQuery({
    queryKey: ["subDistricts"],
    queryFn: api.subDistricts,
  });
  const facilities = facilitiesData ?? HEALTH_FACILITIES;
  const subDistricts = subDistrictsData ?? SUB_DISTRICTS;

  const filtered = facilities.filter(h => {
    const matchesSearch = h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.type.toLowerCase().includes(search.toLowerCase()) ||
      h.subDistrictName.toLowerCase().includes(search.toLowerCase());
    const matchesType = !selectedType || h.type === selectedType;
    return matchesSearch && matchesType;
  });

  const facilityTypes = ["SDH", "CHC", "PHC", "SC"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="page-header">
        <div className="page-header-icon bg-gradient-to-br from-blue-500 to-indigo-600">
          <Building2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">आरोग्य सुविधा / Health Facilities</h1>
          <p className="text-muted-foreground text-sm">
            सोलापूर जिल्ह्यातील SDH, CHC, PHC आणि SC / SDH, CHC, PHC, and Sub-Centers across Solapur District
          </p>
        </div>
      </motion.div>

      {/* Map */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="h-[320px] glass-card rounded-2xl overflow-hidden"
      >
        <HealthMap 
          subDistricts={subDistricts}
          facilities={facilities}
          showSubDistricts={false}
          showFacilities={true}
        />
      </motion.div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="नाव, प्रकार किंवा उपजिल्ह्यानुसार शोधा... / Search by name, type, or sub-district..." 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
            className="pl-10" 
          />
        </div>
        <div className="flex gap-2">
          <Badge 
            variant={selectedType === null ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setSelectedType(null)}
          >
            सर्व / All ({facilities.length})
          </Badge>
          {facilityTypes.map(type => (
            <Badge 
              key={type}
              variant={selectedType === type ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedType(selectedType === type ? null : type)}
            >
              {type} ({facilities.filter(f => f.type === type).length})
            </Badge>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((h, i) => <FacilityCard key={h.id} facility={h} index={i} />)}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-muted-foreground glass-card rounded-2xl">
          <p className="text-lg font-semibold">कोणत्याही सुविधा सापडल्या नाहीत</p>
          <p className="text-sm">No facilities found matching your search / तुमच्या शोधशी जुळणाऱ्या कोणत्याही सुविधा सापडल्या नाहीत</p>
        </div>
      )}
    </div>
  );
};

export default FacilitiesPage;
