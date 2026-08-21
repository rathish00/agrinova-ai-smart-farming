import React, { useState } from "react";
import { Navbar } from "./components/Navbar.tsx";
import { LeafDiagnosticHub } from "./components/LeafDiagnosticHub.tsx";
import { SoilFertilizerDoctor } from "./components/SoilFertilizerDoctor.tsx";
import { FieldSatelliteRadar } from "./components/FieldSatelliteRadar.tsx";
import { SmartIrrigationForecaster } from "./components/SmartIrrigationForecaster.tsx";
import { CropMarketAdvisor } from "./components/CropMarketAdvisor.tsx";
import { MachineryMarketplace } from "./components/MachineryMarketplace.tsx";
import { FarmLogbookAndRadar } from "./components/FarmLogbookAndRadar.tsx";
import { AgronomistChat } from "./components/AgronomistChat.tsx";
import { CropYieldSimulator } from "./components/CropYieldSimulator.tsx";
import { PestOutbreakPredictor } from "./components/PestOutbreakPredictor.tsx";
import { Sprout, ShieldCheck } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("leaf-doctor");
  const [currentLang, setCurrentLang] = useState<string>("en");

  const handleQuickDiagnose = () => {
    setActiveTab("leaf-doctor");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-white font-sans antialiased">
      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        onQuickDiagnose={handleQuickDiagnose}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === "leaf-doctor" && <LeafDiagnosticHub currentLang={currentLang} />}
        {activeTab === "soil-doctor" && <SoilFertilizerDoctor currentLang={currentLang} />}
        {activeTab === "satellite" && <FieldSatelliteRadar currentLang={currentLang} />}
        {activeTab === "pest-radar" && <PestOutbreakPredictor currentLang={currentLang} />}
        {activeTab === "yield-sim" && <CropYieldSimulator currentLang={currentLang} />}
        {activeTab === "irrigation" && <SmartIrrigationForecaster currentLang={currentLang} />}
        {activeTab === "crop-market" && <CropMarketAdvisor currentLang={currentLang} />}
        {activeTab === "machinery" && <MachineryMarketplace currentLang={currentLang} />}
        {activeTab === "logbook" && <FarmLogbookAndRadar currentLang={currentLang} />}
        {activeTab === "chat" && <AgronomistChat currentLang={currentLang} />}
      </main>

      {/* Bottom Global Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-xs py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-300 font-serif font-bold text-sm">
            <Sprout className="w-4 h-4 text-emerald-400" />
            <span>AgriNova Precision Agriculture Platform</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400 text-[11px]">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Agronomic Safety Protocols
            </span>
            <span>•</span>
            <span>FAO-56 Evapotranspiration Models</span>
            <span>•</span>
            <span>Verified Peer-to-Peer Machinery Escrow</span>
          </div>

          <div className="text-slate-500 text-[11px]">
            Built for Smallholder & Commercial Farmers Worldwide
          </div>
        </div>
      </footer>
    </div>
  );
}
