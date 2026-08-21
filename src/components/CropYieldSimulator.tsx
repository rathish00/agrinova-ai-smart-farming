import React, { useState, useMemo } from "react";
import {
  Sparkles,
  Zap,
  TrendingUp,
  TrendingDown,
  Shield,
  Layers,
  Thermometer,
  Droplets,
  Sprout,
  Compass,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  DollarSign,
  Download,
  Info,
  ChevronRight,
  RefreshCw,
  Sun,
  CloudRain
} from "lucide-react";
import { translations } from "../data/translations.ts";

interface YieldSimulatorProps {
  currentLang?: string;
}

interface CropYieldProfile {
  id: string;
  name: string;
  nameTa: string;
  category: "Fruit / Plantation" | "Spices & Leafy" | "Cereal & Grain" | "Commercial Cash";
  standardYieldPerAcreKg: number;
  standardMarketPricePerKg: number;
  standardCropCycleDays: number;
  standardGddRequired: number; // Growing Degree Days
  baseTempC: number;
  idealSoilPhRange: [number, number];
  waterNeedMmPerSeason: number;
  stages: Array<{ name: string; nameTa: string; dayStart: number; dayEnd: number; gddPercent: number }>;
}

const CROPS_DATABASE: CropYieldProfile[] = [
  {
    id: "banana-g9",
    name: "Grand Naine Banana (Musa AAA)",
    nameTa: "கிராண்ட் நைன் வாழை (G9)",
    category: "Fruit / Plantation",
    standardYieldPerAcreKg: 36000, // ~36 tons/acre (1000-1200 plants x 30-35kg bunch)
    standardMarketPricePerKg: 18.5,
    standardCropCycleDays: 330,
    standardGddRequired: 3800,
    baseTempC: 14,
    idealSoilPhRange: [6.5, 7.5],
    waterNeedMmPerSeason: 1600,
    stages: [
      { name: "Vegetative Flush & Leaf Canopy", nameTa: "தழை வளர்ச்சி & மடல் அமைப்பு", dayStart: 1, dayEnd: 150, gddPercent: 40 },
      { name: "Shooting & Bunch Emergence", nameTa: "தார் வெளிப்படுதல்", dayStart: 151, dayEnd: 240, gddPercent: 30 },
      { name: "Finger Filling & Maturation", nameTa: "காய் திரட்சி & அறுவடை பருவம்", dayStart: 241, dayEnd: 330, gddPercent: 30 }
    ]
  },
  {
    id: "curry-leaf",
    name: "Curry Leaf Bush Plantation (Murraya)",
    nameTa: "செடி கருவேப்பிலை நறுமண பயிர்",
    category: "Spices & Leafy",
    standardYieldPerAcreKg: 9500, // Multiple flushes ~9.5 tons/year
    standardMarketPricePerKg: 38.0,
    standardCropCycleDays: 365,
    standardGddRequired: 3200,
    baseTempC: 12,
    idealSoilPhRange: [6.0, 7.2],
    waterNeedMmPerSeason: 900,
    stages: [
      { name: "Post-Pruning Lateral Shoot Flush", nameTa: "கவாத்துக்குப் பின் புதிய கிளைப்பு", dayStart: 1, dayEnd: 90, gddPercent: 25 },
      { name: "Monsoon Biomass & Foliar Surge", nameTa: "மழைக்கால அடர் இலை வளர்ச்சி", dayStart: 91, dayEnd: 220, gddPercent: 45 },
      { name: "Winter Oil Concentration Cycle", nameTa: "குளிர்கால நறுமண எண்ணெய் செறிவூட்டல்", dayStart: 221, dayEnd: 365, gddPercent: 30 }
    ]
  },
  {
    id: "cauvery-paddy",
    name: "Ponni Wetland Rice (Cauvery Delta)",
    nameTa: "காவிரி பொன்னி பாரம்பரிய நெல்",
    category: "Cereal & Grain",
    standardYieldPerAcreKg: 3200, // ~3.2 tons/acre (65-70 bags)
    standardMarketPricePerKg: 24.5,
    standardCropCycleDays: 135,
    standardGddRequired: 1950,
    baseTempC: 10,
    idealSoilPhRange: [6.0, 7.5],
    waterNeedMmPerSeason: 1200,
    stages: [
      { name: "Seedling & Tillering Flush", nameTa: "நாற்று & அதிக தூர்கள் வெடிப்பு", dayStart: 1, dayEnd: 45, gddPercent: 35 },
      { name: "Panicle Initiation & Flowering", nameTa: "கதிர் உருவாக்கம் & பூக்கும் பருவம்", dayStart: 46, dayEnd: 90, gddPercent: 40 },
      { name: "Grain Filling & Dough Stage", nameTa: "பால் பிடிக்கும் பருவம் & முதிர்ச்சி", dayStart: 91, dayEnd: 135, gddPercent: 25 }
    ]
  },
  {
    id: "precision-tomato",
    name: "Hybrid Tomato (Polyhouse / Open Field)",
    nameTa: "வீரிய ஒட்டு தக்காளி (சிவப்பு தங்கம்)",
    category: "Commercial Cash",
    standardYieldPerAcreKg: 24000, // ~24 tons/acre
    standardMarketPricePerKg: 22.0,
    standardCropCycleDays: 120,
    standardGddRequired: 1650,
    baseTempC: 10,
    idealSoilPhRange: [6.2, 7.0],
    waterNeedMmPerSeason: 650,
    stages: [
      { name: "Vegetative Branching", nameTa: "செடி தழைப்பு & கிளைகள்", dayStart: 1, dayEnd: 35, gddPercent: 30 },
      { name: "Heavy Flowering & Fruit Setting", nameTa: "பூக்கும் & பிஞ்சு பிடிக்கும் பருவம்", dayStart: 36, dayEnd: 75, gddPercent: 45 },
      { name: "Ripening & Multiple Pickings", nameTa: "பழம் பழுத்தல் & தொடர் அறுவடை", dayStart: 76, dayEnd: 120, gddPercent: 25 }
    ]
  }
];

