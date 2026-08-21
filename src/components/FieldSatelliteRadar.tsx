import React, { useState, useMemo } from "react";
import {
  Satellite,
  Compass,
  Layers,
  Zap,
  Play,
  Pause,
  RotateCcw,
  Download,
  AlertCircle,
  CheckCircle2,
  Activity,
  Sliders,
  Wind,
  Shield,
  MapPin,
  Flame,
  Droplets,
  Sprout
} from "lucide-react";
import { translations } from "../data/translations.ts";

interface FieldSatelliteRadarProps {
  currentLang?: string;
}

type SpectralBand = "ndvi" | "ndre" | "ndwi" | "thermal" | "rgb";

interface FieldParcel {
  id: string;
  name: string;
  nameTa: string;
  crop: string;
  acres: number;
  healthIndex: number; // 0 - 100
  avgNdvi: number;
  chlorophyllMgM2: number;
  waterStress: "Low (Well Hydrated)" | "Moderate Deficit" | "Critical Moisture Stress";
  nitrogenStatus: "Optimal" | "Sub-Optimal (Zone 3 Deficit)" | "Surplus";
  sectors: Array<{
    id: number;
    ndvi: number;
    ndre: number;
    ndwi: number;
    tempC: number;
    status: "Healthy" | "Alert" | "Warning";
    note: string;
    noteTa: string;
  }>;
}

const FIELD_PARCELS: FieldParcel[] = [
  {
    id: "parcel-banana",
    name: "Block 101: Grand Naine Banana Plantation",
    nameTa: "பிளாக் 101: ஜி9 வாழைத் தோட்டம்",
    crop: "Banana (Musa)",
    acres: 5.5,
    healthIndex: 86,
    avgNdvi: 0.78,
    chlorophyllMgM2: 46.2,
    waterStress: "Low (Well Hydrated)",
    nitrogenStatus: "Sub-Optimal (Zone 3 Deficit)",
    sectors: [
      { id: 1, ndvi: 0.82, ndre: 0.74, ndwi: 0.38, tempC: 27.2, status: "Healthy", note: "Vigorous cigar leaf emergence", noteTa: "செழிப்பான தார் வெளிப்பாடு" },
      { id: 2, ndvi: 0.80, ndre: 0.71, ndwi: 0.36, tempC: 27.8, status: "Healthy", note: "Uniform canopy density", noteTa: "சீரான இலைப்பரப்பு அடர்த்தி" },
      { id: 3, ndvi: 0.58, ndre: 0.44, ndwi: 0.18, tempC: 31.4, status: "Alert", note: "Sigatoka necrotic lesions detected", noteTa: "சிகடோகா இலைப்புள்ளி பூஞ்சாண தாக்குதல்" },
      { id: 4, ndvi: 0.84, ndre: 0.76, ndwi: 0.41, tempC: 26.9, status: "Healthy", note: "Optimal bunch formation", noteTa: "உயர்தர வாழைத்தார் திரட்சி" },
      { id: 5, ndvi: 0.74, ndre: 0.65, ndwi: 0.31, tempC: 28.5, status: "Healthy", note: "Normal transpiration", noteTa: "இயல்பான நீராவிப்போக்கு" },
      { id: 6, ndvi: 0.79, ndre: 0.70, ndwi: 0.35, tempC: 27.5, status: "Healthy", note: "Good root aeration", noteTa: "நல்ல வேர் காற்றோட்டம்" }
    ]
  },
  {
    id: "parcel-curry",
    name: "Block 102: Commercial Curry Leaf Agro-Grove",
    nameTa: "பிளாக் 102: கருவேப்பிலை நறுமண தோட்டம்",
    crop: "Curry Leaf (Murraya koenigii)",
    acres: 3.2,
    healthIndex: 91,
    avgNdvi: 0.83,
    chlorophyllMgM2: 52.8,
    waterStress: "Low (Well Hydrated)",
    nitrogenStatus: "Optimal",
    sectors: [
      { id: 1, ndvi: 0.85, ndre: 0.78, ndwi: 0.42, tempC: 26.8, status: "Healthy", note: "Dense aromatic flush", noteTa: "அடர் நறுமண புதிய தழை வளர்ச்சி" },
      { id: 2, ndvi: 0.82, ndre: 0.75, ndwi: 0.39, tempC: 27.1, status: "Healthy", note: "Post-pruning lateral branching", noteTa: "கவாத்துக்குப் பின் சிறந்த கிளைப்பு" },
      { id: 3, ndvi: 0.86, ndre: 0.79, ndwi: 0.44, tempC: 26.5, status: "Healthy", note: "Optimal dark emerald foliage", noteTa: "அடர் பச்சை ஆரோக்கிய இலைகள்" },
      { id: 4, ndvi: 0.66, ndre: 0.52, ndwi: 0.22, tempC: 30.1, status: "Warning", note: "Asian citrus psyllid cluster on new shoots", noteTa: "இளந்தளிர்களில் இலைப்பேன் கூட்டம்" },
      { id: 5, ndvi: 0.84, ndre: 0.76, ndwi: 0.40, tempC: 27.0, status: "Healthy", note: "Excellent oil synthesis", noteTa: "அதிக எண்ணெய் சத்து உற்பத்தி" },
      { id: 6, ndvi: 0.81, ndre: 0.73, ndwi: 0.37, tempC: 27.4, status: "Healthy", note: "Active vegetative growth", noteTa: "தொடர் தழை வளர்ச்சி" }
    ]
  },
  {
    id: "parcel-paddy",
    name: "Block 103: Cauvery Ponni Wetland Rice Basin",
    nameTa: "பிளாக் 103: காவிரி பொன்னி நெல் வயல்",
    crop: "Paddy (Oryza sativa)",
    acres: 8.0,
    healthIndex: 89,
    avgNdvi: 0.81,
    chlorophyllMgM2: 44.5,
    waterStress: "Low (Well Hydrated)",
    nitrogenStatus: "Optimal",
    sectors: [
      { id: 1, ndvi: 0.83, ndre: 0.76, ndwi: 0.65, tempC: 26.0, status: "Healthy", note: "Peak tillering", noteTa: "அதிக தூர்கள் வெடிப்பு" },
      { id: 2, ndvi: 0.81, ndre: 0.74, ndwi: 0.62, tempC: 26.2, status: "Healthy", note: "Adequate standing water layer", noteTa: "சரியான நீர் மட்டம்" },
      { id: 3, ndvi: 0.80, ndre: 0.72, ndwi: 0.60, tempC: 26.4, status: "Healthy", note: "Synchronous heading", noteTa: "சீரான கதிர் உருவாக்கம்" },
      { id: 4, ndvi: 0.78, ndre: 0.70, ndwi: 0.58, tempC: 26.8, status: "Healthy", note: "Healthy panicle initiation", noteTa: "கதிர் பருவம் தொடக்கம்" },
      { id: 5, ndvi: 0.82, ndre: 0.75, ndwi: 0.64, tempC: 26.1, status: "Healthy", note: "Zero blast lesions", noteTa: "குலைநோய் இல்லாத ஆரோக்கியம்" },
      { id: 6, ndvi: 0.84, ndre: 0.77, ndwi: 0.66, tempC: 25.9, status: "Healthy", note: "Optimal nitrogen absorption", noteTa: "முழுமையான தழைச்சத்து பயன்பாடு" }
    ]
  }
];

