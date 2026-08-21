import React, { useState, useRef, useEffect } from "react";
import { 
  Camera, 
  Upload, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldAlert, 
  Leaf, 
  FileText, 
  Printer, 
  Clock, 
  Droplet, 
  RefreshCw, 
  HelpCircle,
  Activity,
  Layers,
  ChevronRight,
  Download,
  AlertOctagon,
  Image as ImageIcon,
  Volume2,
  VolumeX,
  Eye,
  Info,
  ShieldCheck
} from "lucide-react";
import { LeafDiagnosisResult } from "../types/farming.ts";
import { LEAF_PRESETS, LeafPreset } from "../data/mockData.ts";
import { translations } from "../data/translations.ts";

const CONFIDENCE_THRESHOLD = 75; // Minimum 75% confidence score required for high-certainty prescription

interface LeafDiagnosticHubProps {
  onScanCompleted?: (diagnosis: LeafDiagnosisResult) => void;
  currentLang?: string;
}

export const LeafDiagnosticHub: React.FC<LeafDiagnosticHubProps> = ({ onScanCompleted, currentLang = "en" }) => {
  const t = translations[currentLang] || translations.en;
  const isTamil = currentLang === "ta";
  const [selectedImage, setSelectedImage] = useState<string | null>(LEAF_PRESETS[0].defaultDataUrl);
  const [cropType, setCropType] = useState<string>("Tomato");
  const [farmerNotes, setFarmerNotes] = useState<string>("Dark circular spots appearing on lower leaves after rain.");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [diagnosis, setDiagnosis] = useState<LeafDiagnosisResult | null>(null);
  const [activeTreatmentTab, setActiveTreatmentTab] = useState<"organic" | "chemical">("organic");
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [isSpeakingAudio, setIsSpeakingAudio] = useState<boolean>(false);
  const [showTentativeResults, setShowTentativeResults] = useState<boolean>(false);
  const [scanHistory, setScanHistory] = useState<Array<{ id: string; crop: string; disease: string; date: string; severity: string }>>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Stop speech when unmounting or changing diagnosis
  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleAudioRx = () => {
    if (!("speechSynthesis" in window) || !diagnosis) return;

    if (isSpeakingAudio) {
      window.speechSynthesis.cancel();
      setIsSpeakingAudio(false);
      return;
    }

    window.speechSynthesis.cancel();

    const spokenText = isTamil
      ? `பயிர் மருந்துக் குறிப்பு: ${diagnosis.cropIdentified}. கண்டறியப்பட்ட நோய்: ${diagnosis.diseaseName}. நோயின் தீவிரம்: ${diagnosis.severityLevel}. பரிந்துரைக்கப்படும் தெளிப்பு நேரம்: ${diagnosis.prescriptionCard.recommendedSprayWindow}. மருந்து அளவு: ${diagnosis.prescriptionCard.dosageSummary}.`
      : `Agronomic Prescription for ${diagnosis.cropIdentified}. Disease: ${diagnosis.diseaseName}. Severity: ${diagnosis.severityLevel}. Recommended Spray Window: ${diagnosis.prescriptionCard.recommendedSprayWindow}. Active dosage: ${diagnosis.prescriptionCard.dosageSummary}.`;

    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = currentLang === "ta" ? "ta-IN" : currentLang === "hi" ? "hi-IN" : currentLang === "es" ? "es-ES" : "en-US";
    utterance.rate = 0.95;

    utterance.onend = () => setIsSpeakingAudio(false);
    utterance.onerror = () => setIsSpeakingAudio(false);

    setIsSpeakingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  // Run initial diagnosis on mount with preset
  useEffect(() => {
    handleRunDiagnosis(LEAF_PRESETS[0].defaultDataUrl, "Tomato", "Sample Leaf Examination", currentLang);
  }, []);

  // Re-diagnose when language changes so reports update in the user's selected language
  useEffect(() => {
    if (selectedImage) {
      handleRunDiagnosis(selectedImage, cropType, farmerNotes, currentLang);
    }
  }, [currentLang]);

  // Handle Camera Start / Stop
  const startCamera = async () => {
    try {
      setIsCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access error:", err);
      alert("Camera permission denied or camera not found on this device. You can still upload leaf images or use test presets.");
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const capturePhotoFromCamera = () => {
    if (videoRef.current) {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
        setSelectedImage(dataUrl);
        stopCamera();
        handleRunDiagnosis(dataUrl, cropType, farmerNotes, currentLang);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setSelectedImage(base64);
        setShowTentativeResults(false);
        handleRunDiagnosis(base64, cropType, farmerNotes, currentLang);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectPreset = (preset: LeafPreset) => {
    setSelectedImage(preset.defaultDataUrl);
    setCropType(preset.crop);
    setFarmerNotes(preset.sampleDescription);
    setShowTentativeResults(false);
    handleRunDiagnosis(preset.defaultDataUrl, preset.crop, preset.sampleDescription, currentLang);
  };

  const handleRunDiagnosis = async (imageSrc: string, cropName: string, notes: string, langToUse: string = currentLang) => {
    setIsAnalyzing(true);
    setShowTentativeResults(false);
    try {
      const response = await fetch("/api/diagnose-leaf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: imageSrc,
          cropType: cropName,
          notes: notes,
          language: langToUse
        }),
      });

      const data = await response.json();
      if (data.success && data.diagnosis) {
        const diagResult: LeafDiagnosisResult = data.diagnosis;
        diagResult.confidenceThreshold = CONFIDENCE_THRESHOLD;

        // Mark as inconclusive if confidenceScore < CONFIDENCE_THRESHOLD or explicitly flagged
        const isLowConfidence = diagResult.confidenceScore !== undefined && diagResult.confidenceScore < CONFIDENCE_THRESHOLD;
        if (isLowConfidence && diagResult.isValidPlantLeaf !== false) {
          diagResult.isInconclusive = true;
        }

        setDiagnosis(diagResult);
        if (onScanCompleted) {
          onScanCompleted(diagResult);
        }

        // Append to local history ONLY if valid leaf AND meets confidence threshold
        if (diagResult.isValidPlantLeaf !== false && !diagResult.isInconclusive) {
          setScanHistory((prev) => [
            {
              id: String(Date.now()),
              crop: diagResult.cropIdentified || cropName,
              disease: diagResult.diseaseName,
              date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              severity: diagResult.severityLevel,
            },
            ...prev.slice(0, 5),
          ]);
        }
      }
    } catch (error) {
      console.error("Diagnosis error:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const printPrescriptionCard = () => {
    window.print();
  };

  // Determine if diagnosis is inconclusive
  const isInconclusiveScan = Boolean(
    diagnosis && 
    diagnosis.isValidPlantLeaf !== false && 
    (diagnosis.isInconclusive || (diagnosis.confidenceScore < CONFIDENCE_THRESHOLD && !diagnosis.isHealthy))
  );

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="max-w-3xl relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            {t.leafVisionBadge}
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
            {t.leafHeroTitle}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {t.leafHeroDesc}
          </p>
        </div>
      </div>

      {/* Main Grid: Upload/Camera & Presets on Left, Diagnosis Output on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Image Input & Presets (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Visual Capture Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                <Camera className="w-4 h-4 text-emerald-400" />
                {t.leafPhotoInput}
              </h2>
              <span className="text-xs text-slate-400">{t.highResVision}</span>
            </div>

            {/* Preview Box or Live Camera */}
            <div className="relative aspect-4/3 rounded-lg overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
              {isCameraActive ? (
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                  <div className="absolute inset-0 border-2 border-dashed border-emerald-400/60 pointer-events-none m-6 rounded-lg flex items-center justify-center">
                    <p className="text-xs bg-slate-900/80 text-emerald-300 px-3 py-1 rounded-full backdrop-blur-xs">
                      {t.alignLeafInFrame}
                    </p>
                  </div>
                  <div className="absolute bottom-4 flex items-center gap-3">
                    <button
                      onClick={capturePhotoFromCamera}
                      className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md flex items-center gap-2 cursor-pointer"
                    >
                      <Camera className="w-4 h-4" /> {t.snapPhoto}
                    </button>
                    <button
                      onClick={stopCamera}
                      className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer"
                    >
                      {t.cancel}
                    </button>
                  </div>
                </div>
              ) : selectedImage ? (
                <div className="relative w-full h-full flex items-center justify-center group">
                  <img
                    src={selectedImage}
                    alt="Plant leaf scan target"
                    className="w-full h-full object-cover"
                  />

                  {/* Scanning Laser Animation when analyzing */}
                  {isAnalyzing && (
                    <div className="absolute inset-0 bg-emerald-950/30 flex flex-col items-center justify-center">
                      <div className="w-full h-1 bg-emerald-400 shadow-[0_0_15px_#34d399] animate-bounce" />
                      <div className="mt-4 px-4 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/50 text-emerald-300 text-xs font-medium flex items-center gap-2 backdrop-blur-xs">
                        <Activity className="w-3.5 h-3.5 animate-spin" />
                        {t.analyzingCellular}
                      </div>
                    </div>
                  )}

                  {!isAnalyzing && diagnosis && diagnosis.isValidPlantLeaf !== false && (
                    <div className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-xs border border-slate-700 px-2.5 py-1 rounded-md text-[11px] text-slate-200 flex items-center gap-1.5 shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      {t.targetAcquired}: {diagnosis.cropIdentified.split("(")[0]}
                    </div>
                  )}

                  {!isAnalyzing && diagnosis && diagnosis.isValidPlantLeaf === false && (
                    <div className="absolute top-3 left-3 bg-rose-950/90 backdrop-blur-xs border border-rose-700 px-2.5 py-1 rounded-md text-[11px] text-rose-200 flex items-center gap-1.5 shadow-sm">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                      {t.invalidLeafTitle}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center p-6 space-y-2">
                  <Leaf className="w-10 h-10 text-slate-600 mx-auto" />
                  <p className="text-sm text-slate-400">No leaf image loaded</p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                onClick={() => {
                  if (isCameraActive) {
                    stopCamera();
                  } else {
                    startCamera();
                  }
                }}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-medium transition cursor-pointer"
              >
                <Camera className="w-4 h-4 text-emerald-400" />
                {isCameraActive ? t.stopCamera : t.liveCamera}
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-medium transition cursor-pointer"
              >
                <Upload className="w-4 h-4 text-emerald-400" />
                {t.uploadPhoto}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {/* Crop Type & Optional Field Observation Note */}
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">
                    {t.cropTypeLabel}
                  </label>
                  <input
                    type="text"
                    value={cropType}
                    onChange={(e) => setCropType(e.target.value)}
                    placeholder={t.cropTypePlaceholder}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">
                    {t.fieldStageLabel}
                  </label>
                  <select
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                  >
                    <option>{t.stageVegetative}</option>
                    <option>{t.stageFlowering}</option>
                    <option>{t.stageFruiting}</option>
                    <option>{t.stageHarvest}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">
                  {t.farmerNotesLabel}
                </label>
                <input
                  type="text"
                  value={farmerNotes}
                  onChange={(e) => setFarmerNotes(e.target.value)}
                  placeholder={t.farmerNotesPlaceholder}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                onClick={() => selectedImage && handleRunDiagnosis(selectedImage, cropType, farmerNotes, currentLang)}
                disabled={isAnalyzing || !selectedImage}
                className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    {t.analyzingLeaf}
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    {t.diagnoseButton}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick-Test Sample Leaf Presets */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-emerald-400" />
              {t.testPresetsTitle}
            </h3>
            <p className="text-xs text-slate-400">
              {t.testPresetsSub}:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {LEAF_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handleSelectPreset(preset)}
                  className={`flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-950 border text-left transition cursor-pointer group ${
                    preset.id === "test-non-plant"
                      ? "border-rose-900/60 hover:border-rose-500/80 hover:bg-rose-950/20"
                      : preset.id === "test-inconclusive"
                      ? "border-amber-900/60 hover:border-amber-500/80 hover:bg-amber-950/20"
                      : "border-slate-800 hover:border-emerald-500/60 hover:bg-slate-850"
                  }`}
                >
                  <span className="text-xl shrink-0 p-1 bg-slate-900 rounded-md border border-slate-800 group-hover:border-emerald-500/40">
                    {preset.thumbnail}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className={`text-xs font-semibold truncate ${
                      preset.id === "test-non-plant"
                        ? "text-rose-300 group-hover:text-rose-200"
                        : preset.id === "test-inconclusive"
                        ? "text-amber-300 group-hover:text-amber-200"
                        : "text-slate-200 group-hover:text-emerald-300"
                    }`}>
                      {preset.crop}
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">
                      {preset.condition}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Recent Scans Mini List */}
          {scanHistory.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                Recent Diagnostic Scans
              </h3>
              <div className="divide-y divide-slate-800">
                {scanHistory.map((item) => (
                  <div key={item.id} className="py-2 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-medium text-slate-200">{item.crop}</span>
                      <span className="text-slate-400 text-[11px] block">{item.disease}</span>
                    </div>
                    <div className="text-right">
                      <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-800 text-slate-300">
                        {item.severity}
                      </span>
                      <span className="text-slate-500 text-[10px] block">{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Complete Diagnosis & Prescription Card (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {isAnalyzing ? (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400 animate-pulse">
                <Activity className="w-6 h-6 animate-spin" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-slate-100">{t.analyzingLeaf}</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  {t.analyzingCellular}
                </p>
              </div>
            </div>
          ) : diagnosis && diagnosis.isValidPlantLeaf === false ? (
            /* INVALID LEAF / NON-PLANT DETECTED GUARD CARD */
            <div className="bg-slate-900 border-2 border-rose-500/60 rounded-xl p-6 sm:p-8 space-y-6 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-950/80 border border-rose-600/50 flex items-center justify-center text-rose-400 shrink-0 shadow-inner">
                  <AlertOctagon className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-rose-950 text-rose-300 border border-rose-800">
                    Input Validation Notice
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    {t.invalidLeafTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {diagnosis.rejectionReason || t.invalidLeafDesc}
                  </p>
                </div>
              </div>

              {/* Actionable Tips Box */}
              <div className="bg-slate-950/80 border border-rose-900/40 rounded-xl p-4 sm:p-5 space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-rose-400" />
                  {t.invalidLeafTipsTitle}
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                    <span>{t.invalidLeafTip1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                    <span>{t.invalidLeafTip2}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                    <span>{t.invalidLeafTip3}</span>
                  </li>
                </ul>
              </div>

              {/* Quick Retake Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={startCamera}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-xs transition"
                >
                  <Camera className="w-4 h-4" />
                  {t.liveCamera}
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center gap-2 cursor-pointer transition"
                >
                  <Upload className="w-4 h-4 text-emerald-400" />
                  {t.uploadPhoto}
                </button>
                <button
                  onClick={() => handleSelectPreset(LEAF_PRESETS[0])}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center gap-2 cursor-pointer transition"
                >
                  <Leaf className="w-4 h-4 text-emerald-400" />
                  {isTamil ? "வாழை அல்லது தக்காளி இலை மாதிரி தேர்வு செய்க" : "Load Banana or Tomato Leaf Sample"}
                </button>
              </div>
            </div>
          ) : isInconclusiveScan && !showTentativeResults && diagnosis ? (
            /* INCONCLUSIVE ANALYSIS & LOW-CONFIDENCE GUARD CARD (<75% CONFIDENCE) */
            <div className="bg-slate-900 border-2 border-amber-500/60 rounded-xl p-6 sm:p-8 space-y-6 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-950/80 border border-amber-600/50 flex items-center justify-center text-amber-400 shrink-0 shadow-inner">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-amber-950 text-amber-300 border border-amber-800">
                      Confidence: {diagnosis.confidenceScore}% (Required: ≥{CONFIDENCE_THRESHOLD}%)
                    </span>
                    <span className="text-[11px] font-mono text-amber-400/90 font-medium">
                      Status: Inconclusive
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    {t.inconclusiveTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {diagnosis.diagnosisSummary || t.inconclusiveDesc}
                  </p>
                </div>
              </div>

              {/* Safety Threshold Notice Box */}
              <div className="bg-amber-950/30 border border-amber-500/30 rounded-lg p-3 flex items-center gap-2 text-xs text-amber-200">
                <Info className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t.inconclusiveThresholdNotice}</span>
              </div>

              {/* Actionable Tips Box for Sharp Rescan */}
              <div className="bg-slate-950/80 border border-amber-900/40 rounded-xl p-4 sm:p-5 space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  {t.invalidLeafTipsTitle}
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <span>{t.inconclusiveTip1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <span>{t.inconclusiveTip2}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <span>{t.inconclusiveTip3}</span>
                  </li>
                </ul>
              </div>

              {/* Quick Retake & View Tentative Option */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={startCamera}
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-xs transition"
                  >
                    <Camera className="w-4 h-4" />
                    {t.retakeClearPhoto}
                  </button>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center gap-2 cursor-pointer transition"
                  >
                    <Upload className="w-4 h-4 text-emerald-400" />
                    {t.uploadPhoto}
                  </button>
                </div>

                <button
                  onClick={() => setShowTentativeResults(true)}
                  className="text-xs text-slate-400 hover:text-amber-300 underline underline-offset-2 flex items-center gap-1 cursor-pointer transition"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {t.proceedWithCaution}
                </button>
              </div>
            </div>
          ) : diagnosis ? (
            <div className="space-y-6">
              {/* If user opted to view tentative results while inconclusive, show warning banner */}
              {isInconclusiveScan && showTentativeResults && (
                <div className="bg-amber-950/60 border border-amber-500/50 rounded-xl p-4 flex items-center justify-between gap-4 text-amber-200">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                    <div className="text-xs space-y-0.5">
                      <p className="font-semibold">Tentative Specimen Analysis (Low Confidence: {diagnosis.confidenceScore}%)</p>
                      <p className="text-amber-300/80 text-[11px]">Chemical recommendations are held. Re-scan leaf with better focus before applying active fungicides.</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowTentativeResults(false)}
                    className="px-3 py-1.5 rounded bg-amber-900/60 hover:bg-amber-800 text-amber-200 text-xs font-medium shrink-0 border border-amber-700 cursor-pointer transition"
                  >
                    {t.retakeClearPhoto}
                  </button>
                </div>
              )}
              {/* Primary Diagnostic Summary Header Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-5">
                {/* Header Banner */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-emerald-400 font-mono font-medium uppercase tracking-wider">
                        {diagnosis.pathogenType} {t.pathogenType}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="text-xs text-slate-400">
                        {t.confidence}: <strong className={diagnosis.confidenceScore < CONFIDENCE_THRESHOLD ? "text-amber-400 font-bold" : "text-slate-200"}>{diagnosis.confidenceScore}%</strong>
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-serif font-bold text-white mt-1">
                      {diagnosis.diseaseName}
                    </h2>
                    <p className="text-xs italic text-slate-400">
                      Scientific Name: {diagnosis.scientificName} ({diagnosis.cropIdentified})
                    </p>
                  </div>

                  {/* Severity Badge */}
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 ${
                        diagnosis.severityLevel === "Critical" || diagnosis.severityLevel === "Severe"
                          ? "bg-rose-950/80 text-rose-300 border border-rose-800/60"
                          : diagnosis.severityLevel === "Moderate"
                          ? "bg-amber-950/80 text-amber-300 border border-amber-800/60"
                          : "bg-emerald-950/80 text-emerald-300 border border-emerald-800/60"
                      }`}
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                      {diagnosis.severityLevel} ({diagnosis.affectedAreaPercent}% {t.foliarSpread})
                    </span>
                  </div>
                </div>

                {/* Pathologist Summary */}
                <div className="bg-slate-950 rounded-lg p-4 border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <strong className="text-slate-100 font-semibold block mb-1">
                    {t.diagnosisReportTitle}:
                  </strong>
                  {diagnosis.diagnosisSummary}
                </div>

                {/* Symptom Checklist & Likely Environmental Drivers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {t.symptomsObserved}
                    </h4>
                    <ul className="space-y-1.5">
                      {diagnosis.symptomsIdentified.map((symptom, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 bg-slate-950/60 p-2 rounded-md border border-slate-850">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                          <span>{symptom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                      {t.likelyCauses}
                    </h4>
                    <ul className="space-y-1.5">
                      {diagnosis.likelyCauses.map((cause, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 bg-slate-950/60 p-2 rounded-md border border-slate-850">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                          <span>{cause}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Treatment Protocols: Organic vs Chemical Tabs */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
                  <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                    <Droplet className="w-4 h-4 text-emerald-400" />
                    {isTamil ? "பரிந்துரைக்கப்படும் சிகிச்சை நெறிமுறைகள்" : "Tailored Treatment Protocols"}
                  </h3>

                  {/* Toggle Pill */}
                  <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
                    <button
                      onClick={() => setActiveTreatmentTab("organic")}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition cursor-pointer ${
                        activeTreatmentTab === "organic"
                          ? "bg-emerald-600 text-white shadow-xs"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      🌿 {t.organicTab}
                    </button>
                    <button
                      onClick={() => setActiveTreatmentTab("chemical")}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition cursor-pointer ${
                        activeTreatmentTab === "chemical"
                          ? "bg-emerald-600 text-white shadow-xs"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      🧪 {t.chemicalTab}
                    </button>
                  </div>
                </div>

                {/* Organic Protocol Content */}
                {activeTreatmentTab === "organic" && (
                  <div className="space-y-3">
                    <p className="text-xs text-emerald-400">
                      {isTamil 
                        ? "இயற்கை சான்றிதழ், நன்மை செய்யும் பூச்சிகள் மற்றும் மண் நுண்ணுயிரிகளுக்கு பாதுகாப்பானது."
                        : "Safe for organic certification, pollinator bees, soil microbiome, and zero synthetic chemical residue."}
                    </p>
                    {diagnosis.treatmentProtocols.organicBioControl.map((bio, i) => (
                      <div key={i} className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-slate-100">{bio.name}</span>
                          <span className="text-xs font-medium text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-800/60">
                            {bio.frequency}
                          </span>
                        </div>
                        <div className="text-xs text-slate-300">
                          <strong>{t.activeIngredient}:</strong> {bio.recipeOrProduct}
                        </div>
                        <div className="text-xs text-slate-400">
                          <strong>{t.applicationRate}:</strong> {bio.applicationRate}
                        </div>
                        <div className="text-xs text-slate-300 bg-slate-900 p-2.5 rounded border border-slate-850">
                          <strong>{t.instructions}:</strong> {bio.instructions}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Chemical Protocol Content */}
                {activeTreatmentTab === "chemical" && (
                  <div className="space-y-3">
                    <p className="text-xs text-amber-300">
                      {isTamil 
                        ? "மருந்தின் அளவு மற்றும் அறுவடைக்கு முந்தைய காத்திருப்பு காலத்தை (PHI) துல்லியமாக பின்பற்றவும்."
                        : "Strictly adhere to dosage limits, Pre-Harvest Intervals (PHI), and safety gear to prevent resistance."}
                    </p>
                    {diagnosis.treatmentProtocols.chemicalIntervention.map((chem, i) => (
                      <div key={i} className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-white">{chem.activeIngredient}</span>
                          <span className="text-xs font-medium text-rose-300 bg-rose-950/80 px-2.5 py-0.5 rounded-full border border-rose-800/60">
                            {t.phiInterval}: {chem.safetyIntervalDays} {isTamil ? "நாட்கள்" : "Days"}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          <div className="text-slate-300">
                            <strong>{isTamil ? "வணிகப் பெயர்கள்" : "Trade Brands"}:</strong> {chem.tradeNames.join(", ")}
                          </div>
                          <div className="text-slate-300">
                            <strong>{t.applicationRate}:</strong> {chem.recommendedDosage}
                          </div>
                        </div>
                        <div className="text-xs text-slate-400">
                          <strong>{isTamil ? "கரைசல் அளவு" : "Dilution"}:</strong> {chem.waterDilution}
                        </div>
                        <div className="text-xs text-slate-300 bg-amber-950/40 border border-amber-900/50 p-2.5 rounded flex items-center gap-2">
                          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                          <span><strong>{t.ppeRequired}:</strong> {chem.ppeRequired}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Cultural Practices */}
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {t.culturalPractices}
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {diagnosis.preventiveCulturalPractices.map((practice, idx) => (
                      <li key={idx} className="text-xs text-slate-300 bg-slate-950 p-2.5 rounded border border-slate-850 flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{practice}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Printable Prescription Spray Card */}
              <div className="bg-emerald-950/40 border-2 border-emerald-600/50 rounded-xl p-5 sm:p-6 text-slate-100 space-y-4 relative">
                <div className="flex items-center justify-between border-b border-emerald-800/60 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-serif font-bold text-sm">
                      Rx
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-emerald-200">
                        {t.prescriptionTitle}
                      </h4>
                      <span className="text-[11px] font-mono text-emerald-400">
                        Registration ID: {diagnosis.prescriptionCard.rxNumber}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleToggleAudioRx}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer shadow-xs ${
                        isSpeakingAudio
                          ? "bg-amber-600 hover:bg-amber-500 text-white animate-pulse"
                          : "bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-emerald-700/60"
                      }`}
                    >
                      {isSpeakingAudio ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      <span>{isSpeakingAudio ? t.stopAudioRx : t.playAudioRx}</span>
                    </button>

                    <button
                      onClick={printPrescriptionCard}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition cursor-pointer shadow-xs"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{t.printRx}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-slate-900/80 p-3 rounded-lg border border-emerald-900/50">
                    <span className="text-[11px] text-slate-400 block mb-0.5">{t.urgencyLevel}</span>
                    <strong className="text-rose-300 font-semibold">
                      {diagnosis.prescriptionCard.urgencyLevel}
                    </strong>
                  </div>
                  <div className="bg-slate-900/80 p-3 rounded-lg border border-emerald-900/50">
                    <span className="text-[11px] text-slate-400 block mb-0.5">{t.sprayWindow}</span>
                    <strong className="text-emerald-300 font-semibold">
                      {diagnosis.prescriptionCard.recommendedSprayWindow}
                    </strong>
                  </div>
                  <div className="bg-slate-900/80 p-3 rounded-lg border border-emerald-900/50">
                    <span className="text-[11px] text-slate-400 block mb-0.5">{t.followUpInspection}</span>
                    <strong className="text-slate-200 font-semibold">
                      {isTamil 
                        ? `${diagnosis.prescriptionCard.followUpInspectionDays} நாட்களில்` 
                        : `In ${diagnosis.prescriptionCard.followUpInspectionDays} Days`}
                    </strong>
                  </div>
                </div>

                <div className="bg-slate-900/90 rounded-lg p-3 border border-emerald-800/40 text-xs">
                  <span className="text-emerald-400 font-medium block mb-1">
                    {isTamil ? "பரிந்துரைக்கப்படும் மருந்தின் சுருக்கம்:" : "Active Dosage Formulation Summary:"}
                  </span>
                  <p className="text-slate-200 leading-relaxed font-mono">
                    {diagnosis.prescriptionCard.dosageSummary}
                  </p>
                </div>

                {diagnosis.irrigationAndNutritionAdjustment && diagnosis.irrigationAndNutritionAdjustment !== "N/A" && (
                  <div className="text-[11px] text-slate-400 pt-1">
                    <strong>{t.irrigationAdjust}:</strong> {diagnosis.irrigationAndNutritionAdjustment}
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
