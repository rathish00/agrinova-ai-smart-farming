import React from "react";
import { 
  Droplets, 
  TrendingUp, 
  Tractor, 
  ClipboardList, 
  MessageSquare,
  Globe,
  Camera,
  FlaskConical,
  Satellite,
  Sparkles,
  Bug
} from "lucide-react";
import { translations } from "../data/translations.ts";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentLang: string;
  setCurrentLang: (lang: string) => void;
  onQuickDiagnose: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currentLang,
  setCurrentLang,
  onQuickDiagnose
}) => {
  const t = translations[currentLang] || translations.en;

  const navItems = [
    { id: "leaf-doctor", label: t.leafDoctorTab, icon: CustomLeafIcon },
    { id: "soil-doctor", label: t.soilDoctorTab, icon: FlaskConical },
    { id: "satellite", label: t.satelliteTab, icon: Satellite },
    { id: "pest-radar", label: t.pestRadarTab, icon: Bug },
    { id: "yield-sim", label: t.yieldSimTab, icon: Sparkles },
    { id: "irrigation", label: t.irrigationTab, icon: Droplets },
    { id: "crop-market", label: t.cropMarketTab, icon: TrendingUp },
    { id: "machinery", label: t.machineryTab, icon: Tractor },
    { id: "logbook", label: t.logbookTab, icon: ClipboardList },
    { id: "chat", label: t.chatTab, icon: MessageSquare }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 border-b border-emerald-800/40 text-slate-100 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Title (Single Text Element with Premium Handcrafted Logo Mark) */}
        <div 
          onClick={() => setActiveTab("leaf-doctor")}
          className="flex items-center gap-2.5 cursor-pointer select-none shrink-0 group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 p-0.5 shadow-sm ring-1 ring-emerald-400/40 flex items-center justify-center transition-transform group-hover:scale-105">
            <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7">
              {/* Telemetry precision orbital circle */}
              <circle cx="18" cy="18" r="15" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
              {/* Base sprout soil arc */}
              <path d="M10 27C14 24 22 24 26 27" stroke="#fbbf24" strokeWidth="1.75" strokeLinecap="round" />
              {/* Dual Emerald Sprout Leaflet */}
              <path d="M18 25V12M18 12C18 7.5 13 6 10 9C7 12 11 17 18 17M18 12C18 7.5 23 6 26 9C29 12 25 17 18 17" fill="#10b981" stroke="#a7f3d0" strokeWidth="1.25" strokeLinejoin="round" />
              {/* Sensor pulse core dot */}
              <circle cx="18" cy="12" r="2" fill="#fef08a" />
            </svg>
          </div>
          <span className="font-serif tracking-tight text-xl font-bold text-white whitespace-nowrap">
            AgriNova
          </span>
        </div>

        {/* Zone 2: Navigation Links (1-2 word labels, single-line with responsive overflow) */}
        <nav className="hidden lg:flex items-center gap-1 overflow-x-auto max-w-[58vw] xl:max-w-none scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-emerald-700/80 text-emerald-100 shadow-xs ring-1 ring-emerald-500/40"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/80"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-emerald-300" : "text-slate-400"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Language Selector */}
          <div className="relative flex items-center bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200">
            <Globe className="w-3.5 h-3.5 mr-1.5 text-emerald-400 shrink-0" />
            <select
              value={currentLang}
              onChange={(e) => setCurrentLang(e.target.value)}
              className="bg-transparent text-slate-100 text-xs focus:outline-none cursor-pointer pr-1"
              aria-label="Select Language"
            >
              <option value="en" className="bg-slate-800 text-white">English (EN)</option>
              <option value="ta" className="bg-slate-800 text-white font-medium text-emerald-300">தமிழ் (Tamil)</option>
              <option value="hi" className="bg-slate-800 text-white">हिन्दी (HI)</option>
              <option value="es" className="bg-slate-800 text-white">Español (ES)</option>
              <option value="pb" className="bg-slate-800 text-white">ਪੰਜਾਬੀ (PB)</option>
            </select>
          </div>

          {/* Quick Scan Action Button */}
          <button
            onClick={onQuickDiagnose}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-medium py-2 px-3.5 sm:px-4 rounded-lg shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            <span className="hidden sm:inline">{t.scanLeaf}</span>
            <span className="sm:hidden">{currentLang === "ta" ? "ஸ்கேன்" : "Scan"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar for Small Screens */}
      <div className="lg:hidden flex items-center gap-1 px-4 py-2 bg-slate-950 border-t border-slate-800 overflow-x-auto scrollbar-none">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? "bg-emerald-700 text-white font-semibold"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};

// Clean custom SVG sprout icon for tabs
function CustomLeafIcon({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M7 20h10" />
      <path d="M12 20v-8" />
      <path d="M12 12c-2.5-4-5-4.5-8-3 0 4 3 6.5 8 5" />
      <path d="M12 12c2.5-4 5-4.5 8-3 0 4-3 6.5-8 5" />
    </svg>
  );
}