export const FieldSatelliteRadar: React.FC<FieldSatelliteRadarProps> = ({ currentLang = "en" }) => {
  const isTamil = currentLang === "ta";
  const t = translations[currentLang] || translations.en;

  // Selected Parcel & Spectral Band
  const [selectedParcelId, setSelectedParcelId] = useState<string>("parcel-banana");
  const [activeBand, setActiveBand] = useState<SpectralBand>("ndvi");
  const [selectedSectorId, setSelectedSectorId] = useState<number>(3);

  // Autonomous Drone Spray Planner State
  const [droneModel, setDroneModel] = useState<string>("agras-t40");
  const [swathWidthMeters, setSwathWidthMeters] = useState<number>(6.5);
  const [flightAltitudeMeters, setFlightAltitudeMeters] = useState<number>(2.5);
  const [flightSpeedMs, setFlightSpeedMs] = useState<number>(5.0);
  const [sprayVolumePerAcreL, setSprayVolumePerAcreL] = useState<number>(12);
  const [isDroneSimulating, setIsDroneSimulating] = useState<boolean>(false);
  const [droneStep, setDroneStep] = useState<number>(0);

  const currentParcel = FIELD_PARCELS.find((p) => p.id === selectedParcelId) || FIELD_PARCELS[0];
  const currentSector = currentParcel.sectors.find((s) => s.id === selectedSectorId) || currentParcel.sectors[0];

  // Drone Calculations
  const dronePlan = useMemo(() => {
    const totalAcreage = currentParcel.acres;
    const totalSprayMixNeededLiters = Math.round(totalAcreage * sprayVolumePerAcreL);
    
    // Standard tank sizes: Agras T40 = 40L, Kisan 10L = 10L, Heavy = 25L
    const tankCapacity = droneModel === "agras-t40" ? 40 : droneModel === "kisan-10l" ? 10 : 25;
    const refillsNeeded = Math.ceil(totalSprayMixNeededLiters / tankCapacity);

    // Speed: 5m/s with 6.5m swath = 32.5 m2/sec = 117,000 m2/hr = ~28.9 acres/hr theoretical
    const flightTimeMinutes = Math.round((totalAcreage * 4046.86) / (swathWidthMeters * flightSpeedMs * 60) * 1.35); // 35% margin for turns
    const batterySwaps = Math.max(1, Math.ceil(flightTimeMinutes / 12)); // 12 mins per flight battery

    return {
      totalAcreage,
      totalSprayMixNeededLiters,
      tankCapacity,
      refillsNeeded,
      flightTimeMinutes,
      batterySwaps,
      waypointsCount: Math.round(totalAcreage * 18),
      estimatedCo2SavedKg: (totalAcreage * 4.2).toFixed(1)
    };
  }, [currentParcel, sprayVolumePerAcreL, droneModel, swathWidthMeters, flightSpeedMs]);

  // Color generator for Sector cell based on active spectral band
  const getSectorColor = (sector: typeof currentParcel.sectors[0]) => {
    if (activeBand === "ndvi") {
      if (sector.ndvi >= 0.8) return "fill-emerald-500 hover:fill-emerald-400 stroke-emerald-300";
      if (sector.ndvi >= 0.7) return "fill-teal-500 hover:fill-teal-400 stroke-teal-300";
      if (sector.ndvi >= 0.6) return "fill-amber-500 hover:fill-amber-400 stroke-amber-300";
      return "fill-rose-500 hover:fill-rose-400 stroke-rose-300";
    }
    if (activeBand === "ndre") {
      if (sector.ndre >= 0.72) return "fill-emerald-600 hover:fill-emerald-500 stroke-emerald-300";
      if (sector.ndre >= 0.60) return "fill-teal-600 hover:fill-teal-500 stroke-teal-300";
      return "fill-amber-600 hover:fill-amber-500 stroke-amber-300";
    }
    if (activeBand === "ndwi") {
      if (sector.ndwi >= 0.4) return "fill-blue-500 hover:fill-blue-400 stroke-blue-300";
      if (sector.ndwi >= 0.25) return "fill-cyan-600 hover:fill-cyan-500 stroke-cyan-300";
      return "fill-amber-600 hover:fill-amber-500 stroke-amber-300";
    }
    if (activeBand === "thermal") {
      if (sector.tempC >= 31) return "fill-rose-600 hover:fill-rose-500 stroke-rose-300";
      if (sector.tempC >= 28) return "fill-amber-500 hover:fill-amber-400 stroke-amber-300";
      return "fill-sky-600 hover:fill-sky-500 stroke-sky-300";
    }
    // RGB true color
    return "fill-green-700 hover:fill-green-600 stroke-green-400";
  };

  // Simulate Drone Waypoints Flight
  const handleToggleSimulation = () => {
    if (isDroneSimulating) {
      setIsDroneSimulating(false);
    } else {
      setIsDroneSimulating(true);
      setDroneStep(0);
      let step = 0;
      const interval = setInterval(() => {
        step += 1;
        setDroneStep(step);
        if (step >= 6) {
          clearInterval(interval);
          setIsDroneSimulating(false);
        }
      }, 900);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="max-w-3xl relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold uppercase tracking-wider">
            <Satellite className="w-3.5 h-3.5" />
            {isTamil ? "செயற்கைக்கோள் பலநிறமாலை & ட்ரோன் ரேடார்" : "Multispectral Remote Sensing & Drone Flight Ops"}
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
            {t.satelliteRadarHeader}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {isTamil
              ? "விண்வெளி செயற்கைக்கோள் NDVI, NDRE குளோரோபில், NDWI நீர் அழுத்தம் மற்றும் தானியங்கி விவசாய ட்ரோன் தெளிப்பு பாதையை துல்லியமாக திட்டமிடுங்கள்."
              : "Inspect sub-meter satellite vegetation indices (NDVI, NDRE, NDWI), pinpoint localized canopy anomalies, and program autonomous drone spray missions with precision swath math."}
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Interactive Satellite Parcel & Spectral Layer Map (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Parcel & Layer Controls */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Parcel Selector */}
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <select
                  value={selectedParcelId}
                  onChange={(e) => {
                    setSelectedParcelId(e.target.value);
                    setSelectedSectorId(1);
                  }}
                  className="bg-slate-950 border border-slate-700 text-xs font-semibold text-slate-100 rounded-lg px-3 py-1.5 focus:outline-none focus:border-emerald-500"
                >
                  {FIELD_PARCELS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {isTamil ? p.nameTa : p.name} ({p.acres} Acres)
                    </option>
                  ))}
                </select>
              </div>

              {/* Spectral Band Switcher */}
              <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 overflow-x-auto">
                <button
                  onClick={() => setActiveBand("ndvi")}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap transition cursor-pointer ${
                    activeBand === "ndvi" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-400 hover:text-white"
                  }`}
                >
                  NDVI (Biomass)
                </button>
                <button
                  onClick={() => setActiveBand("ndre")}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap transition cursor-pointer ${
                    activeBand === "ndre" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-400 hover:text-white"
                  }`}
                >
                  NDRE (Chlorophyll)
                </button>
                <button
                  onClick={() => setActiveBand("ndwi")}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap transition cursor-pointer ${
                    activeBand === "ndwi" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-400 hover:text-white"
                  }`}
                >
                  NDWI (Water)
                </button>
                <button
                  onClick={() => setActiveBand("thermal")}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap transition cursor-pointer ${
                    activeBand === "thermal" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-400 hover:text-white"
                  }`}
                >
                  Thermal Heat
                </button>
              </div>
            </div>

            {/* Interactive SVG Field Parcel Map */}
            <div className="relative bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-hidden">
              {/* Telemetry HUD Grid lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 pointer-events-none" />

              {/* Map Header Overlay */}
              <div className="flex items-center justify-between text-xs text-slate-400 mb-3 relative z-10 font-mono">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  SENTINEL-2A MULTISPECTRAL FEED • 10m Ground Resolution
                </span>
                <span className="text-emerald-400 font-bold">
                  Active Layer: {activeBand.toUpperCase()}
                </span>
              </div>

              {/* SVG Polygon Parcel Grid */}
              <div className="relative z-10 flex justify-center items-center py-2">
                <svg viewBox="0 0 540 320" className="w-full max-w-xl h-auto drop-shadow-md">
                  {/* Field Boundary Outline */}
                  <polygon
                    points="30,40 510,30 490,290 50,280"
                    fill="#0f172a"
                    stroke="#334155"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />

                  {/* 6 Sub-Parcel Sectors */}
                  {/* Sector 1 (Top Left) */}
                  <polygon
                    points="45,55 195,50 190,155 45,155"
                    className={`${getSectorColor(currentParcel.sectors[0])} cursor-pointer transition-all stroke-1`}
                    onClick={() => setSelectedSectorId(1)}
                  />
                  <text x="100" y="105" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">
                    Zone 1 ({currentParcel.sectors[0].ndvi.toFixed(2)})
                  </text>

                  {/* Sector 2 (Top Mid) */}
                  <polygon
                    points="200,50 350,45 345,155 195,155"
                    className={`${getSectorColor(currentParcel.sectors[1])} cursor-pointer transition-all stroke-1`}
                    onClick={() => setSelectedSectorId(2)}
                  />
                  <text x="270" y="105" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">
                    Zone 2 ({currentParcel.sectors[1].ndvi.toFixed(2)})
                  </text>

                  {/* Sector 3 (Top Right - Anomaly Zone) */}
                  <polygon
                    points="355,45 495,40 485,155 350,155"
                    className={`${getSectorColor(currentParcel.sectors[2])} cursor-pointer transition-all stroke-1`}
                    onClick={() => setSelectedSectorId(3)}
                  />
                  <text x="420" y="105" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">
                    Zone 3 ({currentParcel.sectors[2].ndvi.toFixed(2)}) ⚠️
                  </text>

                  {/* Sector 4 (Bottom Left) */}
                  <polygon
                    points="45,160 190,160 185,265 60,265"
                    className={`${getSectorColor(currentParcel.sectors[3])} cursor-pointer transition-all stroke-1`}
                    onClick={() => setSelectedSectorId(4)}
                  />
                  <text x="100" y="215" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">
                    Zone 4 ({currentParcel.sectors[3].ndvi.toFixed(2)})
                  </text>

                  {/* Sector 5 (Bottom Mid) */}
                  <polygon
                    points="195,160 345,160 340,268 190,266"
                    className={`${getSectorColor(currentParcel.sectors[4])} cursor-pointer transition-all stroke-1`}
                    onClick={() => setSelectedSectorId(5)}
                  />
                  <text x="265" y="215" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">
                    Zone 5 ({currentParcel.sectors[4].ndvi.toFixed(2)})
                  </text>

                  {/* Sector 6 (Bottom Right) */}
                  <polygon
                    points="350,160 485,160 475,270 345,268"
                    className={`${getSectorColor(currentParcel.sectors[5])} cursor-pointer transition-all stroke-1`}
                    onClick={() => setSelectedSectorId(6)}
                  />
                  <text x="410" y="215" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">
                    Zone 6 ({currentParcel.sectors[5].ndvi.toFixed(2)})
                  </text>

                  {/* Drone Flight Path Overlay & Animation */}
                  {isDroneSimulating && (
                    <g className="transition-all duration-700">
                      {/* Flight Track Waypoints */}
                      <polyline
                        points="50,60 490,50 480,110 55,115 60,170 475,165 470,220 65,225 70,260 465,260"
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="2"
                        strokeDasharray="5 5"
                        opacity="0.85"
                      />
                      {/* Animated Spray Drone Icon */}
                      <circle
                        cx={60 + droneStep * 70}
                        cy={60 + (droneStep % 2 === 0 ? 0 : 50) + droneStep * 30}
                        r="9"
                        fill="#38bdf8"
                        stroke="#ffffff"
                        strokeWidth="2"
                        className="animate-pulse"
                      />
                      <circle
                        cx={60 + droneStep * 70}
                        cy={60 + (droneStep % 2 === 0 ? 0 : 50) + droneStep * 30}
                        r="18"
                        fill="#38bdf8"
                        opacity="0.25"
                      />
                    </g>
                  )}
                </svg>
              </div>

              {/* Spectral Legend Bar */}
              <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 pt-2 border-t border-slate-800">
                <span className="font-mono">Poor / Stressed (0.1 - 0.5)</span>
                <div className="w-48 h-2.5 rounded-full bg-gradient-to-r from-rose-500 via-amber-400 via-teal-400 to-emerald-500" />
                <span className="font-mono text-emerald-300 font-bold">Optimal Vigor (0.8 - 0.95)</span>
              </div>
            </div>

            {/* Selected Sector Diagnostic Box */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="font-semibold text-sm text-slate-200">
                    {isTamil ? `பகுதி ${currentSector.id} விரிவான ஆய்வு` : `Sector ${currentSector.id} Inspection Telemetry`}
                  </span>
                </div>
                <span className={`text-xs px-2.5 py-0.5 rounded font-mono font-bold ${
                  currentSector.status === "Healthy"
                    ? "bg-emerald-950 text-emerald-300 border border-emerald-700"
                    : currentSector.status === "Alert"
                    ? "bg-rose-950 text-rose-300 border border-rose-700"
                    : "bg-amber-950 text-amber-300 border border-amber-700"
                }`}>
                  {currentSector.status}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block">NDVI Biomass</span>
                  <span className="text-emerald-300 font-mono font-bold text-sm">{currentSector.ndvi.toFixed(2)}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block">NDRE Chlorophyll</span>
                  <span className="text-teal-300 font-mono font-bold text-sm">{currentSector.ndre.toFixed(2)}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block">NDWI Moisture</span>
                  <span className="text-sky-300 font-mono font-bold text-sm">{currentSector.ndwi.toFixed(2)}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block">Canopy Temp</span>
                  <span className="text-slate-200 font-mono font-bold text-sm">{currentSector.tempC}°C</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 bg-slate-900/60 p-2.5 rounded border border-slate-800/80">
                <strong className="text-emerald-400 mr-1.5">{isTamil ? "கள அவதானிப்பு:" : "Field Anomaly Note:"}</strong>
                {isTamil ? currentSector.noteTa : currentSector.note}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Autonomous Drone Spray Flight Planner (5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs text-emerald-400 uppercase font-mono font-semibold">
                  Autonomous Precision Drone Ops
                </span>
                <h3 className="text-base font-serif font-bold text-white mt-0.5">
                  {isTamil ? "தானியங்கி ட்ரோன் தெளிப்பு திட்டமிடுதல்" : "Autonomous Drone Spray Mission Planner"}
                </h3>
              </div>
              <Compass className="w-5 h-5 text-emerald-400" />
            </div>

            {/* Drone Model Selector */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-300 font-medium">
                {isTamil ? "விவசாய ட்ரோன் மாடல்" : "Agricultural Drone Aircraft"}
              </label>
              <select
                value={droneModel}
                onChange={(e) => setDroneModel(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              >
                <option value="agras-t40">DJI Agras T40 (40L Heavy Payload Dual Centrifugal)</option>
                <option value="kisan-10l">Garuda Kisan Drone (10L Ultra-Light Electric)</option>
                <option value="iotech-25l">IoTech Hexacopter (25L Rotary Atomizer)</option>
              </select>
            </div>

            {/* Drone Mission Parameters */}
            <div className="space-y-3">
              {/* Swath Width */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Spray Swath Width (Meters)</span>
                  <span className="font-mono text-emerald-300 font-bold">{swathWidthMeters} m</span>
                </div>
                <input
                  type="range"
                  min="4.0"
                  max="9.0"
                  step="0.5"
                  value={swathWidthMeters}
                  onChange={(e) => setSwathWidthMeters(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Speed & Altitude */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Flight Speed</span>
                    <span className="font-mono text-slate-200">{flightSpeedMs} m/s</span>
                  </div>
                  <input
                    type="range"
                    min="3.0"
                    max="7.0"
                    step="0.5"
                    value={flightSpeedMs}
                    onChange={(e) => setFlightSpeedMs(parseFloat(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Spray Rate</span>
                    <span className="font-mono text-slate-200">{sprayVolumePerAcreL} L/Acre</span>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="20"
                    step="1"
                    value={sprayVolumePerAcreL}
                    onChange={(e) => setSprayVolumePerAcreL(parseInt(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Computed Mission Metrics Cards */}
            <div className="grid grid-cols-2 gap-2 text-xs pt-2">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Total Flight Time</span>
                <span className="text-emerald-300 font-mono font-bold text-base">{dronePlan.flightTimeMinutes} Mins</span>
                <span className="text-[10px] text-slate-500 block mt-0.5">Across {currentParcel.acres} Acres</span>
              </div>

              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Spray Volume</span>
                <span className="text-sky-300 font-mono font-bold text-base">{dronePlan.totalSprayMixNeededLiters} Liters</span>
                <span className="text-[10px] text-slate-500 block mt-0.5">{dronePlan.refillsNeeded} Tank Refills</span>
              </div>

              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Battery Sets</span>
                <span className="text-slate-200 font-mono font-bold text-base">{dronePlan.batterySwaps} Packs</span>
                <span className="text-[10px] text-slate-500 block mt-0.5">LiPo 30,000 mAh</span>
              </div>

              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Waypoints</span>
                <span className="text-teal-300 font-mono font-bold text-base">{dronePlan.waypointsCount} Points</span>
                <span className="text-[10px] text-slate-500 block mt-0.5">RTK Centimeter GPS</span>
              </div>
            </div>

            {/* Mission Actions (Simulation & Export) */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <button
                onClick={handleToggleSimulation}
                className={`w-full py-2.5 px-4 rounded-lg font-medium text-xs flex items-center justify-center gap-2 transition cursor-pointer ${
                  isDroneSimulating
                    ? "bg-amber-600 hover:bg-amber-500 text-white"
                    : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs"
                }`}
              >
                {isDroneSimulating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>
                  {isDroneSimulating
                    ? (isTamil ? "பறப்பு உருவகப்படுத்துதல் நிறுத்து" : "Pause Drone Simulation")
                    : (isTamil ? "ட்ரோன் தெளிப்பு பாதையை உருவகப்படுத்து (Simulate)" : "Simulate Autonomous Drone Flight Track")}
                </span>
              </button>

              <button
                onClick={() => {
                  const blob = new Blob([JSON.stringify(dronePlan, null, 2)], { type: "application/json" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `drone_mission_${currentParcel.id}.kml`;
                  a.click();
                }}
                className="w-full py-2 px-4 rounded-lg border border-slate-700 bg-slate-950 hover:bg-slate-800 text-slate-300 font-medium text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isTamil ? "ட்ரோன் வழித்தட KML கோப்பை பதிவிறக்கு" : "Export Waypoint Flight Plan (.KML / Drone RTK)"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
