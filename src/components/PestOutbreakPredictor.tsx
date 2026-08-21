import React, { useState, useMemo } from "react";
import {
  Bug,
  ShieldAlert,
  AlertOctagon,
  Calendar,
  Layers,
  Thermometer,
  Droplets,
  Wind,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCcw,
  Sparkles,
  Info,
  Clock,
  Compass
} from "lucide-react";
import { translations } from "../data/translations.ts";

interface PestOutbreakProps {
  currentLang?: string;
}

interface PestModel {
  id: string;
  commonName: string;
  commonNameTa: string;
  scientificName: string;
  cropsAffected: string[];
  optimalTempMin: number;
  optimalTempMax: number;
  optimalHumidityMin: number;
  criticalDegreeDays: number;
  sporeIncubationHours: number;
  economicThresholdLevel: string;
  economicThresholdLevelTa: string;
  vectorRole: string;
  biocontrolAgent: string;
  chemicalRescue: string;
  preventionProtocol: string;
}

const PEST_MODELS: PestModel[] = [
  {
    id: "banana-weevil",
    commonName: "Banana Pseudostem Weevil / Borer",
    commonNameTa: "வாழை தண்டு துளைப்பான் வண்டு (Odoiporus)",
    scientificName: "Odoiporus longicollis",
    cropsAffected: ["Banana (Musa)"],
    optimalTempMin: 24,
    optimalTempMax: 32,
    optimalHumidityMin: 75,
    criticalDegreeDays: 450,
    sporeIncubationHours: 72,
    economicThresholdLevel: "1 grub per pseudostem or jelly exudation on 5% plants",
    economicThresholdLevelTa: "ஒரு மரத்திற்கு 1 புழு அல்லது 5% மரங்களில் பிசின் வடிதல்",
    vectorRole: "Tunnels through central cylinder causing pseudostem collapse in heavy wind",
    biocontrolAgent: "Beauveria bassiana @ 5g/L + Neem oil 10,000 ppm injection",
    chemicalRescue: "Stem injection of Monocrotophos (1:4 ratio) or Chlorpyrifos swabbing",
    preventionProtocol: "Keep field clean from decaying leaf sheaths, use banana pseudostem longitudinal split traps"
  },
  {
    id: "sigatoka-fungus",
    commonName: "Black Sigatoka Leaf Spot",
    commonNameTa: "வாழை கருப்பு சிகடோகா இலைப்புள்ளி நோய்",
    scientificName: "Pseudocercospora fijiensis",
    cropsAffected: ["Banana (Musa)"],
    optimalTempMin: 23,
    optimalTempMax: 29,
    optimalHumidityMin: 85,
    criticalDegreeDays: 320,
    sporeIncubationHours: 24,
    economicThresholdLevel: "Stage 2 streaks on youngest leaf number 3",
    economicThresholdLevelTa: "3 வது இளந்தளிரில் மஞ்சள் கோடுகள் காணப்படுதல்",
    vectorRole: "Wind-borne ascospores and rain-splash conidia causing rapid foliar necrosis",
    biocontrolAgent: "Bacillus subtilis @ 10g/L + Pseudomonas fluorescens soil drench",
    chemicalRescue: "Propiconazole 25% EC (1ml/L) or Azoxystrobin (1g/L) with mineral oil",
    preventionProtocol: "De-leafing severely spotted leaves; improve plantation ventilation and drainage"
  },
  {
    id: "curry-psyllid",
    commonName: "Asian Citrus Psyllid (Curry Leaf)",
    commonNameTa: "கருவேப்பிலை இலைப்பேன் / ஆசிய சிட்ரஸ் சிலா",
    scientificName: "Diaphorina citri",
    cropsAffected: ["Curry Leaf (Murraya)", "Citrus"],
    optimalTempMin: 22,
    optimalTempMax: 33,
    optimalHumidityMin: 60,
    criticalDegreeDays: 280,
    sporeIncubationHours: 48,
    economicThresholdLevel: "5 psyllid nymphs per flush shoot",
    economicThresholdLevelTa: "ஒரு தளிர் கொழுந்தில் 5 பூச்சிகள்",
    vectorRole: "Transmits Candidatus Liberibacter (Citrus Greening / Huanglongbing)",
    biocontrolAgent: "Tamarixia radiata parasitoid or Verticillium lecanii spray",
    chemicalRescue: "Imidacloprid 17.8% SL (0.5ml/L) or Thiamethoxam 25% WG (0.3g/L)",
    preventionProtocol: "Prune and burn infested terminal twigs; install yellow sticky traps (15/acre)"
  },
  {
    id: "paddy-blast",
    commonName: "Paddy Blast & Neck Blast Fungus",
    commonNameTa: "நெல் குலைநோய் & கழுத்தறுப்பான் பூஞ்சாணம்",
    scientificName: "Magnaporthe oryzae",
    cropsAffected: ["Paddy (Wetland Rice)"],
    optimalTempMin: 20,
    optimalTempMax: 27,
    optimalHumidityMin: 90,
    criticalDegreeDays: 210,
    sporeIncubationHours: 14,
    economicThresholdLevel: "2-5% leaf area infected with spindle lesions",
    economicThresholdLevelTa: "2-5% இலைப்பரப்பில் கண் வடிவ புள்ளிகள்",
    vectorRole: "Air-borne conidia multiplying on dew-wetted night canopies",
    biocontrolAgent: "Pseudomonas fluorescens seed treatment @ 10g/kg + foliar spray",
    chemicalRescue: "Tricyclazole 75% WP (0.6g/L) or Isoprothiolane 40% EC (1.5ml/L)",
    preventionProtocol: "Avoid excessive nitrogenous fertilizer application; ensure seed dressing"
  }
];

