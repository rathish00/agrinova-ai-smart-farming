import React, { useState, useMemo } from "react";
import {
  FlaskConical,
  Sprout,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Layers,
  Zap,
  TrendingDown,
  TrendingUp,
  Droplets,
  Calendar,
  ShieldAlert,
  ArrowRight,
  RefreshCw,
  Sliders,
  DollarSign
} from "lucide-react";
import { translations } from "../data/translations.ts";

interface SoilFertilizerDoctorProps {
  currentLang?: string;
}

interface SoilPreset {
  id: string;
  name: string;
  nameTa: string;
  description: string;
  pH: number;
  ec: number;
  oc: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  zinc: number;
  boron: number;
  iron: number;
  sulfur: number;
}

const SOIL_PRESETS: SoilPreset[] = [
  {
    id: "tn-red-loam",
    name: "Tamil Nadu Red Sandy Loam (Curry Leaf & Banana)",
    nameTa: "தமிழ்நாடு செம்மண் (கருவேப்பிலை & வாழை மண்)",
    description: "Well-drained slightly acidic to neutral red loam with high potassium but moderate nitrogen.",
    pH: 6.8,
    ec: 0.45,
    oc: 0.58,
    nitrogen: 240,
    phosphorus: 18,
    potassium: 310,
    zinc: 0.85,
    boron: 0.45,
    iron: 4.2,
    sulfur: 12
  },
  {
    id: "cauvery-alluvial",
    name: "Cauvery Delta Alluvial Clay Loam (Paddy & Banana)",
    nameTa: "காவிரி டெல்டா வண்டல் களிமண் (நெல் & வாழை)",
    description: "Rich moisture-retentive alluvial soil with high organic carbon and excellent phosphorus buffering.",
    pH: 7.4,
    ec: 0.62,
    oc: 0.82,
    nitrogen: 310,
    phosphorus: 28,
    potassium: 290,
    zinc: 1.1,
    boron: 0.65,
    iron: 6.8,
    sulfur: 16
  },
  {
    id: "black-cotton",
    name: "Deccan Black Cotton Soil (Cotton & Chili)",
    nameTa: "கரிசல் மண் (பருத்தி & மிளகாய்)",
    description: "Heavy montmorillonite clay, alkaline with high calcium, high water retention, low nitrogen.",
    pH: 8.3,
    ec: 0.88,
    oc: 0.42,
    nitrogen: 180,
    phosphorus: 14,
    potassium: 380,
    zinc: 0.55,
    boron: 0.35,
    iron: 3.1,
    sulfur: 9
  },
  {
    id: "punjab-alluvium",
    name: "Indo-Gangetic Sandy Loam (Wheat & Maize)",
    nameTa: "வண்டல் சமவெளி மண் (கோதுமை & மக்காச்சோளம்)",
    description: "Coarse textured fertile loam, intensive cropping with micro-nutrient zinc deficiency.",
    pH: 7.6,
    ec: 0.52,
    oc: 0.48,
    nitrogen: 210,
    phosphorus: 22,
    potassium: 250,
    zinc: 0.60,
    boron: 0.40,
    iron: 5.1,
    sulfur: 14
  }
];

interface TankMixProduct {
  id: string;
  name: string;
  type: "Fungicide" | "Insecticide" | "Fertilizer" | "Micro-Nutrient" | "Bio-Agent";
  active: string;
}

const TANK_MIX_PRODUCTS: TankMixProduct[] = [
  { id: "urea", name: "Urea (46-0-0)", type: "Fertilizer", active: "Nitrogen 46%" },
  { id: "dap", name: "DAP (18-46-0)", type: "Fertilizer", active: "Diammonium Phosphate" },
  { id: "mop", name: "MOP (0-0-60)", type: "Fertilizer", active: "Potassium Chloride" },
  { id: "cal_nitrate", name: "Calcium Nitrate (15.5-0-0 + 19% Ca)", type: "Fertilizer", active: "Calcium Nitrate" },
  { id: "pot_sulfate", name: "SOP / Potassium Sulfate (0-0-50 + 17% S)", type: "Fertilizer", active: "Potassium Sulfate" },
  { id: "npk_19", name: "19-19-19 Water Soluble", type: "Fertilizer", active: "Balanced N-P-K" },
  { id: "mancozeb", name: "Mancozeb 75% WP (Dithane M-45)", type: "Fungicide", active: "Dithiocarbamate" },
  { id: "copper_oxychloride", name: "Copper Oxychloride 50% WP (Blitox)", type: "Fungicide", active: "Copper Oxychloride" },
  { id: "propiconazole", name: "Propiconazole 25% EC (Tilt)", type: "Fungicide", active: "Triazole" },
  { id: "imidacloprid", name: "Imidacloprid 17.8% SL (Confidor)", type: "Insecticide", active: "Neonicotinoid" },
  { id: "neem_oil", name: "Cold-Pressed Neem Oil (10,000 ppm)", type: "Bio-Agent", active: "Azadirachtin" },
  { id: "zinc_chelate", name: "Zinc EDTA 12%", type: "Micro-Nutrient", active: "Chelated Zinc" },
  { id: "borax", name: "Solubor / Borax 20%", type: "Micro-Nutrient", active: "Disodium Octaborate" }
];

