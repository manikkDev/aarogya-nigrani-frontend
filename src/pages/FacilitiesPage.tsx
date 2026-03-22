import LanguageDropdown from "@/components/citizen/LanguageDropdown";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { HEALTH_FACILITIES, SUB_DISTRICTS } from "@/data/realData";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/services/api";
import type { HealthFacility } from "@/types/health";
import { GoogleMap, InfoWindow, Marker, HeatmapLayer, useJsApiLoader } from "@react-google-maps/api";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bed,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  Flame,
  Layers,
  MapPin,
  Navigation,
  Package,
  Phone,
  Pill,
  Search,
  Stethoscope,
  Syringe,
  Users,
  X,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";

/* ═══════════════════════════════════════════
   Config & Constants
   ═══════════════════════════════════════════ */

const LIBS: ("places" | "visualization")[] = ["places", "visualization"];
const MAP_CENTER = { lat: 17.6599, lng: 75.9064 };

const TYPE_CONFIG: Record<string, { label: string; fullName: string; color: string; markerColor: string; icon: typeof Building2 }> = {
  SDH: { label: "SDH", fullName: "Sub-District Hospital", color: "bg-indigo-100 text-indigo-700 border-indigo-300 dark:bg-indigo-500/15 dark:text-indigo-400 dark:border-indigo-500/30", markerColor: "#6366f1", icon: Building2 },
  CHC: { label: "CHC", fullName: "Community Health Center", color: "bg-violet-100 text-violet-700 border-violet-300 dark:bg-violet-500/15 dark:text-violet-400 dark:border-violet-500/30", markerColor: "#8b5cf6", icon: Stethoscope },
  PHC: { label: "PHC", fullName: "Primary Health Center", color: "bg-sky-100 text-sky-700 border-sky-300 dark:bg-sky-500/15 dark:text-sky-400 dark:border-sky-500/30", markerColor: "#0ea5e9", icon: Activity },
  SC:  { label: "SC",  fullName: "Sub-Center", color: "bg-teal-100 text-teal-700 border-teal-300 dark:bg-teal-500/15 dark:text-teal-400 dark:border-teal-500/30", markerColor: "#14b8a6", icon: Syringe },
  UHC: { label: "UHC", fullName: "Urban Health Center", color: "bg-orange-100 text-orange-700 border-orange-300 dark:bg-orange-500/15 dark:text-orange-400 dark:border-orange-500/30", markerColor: "#f97316", icon: Building2 },
};

const STOCK_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  OK:  { bg: "bg-emerald-100 dark:bg-emerald-500/15", text: "text-emerald-700 dark:text-emerald-400", label: "In Stock" },
  Low: { bg: "bg-amber-100 dark:bg-amber-500/15", text: "text-amber-700 dark:text-amber-400", label: "Low Stock" },
  Out: { bg: "bg-red-100 dark:bg-red-500/15", text: "text-red-700 dark:text-red-400", label: "Out of Stock" },
};

const ITEMS_PER_PAGE = 6;

const mapStyles: google.maps.MapTypeStyle[] = [
  { featureType: "all", elementType: "geometry.fill", stylers: [{ saturation: -20 }] },
  { featureType: "water", elementType: "geometry.fill", stylers: [{ color: "#a8d5e5" }] },
  { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] },
];

