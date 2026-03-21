import { Badge } from "@/components/ui/badge";
import type { HealthFacility, SubDistrict } from "@/types/health";
import { GoogleMap, HeatmapLayer, InfoWindow, Marker, useJsApiLoader } from "@react-google-maps/api";
import { motion } from "framer-motion";
import { AlertTriangle, Building2, MapPin, Users } from "lucide-react";
import { useCallback, useMemo, useState } from "react";

interface HealthMapProps {
  subDistricts?: SubDistrict[];
  facilities?: HealthFacility[];
  center?: { lat: number; lng: number };
  zoom?: number;
  showSubDistricts?: boolean;
  showFacilities?: boolean;
  showHeatmap?: boolean;
  onSubDistrictClick?: (subDistrict: SubDistrict) => void;
  onFacilityClick?: (facility: HealthFacility) => void;
}

const mapContainerStyle = {
  width: "100%",
  height: "100%",
  minHeight: "400px",
  borderRadius: "0.75rem"
};

const defaultCenter = { lat: 17.6599, lng: 75.9064 }; // Solapur center

const mapOptions: google.maps.MapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  mapTypeControl: false,
  streetViewControl: false,
  fullscreenControl: true,
  styles: [
    {
      featureType: "all",
      elementType: "geometry.fill",
      stylers: [{ saturation: -20 }]
    },
    {
      featureType: "water",
      elementType: "geometry.fill",
      stylers: [{ color: "#a8d5e5" }]
    }
  ]
};

const riskColors = {
  low: "#22c55e",
  medium: "#f59e0b",
  high: "#ef4444",
  critical: "#dc2626"
};

const facilityColors = {
  SDH: "#6366f1",
  CHC: "#8b5cf6",
  PHC: "#0ea5e9",
  SC: "#14b8a6",
  UHC: "#f97316"
};