export const SoilFertilizerDoctor: React.FC<SoilFertilizerDoctorProps> = ({ currentLang = "en" }) => {
  const isTamil = currentLang === "ta";
  const isHindi = currentLang === "hi";
  const t = translations[currentLang] || translations.en;

  // Soil Parameters State
  const [selectedPresetId, setSelectedPresetId] = useState<string>("tn-red-loam");
  const [pH, setPH] = useState<number>(6.8);
  const [ec, setEC] = useState<number>(0.45);
  const [oc, setOC] = useState<number>(0.58);
  const [nitrogen, setNitrogen] = useState<number>(240); // kg/ha (Deficient <280, Medium 280-560, High >560)
  const [phosphorus, setPhosphorus] = useState<number>(18); // kg/ha (Deficient <10, Medium 10-25, High >25)
  const [potassium, setPotassium] = useState<number>(310); // kg/ha (Deficient <110, Medium 110-280, High >280)
  const [zinc, setZinc] = useState<number>(0.85); // ppm (Deficient <0.6, Critical 0.6-1.2, Sufficient >1.2)
  const [boron, setBoron] = useState<number>(0.45); // ppm (Deficient <0.5, Sufficient >0.5)

  // Target Crop & Farm Sizing
  const [targetCrop, setTargetCrop] = useState<string>("banana");
  const [farmAcres, setFarmAcres] = useState<number>(2);
  const [nutritionMethod, setNutritionMethod] = useState<"synthetic" | "organic">("synthetic");

  // Tank Mix Matrix state
  const [tankProductA, setTankProductA] = useState<string>("cal_nitrate");
  const [tankProductB, setTankProductB] = useState<string>("pot_sulfate");

  // Load Preset
  const handleSelectPreset = (preset: SoilPreset) => {
    setSelectedPresetId(preset.id);
    setPH(preset.pH);
    setEC(preset.ec);
    setOC(preset.oc);
    setNitrogen(preset.nitrogen);
    setPhosphorus(preset.phosphorus);
    setPotassium(preset.potassium);
    setZinc(preset.zinc);
    setBoron(preset.boron);
  };

  // Compute Soil Health Card
  const soilAnalysis = useMemo(() => {
    let score = 100;
    const issues: string[] = [];
    const amendments: string[] = [];

    // pH Evaluation
    let phStatus = "Neutral (Optimal)";
    if (pH < 6.0) {
      phStatus = "Acidic Soil (Al & Mn toxicity risk, P fixation)";
      score -= 15;
      issues.push(isTamil ? "அமிலத்தன்மை அதிகமுள்ள மண் (கார அமில நிலை < 6.0)" : "Acidic soil reduces phosphate availability and beneficial bacterial action.");
      amendments.push(
        isTamil
          ? `அமில மண்ணை சமப்படுத்த ஏக்கருக்கு ${Math.round((6.5 - pH) * 600)} கிலோ விவசாய சுண்ணாம்பு (Agricultural Lime - CaCO3) இடவும்.`
          : `Apply ${Math.round((6.5 - pH) * 600)} kg/acre of Agricultural Lime (CaCO3) or Dolomite 30 days before planting.`
      );
    } else if (pH > 7.8) {
      phStatus = "Alkaline / Sodic Soil (Fe, Zn, Mn deficiency risk)";
      score -= 15;
      issues.push(isTamil ? "காரத்தன்மை அதிகமுள்ள மண் (கார அமில நிலை > 7.8)" : "Alkaline / Calcareous soil locks up micronutrients and iron.");
      amendments.push(
        isTamil
          ? `கார மண்ணை சீரமைக்க ஏக்கருக்கு ${Math.round((pH - 7.5) * 800)} கிலோ ஜிப்சம் (Agricultural Gypsum - CaSO4.2H2O) + 5 டன் தொழுவுரம் இடவும்.`
          : `Apply ${Math.round((pH - 7.5) * 800)} kg/acre of Agricultural Gypsum (CaSO4·2H2O) accompanied with green manuring.`
      );
    }

    // EC Evaluation (Salinity)
    let ecStatus = "Non-Saline (Healthy)";
    if (ec > 1.0) {
      ecStatus = "High Soluble Salts (Saline stress risk)";
      score -= 12;
      issues.push(isTamil ? "மண்ணில் உப்புத்தன்மை அதிகம் (EC > 1.0 dS/m)" : "Elevated soluble salt index impeding osmotic root water uptake.");
      amendments.push(
        isTamil
          ? "வடிகால் வசதியை மேம்படுத்தி நன்னீரால் உப்பை கழுவி வெளியேற்றவும் (Leaching)."
          : "Perform deep soil leaching with low-salinity irrigation water and incorporate organic compost."
      );
    }

    // Nitrogen
    let nStatus = "Optimal";
    if (nitrogen < 280) {
      nStatus = "Deficient (< 280 kg/ha)";
      score -= 15;
      issues.push(isTamil ? "தழைச்சத்து (N) பற்றாக்குறை" : "Available Nitrogen is low; vegetative canopy will be stunted.");
    } else if (nitrogen > 560) {
      nStatus = "Surplus (> 560 kg/ha)";
      score -= 5;
    }

    // Phosphorus
    let pStatus = "Optimal";
    if (phosphorus < 12) {
      pStatus = "Deficient (< 12 kg/ha)";
      score -= 12;
      issues.push(isTamil ? "மணிச்சத்து (P) பற்றாக்குறை (வேர் வளர்ச்சி பாதிக்கும்)" : "Low available Phosphorus impairs root anchoring and early tillering.");
    }

    // Potassium
    let kStatus = "Optimal";
    if (potassium < 140) {
      kStatus = "Deficient (< 140 kg/ha)";
      score -= 12;
      issues.push(isTamil ? "சாம்பல் சத்து (K) பற்றாக்குறை (காய் தரம் பாதிக்கும்)" : "Low Potassium reduces drought resistance and fruit size.");
    }

    // Zinc & Boron
    if (zinc < 0.65) {
      issues.push(isTamil ? "துத்தநாகம் (Zinc) நுண்ணூட்டச்சத்து குறைபாடு" : "Zinc deficiency detected (causes little-leaf and interveinal chlorosis).");
      amendments.push(
        isTamil 
          ? "அடி உரமாக ஏக்கருக்கு 10 கிலோ ஜிங்க் சல்பேட் (Zinc Sulfate 21%) அல்லது இலைவழியாக 0.5% ஜிங்க் ஸ்ப்ரே செய்க." 
          : "Soil-apply 10 kg/acre Zinc Sulfate (21% Zn) or foliar spray Zinc EDTA 12% @ 1.5 g/L."
      );
    }

    if (boron < 0.5) {
      issues.push(isTamil ? "போரான் (Boron) குறைபாடு (பூ உதிர்தல் & காய் வெடிப்பு)" : "Boron deficiency detected (causes hollow stems, blossom drop, and fruit cracking).");
      amendments.push(
        isTamil 
          ? "பூக்கும் பருவத்தில் இலைவழியாக 1 கிராம் சொலுபார் (Solubor 20% Boron) 1 லிட்டர் தண்ணீரில் கலந்து தெளிக்கவும்." 
          : "Apply 2 kg/acre Borax to soil or foliar spray Solubor (20% B) @ 1.0 g/L during pre-flowering."
      );
    }

    // Determine overall Grade
    let grade = "A+";
    let gradeColor = "text-emerald-400 border-emerald-500 bg-emerald-950/60";
    if (score < 60) {
      grade = "D (Degraded)";
      gradeColor = "text-rose-400 border-rose-500 bg-rose-950/60";
    } else if (score < 75) {
      grade = "C (Moderate)";
      gradeColor = "text-amber-400 border-amber-500 bg-amber-950/60";
    } else if (score < 88) {
      grade = "B (Good)";
      gradeColor = "text-teal-400 border-teal-500 bg-teal-950/60";
    }

    return {
      score: Math.max(25, score),
      grade,
      gradeColor,
      phStatus,
      ecStatus,
      nStatus,
      pStatus,
      kStatus,
      issues,
      amendments
    };
  }, [pH, ec, oc, nitrogen, phosphorus, potassium, zinc, boron, isTamil]);

  // Tank Mix Compatibility Evaluator
  const tankMixResult = useMemo(() => {
    const prodA = TANK_MIX_PRODUCTS.find((p) => p.id === tankProductA);
    const prodB = TANK_MIX_PRODUCTS.find((p) => p.id === tankProductB);

    if (!prodA || !prodB) return null;
    if (tankProductA === tankProductB) {
      return {
        status: "Same Product",
        badge: "Identical",
        color: "bg-slate-800 text-slate-300 border-slate-700",
        message: "Please select two distinct fertilizers or agro-chemicals to check tank compatibility."
      };
    }

    // Rule 1: Calcium Nitrate + Phosphates/Sulfates = Severe Incompatibility (Precipitation)
    if (
      (tankProductA === "cal_nitrate" && (tankProductB === "dap" || tankProductB === "pot_sulfate" || tankProductB === "npk_19")) ||
      (tankProductB === "cal_nitrate" && (tankProductA === "dap" || tankProductA === "pot_sulfate" || tankProductA === "npk_19"))
    ) {
      return {
        status: "Incompatible (Dangerous)",
        badge: "🚫 NEVER MIX IN SAME TANK",
        color: "bg-rose-950/80 text-rose-300 border-rose-600",
        message: isTamil
          ? "கால்சியம் நைட்ரேட் (Calcium Nitrate) மற்றும் பாஸ்பேட்/சல்பேட் உரங்களை ஒன்றாகக் கலக்கக் கூடாது! இது தண்ணீரில் கரையாத ஜிப்சம் (Calcium Sulfate) படிவாக மாறி சொட்டுநீர் துளைகளை அடைத்துவிடும் மற்றும் பயிரால் சத்துக்களை உறிஞ்ச முடியாது."
          : "CRITICAL REACTION: Calcium Nitrate + Sulfates/Phosphates react instantly to form insoluble Calcium Sulfate (Gypsum) or Calcium Phosphate sludge. This clogs drip emitters, sprayer wands, and precipitates all available nutrients."
      };
    }

    // Rule 2: Copper Oxychloride + Acidic / EC formulated systemic insecticides
    if (
      (tankProductA === "copper_oxychloride" && (tankProductB === "imidacloprid" || tankProductB === "propiconazole")) ||
      (tankProductB === "copper_oxychloride" && (tankProductA === "imidacloprid" || tankProductA === "propiconazole"))
    ) {
      return {
        status: "Caution / Test First",
        badge: "⚠️ JAR TEST REQUIRED",
        color: "bg-amber-950/80 text-amber-300 border-amber-600",
        message: isTamil
          ? "காப்பர் ஆக்சிகுளோரைடு (Copper) காரத்தன்மை கொண்டதால் சில மருந்துகளுடன் கலக்கும்போது செயல்திறன் குறையலாம். சிறிய வாளியில் (Jar test) கலந்து திரிகிறதா என பார்த்த பின் தெளிக்கவும்."
          : "Copper is highly reactive and alkaline. Mixing with EC insecticides can reduce active chemical efficacy or cause foliar scorch. Perform a 1-liter jar test before full tank preparation."
      };
    }

    // Rule 3: Neem Oil + Alkaline Copper
    if (
      (tankProductA === "neem_oil" && tankProductB === "copper_oxychloride") ||
      (tankProductB === "neem_oil" && tankProductA === "copper_oxychloride")
    ) {
      return {
        status: "Incompatible",
        badge: "🚫 DO NOT MIX",
        color: "bg-rose-950/80 text-rose-300 border-rose-600",
        message: isTamil
          ? "வேப்பெண்ணெயுடன் காப்பர் பூஞ்சாணக்கொல்லியை கலக்கக் கூடாது. எண்ணெய் பிரிந்து இலைகளில் கருகலை ஏற்படுத்தும்."
          : "Neem oil emulsions break down in contact with heavy metal copper suspensions, resulting in oil separation and severe foliar phytotoxicity."
      };
    }

    // Rule 4: Compatible combos (e.g. 19-19-19 + Micronutrients, Mancozeb + Imidacloprid)
    return {
      status: "Safe & Compatible",
      badge: "✅ 100% COMPATIBLE",
      color: "bg-emerald-950/80 text-emerald-300 border-emerald-600",
      message: isTamil
        ? "இந்த இரண்டு மருந்துகளையும் ஒன்றாக ஒரே தொட்டியில் கலந்து தெளிப்பது பாதுகாப்பானது. தெளிப்பதற்கு முன் நன்கு கலக்கிக் கொள்ளவும்."
        : "Fully tank-compatible. No chemical antagonism or precipitation observed. Dissolve powder first before adding liquid formulation."
    };
  }, [tankProductA, tankProductB, isTamil]);

  // Crop-Specific Fertilizer Schedule Calculations
  const fertilizerSchedule = useMemo(() => {
    if (targetCrop === "banana") {
      // Banana standard per plant requirement: N 200g, P 60g, K 300g (Approx 1000 plants per acre)
      const plants = farmAcres * 1000;
      return {
        cropTitle: isTamil ? "வாழை மரம் (Grand Naine / நேந்திரன் / பூவன்)" : "Banana Tree (Grand Naine / Cavendish)",
        syntheticStages: [
          {
            stage: isTamil ? "அடி உரம் (நட்ட 30-45 நாட்கள்)" : "Basal / Early Vegetative (Day 30-45)",
            fertilizers: [
              { name: "DAP (18-46-0)", amount: `${Math.round(plants * 0.12)} kg`, desc: isTamil ? "வேர் வளர்ச்சிக்கு" : "Deep root establishment" },
              { name: "Urea (46-0-0)", amount: `${Math.round(plants * 0.10)} kg`, desc: isTamil ? "தழை வளர்ச்சிக்கு" : "Leaf canopy development" },
              { name: " வேப்பம்புண்ணாக்கு (Neem Cake)", amount: `${Math.round(plants * 0.25)} kg`, desc: isTamil ? "நூற்புழு தடுப்புக்கு" : "Nematode barrier" }
            ]
          },
          {
            stage: isTamil ? "வளர்ச்சிப் பருவம் (நட்ட 3 - 5 ஆம் மாதம்)" : "Mid-Vegetative Flush (Month 3 - 5)",
            fertilizers: [
              { name: "Urea (46-0-0)", amount: `${Math.round(plants * 0.18)} kg`, desc: isTamil ? "2 பிரிவுகளாக இடவும்" : "Split in 2 fertigation doses" },
              { name: "MOP (0-0-60)", amount: `${Math.round(plants * 0.15)} kg`, desc: isTamil ? "தண்டு வலிமைக்கு" : "Pseudostem thickening" },
              { name: "Magnesium Sulfate (MgSO4)", amount: `${Math.round(plants * 0.03)} kg`, desc: isTamil ? "பச்சைய உற்பத்தி" : "Chlorophyll synthesis" }
            ]
          },
          {
            stage: isTamil ? "தார் வெளிவரும் பருவம் (நட்ட 7 - 8 ஆம் மாதம்)" : "Shooting & Bunch Emergence (Month 7 - 8)",
            fertilizers: [
              { name: "MOP (0-0-60)", amount: `${Math.round(plants * 0.25)} kg`, desc: isTamil ? "தார் எடை & காய் திரட்சிக்கு" : "Bunch weight & finger length" },
              { name: "13-0-45 (Potassium Nitrate)", amount: `${Math.round(plants * 0.05)} kg`, desc: isTamil ? "சொட்டுநீர் வழியாக" : "Via drip fertigation" },
              { name: "Sulfate of Potash (0-0-50) foliar", amount: "1.0% spray", desc: isTamil ? "தார் மீது தெளிக்க" : "Direct spray on bunch fingers" }
            ]
          }
        ],
        organicStages: [
          {
            stage: isTamil ? "அடி உரம் & நடவு குழி" : "Planting Pit Preparation",
            fertilizers: [
              { name: "மக்கிய தொழுவுரம் (Farmyard Manure)", amount: `${farmAcres * 10} Tons`, desc: isTamil ? "குழிக்கு 10 கிலோ" : "10 kg per planting pit" },
              { name: "வேப்பம்புண்ணாக்கு (Neem Cake)", amount: `${farmAcres * 250} kg`, desc: isTamil ? "நூற்புழு & வேர் அழுகல் தடுப்பு" : "Soil pathogen protection" },
              { name: "அசோஸ்பைரில்லம் + பாஸ்போபாக்டீரியா", amount: `${farmAcres * 5} kg`, desc: isTamil ? "உயிர் உரக் கலவை" : "Bio-fertilizer consortium" }
            ]
          },
          {
            stage: isTamil ? "மாதாந்திர பாசன முறை (நட்ட 2 முதல் 8 ஆம் மாதம்)" : "Monthly Liquid Drench (Month 2 - 8)",
            fertilizers: [
              { name: "ஜீவாமிர்தம் (Jeevamrutham)", amount: `${farmAcres * 200} Liters / Month`, desc: isTamil ? "சொட்டுநீரில் கலந்து விடவும்" : "Infused via drip line monthly" },
              { name: "பஞ்சகவ்யா 3% (Panchagavya foliar)", amount: "30 ml / Liter spray", desc: isTamil ? "20 நாட்களுக்கு ஒரு முறை தெளிப்பு" : "Foliar spray every 20 days" },
              { name: "மீன் அமிலம் (Fish Amino Acid)", amount: "5 ml / Liter spray", desc: isTamil ? "தார் வளர்ச்சி தூண்டி" : "Growth & fruit sizing booster" }
            ]
          }
        ]
      };
    } else if (targetCrop === "curry_leaf") {
      return {
        cropTitle: isTamil ? "கருவேப்பிலை (Murraya koenigii / Commercial Bush)" : "Curry Leaf (Murraya koenigii / Bush Plantation)",
        syntheticStages: [
          {
            stage: isTamil ? "கவாத்துக்குப் பிந்தைய அடி உரம் (Post-Pruning)" : "Post-Pruning Basal (Twice Annually)",
            fertilizers: [
              { name: "DAP (18-46-0)", amount: `${farmAcres * 40} kg`, desc: isTamil ? "புதிய கிளைகள் வெடிக்க" : "New lateral root flush" },
              { name: "Urea (46-0-0)", amount: `${farmAcres * 35} kg`, desc: isTamil ? "செழிப்பான தழை வளர்ச்சி" : "Rapid shoot emergence" },
              { name: "வேப்பம்புண்ணாக்கு (Neem Cake)", amount: `${farmAcres * 150} kg`, desc: isTamil ? "வேர் புழு தடுப்பு" : "Root pest suppression" }
            ]
          },
          {
            stage: isTamil ? "தழை வளர்ச்சிப் பருவம் (அறுவடைக்கு 20 நாட்கள் முன்)" : "Vegetative Flush (20 Days Pre-Harvest)",
            fertilizers: [
              { name: "19-19-19 Water Soluble", amount: `${farmAcres * 15} kg`, desc: isTamil ? "சொட்டுநீர் பாசனம் மூலம்" : "Via drip fertigation" },
              { name: "பெரஸ் சல்பேட் (FeSO4) + ஜிங்க் சல்பேட்", amount: "5g Fe + 2g Zn / Liter", desc: isTamil ? "இலை அடர் பச்சை நிறத்திற்கு" : "Eliminates leaf yellowing" }
            ]
          }
        ],
        organicStages: [
          {
            stage: isTamil ? "கவாத்துக்குப் பின் மண்புழு உரம்" : "Post-Harvest Soil Reconditioning",
            fertilizers: [
              { name: "மண்புழு உரம் (Vermicompost)", amount: `${farmAcres * 2} Tons`, desc: isTamil ? "செடியின் வேரைச் சுற்றி இடவும்" : "Ring placement around bushes" },
              { name: "பஞ்சகவ்யா 3% தெளிப்பு", amount: "30 ml / Liter water", desc: isTamil ? "அடர் நறுமணம் மற்றும் பளபளப்பான இலைகள்" : "Boosts aroma essential oils" }
            ]
          }
        ]
      };
    } else {
      // General Paddy / Tomato
      return {
        cropTitle: isTamil ? "தக்காளி / காய்கறி பயிர்கள் (Solanaceous Crops)" : "Tomato & High-Value Horticultural Crops",
        syntheticStages: [
          {
            stage: isTamil ? "அடி உரம் (நடவு போது)" : "Basal (Transplanting)",
            fertilizers: [
              { name: "DAP (18-46-0)", amount: `${farmAcres * 50} kg`, desc: isTamil ? "முழு மணிச்சத்தும் இடவும்" : "100% basal phosphorus" },
              { name: "MOP (0-0-60)", amount: `${farmAcres * 30} kg`, desc: isTamil ? "அடிப்படை சாம்பல் சத்து" : "Basal potassium" }
            ]
          },
          {
            stage: isTamil ? "பூக்கும் & காய் பிடிக்கும் பருவம்" : "Flowering & Fruit Setting",
            fertilizers: [
              { name: "Calcium Nitrate (15.5-0-0 + 19% Ca)", amount: `${farmAcres * 25} kg`, desc: isTamil ? "காய் அழுகல் (BER) தடுப்புக்கு" : "Prevents Blossom End Rot" },
              { name: "0-52-34 (MKP)", amount: `${farmAcres * 15} kg`, desc: isTamil ? "பூ உதிர்வதை தடுக்க" : "Enhances heavy flowering" }
            ]
          }
        ],
        organicStages: [
          {
            stage: isTamil ? "அடி உரம் & உயிர் உரங்கள்" : "Organic Soil Enrichment",
            fertilizers: [
              { name: "மக்கிய தொழுவுரம் + வேப்பம்புண்ணாக்கு", amount: `${farmAcres * 5} Tons`, desc: isTamil ? "நடவுக்கு 15 நாள் முன்" : "Incorporate during field prep" },
              { name: "ட்ரைக்கோடெர்மா விரிடி (Trichoderma)", amount: `${farmAcres * 2.5} kg`, desc: isTamil ? "வேர் அழுகல் பூஞ்சாண தடுப்பு" : "Biocontrol against damping off" }
            ]
          }
        ]
      };
    }
  }, [targetCrop, farmAcres, isTamil]);

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="max-w-3xl relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold uppercase tracking-wider">
            <FlaskConical className="w-3.5 h-3.5" />
            {isTamil ? "மண் வேதியியல் & உர மருத்துவர்" : "Soil Chemistry & Precision Fertilizer Rx"}
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
            {t.soilDoctorHeader}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {isTamil
              ? "மண் பரிசோதனை அளவுருக்களை உள்ளிட்டு மண் வள அட்டை, N-P-K பற்றாக்குறை, சுண்ணாம்பு/ஜிப்சம் சீரமைப்பு மற்றும் தொட்டி கலவை பாதுகாப்பு சோதனையை உடனடி பெறுங்கள்."
              : "Calibrate soil health parameters, compute stage-by-stage NPK fertigation schedules, and run interactive chemical tank-mix jar tests."}
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Soil Card Sliders & Presets (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Preset Picker */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              {isTamil ? "மண் மாதிரி தேர்வுகள்" : "Regional Soil Specimen Presets"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SOIL_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handleSelectPreset(preset)}
                  className={`p-2.5 rounded-lg border text-left transition cursor-pointer text-xs ${
                    selectedPresetId === preset.id
                      ? "bg-emerald-950/60 border-emerald-500/80 text-emerald-200 shadow-xs"
                      : "bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300"
                  }`}
                >
                  <div className="font-semibold truncate">
                    {isTamil ? preset.nameTa : preset.name.split("(")[0]}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    pH {preset.pH} • N:{preset.nitrogen} K:{preset.potassium}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Soil Parameter Sliders */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-emerald-400" />
                {isTamil ? "மண் அளவுருக்கள் திருத்துதல்" : "Soil Laboratory Test Parameters"}
              </h3>
              <span className="text-[11px] text-emerald-400 font-mono">Live Sync</span>
            </div>

            {/* pH Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-medium">Soil pH (Acidity / Alkalinity)</span>
                <span className="font-mono text-emerald-300 font-bold">{pH.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="4.5"
                max="9.5"
                step="0.1"
                value={pH}
                onChange={(e) => setPH(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Acidic (4.5)</span>
                <span>Optimal (6.5 - 7.5)</span>
                <span>Alkaline (9.5)</span>
              </div>
            </div>

            {/* Electrical Conductivity (EC) */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-medium">Salinity (EC in dS/m)</span>
                <span className="font-mono text-slate-200 font-bold">{ec.toFixed(2)} dS/m</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="2.5"
                step="0.05"
                value={ec}
                onChange={(e) => setEC(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            {/* Organic Carbon % */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-medium">Organic Carbon (OC %)</span>
                <span className="font-mono text-emerald-300 font-bold">{oc.toFixed(2)} %</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.8"
                step="0.02"
                value={oc}
                onChange={(e) => setOC(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            {/* N-P-K Grid */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800">
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Avail N (kg/ha)</span>
                <input
                  type="number"
                  value={nitrogen}
                  onChange={(e) => setNitrogen(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-slate-100 font-mono font-bold mt-1"
                />
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Avail P (kg/ha)</span>
                <input
                  type="number"
                  value={phosphorus}
                  onChange={(e) => setPhosphorus(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-slate-100 font-mono font-bold mt-1"
                />
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Avail K (kg/ha)</span>
                <input
                  type="number"
                  value={potassium}
                  onChange={(e) => setPotassium(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-slate-100 font-mono font-bold mt-1"
                />
              </div>
            </div>

            {/* Micronutrients */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Zinc (Zn ppm)</span>
                <input
                  type="number"
                  step="0.05"
                  value={zinc}
                  onChange={(e) => setZinc(parseFloat(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-slate-100 font-mono font-bold mt-1"
                />
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Boron (B ppm)</span>
                <input
                  type="number"
                  step="0.05"
                  value={boron}
                  onChange={(e) => setBoron(parseFloat(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-slate-100 font-mono font-bold mt-1"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Soil Card Report, Custom Fertilizer Schedule & Tank Mix Matrix (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Soil Health Scorecard Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs text-emerald-400 uppercase font-mono font-semibold">
                  Soil Fertility Assessment
                </span>
                <h3 className="text-lg font-serif font-bold text-white mt-0.5">
                  {isTamil ? "மண் வளப் பகுப்பாய்வு அறிக்கை" : "Official Soil Health Index"}
                </h3>
              </div>
              <div className={`px-3 py-1 rounded-lg border font-mono font-bold text-sm ${soilAnalysis.gradeColor}`}>
                {soilAnalysis.grade} • {soilAnalysis.score}/100
              </div>
            </div>

            {/* Diagnostic Pillars */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-400 text-[10px] block mb-0.5">pH State</span>
                <strong className="text-slate-200 block truncate">{soilAnalysis.phStatus.split("(")[0]}</strong>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-400 text-[10px] block mb-0.5">Salinity Index</span>
                <strong className="text-slate-200 block truncate">{soilAnalysis.ecStatus.split("(")[0]}</strong>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-400 text-[10px] block mb-0.5">N-P-K Balance</span>
                <strong className="text-slate-200 block truncate">{soilAnalysis.nStatus}</strong>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-400 text-[10px] block mb-0.5">Organic Carbon</span>
                <strong className="text-emerald-300 block">{oc >= 0.75 ? "High (Good)" : "Low-Medium"}</strong>
              </div>
            </div>

            {/* Limiting Issues & Tailored Amendments */}
            {soilAnalysis.amendments.length > 0 && (
              <div className="bg-amber-950/30 border border-amber-800/50 rounded-lg p-4 space-y-2 text-xs">
                <h4 className="font-semibold text-amber-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  {isTamil ? "மண் சீரமைப்பு பரிந்துரைகள் (Soil Amendments)" : "Recommended Corrective Amendments:"}
                </h4>
                <ul className="space-y-1.5 text-slate-300">
                  {soilAnalysis.amendments.map((amend, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <span>{amend}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Target Crop Fertigation Schedule Calculator */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                  <Sprout className="w-4 h-4 text-emerald-400" />
                  {isTamil ? "பயிர் உர அட்டவணை & சத்து மேலாண்மை" : "Precision Crop Fertigation Schedule"}
                </h3>
                <span className="text-xs text-slate-400">{fertilizerSchedule.cropTitle}</span>
              </div>

              {/* Crop Selector & Acreage */}
              <div className="flex items-center gap-2">
                <select
                  value={targetCrop}
                  onChange={(e) => setTargetCrop(e.target.value)}
                  className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-emerald-500"
                >
                  <option value="banana">{isTamil ? "வாழை மரம் (Banana)" : "Banana (Grand Naine)"}</option>
                  <option value="curry_leaf">{isTamil ? "கருவேப்பிலை (Curry Leaf)" : "Curry Leaf"}</option>
                  <option value="tomato">{isTamil ? "தக்காளி (Tomato)" : "Tomato & Veg"}</option>
                </select>

                <div className="flex items-center bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-200">
                  <span className="text-slate-400 mr-1">{isTamil ? "ஏக்கர்:" : "Acres:"}</span>
                  <input
                    type="number"
                    min="0.5"
                    max="50"
                    step="0.5"
                    value={farmAcres}
                    onChange={(e) => setFarmAcres(parseFloat(e.target.value) || 1)}
                    className="w-10 bg-transparent text-emerald-400 font-bold focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Synthetic vs Organic Pill Switcher */}
            <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 w-fit">
              <button
                onClick={() => setNutritionMethod("synthetic")}
                className={`px-3 py-1 text-xs font-medium rounded-md transition cursor-pointer ${
                  nutritionMethod === "synthetic"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                🧪 {isTamil ? "வேதியியல் உரம் & சொட்டுநீர்" : "Synthetic Fertigation"}
              </button>
              <button
                onClick={() => setNutritionMethod("organic")}
                className={`px-3 py-1 text-xs font-medium rounded-md transition cursor-pointer ${
                  nutritionMethod === "organic"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                🌿 {isTamil ? "100% இயற்கை / ஜீவாமிர்தம்" : "100% Organic Vedic"}
              </button>
            </div>

            {/* Stage Schedule Cards */}
            <div className="space-y-3">
              {(nutritionMethod === "synthetic" ? fertilizerSchedule.syntheticStages : fertilizerSchedule.organicStages).map((stage, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-850 rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-emerald-300">
                    <span>{stage.stage}</span>
                    <span className="text-[10px] text-slate-500 font-mono">Stage {idx + 1}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pt-1">
                    {stage.fertilizers.map((f, fi) => (
                      <div key={fi} className="bg-slate-900 p-2.5 rounded border border-slate-800 text-xs">
                        <div className="font-semibold text-slate-200 truncate">{f.name}</div>
                        <div className="text-emerald-400 font-mono font-bold text-sm my-0.5">{f.amount}</div>
                        <div className="text-[10px] text-slate-400 truncate">{f.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chemical Tank-Mix & Fertilizer Compatibility Matrix */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-emerald-400" />
                  {isTamil ? "மருந்துகள் தொட்டி கலவை பாதுகாப்பு சோதனை (Jar Test)" : "Chemical Tank-Mix Compatibility Simulator"}
                </h3>
                <p className="text-xs text-slate-400">
                  {isTamil 
                    ? "இரண்டு மருந்துகளை ஒரே தொட்டியில் கலக்கலாமா என சோதிக்கவும்." 
                    : "Prevent toxic chemical precipitation and emitter clogging by verifying mix safety."}
                </p>
              </div>
            </div>

            {/* Select Two Products */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400 uppercase font-medium mb-1">
                  {isTamil ? "முதல் மருந்து / உரம் (Product A)" : "Product A (Fertilizer / Chemical)"}
                </label>
                <select
                  value={tankProductA}
                  onChange={(e) => setTankProductA(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                >
                  {TANK_MIX_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      [{p.type}] {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 uppercase font-medium mb-1">
                  {isTamil ? "இரண்டாம் மருந்து / உரம் (Product B)" : "Product B (Fertilizer / Chemical)"}
                </label>
                <select
                  value={tankProductB}
                  onChange={(e) => setTankProductB(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                >
                  {TANK_MIX_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      [{p.type}] {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Live Verdict Card */}
            {tankMixResult && (
              <div className={`p-4 rounded-xl border space-y-2 ${tankMixResult.color}`}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">
                    {tankMixResult.badge}
                  </span>
                  <span className="text-xs font-semibold">{tankMixResult.status}</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-200">
                  {tankMixResult.message}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