/* ── Helper: occupancy color ── */
const occColor = (pct: number) =>
  pct >= 90 ? { text: "text-red-600 dark:text-red-400", bg: "bg-red-500", marker: "#ef4444", label: "Critical" }
  : pct >= 70 ? { text: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500", marker: "#f59e0b", label: "High" }
  : pct >= 50 ? { text: "text-blue-600 dark:text-blue-400", bg: "bg-blue-500", marker: "#3b82f6", label: "Moderate" }
  : { text: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500", marker: "#22c55e", label: "Good" };

/* ── Helper: directions URL ── */
const directionsUrl = (lat: number, lng: number) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

/* ═══════════════════════════════════════════
   Component
   ═══════════════════════════════════════════ */

const FacilitiesPage = () => {
  const { profile } = useAuth();
  const { t, lang } = useLanguage();
  const role = profile?.role || "citizen";
  const isCitizen = role === "citizen";

  /* ── State ── */
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFacility, setSelectedFacility] = useState<HealthFacility | null>(null);
  const [mapInfoFacility, setMapInfoFacility] = useState<HealthFacility | null>(null);
  const [page, setPage] = useState(1);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showSubDistricts, setShowSubDistricts] = useState(false);
  const [mapExpanded, setMapExpanded] = useState(false);

  /* ── Data ── */
  const { data: facilitiesData } = useQuery({ queryKey: ["facilities"], queryFn: api.facilities });
  const { data: subDistrictsData } = useQuery({ queryKey: ["subDistricts"], queryFn: api.subDistricts });
  const facilities = facilitiesData ?? HEALTH_FACILITIES;
  const subDistricts = subDistrictsData ?? SUB_DISTRICTS;

  /* ── Google Maps ── */
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "",
    libraries: LIBS,
  });

  const onMapLoad = useCallback((_map: google.maps.Map) => {}, []);

  const heatmapData = useMemo(() => {
    if (!showHeatmap || typeof google === "undefined") return [];
    return subDistricts.map(sd => ({
      location: new google.maps.LatLng(sd.coordinates.lat, sd.coordinates.lng),
      weight: sd.riskLevel === "critical" ? 4 : sd.riskLevel === "high" ? 3 : sd.riskLevel === "medium" ? 2 : 1,
    }));
  }, [showHeatmap, subDistricts]);

  /* ── Derived stats ── */
  const stats = useMemo(() => {
    const totalBeds = facilities.reduce((s, f) => s + f.totalBeds, 0);
    const occupiedBeds = facilities.reduce((s, f) => s + f.occupiedBeds, 0);
    const stockAlerts = facilities.filter(f => f.medicineStock.some(m => m.status === "Out")).length;
    const is24x7 = facilities.filter(f => f.contact.timings.includes("24x7")).length;
    return { totalBeds, availableBeds: totalBeds - occupiedBeds, avgOccupancy: Math.round((occupiedBeds / totalBeds) * 100), stockAlerts, is24x7 };
  }, [facilities]);

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { all: facilities.length };
    facilities.forEach(f => { counts[f.type] = (counts[f.type] || 0) + 1; });
    return counts;
  }, [facilities]);

  /* ── Filtered list ── */
  const filtered = useMemo(() => {
    return facilities
      .filter(f => activeTab === "all" || f.type === activeTab)
      .filter(f => !searchQuery || f.name.toLowerCase().includes(searchQuery.toLowerCase()) || f.subDistrictName.toLowerCase().includes(searchQuery.toLowerCase()) || f.type.toLowerCase().includes(searchQuery.toLowerCase()))
      .sort((a, b) => {
        const aOcc = a.totalBeds > 0 ? a.occupiedBeds / a.totalBeds : 0;
        const bOcc = b.totalBeds > 0 ? b.occupiedBeds / b.totalBeds : 0;
        return aOcc - bOcc; // Best availability first
      });
  }, [facilities, activeTab, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paged = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleTabChange = (tab: string) => { setActiveTab(tab); setPage(1); };

  const tabs = [
    { key: "all", label: "All Facilities" },
    { key: "SDH", label: "SDH" },
    { key: "CHC", label: "CHC" },
    { key: "PHC", label: "PHC" },
    { key: "SC", label: "SC" },
  ];

  /* ═══ Render ═══ */
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
      {/* ── Header ── */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
            <Building2 className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">
              {isCitizen ? t("facility.title") : "Health Facilities"}
              <span className="ml-3 text-sm px-2.5 py-1 rounded-full bg-primary/10 text-primary font-semibold align-middle">
                {facilities.length} {isCitizen ? (lang === "mr" ? "सुविधा" : lang === "hi" ? "सुविधाएं" : "facilities") : "facilities"}
              </span>
            </h1>
            <p className="text-muted-foreground text-sm">
              {isCitizen
                ? (lang === "mr" ? "सोलापूर जिल्ह्यातील रुग्णालये आणि आरोग्य केंद्रे शोधा" : lang === "hi" ? "सोलापुर जिले में अस्पताल और स्वास्थ्य केंद्र खोजें" : "Find hospitals and health centers across Solapur district")
                : "SDH, CHC, PHC, and Sub-Centers across Solapur District with real-time bed & stock status"}
            </p>
          </div>
        </div>
        {isCitizen && <LanguageDropdown />}
      </motion.div>

      {/* ── Summary Stats ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl p-3.5 bg-blue-50 dark:bg-blue-500/8 border border-blue-200 dark:border-blue-500/25">
          <div className="flex items-center gap-2 mb-1">
            <Building2 className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-semibold text-muted-foreground">{isCitizen ? (lang === "mr" ? "एकूण सुविधा" : lang === "hi" ? "कुल सुविधाएं" : "Total Facilities") : "Total Facilities"}</span>
          </div>
          <p className="text-2xl font-black text-blue-600 dark:text-blue-400">{facilities.length}</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">{stats.is24x7} open 24×7</p>
        </div>
        <div className="rounded-xl p-3.5 bg-emerald-50 dark:bg-emerald-500/8 border border-emerald-200 dark:border-emerald-500/25">
          <div className="flex items-center gap-2 mb-1">
            <Bed className="w-4 h-4 text-emerald-500" />
            <span className="text-xs font-semibold text-muted-foreground">{isCitizen ? (lang === "mr" ? "उपलब्ध बेड" : lang === "hi" ? "उपलब्ध बेड" : "Beds Available") : "Beds Available"}</span>
          </div>
          <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{stats.availableBeds}</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">{isCitizen ? (lang === "mr" ? `एकूण ${stats.totalBeds} पैकी` : lang === "hi" ? `कुल ${stats.totalBeds} में से` : `of ${stats.totalBeds} total`) : `${stats.avgOccupancy}% avg occupancy`}</p>
        </div>
        <div className="rounded-xl p-3.5 bg-amber-50 dark:bg-amber-500/8 border border-amber-200 dark:border-amber-500/25">
          <div className="flex items-center gap-2 mb-1">
            <Pill className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-semibold text-muted-foreground">{isCitizen ? (lang === "mr" ? "औषध सूचना" : lang === "hi" ? "दवाई अलर्ट" : "Medicine Alerts") : "Stock Alerts"}</span>
          </div>
          <p className="text-2xl font-black text-amber-600 dark:text-amber-400">{stats.stockAlerts}</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">{isCitizen ? (lang === "mr" ? "औषधांची कमतरता" : lang === "hi" ? "दवाई की कमी" : "medicines out of stock") : "facilities with stock-out"}</p>
        </div>
        <div className="rounded-xl p-3.5 bg-purple-50 dark:bg-purple-500/8 border border-purple-200 dark:border-purple-500/25">
          <div className="flex items-center gap-2 mb-1">
            <Stethoscope className="w-4 h-4 text-purple-500" />
            <span className="text-xs font-semibold text-muted-foreground">{isCitizen ? (lang === "mr" ? "सेवा प्रकार" : lang === "hi" ? "सेवा प्रकार" : "Service Types") : "Facility Types"}</span>
          </div>
          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
            {Object.keys(TYPE_CONFIG).filter(k => typeCounts[k]).map(k => (
              <span key={k} className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold border ${TYPE_CONFIG[k].color}`}>
                {k}: {typeCounts[k]}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Enhanced Map ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="relative">
        <div className={`rounded-2xl overflow-hidden border border-border/50 shadow-sm transition-all ${mapExpanded ? "h-[520px]" : "h-[360px]"}`}>
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={{ width: "100%", height: "100%", borderRadius: "1rem" }}
              center={MAP_CENTER} zoom={10} onLoad={onMapLoad}
              options={{ disableDefaultUI: false, zoomControl: true, mapTypeControl: false, streetViewControl: false, fullscreenControl: true, styles: mapStyles }}>
              {/* Facility markers — color-coded by bed occupancy */}
              {facilities.filter(f => activeTab === "all" || f.type === activeTab).map(f => {
                const occ = f.totalBeds > 0 ? Math.round((f.occupiedBeds / f.totalBeds) * 100) : 0;
                const oc = occColor(occ);
                const hasStockIssue = f.medicineStock.some(m => m.status === "Out");
                return (
                  <Marker key={f.id}
                    position={{ lat: f.coordinates.lat, lng: f.coordinates.lng }}
                    onClick={() => setMapInfoFacility(f)}
                    icon={{
                      path: google.maps.SymbolPath.CIRCLE,
                      scale: f.type === "SDH" ? 12 : f.type === "CHC" ? 10 : f.type === "PHC" ? 8 : 6,
                      fillColor: hasStockIssue ? "#ef4444" : oc.marker,
                      fillOpacity: 0.9,
                      strokeColor: hasStockIssue ? "#dc2626" : "#ffffff",
                      strokeWeight: hasStockIssue ? 3 : 2,
                    }}
                    title={`${f.name} — ${occ}% occupied`}
                  />
                );
              })}

              {/* Sub-district risk circles */}
              {showSubDistricts && subDistricts.map(sd => (
                <Marker key={sd.id}
                  position={{ lat: sd.coordinates.lat, lng: sd.coordinates.lng }}
                  icon={{
                    path: google.maps.SymbolPath.CIRCLE,
                    scale: 18,
                    fillColor: sd.riskLevel === "critical" ? "#dc2626" : sd.riskLevel === "high" ? "#ef4444" : sd.riskLevel === "medium" ? "#f59e0b" : "#22c55e",
                    fillOpacity: 0.25,
                    strokeColor: sd.riskLevel === "critical" ? "#dc2626" : sd.riskLevel === "high" ? "#ef4444" : sd.riskLevel === "medium" ? "#f59e0b" : "#22c55e",
                    strokeWeight: 2,
                  }}
                  title={`${sd.name} — ${sd.riskLevel} risk`}
                />
              ))}

              {/* Heatmap */}
              {showHeatmap && heatmapData.length > 0 && (
                <HeatmapLayer data={heatmapData} options={{ radius: 40, opacity: 0.5 }} />
              )}

              {/* Info window on marker click */}
              {mapInfoFacility && (
                <InfoWindow
                  position={{ lat: mapInfoFacility.coordinates.lat, lng: mapInfoFacility.coordinates.lng }}
                  onCloseClick={() => setMapInfoFacility(null)}>
                  <div className="p-2 min-w-[240px] max-w-[300px]">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-sm text-gray-900">{mapInfoFacility.name}</h3>
                      <span className="shrink-0 px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-700">{mapInfoFacility.type}</span>
                    </div>
                    <div className="space-y-1.5 text-xs text-gray-600">
                      <div className="flex items-center gap-1.5"><MapPin className="w-3 h-3" /> {mapInfoFacility.subDistrictName}</div>
                      <div className="flex items-center gap-1.5">
                        <Bed className="w-3 h-3" />
                        <span>Beds: {mapInfoFacility.totalBeds - mapInfoFacility.occupiedBeds} / {mapInfoFacility.totalBeds} available</span>
                      </div>
                      <div className="flex items-center gap-1.5"><Phone className="w-3 h-3" /> {mapInfoFacility.contact.phone}</div>
                      <div className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {mapInfoFacility.contact.timings}</div>
                      {mapInfoFacility.medicineStock.some(m => m.status !== "OK") && (
                        <div className="flex items-center gap-1.5 text-red-600 font-semibold">
                          <AlertTriangle className="w-3 h-3" /> Medicine shortage
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2 mt-3 pt-2 border-t border-gray-200">
                      <button onClick={(e) => { e.stopPropagation(); setSelectedFacility(mapInfoFacility); setMapInfoFacility(null); }}
                        className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-md bg-indigo-600 text-white text-[11px] font-bold hover:bg-indigo-700 transition">
                        <Eye className="w-3 h-3" /> Details
                      </button>
                      <a href={directionsUrl(mapInfoFacility.coordinates.lat, mapInfoFacility.coordinates.lng)} target="_blank" rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-md bg-emerald-600 text-white text-[11px] font-bold hover:bg-emerald-700 transition">
                        <Navigation className="w-3 h-3" /> Directions
                      </a>
                    </div>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          ) : (
            <div className="flex items-center justify-center h-full bg-muted/30 animate-pulse">
              <div className="text-center"><MapPin className="w-10 h-10 text-primary/30 mx-auto mb-2 animate-bounce" /><p className="text-sm text-muted-foreground">Loading map...</p></div>
            </div>
          )}
        </div>

        {/* Map Controls Overlay */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10">
          <button onClick={() => setMapExpanded(!mapExpanded)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-card/95 backdrop-blur-sm border border-border shadow-md text-xs font-semibold hover:bg-card transition">
            {mapExpanded ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {mapExpanded ? "Collapse" : "Expand"}
          </button>
          <button onClick={() => setShowHeatmap(!showHeatmap)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg backdrop-blur-sm border shadow-md text-xs font-semibold transition ${showHeatmap ? "bg-red-500 text-white border-red-600" : "bg-card/95 border-border text-foreground hover:bg-card"}`}>
            <Flame className="w-3.5 h-3.5" /> Risk Heatmap
          </button>
          <button onClick={() => setShowSubDistricts(!showSubDistricts)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg backdrop-blur-sm border shadow-md text-xs font-semibold transition ${showSubDistricts ? "bg-blue-500 text-white border-blue-600" : "bg-card/95 border-border text-foreground hover:bg-card"}`}>
            <Layers className="w-3.5 h-3.5" /> Sub-Districts
          </button>
        </div>

        {/* Map Legend */}
        <div className="absolute bottom-3 left-3 bg-card/95 backdrop-blur-sm border border-border shadow-lg p-3 rounded-xl text-xs z-10">
          <p className="font-bold mb-2 text-foreground">{isCitizen ? (lang === "mr" ? "नकाशा संदर्भ" : lang === "hi" ? "मानचित्र संदर्भ" : "Map Legend") : "Map Legend"}</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500" /><span>{isCitizen ? (lang === "mr" ? "बेड उपलब्ध" : lang === "hi" ? "बेड उपलब्ध" : "Beds Available") : "Good Availability"}</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500" /><span>{isCitizen ? (lang === "mr" ? "मध्यम" : lang === "hi" ? "मध्यम" : "Moderate") : "50-70% Occupied"}</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500" /><span>{isCitizen ? (lang === "mr" ? "कमी उपलब्ध" : lang === "hi" ? "कम उपलब्ध" : "Limited") : "70-90% Occupied"}</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500" /><span>{isCitizen ? (lang === "mr" ? "जवळजवळ भरलेले" : lang === "hi" ? "लगभग भरा हुआ" : "Almost Full") : "90%+ / Stock-out"}</span></div>
          </div>
          <div className="mt-1.5 pt-1.5 border-t border-border/50 space-y-1">
            <p className="text-[10px] text-muted-foreground">{isCitizen ? (lang === "mr" ? "मोठे वर्तुळ = मोठे रुग्णालय" : lang === "hi" ? "बड़ा वृत्त = बड़ा अस्पताल" : "Bigger = Larger facility") : "Size = Facility tier (SDH > CHC > PHC > SC)"}</p>
            <p className="text-[10px] text-muted-foreground">{isCitizen ? (lang === "mr" ? "लाल किनार = औषध कमतरता" : lang === "hi" ? "लाल बॉर्डर = दवाई की कमी" : "Red border = Medicine shortage") : "Red stroke = Stock-out alert"}</p>
          </div>
        </div>
      </motion.div>

      {/* ── Type Tabs + Search ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="space-y-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
          {tabs.map(tab => {
            const isActive = activeTab === tab.key;
            const TypeIcon = tab.key === "all" ? Building2 : (TYPE_CONFIG[tab.key]?.icon || Building2);
            return (
              <button key={tab.key} onClick={() => handleTabChange(tab.key)}
                className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive ? "bg-primary text-primary-foreground shadow-md" : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}>
                <TypeIcon className="w-4 h-4" />
                {tab.key === "all" ? (isCitizen ? (lang === "mr" ? "सर्व" : lang === "hi" ? "सभी" : "All") : "All") : tab.label}
                {tab.key !== "all" && <span className="text-[10px] opacity-70">({TYPE_CONFIG[tab.key]?.fullName})</span>}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/20" : "bg-background"}`}>
                  {typeCounts[tab.key] || 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input type="text" value={searchQuery} onChange={e => { setSearchQuery(e.target.value); setPage(1); }}
            placeholder={isCitizen ? (lang === "mr" ? "रुग्णालय शोधा..." : lang === "hi" ? "अस्पताल खोजें..." : "Search hospitals...") : "Search by name, type, or sub-district..."}
            className="w-full h-11 pl-11 pr-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-muted transition">
              <X className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          )}
        </div>
      </motion.div>

      {/* ── Facility Rows ── */}
      <AnimatePresence mode="wait">
        <motion.div key={`${activeTab}-${page}-${searchQuery}`}
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
          className="space-y-2.5">
          {paged.map((f, i) => {
            const occ = f.totalBeds > 0 ? Math.round((f.occupiedBeds / f.totalBeds) * 100) : 0;
            const oc = occColor(occ);
            const available = f.totalBeds - f.occupiedBeds;
            const stockIssues = f.medicineStock.filter(m => m.status !== "OK");
            const tc = TYPE_CONFIG[f.type] || TYPE_CONFIG.SDH;

            return (
              <motion.div key={f.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                className="group rounded-xl border border-border/50 bg-background/50 p-4 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                onClick={() => setSelectedFacility(f)}>
                <div className="flex items-start gap-3">
                  {/* Type badge */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${tc.color}`}>
                    <tc.icon className="w-6 h-6" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-sm text-foreground">{f.name}</h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="w-3 h-3" />{f.subDistrictName}</span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="w-3 h-3" />{f.contact.timings}</span>
                        </div>
                      </div>
                      <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold border ${tc.color}`}>{f.type}</span>
                    </div>

                    {/* Stats row */}
                    <div className="flex flex-wrap items-center gap-3 mt-2.5">
                      {/* Bed bar */}
                      <div className="flex items-center gap-2 min-w-[160px]">
                        <Bed className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-[11px] mb-0.5">
                            <span className="text-muted-foreground">{isCitizen ? (lang === "mr" ? "बेड" : lang === "hi" ? "बेड" : "Beds") : "Beds"}</span>
                            <span className={`font-bold ${oc.text}`}>{available} / {f.totalBeds}</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                            <div className={`h-full rounded-full ${oc.bg} transition-all`} style={{ width: `${occ}%` }} />
                          </div>
                        </div>
                      </div>

                      {/* Stock status */}
                      {stockIssues.length > 0 ? (
                        <span className="flex items-center gap-1 text-[11px] font-semibold text-red-600 dark:text-red-400">
                          <Package className="w-3.5 h-3.5" /> {stockIssues.length} {isCitizen ? (lang === "mr" ? "औषध कमतरता" : lang === "hi" ? "दवाई कमी" : "shortage") : "stock issue(s)"}
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" /> {isCitizen ? (lang === "mr" ? "सर्व औषधे उपलब्ध" : lang === "hi" ? "सभी दवाइयां उपलब्ध" : "All medicines available") : "Stock OK"}
                        </span>
                      )}

                      {/* Phone — visible shortcut for citizens */}
                      {isCitizen && (
                        <a href={`tel:${f.contact.phone}`} onClick={e => e.stopPropagation()}
                          className="flex items-center gap-1 text-[11px] font-bold text-primary hover:underline ml-auto">
                          <Phone className="w-3.5 h-3.5" /> {f.contact.phone}
                        </a>
                      )}

                      {/* Admin: performance mini stats */}
                      {!isCitizen && (
                        <div className="flex items-center gap-3 ml-auto text-[11px] text-muted-foreground">
                          <span title="OPD"><Activity className="w-3 h-3 inline mr-0.5" />{f.performance.opdAttendance.toLocaleString()}</span>
                          <span title="IPD"><Users className="w-3 h-3 inline mr-0.5" />{f.performance.ipdAttendance}</span>
                          <span title="Deliveries"><Stethoscope className="w-3 h-3 inline mr-0.5" />{f.performance.deliveries}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* ── Empty ── */}
      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground glass-card rounded-2xl">
          <Building2 className="w-12 h-12 text-primary/30 mx-auto mb-3" />
          <p className="text-lg font-semibold">{isCitizen ? (lang === "mr" ? "सुविधा सापडल्या नाहीत" : lang === "hi" ? "कोई सुविधा नहीं मिली" : "No facilities found") : "No facilities match your filters"}</p>
        </div>
      )}

      {/* ── Pagination ── */}
      {totalPages > 1 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center gap-2 pt-2">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium border border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition">
            <ArrowLeft className="w-4 h-4" /> {isCitizen ? (lang === "mr" ? "मागे" : lang === "hi" ? "पीछे" : "Prev") : "Prev"}
          </button>
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                className={`w-9 h-9 rounded-lg text-sm font-semibold transition ${p === page ? "bg-primary text-primary-foreground shadow-md" : "hover:bg-muted text-muted-foreground"}`}>
                {p}
              </button>
            ))}
          </div>
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium border border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition">
            {isCitizen ? (lang === "mr" ? "पुढे" : lang === "hi" ? "आगे" : "Next") : "Next"} <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      )}

      {/* ═══ Facility Detail Dialog ═══ */}
      <Dialog open={selectedFacility !== null} onOpenChange={() => setSelectedFacility(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {selectedFacility && (() => {
            const f = selectedFacility;
            const occ = f.totalBeds > 0 ? Math.round((f.occupiedBeds / f.totalBeds) * 100) : 0;
            const oc = occColor(occ);
            const tc = TYPE_CONFIG[f.type] || TYPE_CONFIG.SDH;

            return (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${tc.color}`}>
                      <tc.icon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="text-lg font-bold">{f.name}</p>
                      <p className="text-xs text-muted-foreground font-normal">{tc.fullName} • {f.subDistrictName}</p>
                    </div>
                  </DialogTitle>
                  <DialogDescription className="sr-only">Facility details</DialogDescription>
                </DialogHeader>

                <div className="space-y-4 mt-2">
                  {/* Quick Actions */}
                  <div className="flex gap-2">
                    <a href={`tel:${f.contact.phone}`}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition">
                      <Phone className="w-4 h-4" /> {isCitizen ? (lang === "mr" ? "कॉल करा" : lang === "hi" ? "कॉल करें" : "Call Now") : "Call"}
                    </a>
                    <a href={directionsUrl(f.coordinates.lat, f.coordinates.lng)} target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 transition">
                      <Navigation className="w-4 h-4" /> {isCitizen ? (lang === "mr" ? "दिशा पहा" : lang === "hi" ? "दिशा देखें" : "Get Directions") : "Directions"}
                    </a>
                  </div>

                  {/* Bed Occupancy */}
                  <div className="p-4 rounded-xl bg-muted/30">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="flex items-center gap-2 font-bold text-sm">
                        <Bed className="w-4 h-4" /> {isCitizen ? (lang === "mr" ? "बेड उपलब्धता" : lang === "hi" ? "बेड उपलब्धता" : "Bed Availability") : "Bed Occupancy"}
                      </h4>
                      <span className={`text-sm font-black ${oc.text}`}>{f.totalBeds - f.occupiedBeds} {isCitizen ? (lang === "mr" ? "उपलब्ध" : lang === "hi" ? "उपलब्ध" : "available") : "available"}</span>
                    </div>
                    <div className="h-3 rounded-full bg-muted overflow-hidden mb-2">
                      <div className={`h-full rounded-full ${oc.bg} transition-all`} style={{ width: `${occ}%` }} />
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2 rounded-lg bg-background">
                        <p className="text-lg font-black text-foreground">{f.totalBeds}</p>
                        <p className="text-[10px] text-muted-foreground">{isCitizen ? (lang === "mr" ? "एकूण" : lang === "hi" ? "कुल" : "Total") : "Total"}</p>
                      </div>
                      <div className="p-2 rounded-lg bg-background">
                        <p className="text-lg font-black text-amber-600">{f.occupiedBeds}</p>
                        <p className="text-[10px] text-muted-foreground">{isCitizen ? (lang === "mr" ? "व्यापलेले" : lang === "hi" ? "भरे हुए" : "Occupied") : "Occupied"}</p>
                      </div>
                      <div className="p-2 rounded-lg bg-background">
                        <p className={`text-lg font-black ${oc.text}`}>{f.totalBeds - f.occupiedBeds}</p>
                        <p className="text-[10px] text-muted-foreground">{isCitizen ? (lang === "mr" ? "उपलब्ध" : lang === "hi" ? "उपलब्ध" : "Available") : "Available"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Services */}
                  <div className="p-4 rounded-xl bg-muted/30">
                    <h4 className="flex items-center gap-2 font-bold text-sm mb-3">
                      <Stethoscope className="w-4 h-4 text-primary" /> {isCitizen ? (lang === "mr" ? "सेवा" : lang === "hi" ? "सेवाएं" : "Services") : "Services Available"}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {f.services.map(s => (
                        <span key={s} className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-semibold border border-primary/20">{s}</span>
                      ))}
                    </div>
                  </div>

                  {/* Medicine Stock */}
                  <div className="p-4 rounded-xl bg-muted/30">
                    <h4 className="flex items-center gap-2 font-bold text-sm mb-3">
                      <Pill className="w-4 h-4 text-amber-500" /> {isCitizen ? (lang === "mr" ? "औषध उपलब्धता" : lang === "hi" ? "दवाई उपलब्धता" : "Medicine Availability") : "Medicine Stock Status"}
                    </h4>
                    <div className="space-y-2">
                      {f.medicineStock.map(med => {
                        const sc = STOCK_COLORS[med.status];
                        return (
                          <div key={med.name} className="flex items-center justify-between p-2.5 rounded-lg bg-background">
                            <span className="text-sm font-medium">{med.name}</span>
                            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${sc.bg} ${sc.text}`}>
                              {med.status === "OK" ? (isCitizen ? (lang === "mr" ? "✅ उपलब्ध" : lang === "hi" ? "✅ उपलब्ध" : "✅ Available") : "✅ In Stock")
                               : med.status === "Low" ? (isCitizen ? (lang === "mr" ? "⚠️ कमी" : lang === "hi" ? "⚠️ कम" : "⚠️ Low") : "⚠️ Low Stock")
                               : (isCitizen ? (lang === "mr" ? "❌ उपलब्ध नाही" : lang === "hi" ? "❌ उपलब्ध नहीं" : "❌ Out of Stock") : "❌ Out of Stock")}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Performance — Admin/Staff only */}
                  {!isCitizen && (
                    <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                      <h4 className="flex items-center gap-2 font-bold text-sm mb-3">
                        <Activity className="w-4 h-4 text-primary" /> Performance Metrics
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {[
                          { label: "OPD Attendance", value: f.performance.opdAttendance.toLocaleString(), icon: Users },
                          { label: "IPD Attendance", value: f.performance.ipdAttendance.toLocaleString(), icon: Bed },
                          { label: "Deliveries", value: f.performance.deliveries.toString(), icon: Stethoscope },
                          { label: "Major Operations", value: f.performance.majorOperations.toString(), icon: Activity },
                          { label: "Minor Operations", value: f.performance.minorOperations.toString(), icon: Activity },
                        ].map(stat => (
                          <div key={stat.label} className="p-3 rounded-lg bg-background text-center">
                            <stat.icon className="w-4 h-4 mx-auto mb-1 text-primary" />
                            <p className="text-lg font-black text-foreground">{stat.value}</p>
                            <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Contact */}
                  <div className="p-4 rounded-xl bg-muted/30">
                    <h4 className="flex items-center gap-2 font-bold text-sm mb-3">
                      <Phone className="w-4 h-4" /> {isCitizen ? (lang === "mr" ? "संपर्क माहिती" : lang === "hi" ? "संपर्क जानकारी" : "Contact Information") : "Contact"}
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 p-2.5 rounded-lg bg-background">
                        <Phone className="w-4 h-4 text-primary" />
                        <div className="flex-1">
                          <p className="text-xs text-muted-foreground">{isCitizen ? (lang === "mr" ? "फोन" : lang === "hi" ? "फोन" : "Phone") : "Phone"}</p>
                          <a href={`tel:${f.contact.phone}`} className="text-sm font-bold text-primary hover:underline">{f.contact.phone}</a>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2.5 rounded-lg bg-background">
                        <Clock className="w-4 h-4 text-primary" />
                        <div className="flex-1">
                          <p className="text-xs text-muted-foreground">{isCitizen ? (lang === "mr" ? "वेळ" : lang === "hi" ? "समय" : "Timings") : "Operating Hours"}</p>
                          <p className="text-sm font-bold">{f.contact.timings}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2.5 rounded-lg bg-background">
                        <MapPin className="w-4 h-4 text-primary" />
                        <div className="flex-1">
                          <p className="text-xs text-muted-foreground">{isCitizen ? (lang === "mr" ? "ठिकाण" : lang === "hi" ? "स्थान" : "Location") : "Location"}</p>
                          <p className="text-sm font-bold">{f.subDistrictName}, Solapur District</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Open in Google Maps button */}
                  <a href={directionsUrl(f.coordinates.lat, f.coordinates.lng)} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl border-2 border-primary text-primary font-bold text-sm hover:bg-primary hover:text-primary-foreground transition">
                    <ExternalLink className="w-4 h-4" /> {isCitizen ? (lang === "mr" ? "Google Maps वर पहा" : lang === "hi" ? "Google Maps पर देखें" : "Open in Google Maps") : "Open in Google Maps"}
                  </a>
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FacilitiesPage;