type ClimateScenario = "historical" | "heatwave" | "monsoon-excess" | "drought-stress" | "optimal-subtropical";

export const CropYieldSimulator: React.FC<YieldSimulatorProps> = ({ currentLang = "en" }) => {
  const isTamil = currentLang === "ta";

  // Selected crop
  const [selectedCropId, setSelectedCropId] = useState<string>("banana-g9");
  const [farmAcres, setFarmAcres] = useState<number>(3.5);
  
  // Agronomic Management Sliders
  const [irrigationEfficiency, setIrrigationEfficiency] = useState<number>(92); // % (Drip fertigation = 90-95%, Flood = 50-60%)
  const [fertilizerAdherence, setFertilizerAdherence] = useState<number>(95); // %
  const [pestDefenseLevel, setPestDefenseLevel] = useState<number>(90); // %
  const [soilHealthScore, setSoilHealthScore] = useState<number>(85); // 0 - 100

  // Climate Stress Simulator
  const [climateScenario, setClimateScenario] = useState<ClimateScenario>("optimal-subtropical");
  const [avgSeasonTempDeltaC, setAvgSeasonTempDeltaC] = useState<number>(0);
  const [rainfallAnomalyPercent, setRainfallAnomalyPercent] = useState<number>(0);

  // Active crop profile
  const crop = useMemo(() => {
    return CROPS_DATABASE.find((c) => c.id === selectedCropId) || CROPS_DATABASE[0];
  }, [selectedCropId]);

  // Handle Climate Scenario Quick Select
  const handleScenarioChange = (scenario: ClimateScenario) => {
    setClimateScenario(scenario);
    if (scenario === "heatwave") {
      setAvgSeasonTempDeltaC(3.5);
      setRainfallAnomalyPercent(-35);
    } else if (scenario === "monsoon-excess") {
      setAvgSeasonTempDeltaC(-1.0);
      setRainfallAnomalyPercent(65);
    } else if (scenario === "drought-stress") {
      setAvgSeasonTempDeltaC(2.0);
      setRainfallAnomalyPercent(-55);
    } else if (scenario === "optimal-subtropical") {
      setAvgSeasonTempDeltaC(0.5);
      setRainfallAnomalyPercent(10);
    } else {
      setAvgSeasonTempDeltaC(0);
      setRainfallAnomalyPercent(0);
    }
  };

  // Complex Yield & Revenue Simulation Engine
  const simulation = useMemo(() => {
    // 1. Water Stress Multiplier (FAO-56 yield response)
    const effectiveWaterAvailability = (irrigationEfficiency / 100) * (1 + rainfallAnomalyPercent / 100);
    let waterFactor = 1.0;
    if (effectiveWaterAvailability < 0.6) {
      waterFactor = 0.55 + effectiveWaterAvailability * 0.4;
    } else if (effectiveWaterAvailability > 1.4) {
      // Waterlogging effect
      waterFactor = Math.max(0.7, 1.0 - (effectiveWaterAvailability - 1.4) * 0.35);
    } else {
      waterFactor = Math.min(1.12, 0.85 + effectiveWaterAvailability * 0.2);
    }

    // 2. Temperature & GDD thermal accumulation multiplier
    let thermalFactor = 1.0;
    if (avgSeasonTempDeltaC > 3.0) {
      // Heat stress during pollination / grain filling
      thermalFactor = Math.max(0.72, 1.0 - (avgSeasonTempDeltaC - 3.0) * 0.08);
    } else if (avgSeasonTempDeltaC < -2.0) {
      // Cold retardation
      thermalFactor = 0.88;
    } else {
      thermalFactor = 1.0 + avgSeasonTempDeltaC * 0.02;
    }

    // 3. Nutrition & Pest Defense Multiplier
    const nutritionFactor = 0.65 + (fertilizerAdherence / 100) * 0.35 + (soilHealthScore / 100) * 0.1;
    const pestDefenseFactor = 0.70 + (pestDefenseLevel / 100) * 0.35;

    // Combined Agronomic Yield Multiplier (Capped between 35% and 130% of standard)
    const combinedYieldMultiplier = Math.min(1.30, Math.max(0.35, waterFactor * thermalFactor * (nutritionFactor * 0.5 + pestDefenseFactor * 0.5)));

    const projectedYieldPerAcreKg = Math.round(crop.standardYieldPerAcreKg * combinedYieldMultiplier);
    const totalFarmYieldKg = Math.round(projectedYieldPerAcreKg * farmAcres);
    const totalFarmYieldTons = (totalFarmYieldKg / 1000).toFixed(2);

    // Standard baseline comparison
    const baselineTotalKg = Math.round(crop.standardYieldPerAcreKg * farmAcres);
    const yieldDeltaKg = totalFarmYieldKg - baselineTotalKg;
    const yieldDeltaPercent = ((yieldDeltaKg / baselineTotalKg) * 100).toFixed(1);

    // Financial calculations
    const estimatedGrossRevenue = Math.round(totalFarmYieldKg * crop.standardMarketPricePerKg);
    const estimatedInputCostPerAcre = Math.round(crop.standardYieldPerAcreKg * crop.standardMarketPricePerKg * 0.32);
    const totalProductionCost = Math.round(estimatedInputCostPerAcre * farmAcres);
    const estimatedNetProfit = estimatedGrossRevenue - totalProductionCost;
    const returnOnInvestment = ((estimatedNetProfit / totalProductionCost) * 100).toFixed(1);

    // Stage by stage GDD and risk profiling
    const stageBreakdown = crop.stages.map((stage) => {
      const stageGdd = Math.round((crop.standardGddRequired * stage.gddPercent) / 100);
      let riskLevel: "Low" | "Moderate" | "High" = "Low";
      let riskText = isTamil ? "ஆரோக்கியமான வளர்ச்சி நிலை" : "Optimal growing conditions";

      if (stage.name.includes("Flowering") || stage.name.includes("Shooting") || stage.name.includes("Panicle")) {
        if (avgSeasonTempDeltaC > 2.5) {
          riskLevel = "High";
          riskText = isTamil ? "அதிக வெப்பத்தால் பூ உதிர்தல் மற்றும் மகரந்தச் சேர்க்கை பாதிப்பு அபாயம்" : "Heat stress induced spikelet sterility & flower drop";
        } else if (rainfallAnomalyPercent < -30) {
          riskLevel = "Moderate";
          riskText = isTamil ? "நீர் பற்றாக்குறையால் தார்/கதிர் திரட்சி குறையலாம்" : "Moisture deficit impairing bunch emergence";
        }
      }

      return {
        ...stage,
        stageGdd,
        riskLevel,
        riskText
      };
    });

    return {
      combinedYieldMultiplier,
      projectedYieldPerAcreKg,
      totalFarmYieldKg,
      totalFarmYieldTons,
      yieldDeltaKg,
      yieldDeltaPercent,
      estimatedGrossRevenue,
      totalProductionCost,
      estimatedNetProfit,
      returnOnInvestment,
      stageBreakdown,
      waterFactor: (waterFactor * 100).toFixed(0),
      thermalFactor: (thermalFactor * 100).toFixed(0),
      nutritionFactor: (nutritionFactor * 100).toFixed(0)
    };
  }, [crop, farmAcres, irrigationEfficiency, fertilizerAdherence, pestDefenseLevel, soilHealthScore, avgSeasonTempDeltaC, rainfallAnomalyPercent, isTamil]);

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="max-w-3xl relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            {isTamil ? "பயிர் விளைச்சல் & காலநிலை உருவகப்படுத்தி" : "Predictive Yield & Microclimate Simulator"}
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
            {isTamil ? "AI பயிர் விளைச்சல் & லாப மதிப்பீட்டாளர்" : "AI Agronomic Yield & Farm Profit Forecaster"}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {isTamil
              ? "வெப்பநிலை மாற்றம், மழைப்பொழிவு முரண்பாடுகள், சொட்டுநீர் திறன் மற்றும் பூச்சி மேலாண்மை காரணிகளை இணைத்து விளைச்சல் மெட்ரிக் டன்களையும் நிகர லாபத்தையும் முன்கூட்டியே கணிக்கவும்."
              : "Simulate Growing Degree Days (GDD), climate stress anomalies, fertigation efficiency, and pest defense protocols to forecast exact harvest tonnage and net farm revenue."}
          </p>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Crop Chooser & Climate Stress Sliders (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Crop Selector Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Sprout className="w-4 h-4 text-emerald-400" />
                {isTamil ? "பயிர் மற்றும் நில அளவு தேர்வு" : "Target Crop & Acreage"}
              </h2>
              <span className="text-xs text-emerald-400 font-mono">{crop.category}</span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1 font-medium">
                  {isTamil ? "பயிர் வகை" : "Crop Specimen"}
                </label>
                <select
                  value={selectedCropId}
                  onChange={(e) => setSelectedCropId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 text-xs font-semibold text-slate-100 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-500"
                >
                  {CROPS_DATABASE.map((c) => (
                    <option key={c.id} value={c.id}>
                      {isTamil ? c.nameTa : c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">{isTamil ? "சாகுபடி பரப்பு (ஏக்கர்)" : "Cultivated Farm Area"}</span>
                  <span className="font-mono text-emerald-300 font-bold">{farmAcres} Acres</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="25"
                  step="0.5"
                  value={farmAcres}
                  onChange={(e) => setFarmAcres(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Climate Stress Scenarios */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Sun className="w-4 h-4 text-amber-400" />
              {isTamil ? "காலநிலை மாதிரி & முரண்பாடுகள்" : "Climate & Thermal Anomaly Models"}
            </h3>

            {/* Quick Presets */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleScenarioChange("optimal-subtropical")}
                className={`p-2 rounded-lg border text-left text-xs transition cursor-pointer ${
                  climateScenario === "optimal-subtropical"
                    ? "bg-emerald-950/80 border-emerald-500 text-emerald-200"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className="font-semibold">{isTamil ? "சீரான பருவகாலம்" : "Optimal Subtropical"}</div>
                <div className="text-[10px] text-slate-500">+0.5°C • +10% Rain</div>
              </button>

              <button
                onClick={() => handleScenarioChange("heatwave")}
                className={`p-2 rounded-lg border text-left text-xs transition cursor-pointer ${
                  climateScenario === "heatwave"
                    ? "bg-rose-950/80 border-rose-500 text-rose-200"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className="font-semibold">{isTamil ? "கடும் வெப்ப அலை" : "Severe Heatwave"}</div>
                <div className="text-[10px] text-slate-500">+3.5°C • -35% Rain</div>
              </button>

              <button
                onClick={() => handleScenarioChange("monsoon-excess")}
                className={`p-2 rounded-lg border text-left text-xs transition cursor-pointer ${
                  climateScenario === "monsoon-excess"
                    ? "bg-sky-950/80 border-sky-500 text-sky-200"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className="font-semibold">{isTamil ? "அதிதீவிர கனமழை" : "Excess Monsoon"}</div>
                <div className="text-[10px] text-slate-500">-1.0°C • +65% Rain</div>
              </button>

              <button
                onClick={() => handleScenarioChange("drought-stress")}
                className={`p-2 rounded-lg border text-left text-xs transition cursor-pointer ${
                  climateScenario === "drought-stress"
                    ? "bg-amber-950/80 border-amber-500 text-amber-200"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className="font-semibold">{isTamil ? "வறட்சி நிலை" : "Drought Deficit"}</div>
                <div className="text-[10px] text-slate-500">+2.0°C • -55% Rain</div>
              </button>
            </div>

            {/* Custom Temperature & Rain Sliders */}
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Temperature Anomaly (Δ°C)</span>
                  <span className={`font-mono font-bold ${avgSeasonTempDeltaC > 2 ? "text-rose-400" : "text-emerald-400"}`}>
                    {avgSeasonTempDeltaC > 0 ? `+${avgSeasonTempDeltaC.toFixed(1)}` : avgSeasonTempDeltaC.toFixed(1)}°C
                  </span>
                </div>
                <input
                  type="range"
                  min="-3"
                  max="6"
                  step="0.5"
                  value={avgSeasonTempDeltaC}
                  onChange={(e) => setAvgSeasonTempDeltaC(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Rainfall Variance (% from Normal)</span>
                  <span className={`font-mono font-bold ${rainfallAnomalyPercent < -20 ? "text-amber-400" : "text-sky-400"}`}>
                    {rainfallAnomalyPercent > 0 ? `+${rainfallAnomalyPercent}` : rainfallAnomalyPercent}%
                  </span>
                </div>
                <input
                  type="range"
                  min="-70"
                  max="100"
                  step="5"
                  value={rainfallAnomalyPercent}
                  onChange={(e) => setRainfallAnomalyPercent(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Farm Management Controls */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              {isTamil ? "பண்ணை மேலாண்மை செயல்திறன்" : "Farm Agronomic Practice Inputs"}
            </h3>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Irrigation / Drip Uniformity</span>
                  <span className="font-mono text-emerald-300 font-bold">{irrigationEfficiency}%</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="100"
                  step="2"
                  value={irrigationEfficiency}
                  onChange={(e) => setIrrigationEfficiency(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Fertigation Schedule Adherence</span>
                  <span className="font-mono text-emerald-300 font-bold">{fertilizerAdherence}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  step="5"
                  value={fertilizerAdherence}
                  onChange={(e) => setFertilizerAdherence(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Integrated Pest & Disease Defense</span>
                  <span className="font-mono text-emerald-300 font-bold">{pestDefenseLevel}%</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="100"
                  step="5"
                  value={pestDefenseLevel}
                  onChange={(e) => setPestDefenseLevel(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Projected Harvest Yield & Revenue Analytics (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Harvest Output Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs text-emerald-400 uppercase font-mono font-semibold">
                  Harvest Yield Forecast Engine
                </span>
                <h3 className="text-lg font-serif font-bold text-white mt-0.5">
                  {isTamil ? `${crop.nameTa} - விளைச்சல் மதிப்பீடு` : `${crop.name} Forecast`}
                </h3>
              </div>
              <div className={`px-3 py-1 rounded-lg border font-mono font-bold text-sm ${
                parseFloat(simulation.yieldDeltaPercent) >= 0
                  ? "bg-emerald-950 text-emerald-300 border-emerald-600"
                  : "bg-rose-950 text-rose-300 border-rose-600"
              }`}>
                {parseFloat(simulation.yieldDeltaPercent) >= 0 ? "+" : ""}
                {simulation.yieldDeltaPercent}% vs Normal
              </div>
            </div>

            {/* Big Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block mb-0.5">Total Yield</span>
                <div className="text-xl font-bold font-mono text-emerald-400">{simulation.totalFarmYieldTons} <span className="text-xs text-slate-400 font-normal">Tons</span></div>
                <span className="text-[10px] text-slate-500">{simulation.projectedYieldPerAcreKg.toLocaleString()} kg/Acre</span>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block mb-0.5">Gross Revenue</span>
                <div className="text-xl font-bold font-mono text-slate-100">₹{(simulation.estimatedGrossRevenue / 100000).toFixed(2)} <span className="text-xs text-slate-400 font-normal">Lakhs</span></div>
                <span className="text-[10px] text-slate-500">@ ₹{crop.standardMarketPricePerKg}/kg</span>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block mb-0.5">Production Cost</span>
                <div className="text-xl font-bold font-mono text-slate-300">₹{(simulation.totalProductionCost / 100000).toFixed(2)} <span className="text-xs text-slate-400 font-normal">Lakhs</span></div>
                <span className="text-[10px] text-slate-500">Inputs & Labor</span>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block mb-0.5">Net Farm Profit</span>
                <div className={`text-xl font-bold font-mono ${simulation.estimatedNetProfit >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                  ₹{(simulation.estimatedNetProfit / 100000).toFixed(2)} <span className="text-xs text-slate-400 font-normal">Lakhs</span>
                </div>
                <span className="text-[10px] text-emerald-500 font-semibold">{simulation.returnOnInvestment}% ROI</span>
              </div>
            </div>

            {/* Agronomic Stress Diagnostics */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                {isTamil ? "விளைச்சல் காரணிகள் பகுப்பாய்வு" : "Agronomic Multiplier Attribution"}
              </h4>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400">Water Index</span>
                    <span className="font-mono text-sky-400 font-bold">{simulation.waterFactor}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-sky-500 h-full rounded-full" style={{ width: `${Math.min(100, simulation.waterFactor)}%` }} />
                  </div>
                </div>

                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400">Thermal GDD</span>
                    <span className="font-mono text-amber-400 font-bold">{simulation.thermalFactor}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-amber-500 h-full rounded-full" style={{ width: `${Math.min(100, simulation.thermalFactor)}%` }} />
                  </div>
                </div>

                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400">Pest/Nutrition</span>
                    <span className="font-mono text-emerald-400 font-bold">{simulation.nutritionFactor}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min(100, simulation.nutritionFactor)}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Phenological Stage & GDD Breakdown */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-400" />
                {isTamil ? "பயிர் வளர்ச்சி நிலைகள் & GDD வெப்ப அலகுகள்" : "Phenological Growth Stages & Thermal Degree Days (GDD)"}
              </h3>
              <span className="text-xs text-slate-400 font-mono">Total {crop.standardGddRequired} GDD</span>
            </div>

            <div className="space-y-3">
              {simulation.stageBreakdown.map((stage, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-850 rounded-lg p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-slate-200">
                        {isTamil ? stage.nameTa : stage.name}
                      </span>
                      <span className="text-[11px] text-slate-500 block">
                        Day {stage.dayStart} – {stage.dayEnd} ({stage.dayEnd - stage.dayStart} days)
                      </span>
                    </div>

                    <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                      stage.riskLevel === "High"
                        ? "bg-rose-950 text-rose-300 border border-rose-700"
                        : stage.riskLevel === "Moderate"
                        ? "bg-amber-950 text-amber-300 border border-amber-700"
                        : "bg-emerald-950 text-emerald-300 border border-emerald-700"
                    }`}>
                      {stage.riskLevel} Risk
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-900 p-2 rounded">
                    <span>{stage.riskText}</span>
                    <span className="font-mono text-emerald-400 font-semibold">{stage.stageGdd} GDD</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Export Simulation Brief */}
            <div className="pt-2">
              <button
                onClick={() => {
                  const summary = {
                    crop: crop.name,
                    acres: farmAcres,
                    projectedYieldTons: simulation.totalFarmYieldTons,
                    estimatedGrossRevenue: simulation.estimatedGrossRevenue,
                    netProfit: simulation.estimatedNetProfit,
                    roi: simulation.returnOnInvestment,
                    climateAnomaly: { tempDelta: avgSeasonTempDeltaC, rainAnomaly: rainfallAnomalyPercent }
                  };
                  const blob = new Blob([JSON.stringify(summary, null, 2)], { type: "application/json" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `crop_yield_forecast_${crop.id}.json`;
                  a.click();
                }}
                className="w-full py-2.5 px-4 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isTamil ? "விளைச்சல் மதிப்பீட்டு அறிக்கையை பதிவிறக்கு (.JSON)" : "Export Agronomic Yield Forecast Dossier"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