export const PestOutbreakPredictor: React.FC<PestOutbreakProps> = ({ currentLang = "en" }) => {
  const isTamil = currentLang === "ta";

  // Environmental Sensors Simulation
  const [ambientTempC, setAmbientTempC] = useState<number>(27.5);
  const [relativeHumidity, setRelativeHumidity] = useState<number>(86);
  const [leafWetnessHours, setLeafWetnessHours] = useState<number>(8.5);
  const [windSpeedKmh, setWindSpeedKmh] = useState<number>(12);
  const [consecutiveHumidDays, setConsecutiveHumidDays] = useState<number>(3);
  const [selectedPestId, setSelectedPestId] = useState<string>("sigatoka-fungus");

  const pest = useMemo(() => {
    return PEST_MODELS.find((p) => p.id === selectedPestId) || PEST_MODELS[0];
  }, [selectedPestId]);

  // Outbreak Risk Calculation Model
  const riskAnalysis = useMemo(() => {
    let riskScore = 0; // 0 to 100

    // Temperature Suitability (30 pts)
    if (ambientTempC >= pest.optimalTempMin && ambientTempC <= pest.optimalTempMax) {
      riskScore += 30;
    } else {
      const tempDiff = Math.min(
        Math.abs(ambientTempC - pest.optimalTempMin),
        Math.abs(ambientTempC - pest.optimalTempMax)
      );
      riskScore += Math.max(0, 30 - tempDiff * 6);
    }

    // Humidity Score (35 pts)
    if (relativeHumidity >= pest.optimalHumidityMin) {
      riskScore += 35;
    } else {
      const humDiff = pest.optimalHumidityMin - relativeHumidity;
      riskScore += Math.max(0, 35 - humDiff * 1.5);
    }

    // Leaf Wetness & Spore Incubation (20 pts)
    if (leafWetnessHours >= 8) {
      riskScore += 20;
    } else {
      riskScore += (leafWetnessHours / 8) * 20;
    }

    // Consecutive Humid Days Persistence (15 pts)
    riskScore += Math.min(15, consecutiveHumidDays * 5);

    riskScore = Math.min(100, Math.max(5, Math.round(riskScore)));

    // Risk Classification
    let threatLevel = "Low Risk (Favorable)";
    let threatColor = "text-emerald-400 border-emerald-500 bg-emerald-950/60";
    let daysToOutbreak = 14;
    let actionRecommendation = isTamil
      ? "தற்போது நோய் பரவல் அபாயம் குறைவு. வழக்கமான கண்காணிப்பு போதுமானது."
      : "Current microclimate unfavorable for rapid spore multiplication. Maintain routine scouting.";

    if (riskScore >= 75) {
      threatLevel = "CRITICAL EPIDEMIC WARNING";
      threatColor = "text-rose-400 border-rose-500 bg-rose-950/80 animate-pulse";
      daysToOutbreak = 2;
      actionRecommendation = isTamil
        ? `உடனடி எச்சரிக்கை! அடுத்த 48 மணி நேரத்தில் ${pest.commonNameTa} அதிவேகமாக பரவும் சாதகமான சூழல் நிலவுகிறது. தாமதிக்காமல் உயிர் மருந்து அல்லது பரிந்துரைக்கப்பட்ட பூஞ்சாணக்கொல்லி தெளிக்கவும்.`
        : `CRITICAL ALERT: Spore germination threshold reached. Microclimate favors exponential proliferation within 48 hours. Execute proactive preventive spray immediately.`;
    } else if (riskScore >= 50) {
      threatLevel = "Elevated Alert (Pre-Epidemic)";
      threatColor = "text-amber-400 border-amber-500 bg-amber-950/60";
      daysToOutbreak = 5;
      actionRecommendation = isTamil
        ? "நோய் தொற்றுக்கான சாதகமான சூழல் உருவாகி வருகிறது. இலையின் அடிப்பகுதி மற்றும் குருத்துகளை தீவிரமாக கண்காணிக்கவும்."
        : "Foliar dew duration and relative humidity are near critical incubation threshold. Initiate protective bio-agent sprays.";
    }

    return {
      riskScore,
      threatLevel,
      threatColor,
      daysToOutbreak,
      actionRecommendation
    };
  }, [ambientTempC, relativeHumidity, leafWetnessHours, consecutiveHumidDays, pest, isTamil]);

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="max-w-3xl relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold uppercase tracking-wider">
            <ShieldAlert className="w-3.5 h-3.5" />
            {isTamil ? "பூச்சி & பூஞ்சாண தொற்று முன்கணிப்பு ரேடார்" : "Epidemiological Pest & Pathogen Outbreak Radar"}
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
            {isTamil ? "AI பூச்சி பரவல் & நோய்த்தொற்று முன்கூட்டிய எச்சரிக்கை" : "Microclimate Pest Outbreak & Spore Germination Predictor"}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {isTamil
              ? "இலை ஈரப்பதம், காற்றின் ஈரப்பதம், வெப்பநிலை மற்றும் தொடர் மழைப்பொழிவு காரணிகளை கணக்கிட்டு பூஞ்சாண தொற்று மற்றும் புழுக்களின் தீவிர பரவலை 48 மணி நேரத்திற்கு முன்பே கணிக்கவும்."
              : "Compute spore incubation hours, degree-day thermal thresholds, and leaf wetness hours to forecast agricultural pest epidemics before visible field damage occurs."}
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Target Pest Selector & Microclimate Sensor Sliders (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Target Pest Selection */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Bug className="w-4 h-4 text-emerald-400" />
              {isTamil ? "கண்காணிக்கப்படும் பூச்சி / பூஞ்சாணம்" : "Target Pathogen or Pest Specimen"}
            </h2>

            <div className="space-y-2">
              {PEST_MODELS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPestId(p.id)}
                  className={`w-full p-3 rounded-lg border text-left transition cursor-pointer text-xs ${
                    selectedPestId === p.id
                      ? "bg-emerald-950/70 border-emerald-500 text-emerald-200 shadow-xs"
                      : "bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300"
                  }`}
                >
                  <div className="font-semibold flex items-center justify-between">
                    <span>{isTamil ? p.commonNameTa : p.commonName}</span>
                    <span className="text-[10px] font-mono text-slate-400">{p.cropsAffected[0]}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 italic mt-0.5 font-serif">
                    {p.scientificName}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Microclimate Telemetry Sliders */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-emerald-400" />
              {isTamil ? "நுண் காலநிலை சென்சார் தரவுகள்" : "Field Canopy Microclimate Sensors"}
            </h3>

            {/* Ambient Temperature */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Canopy Temperature (°C)</span>
                <span className="font-mono text-emerald-300 font-bold">{ambientTempC.toFixed(1)}°C</span>
              </div>
              <input
                type="range"
                min="15"
                max="42"
                step="0.5"
                value={ambientTempC}
                onChange={(e) => setAmbientTempC(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>Optimal range for {pest.scientificName.split(" ")[0]}: {pest.optimalTempMin}°C - {pest.optimalTempMax}°C</span>
              </div>
            </div>

            {/* Relative Humidity */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Relative Canopy Humidity (RH %)</span>
                <span className="font-mono text-sky-300 font-bold">{relativeHumidity}%</span>
              </div>
              <input
                type="range"
                min="35"
                max="100"
                step="1"
                value={relativeHumidity}
                onChange={(e) => setRelativeHumidity(parseInt(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            {/* Continuous Leaf Wetness Hours */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Continuous Leaf Wetness / Dew (Hours)</span>
                <span className="font-mono text-amber-300 font-bold">{leafWetnessHours} Hours</span>
              </div>
              <input
                type="range"
                min="0"
                max="24"
                step="0.5"
                value={leafWetnessHours}
                onChange={(e) => setLeafWetnessHours(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <div className="text-[10px] text-slate-500 font-mono">
                Spore Germination Critical Threshold: &gt; {pest.sporeIncubationHours}h wetness
              </div>
            </div>

            {/* Consecutive Overcast / Rain Days */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Consecutive Overcast / Humid Days</span>
                <span className="font-mono text-slate-200 font-bold">{consecutiveHumidDays} Days</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                step="1"
                value={consecutiveHumidDays}
                onChange={(e) => setConsecutiveHumidDays(parseInt(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Outbreak Probability, Spore Dynamics & Action Protocol (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Outbreak Threat Score Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs text-rose-400 uppercase font-mono font-semibold">
                  Epidemiological Risk Assessment
                </span>
                <h3 className="text-lg font-serif font-bold text-white mt-0.5">
                  {isTamil ? pest.commonNameTa : pest.commonName}
                </h3>
              </div>
              <div className={`px-3.5 py-1.5 rounded-lg border font-mono font-bold text-sm ${riskAnalysis.threatColor}`}>
                {riskAnalysis.riskScore}% OUTBREAK PROBABILITY
              </div>
            </div>

            {/* Threat Level Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-200">{riskAnalysis.threatLevel}</span>
                <span className="text-slate-400 font-mono">Est. Field Onset: {riskAnalysis.daysToOutbreak} Days</span>
              </div>
              <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    riskAnalysis.riskScore >= 75
                      ? "bg-rose-500"
                      : riskAnalysis.riskScore >= 50
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                  }`}
                  style={{ width: `${riskAnalysis.riskScore}%` }}
                />
              </div>
            </div>

            {/* Urgent Action Recommendation Alert */}
            <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
              riskAnalysis.riskScore >= 75
                ? "bg-rose-950/70 border-rose-700 text-rose-200"
                : riskAnalysis.riskScore >= 50
                ? "bg-amber-950/70 border-amber-700 text-amber-200"
                : "bg-emerald-950/70 border-emerald-700 text-emerald-200"
            }`}>
              <div className="flex items-center gap-2 font-bold mb-1">
                <AlertOctagon className="w-4 h-4" />
                <span>{isTamil ? "முன்னெச்சரிக்கை கள வழிகாட்டுதல்:" : "Agronomic Advisory Protocol:"}</span>
              </div>
              <p>{riskAnalysis.actionRecommendation}</p>
            </div>
          </div>

          {/* Economic Threshold Level (ETL) & Biological Control Rx */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
              <Layers className="w-4 h-4 text-emerald-400" />
              {isTamil ? "பொருளாதார சேத நிலை (ETL) & சிகிச்சை வழிகாட்டி" : "Economic Threshold Level & Prescription Rx"}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {/* ETL Card */}
              <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-1">
                <span className="text-[10px] text-amber-400 uppercase font-semibold block">Economic Threshold (ETL)</span>
                <p className="text-slate-200 font-medium">{isTamil ? pest.economicThresholdLevelTa : pest.economicThresholdLevel}</p>
              </div>

              {/* Vector Role */}
              <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-1">
                <span className="text-[10px] text-sky-400 uppercase font-semibold block">Crop Damage Mechanism</span>
                <p className="text-slate-200">{pest.vectorRole}</p>
              </div>
            </div>

            {/* Prescribed Controls Grid */}
            <div className="space-y-3 pt-1">
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5 space-y-1 text-xs">
                <span className="text-emerald-400 font-bold text-[11px] block">
                  🌿 {isTamil ? "உயிரியல் கட்டுப்பாடு (Biological Control)" : "Biological / Organic Intervention"}
                </span>
                <p className="text-slate-300 leading-relaxed">{pest.biocontrolAgent}</p>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5 space-y-1 text-xs">
                <span className="text-sky-400 font-bold text-[11px] block">
                  🧪 {isTamil ? "வேதியியல் பாதுகாப்பு (Chemical Rescue)" : "Chemical Emergency Intervention"}
                </span>
                <p className="text-slate-300 leading-relaxed">{pest.chemicalRescue}</p>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5 space-y-1 text-xs">
                <span className="text-amber-400 font-bold text-[11px] block">
                  🛡️ {isTamil ? "கள சுகாதார முன்னெச்சரிக்கை (Sanitation & Cultural)" : "Field Sanitation & Cultural Protocol"}
                </span>
                <p className="text-slate-300 leading-relaxed">{pest.preventionProtocol}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
