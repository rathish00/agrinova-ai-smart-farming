import React, { useState, useEffect } from "react";
import { 
  Droplets, 
  CloudRain, 
  Sun, 
  Wind, 
  Thermometer, 
  Gauge, 
  Power, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  RefreshCw, 
  Sparkles,
  TrendingDown,
  Calendar,
  Zap
} from "lucide-react";
import { SmartIrrigationData } from "../types/farming.ts";

interface SmartIrrigationForecasterProps {
  currentLang?: string;
}

export const SmartIrrigationForecaster: React.FC<SmartIrrigationForecasterProps> = ({ currentLang = "en" }) => {
  const [selectedRegion, setSelectedRegion] = useState<string>("Midwest Corn Belt (Station 44B)");
  const [soilType, setSoilType] = useState<string>("Clay Loam");
  const [crop, setCrop] = useState<string>("Banana Tree / Plantain (வாழை)");
  const [growthStage, setGrowthStage] = useState<string>("Vegetative Peak");
  const [currentMoisture, setCurrentMoisture] = useState<number>(29);
  const [fieldCapacity, setFieldCapacity] = useState<number>(38);
  const [wiltingPoint, setWiltingPoint] = useState<number>(15);
  const [farmAcres, setFarmAcres] = useState<number>(10);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [irrigationData, setIrrigationData] = useState<SmartIrrigationData | null>(null);

  // Valve Simulation State
  const [isValveOpen, setIsValveOpen] = useState<boolean>(false);
  const [valveTimer, setValveTimer] = useState<number>(0);
  const [pumpLitersDelivered, setPumpLitersDelivered] = useState<number>(0);

  // Weather parameters for current region
  const [weatherMetrics, setWeatherMetrics] = useState({
    temp: 27,
    humidity: 58,
    windSpeed: 11,
    solarRadiation: 820,
    et0: 5.2,
    rainChanceToday: 15,
  });

  const regions = [
    { name: "Midwest Corn Belt (Station 44B)", temp: 27, humidity: 58, wind: 11, rain: 15 },
    { name: "Punjab Agricultural Basin (Zone 2)", temp: 34, humidity: 72, wind: 8, rain: 40 },
    { name: "California Central Valley (Fresno)", temp: 36, humidity: 32, wind: 14, rain: 0 },
    { name: "Rift Valley Highland Farms (Kenya)", temp: 23, humidity: 65, wind: 12, rain: 60 },
    { name: "São Paulo Agro Corridor (Brazil)", temp: 29, humidity: 62, wind: 9, rain: 25 },
  ];

  const fetchIrrigationForecast = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/smart-irrigation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          soilType,
          crop,
          growthStage,
          currentMoisturePercent: currentMoisture,
          fieldCapacity,
          wiltingPoint,
          farmAreaAcres: farmAcres,
        }),
      });

      const data = await response.json();
      if (data.success && data.data) {
        setIrrigationData(data.data);
      }
    } catch (err) {
      console.error("Irrigation forecast error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchIrrigationForecast();
  }, [soilType, crop, growthStage, currentMoisture]);

  // Handle region switch
  const handleRegionChange = (regName: string) => {
    setSelectedRegion(regName);
    const reg = regions.find((r) => r.name === regName);
    if (reg) {
      setWeatherMetrics({
        temp: reg.temp,
        humidity: reg.humidity,
        windSpeed: reg.wind,
        solarRadiation: 800,
        et0: +(reg.temp * 0.18).toFixed(1),
        rainChanceToday: reg.rain,
      });
      fetchIrrigationForecast();
    }
  };

  // Valve simulation interval
  useEffect(() => {
    let interval: any;
    if (isValveOpen) {
      interval = setInterval(() => {
        setValveTimer((prev) => prev + 1);
        setPumpLitersDelivered((prev) => prev + 120); // 120L per second flow rate
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isValveOpen]);

  const toggleValve = () => {
    if (!isValveOpen) {
      setIsValveOpen(true);
    } else {
      setIsValveOpen(false);
      // Simulate moisture increase after valve run
      setCurrentMoisture((prev) => Math.min(fieldCapacity, prev + 3));
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-semibold uppercase tracking-wider">
          <Droplets className="w-3.5 h-3.5" />
          Predictive Hydrology & Automated Irrigation Engine
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
          Soil Moisture Intelligence & Smart Water Scheduling
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-4xl">
          Combines live local meteorological APIs, evapotranspiration modeling (ET₀/ETc), and multi-depth soil moisture sensor physics to calculate exact root-zone depletion and automate drip valve schedules.
        </p>
      </div>

      {/* Weather Station & Sensor Controls Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Weather Station Select */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
            Agri-Meteorological Station
          </span>
          <select
            value={selectedRegion}
            onChange={(e) => handleRegionChange(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-100 focus:outline-none focus:border-blue-500 font-medium"
          >
            {regions.map((r) => (
              <option key={r.name} value={r.name}>
                {r.name}
              </option>
            ))}
          </select>
          <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
            <span>Live Sync</span>
            <span className="flex items-center gap-1 text-emerald-400 text-[11px]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Active
            </span>
          </div>
        </div>

        {/* Ambient Temperature & ET */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Temperature & ET₀
            </span>
            <div className="text-xl font-bold text-white flex items-baseline gap-1.5">
              {weatherMetrics.temp}°C
              <span className="text-xs font-normal text-slate-400">
                (ET₀: {weatherMetrics.et0} mm/day)
              </span>
            </div>
            <span className="text-[11px] text-slate-400 block">Relative Humidity: {weatherMetrics.humidity}%</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-950/60 border border-amber-800/50 flex items-center justify-center text-amber-400">
            <Sun className="w-5 h-5" />
          </div>
        </div>

        {/* Wind & Solar Index */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Wind & Solar Radiation
            </span>
            <div className="text-xl font-bold text-white">
              {weatherMetrics.windSpeed} <span className="text-xs font-normal text-slate-400">km/h</span>
            </div>
            <span className="text-[11px] text-slate-400 block">{weatherMetrics.solarRadiation} W/m² (High UV)</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-blue-950/60 border border-blue-800/50 flex items-center justify-center text-blue-400">
            <Wind className="w-5 h-5" />
          </div>
        </div>

        {/* Precipitation Forecast */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Rainfall Forecast
            </span>
            <div className="text-xl font-bold text-white flex items-baseline gap-1.5">
              {weatherMetrics.rainChanceToday}%
              <span className="text-xs font-normal text-slate-400">Probability</span>
            </div>
            <span className="text-[11px] text-emerald-400 block">Heavy rain expected in 3 days</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-indigo-950/60 border border-indigo-800/50 flex items-center justify-center text-indigo-400">
            <CloudRain className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Hydrology Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Field Customizer & Telemetry Sensors (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Soil & Crop Profile Form */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-400" />
                Root Zone & Soil Physics Profile
              </h2>
              <button
                onClick={fetchIrrigationForecast}
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} /> Recalculate
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">
                  Crop Cultivar
                </label>
                <select
                  value={crop}
                  onChange={(e) => setCrop(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option>Banana Tree / Plantain (வாழை)</option>
                  <option>Curry Leaf Bush (கருவேப்பிலை)</option>
                  <option>Corn / Maize</option>
                  <option>Wheat (Winter/Spring)</option>
                  <option>Paddy Rice</option>
                  <option>Soybean</option>
                  <option>Tomato / Capsicum</option>
                  <option>Cotton</option>
                  <option>Sugarcane</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">
                  Growth Stage
                </label>
                <select
                  value={growthStage}
                  onChange={(e) => setGrowthStage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option>Seedling & Emergence</option>
                  <option>Vegetative Peak</option>
                  <option>Flowering & Tasseling</option>
                  <option>Grain Fill / Fruit Swell</option>
                  <option>Maturity / Senescence</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">
                  Soil Texture
                </label>
                <select
                  value={soilType}
                  onChange={(e) => setSoilType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option>Clay Loam (High Retention)</option>
                  <option>Sandy Loam (Fast Drain)</option>
                  <option>Silt Loam (Moderate)</option>
                  <option>Black Cotton / Vertisol</option>
                  <option>Coarse Sand</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">
                  Plot Area (Acres)
                </label>
                <input
                  type="number"
                  min="1"
                  max="1000"
                  value={farmAcres}
                  onChange={(e) => setFarmAcres(Number(e.target.value) || 1)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Slider for Current Soil Moisture */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">Active Soil Moisture Level:</span>
                <span className="font-bold text-blue-400 text-sm">{currentMoisture}% Volumetric</span>
              </div>
              <input
                type="range"
                min="10"
                max="45"
                value={currentMoisture}
                onChange={(e) => setCurrentMoisture(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>Wilting Point: {wiltingPoint}%</span>
                <span>Depletion Threshold: 26%</span>
                <span>Field Capacity: {fieldCapacity}%</span>
              </div>
            </div>
          </div>

          {/* IoT Telemetry Multilayer Sensor Readings */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-blue-400" />
              Multi-Depth IoT Probe Telemetry
            </h3>

            <div className="space-y-3">
              {/* Depth 10cm */}
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-xs font-medium text-slate-200">Topsoil Layer (0 - 15 cm)</span>
                  <span className="text-[11px] text-slate-400 block">Direct solar evaporation zone</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-blue-400">{Math.max(10, currentMoisture - 5)}%</div>
                  <span className="text-[10px] text-slate-500">Temp: 26.2°C</span>
                </div>
              </div>

              {/* Depth 30cm */}
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-xs font-medium text-slate-200">Active Root Zone (15 - 45 cm)</span>
                  <span className="text-[11px] text-emerald-400 block">Primary water absorption horizon</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-emerald-400">{currentMoisture}%</div>
                  <span className="text-[10px] text-slate-500">EC: 0.85 dS/m (Good)</span>
                </div>
              </div>

              {/* Depth 60cm */}
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-xs font-medium text-slate-200">Subsoil Reserve (45 - 75 cm)</span>
                  <span className="text-[11px] text-slate-400 block">Capillary recharge buffer</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-blue-300">{Math.min(42, currentMoisture + 6)}%</div>
                  <span className="text-[10px] text-slate-500">Temp: 21.8°C</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Smart Drip Valve Controller */}
          <div className="bg-gradient-to-br from-blue-950/40 to-slate-900 border border-blue-900/40 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-300 flex items-center gap-2">
                <Zap className="w-4 h-4 text-blue-400" />
                Automated Solenoid Valve Actuator
              </h3>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                  isValveOpen
                    ? "bg-emerald-500 text-white animate-pulse"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                {isValveOpen ? "VALVE OPEN • FLOWING" : "VALVE CLOSED"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Pump Run Duration</span>
                <span className="text-base font-mono font-bold text-slate-100">
                  {Math.floor(valveTimer / 60)}m {valveTimer % 60}s
                </span>
              </div>
              <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Water Delivered</span>
                <span className="text-base font-mono font-bold text-blue-400">
                  {pumpLitersDelivered.toLocaleString()} L
                </span>
              </div>
            </div>

            <button
              onClick={toggleValve}
              className={`w-full py-3 rounded-lg text-xs font-bold shadow-md transition flex items-center justify-center gap-2 cursor-pointer ${
                isValveOpen
                  ? "bg-rose-600 hover:bg-rose-500 text-white"
                  : "bg-blue-600 hover:bg-blue-500 text-white"
              }`}
            >
              <Power className="w-4 h-4" />
              {isValveOpen ? "Shut Off Main Solenoid Valve" : "Trigger Automated Drip Cycle"}
            </button>
          </div>
        </div>

        {/* Right Column: 7-Day Hydrology Curve & Automated Schedule Advice (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {irrigationData ? (
            <div className="space-y-6">
              {/* Primary Schedule Recommendation Alert */}
              <div
                className={`rounded-xl p-5 sm:p-6 border shadow-sm space-y-4 ${
                  irrigationData.immediateActionRequired
                    ? "bg-amber-950/30 border-amber-800/60 text-slate-100"
                    : "bg-emerald-950/30 border-emerald-800/60 text-slate-100"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Hydrological AI Action Plan
                    </span>
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
                      {irrigationData.recommendedIrrigationSchedule.action}
                    </h3>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      irrigationData.immediateActionRequired
                        ? "bg-amber-500 text-slate-950"
                        : "bg-emerald-500 text-slate-950"
                    }`}
                  >
                    Status: {irrigationData.moistureStatus}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800/80">
                    <span className="text-[11px] text-slate-400 block mb-0.5">Optimal Window</span>
                    <strong className="text-slate-100 font-semibold">
                      {irrigationData.recommendedIrrigationSchedule.optimalTimeWindow}
                    </strong>
                  </div>
                  <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800/80">
                    <span className="text-[11px] text-slate-400 block mb-0.5">Water Depth Needed</span>
                    <strong className="text-blue-400 font-semibold">
                      {irrigationData.recommendedIrrigationSchedule.recommendedWaterDepthMm} mm
                    </strong>
                  </div>
                  <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800/80">
                    <span className="text-[11px] text-slate-400 block mb-0.5">Estimated Drip Time</span>
                    <strong className="text-slate-100 font-semibold">
                      {irrigationData.recommendedIrrigationSchedule.estimatedPumpRuntimeMinutes} Minutes
                    </strong>
                  </div>
                </div>

                {/* Smart Recommendation text */}
                <div className="bg-slate-950/90 rounded-lg p-3.5 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                  <strong className="text-emerald-400 block mb-1">Weather Guard Advisory:</strong>
                  {irrigationData.smartValveRecommendation}
                </div>
              </div>

              {/* 7-Day Predictive Soil Hydrology Table & Chart */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-blue-400" />
                    7-Day Predictive Soil Moisture & Precipitation Forecast
                  </h3>
                  <span className="text-xs text-slate-400">FAO-56 Penman-Monteith Model</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 text-[11px] uppercase tracking-wider">
                        <th className="pb-3 font-semibold">Day / Date</th>
                        <th className="pb-3 font-semibold">Moisture %</th>
                        <th className="pb-3 font-semibold">Daily ETc</th>
                        <th className="pb-3 font-semibold">Rain Chance</th>
                        <th className="pb-3 font-semibold">Recommended</th>
                        <th className="pb-3 font-semibold text-right">Advisory</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {irrigationData.sevenDayForecast.map((day, i) => (
                        <tr key={i} className="hover:bg-slate-950/50 transition-colors">
                          <td className="py-3 font-medium text-slate-200">
                            {day.day} <span className="text-slate-500 font-normal">({day.date})</span>
                          </td>
                          <td className="py-3">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-slate-100 w-7">{day.predictedSoilMoisture}%</span>
                              <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    day.predictedSoilMoisture < 25
                                      ? "bg-rose-500"
                                      : day.predictedSoilMoisture > 35
                                      ? "bg-blue-400"
                                      : "bg-emerald-500"
                                  }`}
                                  style={{ width: `${Math.min(100, (day.predictedSoilMoisture / 45) * 100)}%` }}
                                />
                              </div>
                            </div>
                          </td>
                          <td className="py-3 text-slate-300 font-mono">{day.dailyEtcMm} mm</td>
                          <td className="py-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                                day.rainProbPercent > 60
                                  ? "bg-indigo-950 text-indigo-300 border border-indigo-800"
                                  : "text-slate-400"
                              }`}
                            >
                              {day.rainProbPercent}% ({day.forecastRainfallMm} mm)
                            </span>
                          </td>
                          <td className="py-3 text-slate-200 font-medium">
                            {day.irrigationRecommendedMm > 0 ? (
                              <span className="text-blue-400 font-bold">+{day.irrigationRecommendedMm} mm</span>
                            ) : (
                              <span className="text-slate-500">0 mm (Skip)</span>
                            )}
                          </td>
                          <td className="py-3 text-right">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                                day.status === "Irrigate"
                                  ? "bg-blue-950 text-blue-300 border border-blue-800"
                                  : day.status === "Rain Expected - Hold Off"
                                  ? "bg-indigo-950 text-indigo-300 border border-indigo-800"
                                  : "bg-slate-800 text-slate-300"
                              }`}
                            >
                              {day.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Water & Resource Conservation Impact */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Cumulative Resource Conservation Savings
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
                    <span className="text-xs text-slate-400 block mb-1">Water Conserved via Rain-Skipping</span>
                    <div className="text-xl font-bold text-emerald-300">
                      {irrigationData.conservationSummary.annualWaterSavedM3.toLocaleString()} m³
                    </div>
                    <span className="text-[11px] text-slate-500">~1.1 Million Gallons per season</span>
                  </div>

                  <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
                    <span className="text-xs text-slate-400 block mb-1">Diesel / Electricity Carbon Avoided</span>
                    <div className="text-xl font-bold text-blue-300">
                      {irrigationData.conservationSummary.carbonEmissionReducedKg.toLocaleString()} kg CO₂e
                    </div>
                    <span className="text-[11px] text-slate-500">Saved $420 in electricity utility bills</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center text-slate-400 space-y-2">
              <RefreshCw className="w-8 h-8 animate-spin mx-auto text-blue-400" />
              <p className="text-sm">Calculating soil hydrology models...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
