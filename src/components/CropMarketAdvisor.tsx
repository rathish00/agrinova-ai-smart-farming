import React, { useState, useEffect } from "react";
import { 
  TrendingUp, 
  Sprout, 
  DollarSign, 
  BarChart3, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  Calendar, 
  ShieldCheck, 
  Sparkles, 
  RefreshCw,
  Scale,
  ArrowUpRight,
  Warehouse
} from "lucide-react";
import { SoilHealthReport, MarketPriceForecast, CropRecommendation } from "../types/farming.ts";

interface CropMarketAdvisorProps {
  currentLang?: string;
}

export const CropMarketAdvisor: React.FC<CropMarketAdvisorProps> = ({ currentLang = "en" }) => {
  // Soil & Climate State
  const [soilN, setSoilN] = useState<number>(65);
  const [soilP, setSoilP] = useState<number>(42);
  const [soilK, setSoilK] = useState<number>(180);
  const [ph, setPh] = useState<number>(6.8);
  const [organicCarbon, setOrganicCarbon] = useState<number>(0.75);
  const [rainfall, setRainfall] = useState<number>(750);
  const [temp, setTemp] = useState<number>(26);
  const [farmSize, setFarmSize] = useState<number>(5);
  const [soilType, setSoilType] = useState<string>("Clay Loam");
  const [region, setRegion] = useState<string>("Temperate Sub-humid Plain");

  // Output States
  const [isPredictingCrops, setIsPredictingCrops] = useState<boolean>(false);
  const [soilReport, setSoilReport] = useState<SoilHealthReport | null>(null);
  const [selectedCropForDetail, setSelectedCropForDetail] = useState<CropRecommendation | null>(null);

  // Market Commodity Forecast State
  const [selectedMarketCrop, setSelectedMarketCrop] = useState<string>("Grand Naine Banana (வாழை)");
  const [marketSpotPrice, setMarketSpotPrice] = useState<number>(480);
  const [isForecastingMarket, setIsForecastingMarket] = useState<boolean>(false);
  const [marketForecast, setMarketForecast] = useState<MarketPriceForecast | null>(null);

  // Fetch Crop Suitability on mount or submit
  const handleFetchCropPrediction = async () => {
    setIsPredictingCrops(true);
    try {
      const res = await fetch("/api/predict-crop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          soilN,
          soilP,
          soilK,
          ph,
          organicCarbon,
          rainfall,
          temp,
          farmSizeAcres: farmSize,
          region,
          soilType
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setSoilReport(data.data);
        if (data.data.recommendedCrops?.length > 0) {
          setSelectedCropForDetail(data.data.recommendedCrops[0]);
        }
      }
    } catch (err) {
      console.error("Crop prediction error:", err);
    } finally {
      setIsPredictingCrops(false);
    }
  };

  // Fetch Market Price Forecast
  const handleFetchMarketForecast = async (cropName: string, price: number) => {
    setIsForecastingMarket(true);
    try {
      const res = await fetch("/api/market-forecast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cropName,
          currentPrice: price,
          unit: "$/Ton"
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setMarketForecast(data.data);
      }
    } catch (err) {
      console.error("Market forecast error:", err);
    } finally {
      setIsForecastingMarket(false);
    }
  };

  useEffect(() => {
    handleFetchCropPrediction();
    handleFetchMarketForecast("Wheat (Grade A Premium)", 320);
  }, []);

  const handleCommoditySelect = (cropName: string, defaultPrice: number) => {
    setSelectedMarketCrop(cropName);
    setMarketSpotPrice(defaultPrice);
    handleFetchMarketForecast(cropName, defaultPrice);
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold uppercase tracking-wider">
          <TrendingUp className="w-3.5 h-3.5" />
          Predictive Crop Recommendation & Market Price Forecaster
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
          Soil Nutrition Chemistry & Commodity Price Timing
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-4xl">
          Enter your soil laboratory test values (N-P-K, pH, Organic Carbon) to discover the highest-profit, lowest-risk crops for your acreage. Track 6-month market price trends and calculate the optimal "Sell Now vs Cold Storage" harvest strategy.
        </p>
      </div>

      {/* Section 1: Soil Test & Crop Suitability Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Soil Chemistry Inputs (5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                Soil Lab Metrics & Field Geometry
              </h2>
              <span className="text-xs text-emerald-400">Nutrient Chemistry</span>
            </div>

            {/* N-P-K Sliders */}
            <div className="space-y-3">
              {/* Nitrogen */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-medium">Nitrogen (N):</span>
                  <span className="font-mono font-bold text-emerald-400">{soilN} kg/ha</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="120"
                  value={soilN}
                  onChange={(e) => setSoilN(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              {/* Phosphorus */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-medium">Phosphorus (P):</span>
                  <span className="font-mono font-bold text-emerald-400">{soilP} kg/ha</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="90"
                  value={soilP}
                  onChange={(e) => setSoilP(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              {/* Potassium */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-medium">Potassium (K):</span>
                  <span className="font-mono font-bold text-emerald-400">{soilK} kg/ha</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="350"
                  value={soilK}
                  onChange={(e) => setSoilK(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>
            </div>

            {/* pH, OC, Rain, Temp Inputs */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">
                  Soil pH Level ({ph})
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="4.0"
                  max="9.0"
                  value={ph}
                  onChange={(e) => setPh(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">
                  Organic Carbon (%)
                </label>
                <input
                  type="number"
                  step="0.05"
                  min="0.1"
                  max="3.0"
                  value={organicCarbon}
                  onChange={(e) => setOrganicCarbon(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">
                  Annual Rain (mm)
                </label>
                <input
                  type="number"
                  min="200"
                  max="2500"
                  value={rainfall}
                  onChange={(e) => setRainfall(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">
                  Farm Size (Acres)
                </label>
                <input
                  type="number"
                  min="1"
                  max="1000"
                  value={farmSize}
                  onChange={(e) => setFarmSize(Number(e.target.value) || 1)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
            </div>

            <button
              onClick={handleFetchCropPrediction}
              disabled={isPredictingCrops}
              className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {isPredictingCrops ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Calculating Agricultural Suitability...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Compute Top Recommended Crops
                </>
              )}
            </button>
          </div>

          {/* Soil Nutrient Health Card */}
          {soilReport && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Soil Health Diagnostic Card
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                  Health Score: {soilReport.soilHealthScore}/100 ({soilReport.soilHealthRating})
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Nitrogen</span>
                  <strong className="text-emerald-400 font-medium">
                    {soilReport.soilNutrientBalance.nitrogenStatus}
                  </strong>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Phosphorus</span>
                  <strong className="text-emerald-400 font-medium">
                    {soilReport.soilNutrientBalance.phosphorusStatus}
                  </strong>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Potassium</span>
                  <strong className="text-emerald-400 font-medium">
                    {soilReport.soilNutrientBalance.potassiumStatus}
                  </strong>
                </div>
              </div>

              <div className="space-y-1.5 pt-2">
                <span className="text-[11px] font-semibold text-slate-400 block">
                  Prescribed Soil Amendment Plan:
                </span>
                {soilReport.recommendedFertilizerAdjustments.map((fert, idx) => (
                  <div key={idx} className="bg-slate-950 p-2.5 rounded border border-slate-800 text-xs">
                    <div className="flex justify-between font-semibold text-slate-200">
                      <span>{fert.fertilizer}</span>
                      <span className="text-emerald-400 font-mono">{fert.amountPerAcre}</span>
                    </div>
                    <span className="text-[11px] text-slate-400 block mt-0.5">{fert.timing} • {fert.purpose}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Ranked Crop Suitability & Farm Profit (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {soilReport ? (
            <div className="space-y-6">
              {/* Crop Cards List */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                    <Sprout className="w-4 h-4 text-emerald-400" />
                    Top Ranked Crops for Your Soil & Rainfall Profile
                  </h3>
                  <span className="text-xs text-slate-400">Total Land: {farmSize} Acres</span>
                </div>

                <div className="space-y-3">
                  {soilReport.recommendedCrops.map((cropItem, idx) => {
                    const isSelected = selectedCropForDetail?.cropName === cropItem.cropName;
                    return (
                      <div
                        key={idx}
                        onClick={() => setSelectedCropForDetail(cropItem)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-slate-950 border-emerald-500/80 shadow-md ring-1 ring-emerald-500/30"
                            : "bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-950"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2.5">
                            <span className="w-6 h-6 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-bold flex items-center justify-center">
                              #{idx + 1}
                            </span>
                            <div>
                              <h4 className="text-sm font-bold text-white">{cropItem.cropName}</h4>
                              <span className="text-[11px] text-slate-400">
                                {cropItem.variety} ({cropItem.category})
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                              {cropItem.suitabilityScore}% Match
                            </span>
                            <div className="text-right">
                              <span className="text-xs font-mono font-bold text-emerald-400 block">
                                +${cropItem.estimatedNetProfitPerAcre.toLocaleString()}/acre
                              </span>
                              <span className="text-[10px] text-slate-400">Net Profit</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-slate-300 pt-2 border-t border-slate-850">
                          <div>
                            <span className="text-slate-500 block">Expected Yield</span>
                            <strong>{cropItem.expectedYieldPerAcre}</strong>
                          </div>
                          <div>
                            <span className="text-slate-500 block">Growth Period</span>
                            <strong>{cropItem.growthDurationDays} Days</strong>
                          </div>
                          <div>
                            <span className="text-slate-500 block">Water Need</span>
                            <strong>{cropItem.waterRequirementMm} mm</strong>
                          </div>
                          <div>
                            <span className="text-slate-500 block">{farmSize} Acres Total Net</span>
                            <strong className="text-emerald-400">
                              +${(cropItem.estimatedNetProfitPerAcre * farmSize).toLocaleString()}
                            </strong>
                          </div>
                        </div>

                        {isSelected && (
                          <div className="mt-3 pt-3 border-t border-slate-800 space-y-2 text-xs">
                            <div className="text-slate-300">
                              <strong className="text-emerald-400">Agronomic Advantages:</strong>
                              <ul className="list-disc list-inside mt-1 space-y-0.5 text-slate-300">
                                {cropItem.keyAdvantages.map((adv, aIdx) => (
                                  <li key={aIdx}>{adv}</li>
                                ))}
                              </ul>
                            </div>
                            <div className="text-[11px] text-slate-400 bg-slate-900 p-2 rounded border border-slate-850">
                              <strong>Recommended Sowing Window:</strong> {cropItem.recommendedSowingWindow}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center text-slate-400">
              <Sprout className="w-10 h-10 text-slate-600 mx-auto mb-2" />
              <p className="text-sm">Calculating suitability rankings...</p>
            </div>
          )}
        </div>
      </div>

      {/* Section 2: Commodity Spot Market & 6-Month Price Timing Advisor */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold uppercase tracking-wider">
              <BarChart3 className="w-4 h-4" />
              Agricultural Commodity Price Trends & Storage Optimization
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white mt-1">
              6-Month Market Price Forecaster & Sell vs Store Advisor
            </h2>
          </div>

          {/* Commodity Selector Chips */}
          <div className="flex flex-wrap gap-2">
            {[
              { name: "Grand Naine Banana (வாழை)", price: 480 },
              { name: "Curry Leaf Fresh Bundles (கருவேப்பிலை)", price: 850 },
              { name: "Wheat (Grade A Premium)", price: 320 },
              { name: "Yellow Corn / Maize", price: 215 },
              { name: "Soybeans (Non-GMO)", price: 460 },
              { name: "Basmati / Long Grain Paddy", price: 410 },
              { name: "Groundnut / Peanuts", price: 680 },
            ].map((c) => (
              <button
                key={c.name}
                onClick={() => handleCommoditySelect(c.name, c.price)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                  selectedMarketCrop === c.name
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700"
                }`}
              >
                {c.name.split(" ")[0]} (${c.price}/T)
              </button>
            ))}
          </div>
        </div>

        {marketForecast ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Forecast Trendline Table & Key Windows (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400">Current Spot Market Price</span>
                    <div className="text-2xl font-bold text-white flex items-baseline gap-1">
                      ${marketForecast.currentSpotPrice}{" "}
                      <span className="text-xs text-slate-400 font-normal">{marketForecast.priceUnit}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400">Projected Peak Window</span>
                    <div className="text-base font-bold text-emerald-400">
                      {marketForecast.peakSellingWindow.bestMonth}
                    </div>
                    <span className="text-xs text-emerald-300">
                      +${marketForecast.peakSellingWindow.expectedPeakPrice}/T (+{marketForecast.peakSellingWindow.expectedGainPercent}%)
                    </span>
                  </div>
                </div>

                {/* 6-Month Projected Forward Curve */}
                <div className="space-y-2 pt-2 border-t border-slate-850">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    6-Month Projected Monthly Spot Price Curve
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {marketForecast.forecastNext6Months.map((m, idx) => (
                      <div key={idx} className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-xs">
                        <div className="flex justify-between text-slate-400 text-[11px] mb-1">
                          <span>{m.month}</span>
                          <span
                            className={
                              m.demandOutlook === "Bullish"
                                ? "text-emerald-400 font-medium"
                                : m.demandOutlook === "Bearish"
                                ? "text-rose-400 font-medium"
                                : "text-slate-400"
                            }
                          >
                            {m.demandOutlook}
                          </span>
                        </div>
                        <div className="text-base font-bold text-slate-100 font-mono">
                          ${m.projectedPrice}
                        </div>
                        <span className="text-[10px] text-slate-500 font-mono">
                          Range: ${m.lowerBand} - ${m.upperBand}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Market Drivers */}
                <div className="pt-2 border-t border-slate-850 space-y-1.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Key Supply & Demand Drivers
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {marketForecast.keyMarketDrivers.map((driver, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{driver}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sell vs Cold Storage Decision Matrix (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-emerald-950/30 border border-emerald-800/60 rounded-xl p-5 sm:p-6 text-slate-100 space-y-4">
                <div className="flex items-center gap-2 text-emerald-300">
                  <Warehouse className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider">
                    Sell Now vs Storage Decision Matrix
                  </h3>
                </div>

                <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3 text-xs">
                  <div className="flex justify-between pb-2 border-b border-slate-850">
                    <span className="text-slate-400">Immediate Spot Sale Revenue:</span>
                    <strong className="text-slate-200 font-mono font-bold">
                      ${marketForecast.sellVsStoreAnalysis.immediateSaleRevenuePerTon} / Ton
                    </strong>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-slate-850">
                    <span className="text-slate-400">Monthly Silo/Cold Storage Fee:</span>
                    <strong className="text-amber-300 font-mono font-medium">
                      -${marketForecast.sellVsStoreAnalysis.storageCostPerMonthPerTon} / Ton / Mo
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Net Return after 4-Month Hold:</span>
                    <strong className="text-emerald-400 font-mono font-bold text-sm">
                      +${marketForecast.sellVsStoreAnalysis.estimatedPostStorageNetPrice} / Ton
                    </strong>
                  </div>
                </div>

                <div className="bg-emerald-900/30 p-3.5 rounded-lg border border-emerald-700/40 text-xs text-emerald-200 space-y-1">
                  <strong className="block text-emerald-300 font-semibold">Recommended Strategy:</strong>
                  <p className="leading-relaxed">
                    {marketForecast.sellVsStoreAnalysis.recommendedAction}
                  </p>
                  <p className="text-[11px] text-slate-300 pt-1 leading-normal">
                    {marketForecast.sellVsStoreAnalysis.rationale}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-emerald-400" />
            <p className="text-sm">Fetching commodity exchange data...</p>
          </div>
        )}
      </div>
    </div>
  );
};