const HealthMap = ({
  subDistricts = [],
  facilities = [],
  center = defaultCenter,
  zoom = 10,
  showSubDistricts = true,
  showFacilities = true,
  showHeatmap = false,
  onSubDistrictClick,
  onFacilityClick
}: HealthMapProps) => {
  const [selectedSubDistrict, setSelectedSubDistrict] = useState<SubDistrict | null>(null);
  const [selectedFacility, setSelectedFacility] = useState<HealthFacility | null>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "",
    libraries: ["places", "visualization"]
  });

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  const handleSubDistrictClick = (subDistrict: SubDistrict) => {
    setSelectedSubDistrict(subDistrict);
    setSelectedFacility(null);
    onSubDistrictClick?.(subDistrict);
  };

  const handleFacilityClick = (facility: HealthFacility) => {
    setSelectedFacility(facility);
    setSelectedSubDistrict(null);
    onFacilityClick?.(facility);
  };

  const heatmapData = useMemo(() => {
    if (!showHeatmap || typeof google === "undefined") return [];
    return subDistricts.map((sd) => {
      const weight = sd.riskLevel === "critical" ? 4 : sd.riskLevel === "high" ? 3 : sd.riskLevel === "medium" ? 2 : 1;
      return { location: new google.maps.LatLng(sd.coordinates.lat, sd.coordinates.lng), weight };
    });
  }, [showHeatmap, subDistricts]);

  if (loadError) {
    return (
      <div className="flex items-center justify-center min-h-[400px] glass-card rounded-xl">
        <div className="text-center">
          <MapPin className="w-12 h-12 text-destructive/50 mx-auto mb-3" />
          <p className="text-muted-foreground">Error loading map</p>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[400px] glass-card rounded-xl animate-pulse">
        <div className="text-center">
          <MapPin className="w-12 h-12 text-primary/30 mx-auto mb-3 animate-bounce" />
          <p className="text-muted-foreground">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative"
    >
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={zoom}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={mapOptions}
      >
        {showHeatmap && heatmapData.length > 0 && (
          <HeatmapLayer data={heatmapData} options={{ radius: 35, opacity: 0.6 }} />
        )}
        {/* Sub-District Markers */}
        {showSubDistricts && subDistricts.map((sd) => (
          <Marker
            key={sd.id}
            position={{ lat: sd.coordinates.lat, lng: sd.coordinates.lng }}
            onClick={() => handleSubDistrictClick(sd)}
            icon={{
              path: google.maps.SymbolPath.CIRCLE,
              scale: 12,
              fillColor: riskColors[sd.riskLevel],
              fillOpacity: 0.8,
              strokeColor: "#fff",
              strokeWeight: 2
            }}
            title={sd.name}
          />
        ))}

        {/* Facility Markers */}
        {showFacilities && facilities.map((facility) => (
          <Marker
            key={facility.id}
            position={{ lat: facility.coordinates.lat, lng: facility.coordinates.lng }}
            onClick={() => handleFacilityClick(facility)}
            icon={{
              path: google.maps.SymbolPath.BACKWARD_CLOSED_ARROW,
              scale: 6,
              fillColor: facilityColors[facility.type],
              fillOpacity: 0.9,
              strokeColor: "#fff",
              strokeWeight: 1.5
            }}
            title={facility.name}
          />
        ))}

        {/* Sub-District Info Window */}
        {selectedSubDistrict && (
          <InfoWindow
            position={{
              lat: selectedSubDistrict.coordinates.lat,
              lng: selectedSubDistrict.coordinates.lng
            }}
            onCloseClick={() => setSelectedSubDistrict(null)}
          >
            <div className="p-3 min-w-[260px]">
              <h3 className="font-semibold text-foreground mb-3 text-base">{selectedSubDistrict.name}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground">Population: <span className="font-medium">{selectedSubDistrict.population.toLocaleString()}</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" style={{ color: riskColors[selectedSubDistrict.riskLevel] }} />
                  <span className="text-foreground">Risk Level: <span className="font-medium capitalize">{selectedSubDistrict.riskLevel}</span></span>
                </div>
                <div className="mt-3 pt-3 border-t border-border space-y-1.5">
                  <p className="text-sm text-foreground">
                    <span className="text-muted-foreground">OPD Attendance:</span> <span className="font-medium">{selectedSubDistrict.healthMetrics.opdAttendance.toLocaleString()}</span>
                  </p>
                  <p className="text-sm text-foreground">
                    <span className="text-muted-foreground">Immunization:</span> <span className="font-medium">{selectedSubDistrict.healthMetrics.immunizationCoverage}%</span>
                  </p>
                  <p className="text-sm text-foreground">
                    <span className="text-muted-foreground">ANC Registrations:</span> <span className="font-medium">{selectedSubDistrict.healthMetrics.ancRegistrations.toLocaleString()}</span>
                  </p>
                </div>
              </div>
            </div>
          </InfoWindow>
        )}

        {/* Facility Info Window */}
        {selectedFacility && (
          <InfoWindow
            position={{
              lat: selectedFacility.coordinates.lat,
              lng: selectedFacility.coordinates.lng
            }}
            onCloseClick={() => setSelectedFacility(null)}
          >
            <div className="p-3 min-w-[280px]">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="font-semibold text-foreground text-base flex-1">{selectedFacility.name}</h3>
                <Badge variant="outline" className="text-xs shrink-0">{selectedFacility.type}</Badge>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="text-foreground">{selectedFacility.subDistrictName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Bed Occupancy:</span>
                  <span className="font-medium text-foreground">{selectedFacility.occupiedBeds}/{selectedFacility.totalBeds}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded bg-primary/10 text-primary font-medium">
                    {Math.round((selectedFacility.occupiedBeds / selectedFacility.totalBeds) * 100)}%
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-border space-y-1.5">
                  <p className="text-sm text-foreground flex items-center gap-2">
                    <span className="text-muted-foreground">Phone:</span>
                    <span className="font-medium">{selectedFacility.contact.phone}</span>
                  </p>
                  <p className="text-sm text-foreground flex items-center gap-2">
                    <span className="text-muted-foreground">Hours:</span>
                    <span className="font-medium">{selectedFacility.contact.timings}</span>
                  </p>
                </div>
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm border border-border shadow-lg p-3 rounded-lg text-xs">
        <p className="font-semibold mb-2.5 text-foreground">Legend</p>
        <div className="space-y-1.5">
          {showSubDistricts && (
            <>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: riskColors.low }} />
                <span className="text-foreground">Low Risk</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: riskColors.medium }} />
                <span className="text-foreground">Medium Risk</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: riskColors.high }} />
                <span className="text-foreground">High Risk</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: riskColors.critical }} />
                <span className="text-foreground">Critical Risk</span>
              </div>
            </>
          )}
          {showFacilities && (
            <>
              <div className="mt-2 pt-2 border-t border-border" />
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: facilityColors.SDH }} />
                <span className="text-foreground">Sub-District Hospital</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: facilityColors.CHC }} />
                <span className="text-foreground">Community Health Center</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: facilityColors.PHC }} />
                <span className="text-foreground">Primary Health Center</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: facilityColors.SC }} />
                <span className="text-foreground">Sub-Center</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: facilityColors.UHC }} />
                <span className="text-foreground">Urban Health Center</span>
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default HealthMap;
