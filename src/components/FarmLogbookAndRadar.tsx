import React, { useState } from "react";
import { 
  ClipboardList, 
  Mic, 
  MicOff, 
  Plus, 
  Radio, 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Droplet,
  Trash2,
  FileText
} from "lucide-react";
import { FieldLogEntry } from "../types/farming.ts";
import { REGIONAL_OUTBREAK_ALERTS } from "../data/mockData.ts";

interface FarmLogbookAndRadarProps {
  currentLang?: string;
}

export const FarmLogbookAndRadar: React.FC<FarmLogbookAndRadarProps> = ({ currentLang = "en" }) => {
  const [logEntries, setLogEntries] = useState<FieldLogEntry[]>([
    {
      id: "log-1",
      timestamp: "Today, 06:30 AM",
      title: "Trichoderma & Neem Cake Drench on Banana Orchard",
      fieldPlot: "Plot C - Grand Naine Banana (4 Acres)",
      category: "Disease Prevention",
      details: "Applied Trichoderma viride (25g/stool) + 250g Neem Cake basin drench for Sigatoka & Fusarium wilt root defense. Drip fertigation scheduled.",
      costIncurred: 65,
      operator: "Self"
    },
    {
      id: "log-2",
      timestamp: "Yesterday, 05:15 PM",
      title: "Neem Oil 10,000 ppm Spray on Curry Leaf Bush",
      fieldPlot: "Plot D - Curry Leaf Plantation (2 Acres)",
      category: "Spray Application",
      details: "Sprayed 5% Neem Kernel formulation at dusk targeting Asian Citrus Psyllid nymphs and leaf spot control.",
      costIncurred: 28,
      operator: "Self"
    },
    {
      id: "log-3",
      timestamp: "Aug 19, 07:00 AM",
      title: "Drip Irrigation & Soil Moisture Run",
      fieldPlot: "Plot B - Sweet Corn (5 Acres)",
      category: "Irrigation",
      details: "Ran solar pump for 55 minutes, delivered 16.5mm water depth. Soil moisture rose from 22% to 34%.",
      costIncurred: 0,
      operator: "Automated Valve"
    }
  ]);

  // New Note Modal / Form
  const [isRecordingVoice, setIsRecordingVoice] = useState<boolean>(false);
  const [voiceTranscript, setVoiceTranscript] = useState<string>("");
  const [noteTitle, setNoteTitle] = useState<string>("");
  const [notePlot, setNotePlot] = useState<string>("Plot A - Tomato");
  const [noteCategory, setNoteCategory] = useState<FieldLogEntry["category"]>("Disease Scout");
  const [noteDetails, setNoteDetails] = useState<string>("");
  const [noteCost, setNoteCost] = useState<number>(0);

  // Voice recording toggle using browser Web Speech API if supported
  const toggleVoiceRecording = () => {
    if (!isRecordingVoice) {
      setIsRecordingVoice(true);
      if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-US";

        recognition.onresult = (event: any) => {
          let current = "";
          for (let i = 0; i < event.results.length; i++) {
            current += event.results[i][0].transcript + " ";
          }
          setVoiceTranscript(current);
          setNoteDetails(current);
        };

        recognition.onerror = (e: any) => {
          console.warn("Speech recognition error:", e);
          setIsRecordingVoice(false);
        };

        recognition.onend = () => {
          setIsRecordingVoice(false);
        };

        try {
          recognition.start();
        } catch (e) {
          console.warn(e);
        }
      } else {
        // Fallback simulation for browsers without Web Speech
        setTimeout(() => {
          const sampleAudioText = "Noticed slight yellowing on bottom leaf edges of sweet corn plot. Soil feels moderately dry at 4 inch depth. Scheduled drip cycle for tomorrow dawn.";
          setVoiceTranscript(sampleAudioText);
          setNoteDetails(sampleAudioText);
          setNoteTitle("Voice Field Note - Corn Scouting");
          setIsRecordingVoice(false);
        }, 3000);
      }
    } else {
      setIsRecordingVoice(false);
    }
  };

  const handleAddLogEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle && !noteDetails) return;

    const newLog: FieldLogEntry = {
      id: `log-${Date.now()}`,
      timestamp: "Just now",
      title: noteTitle || "Field Observation",
      fieldPlot: notePlot,
      category: noteCategory,
      details: noteDetails || voiceTranscript,
      costIncurred: noteCost > 0 ? noteCost : undefined,
      operator: "Farmer"
    };

    setLogEntries([newLog, ...logEntries]);
    setNoteTitle("");
    setNoteDetails("");
    setVoiceTranscript("");
    setNoteCost(0);
  };

  const handleDeleteLog = (id: string) => {
    setLogEntries(logEntries.filter((l) => l.id !== id));
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold uppercase tracking-wider">
          <ClipboardList className="w-3.5 h-3.5" />
          Field Management Log & Regional Outbreak Radar
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
          Hands-Free Voice Field Logbook & Pest Outbreak Radar
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-4xl">
          Record farm operations and spray schedules hands-free in the mud with AI voice transcription. Monitor active regional quarantine alerts and insect migration corridors in real time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Voice Dictation & Log Entry Form (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                <Plus className="w-4 h-4 text-emerald-400" />
                Add New Field Record
              </h2>
              <span className="text-xs text-slate-400">Audio / Text</span>
            </div>

            {/* Voice Dictation Button */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center space-y-2">
              <button
                type="button"
                onClick={toggleVoiceRecording}
                className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto shadow-md transition-all cursor-pointer ${
                  isRecordingVoice
                    ? "bg-rose-600 text-white animate-pulse ring-4 ring-rose-500/40"
                    : "bg-emerald-600 hover:bg-emerald-500 text-white"
                }`}
              >
                {isRecordingVoice ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
              </button>
              <div className="text-xs">
                <span className="font-semibold text-slate-200 block">
                  {isRecordingVoice ? "Listening to Field Speech..." : "Tap to Speak Field Note (Hands-Free)"}
                </span>
                <span className="text-[11px] text-slate-400">
                  Dictate symptoms, spray gallons, or fertilizer bags applied
                </span>
              </div>
            </div>

            <form onSubmit={handleAddLogEntry} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Activity Title</label>
                <input
                  type="text"
                  required
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="e.g., Scouted Aphids in Block 2"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Target Plot</label>
                  <select
                    value={notePlot}
                    onChange={(e) => setNotePlot(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  >
                    <option>Plot A - Tomato (3.5 Acres)</option>
                    <option>Plot B - Sweet Corn (5 Acres)</option>
                    <option>Plot C - Soybean (4 Acres)</option>
                    <option>Plot D - Nursery Seedbeds</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Category</label>
                  <select
                    value={noteCategory}
                    onChange={(e) => setNoteCategory(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Disease Scout">Disease Scout</option>
                    <option value="Spray Application">Spray Application</option>
                    <option value="Fertilizer">Fertilizer</option>
                    <option value="Irrigation">Irrigation</option>
                    <option value="Harvest / Yield">Harvest / Yield</option>
                    <option value="General Note">General Note</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Operation Details / Notes</label>
                <textarea
                  rows={3}
                  required
                  value={noteDetails}
                  onChange={(e) => setNoteDetails(e.target.value)}
                  placeholder="Enter chemical dosage, water volume, pest count, or growth notes..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Cost Incurred (Optional $)</label>
                <input
                  type="number"
                  min="0"
                  value={noteCost}
                  onChange={(e) => setNoteCost(Number(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                Save to Farm Diary
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Historical Logbook & Outbreak Radar (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Outbreak Radar Alerts */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                <Radio className="w-4 h-4 text-rose-400 animate-pulse" />
                Regional Pest & Pathogen Outbreak Radar
              </h3>
              <span className="text-xs text-rose-400 font-mono">3 Active Warnings</span>
            </div>

            <div className="space-y-3">
              {REGIONAL_OUTBREAK_ALERTS.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-xl border space-y-2 ${
                    alert.severity === "High Alert"
                      ? "bg-rose-950/20 border-rose-800/60"
                      : "bg-amber-950/20 border-amber-800/60"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <AlertTriangle
                        className={`w-4 h-4 ${
                          alert.severity === "High Alert" ? "text-rose-400" : "text-amber-400"
                        }`}
                      />
                      <h4 className="text-xs font-bold text-white">{alert.pestName}</h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-slate-400">{alert.distanceRadiusKm} km from your farm</span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          alert.severity === "High Alert"
                            ? "bg-rose-900/80 text-rose-200"
                            : "bg-amber-900/80 text-amber-200"
                        }`}
                      >
                        {alert.severity}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs text-slate-300">
                    <strong>Affected Crops:</strong> {alert.affectedCrops.join(", ")} • <strong>Zone:</strong> {alert.quarantineZone}
                  </div>

                  <div className="text-xs text-slate-300 bg-slate-950/80 p-2.5 rounded border border-slate-800">
                    <strong className="text-emerald-400 block mb-0.5">Precautionary Protocol:</strong>
                    {alert.preventiveAction}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Historical Field Log Entries */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-emerald-400" />
                Field Activity Logbook Entries
              </h3>
              <span className="text-xs text-slate-400">{logEntries.length} Recorded Entries</span>
            </div>

            <div className="space-y-3">
              {logEntries.map((log) => (
                <div key={log.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300">
                        {log.category}
                      </span>
                      <h4 className="text-xs font-bold text-white">{log.title}</h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-slate-500">{log.timestamp}</span>
                      <button
                        onClick={() => handleDeleteLog(log.id)}
                        className="text-slate-600 hover:text-rose-400 p-1 cursor-pointer"
                        title="Delete entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-xs text-emerald-400 font-medium">
                    {log.fieldPlot}
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {log.details}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-850">
                    <span>Operator: {log.operator || "Self"}</span>
                    {log.costIncurred && (
                      <span className="font-mono text-slate-300">Expense: ${log.costIncurred}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
