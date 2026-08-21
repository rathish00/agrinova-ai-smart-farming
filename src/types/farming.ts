export interface LeafDiagnosisResult {
  isValidPlantLeaf?: boolean;
  isInconclusive?: boolean;
  confidenceThreshold?: number;
  rejectionReason?: string;
  isHealthy: boolean;
  cropIdentified: string;
  diseaseName: string;
  scientificName: string;
  pathogenType: "Fungal" | "Bacterial" | "Viral" | "Pest/Insect" | "Nutrient Deficiency" | "None (Healthy)";
  confidenceScore: number;
  severityLevel: "Low" | "Moderate" | "Severe" | "Critical" | "Healthy";
  affectedAreaPercent: number;
  diagnosisSummary: string;
  symptomsIdentified: string[];
  likelyCauses: string[];
  treatmentProtocols: {
    organicBioControl: Array<{
      name: string;
      recipeOrProduct: string;
      applicationRate: string;
      frequency: string;
      instructions: string;
    }>;
    chemicalIntervention: Array<{
      activeIngredient: string;
      tradeNames: string[];
      recommendedDosage: string;
      waterDilution: string;
      safetyIntervalDays: number;
      ppeRequired: string;
    }>;
  };
  preventiveCulturalPractices: string[];
  irrigationAndNutritionAdjustment: string;
  harvestSafetyPeriodDays: number;
  prescriptionCard: {
    rxNumber: string;
    urgencyLevel: "Routine" | "Immediate (within 24h)" | "Critical Alert";
    recommendedSprayWindow: string;
    dosageSummary: string;
    followUpInspectionDays: number;
  };
}

export interface CropRecommendation {
  cropName: string;
  variety: string;
  suitabilityScore: number;
  category: "Cereal" | "Pulse/Legume" | "Horticulture" | "Cash Crop" | "Oilseed";
  expectedYieldPerAcre: string;
  growthDurationDays: number;
  waterRequirementMm: number;
  estimatedCostPerAcre: number;
  estimatedGrossRevenuePerAcre: number;
  estimatedNetProfitPerAcre: number;
  totalFarmEstimatedNetProfit: number;
  marketDemandIndex: "High" | "Very High" | "Moderate";
  riskFactor: "Low" | "Moderate" | "High";
  keyAdvantages: string[];
  recommendedSowingWindow: string;
}

export interface SoilHealthReport {
  soilHealthRating: "Excellent" | "Good" | "Moderate" | "Degraded";
  soilHealthScore: number;
  limitingFactors: string[];
  soilNutrientBalance: {
    nitrogenStatus: "Deficient" | "Optimal" | "Surplus";
    phosphorusStatus: "Deficient" | "Optimal" | "Surplus";
    potassiumStatus: "Deficient" | "Optimal" | "Surplus";
    phAssessment: string;
  };
  recommendedFertilizerAdjustments: Array<{
    fertilizer: string;
    amountPerAcre: string;
    timing: string;
    purpose: string;
  }>;
  recommendedCrops: CropRecommendation[];
}

export interface MarketPriceForecast {
  cropName: string;
  currentSpotPrice: number;
  priceUnit: string;
  currency: string;
  historicalTrend: Array<{
    month: string;
    price: number;
    volumeTraded: string;
  }>;
  forecastNext6Months: Array<{
    month: string;
    projectedPrice: number;
    lowerBand: number;
    upperBand: number;
    confidence: number;
    demandOutlook: "Bullish" | "Bearish" | "Neutral";
  }>;
  peakSellingWindow: {
    bestMonth: string;
    expectedPeakPrice: number;
    expectedGainPercent: number;
  };
  sellVsStoreAnalysis: {
    immediateSaleRevenuePerTon: number;
    storageCostPerMonthPerTon: number;
    estimatedPostStorageNetPrice: number;
    recommendedAction: string;
    rationale: string;
  };
  keyMarketDrivers: string[];
  priceVolatilityRating: "Low" | "Moderate" | "High";
}

export interface IrrigationForecastDay {
  day: string;
  date: string;
  predictedSoilMoisture: number;
  dailyEtcMm: number;
  rainProbPercent: number;
  forecastRainfallMm: number;
  irrigationRecommendedMm: number;
  status: "Optimal" | "Irrigate" | "Rain Expected - Hold Off";
}

export interface SmartIrrigationData {
  moistureStatus: "Optimal" | "Mild Stress (Approaching MAD)" | "Severe Stress" | "Waterlogged";
  allowableDepletionPercent: number;
  currentDeficitMm: number;
  immediateActionRequired: boolean;
  recommendedIrrigationSchedule: {
    action: string;
    optimalTimeWindow: string;
    recommendedWaterDepthMm: number;
    estimatedPumpRuntimeMinutes: number;
    waterVolumeLiters: number;
    estimatedCostSavedBySkip: number;
  };
  sevenDayForecast: IrrigationForecastDay[];
  conservationSummary: {
    annualWaterSavedM3: number;
    carbonEmissionReducedKg: number;
  };
  smartValveRecommendation: string;
}

export interface MachineryListing {
  id: string;
  name: string;
  category: "Tractor" | "Harvester" | "Drone Sprayer" | "Land Leveler" | "Seeder/Transplanter" | "Tillage/Rotavator" | "Baler";
  model: string;
  hpOrCapacity: string;
  ownerName: string;
  ownerPhone: string;
  distanceKm: number;
  locationArea: string;
  hourlyRate: number;
  dailyRate: number;
  perAcreRate?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  verifiedOwner: boolean;
  withOperator: boolean;
  fuelIncluded: boolean;
  availableNow: boolean;
  specs: string[];
  imageUrl: string;
  description: string;
}

export interface FieldLogEntry {
  id: string;
  timestamp: string;
  title: string;
  fieldPlot: string;
  category: "Disease Scout" | "Spray Application" | "Fertilizer" | "Irrigation" | "Harvest / Yield" | "General Note";
  details: string;
  audioNoteUrl?: string;
  costIncurred?: number;
  operator?: string;
}

export interface OutbreakAlert {
  id: string;
  pestName: string;
  affectedCrops: string[];
  severity: "High Alert" | "Moderate Warning" | "Advisory";
  distanceRadiusKm: number;
  detectedDate: string;
  quarantineZone: string;
  preventiveAction: string;
}
