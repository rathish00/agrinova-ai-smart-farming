export interface TranslationStrings {
  appName: string;
  tagline: string;
  scanLeaf: string;
  quickDiagnose: string;
  leafDoctorTab: string;
  soilDoctorTab: string;
  satelliteTab: string;
  irrigationTab: string;
  cropMarketTab: string;
  machineryTab: string;
  yieldSimTab: string;
  pestRadarTab: string;
  logbookTab: string;
  chatTab: string;
  selectLanguage: string;
  footerRights: string;
  footerProtocols: string;
  footerFao: string;
  footerMachinery: string;
  
  // Leaf Doctor Translations
  leafVisionBadge: string;
  leafHeroTitle: string;
  leafHeroDesc: string;
  leafPhotoInput: string;
  highResVision: string;
  alignLeafInFrame: string;
  snapPhoto: string;
  cancel: string;
  liveCamera: string;
  stopCamera: string;
  uploadPhoto: string;
  cropTypeLabel: string;
  cropTypePlaceholder: string;
  fieldStageLabel: string;
  stageVegetative: string;
  stageFlowering: string;
  stageFruiting: string;
  stageHarvest: string;
  farmerNotesLabel: string;
  farmerNotesPlaceholder: string;
  testPresetsTitle: string;
  testPresetsSub: string;
  diagnoseButton: string;
  analyzingLeaf: string;
  analyzingCellular: string;
  targetAcquired: string;
  
  // Audio Speech Rx
  playAudioRx: string;
  stopAudioRx: string;
  speakingRx: string;

  // Validation / No Leaf Error
  invalidLeafTitle: string;
  invalidLeafDesc: string;
  invalidLeafTipsTitle: string;
  invalidLeafTip1: string;
  invalidLeafTip2: string;
  invalidLeafTip3: string;
  inconclusiveTitle: string;
  inconclusiveDesc: string;
  inconclusiveThresholdNotice: string;
  inconclusiveTip1: string;
  inconclusiveTip2: string;
  inconclusiveTip3: string;
  retakeClearPhoto: string;
  proceedWithCaution: string;
  
  // Diagnosis Report
  diagnosisReportTitle: string;
  pathogenType: string;
  confidence: string;
  infectionSeverity: string;
  foliarSpread: string;
  symptomsObserved: string;
  likelyCauses: string;
  organicTab: string;
  chemicalTab: string;
  applicationRate: string;
  frequency: string;
  instructions: string;
  activeIngredient: string;
  phiInterval: string;
  ppeRequired: string;
  prescriptionTitle: string;
  printRx: string;
  urgencyLevel: string;
  sprayWindow: string;
  followUpInspection: string;
  culturalPractices: string;
  irrigationAdjust: string;

  // Other Tabs & New Features
  soilDoctorHeader: string;
  satelliteRadarHeader: string;
  soilMoistureHeader: string;
  cropMarketHeader: string;
  machineryHeader: string;
  farmLogbookHeader: string;
  agronomistHeader: string;
  curryLeaf: string;
  bananaTree: string;
}

export const translations: Record<string, TranslationStrings> = {
  en: {
    appName: "AgriNova",
    tagline: "Precision Agriculture & AI Farming Platform",
    scanLeaf: "Scan Plant Leaf",
    quickDiagnose: "Quick Diagnosis",
    leafDoctorTab: "Leaf Doctor",
    soilDoctorTab: "Soil & Fertilizer",
    satelliteTab: "Satellite & Drone",
    irrigationTab: "Moisture & Water",
    cropMarketTab: "Crops & Market",
    machineryTab: "Equipment",
    yieldSimTab: "Yield Simulator",
    pestRadarTab: "Pest Outbreak Radar",
    logbookTab: "Farm Log",
    chatTab: "Agronomist AI",
    selectLanguage: "Language",
    footerRights: "Built for Smallholder & Commercial Farmers Worldwide",
    footerProtocols: "Agronomic Safety Protocols",
    footerFao: "FAO-56 Evapotranspiration Models",
    footerMachinery: "Verified Peer-to-Peer Machinery Escrow",

    leafVisionBadge: "Computer Vision Plant Pathology Engine",
    leafHeroTitle: "Instant Plant Leaf Disease Diagnosis & Spray Rx",
    leafHeroDesc: "Snap or upload a photo of any damaged plant leaf. Our agricultural AI model identifies pathogens, classifies infection severity, calculates exact chemical and organic dosages, and issues an actionable spray prescription.",
    leafPhotoInput: "Leaf Photo Input",
    highResVision: "High-Res Vision",
    alignLeafInFrame: "Align leaf inside frame",
    snapPhoto: "Snap Photo",
    cancel: "Cancel",
    liveCamera: "Live Camera",
    stopCamera: "Stop Camera",
    uploadPhoto: "Upload Photo",
    cropTypeLabel: "Crop Type",
    cropTypePlaceholder: "e.g. Banana, Curry Leaf, Tomato",
    fieldStageLabel: "Field Stage",
    stageVegetative: "Vegetative Peak",
    stageFlowering: "Flowering / Heading",
    stageFruiting: "Fruit / Pod Formation",
    stageHarvest: "Pre-Harvest Maturation",
    farmerNotesLabel: "Farmer Field Observations",
    farmerNotesPlaceholder: "Describe spot patterns, leaf discoloration, or pest presence...",
    testPresetsTitle: "Pathology Presets & Test Samples",
    testPresetsSub: "Select a specimen or test non-plant validation",
    diagnoseButton: "Run AI Pathology Diagnostic",
    analyzingLeaf: "Analyzing Plant Pathology...",
    analyzingCellular: "Analyzing cellular morphology & fungal mycelium...",
    targetAcquired: "Target Acquired",

    playAudioRx: "Listen to Prescription (Audio)",
    stopAudioRx: "Stop Voice Audio",
    speakingRx: "Dr. Agronova speaking...",

    invalidLeafTitle: "No Plant Leaf Detected in Photo",
    invalidLeafDesc: "The AI vision model could not find a clear plant leaf, foliage, or crop specimen in this image. To get an accurate pathology diagnosis, please provide a focused leaf photo.",
    invalidLeafTipsTitle: "How to take a valid diagnostic photo:",
    invalidLeafTip1: "Hold the camera 10–20 cm away from the affected leaf under good daylight.",
    invalidLeafTip2: "Ensure the camera is focused on the discolored spots or pest damage.",
    invalidLeafTip3: "Avoid blurry, solid dark, blank, or completely unrelated non-plant objects.",
    inconclusiveTitle: "Diagnostic Analysis Inconclusive (Low Confidence)",
    inconclusiveDesc: "The AI model detected leaf tissue, but visual diagnostic confidence fell below the 75% precision threshold required for safe pesticide recommendations. The image may be out of focus, glare-affected, or showing ambiguous multi-pathogen symptoms.",
    inconclusiveThresholdNotice: "Agronomic Safety Threshold: ≥75% confidence required to issue a prescription.",
    inconclusiveTip1: "Capture a closer, sharper photo under bright indirect sunlight to eliminate shadows.",
    inconclusiveTip2: "Wipe camera lens and tap to lock focus directly onto the lesion or pustule margin.",
    inconclusiveTip3: "Add detailed field notes or inspect both upper and lower leaf surfaces for distinct spores.",
    retakeClearPhoto: "Retake Clear Photo",
    proceedWithCaution: "View Tentative Analysis",

    diagnosisReportTitle: "Field Pathology Examination Report",
    pathogenType: "Pathogen Classification",
    confidence: "Diagnostic Confidence",
    infectionSeverity: "Infection Severity",
    foliarSpread: "Foliar Tissue Affected",
    symptomsObserved: "Observed Diagnostic Symptoms",
    likelyCauses: "Environmental & Epidemiological Drivers",
    organicTab: "Organic & Bio-Control Protocol",
    chemicalTab: "Targeted Chemical Intervention",
    applicationRate: "Dosage / Application Rate",
    frequency: "Spray Frequency",
    instructions: "Preparation & Spraying Guidelines",
    activeIngredient: "Active Ingredient & Formulation",
    phiInterval: "Pre-Harvest Interval (PHI)",
    ppeRequired: "Required Personal Protective Equipment (PPE)",
    prescriptionTitle: "Digital Agronomic Prescription (Rx Card)",
    printRx: "Print Prescription",
    urgencyLevel: "Urgency Level",
    sprayWindow: "Optimal Spray Window",
    followUpInspection: "Follow-Up Inspection",
    culturalPractices: "Preventive Cultural & Farm Sanitation Practices",
    irrigationAdjust: "Irrigation & Fertigation Adjustment",

    soilDoctorHeader: "Soil Health Card, NPK Chemistry & Fertilizer Calculator",
    satelliteRadarHeader: "Satellite Multispectral NDVI & Autonomous Drone Spray Mission",
    soilMoistureHeader: "Soil Moisture Intelligence & Smart Water Scheduling",
    cropMarketHeader: "Soil Nutrition Chemistry & Commodity Price Timing",
    machineryHeader: "Neighbor Farm Equipment & Machinery Rental",
    farmLogbookHeader: "Hands-Free Voice Field Logbook & Pest Outbreak Radar",
    agronomistHeader: "AI Precision Agronomist Consultation (Dr. Agronova)",
    curryLeaf: "Curry Leaf (Murraya koenigii)",
    bananaTree: "Banana Tree (Musa / Grand Naine)"
  },

  ta: {
    appName: "அக்ரிநோவா (AgriNova)",
    tagline: "துல்லிய விவசாயம் & செயற்கை நுண்ணறிவு பயிர் பாதுகாப்பு",
    scanLeaf: "இலை ஸ்கேன் செய்க",
    quickDiagnose: "உடனடி பரிசோதனை",
    leafDoctorTab: "இலை மருத்துவர்",
    soilDoctorTab: "மண் & உர மருத்துவர்",
    satelliteTab: "செயற்கைக்கோள் & ட்ரோன்",
    irrigationTab: "ஈரப்பதம் & பாசனம்",
    cropMarketTab: "பயிர்கள் & சந்தை",
    machineryTab: "வேளாண் கருவிகள்",
    yieldSimTab: "விளைச்சல் மதிப்பீட்டாளர்",
    pestRadarTab: "பூச்சி பரவல் ரேடார்",
    logbookTab: "பண்ணை நாட்குறிப்பு",
    chatTab: "வேளாண் ஆலோசகர் AI",
    selectLanguage: "மொழி",
    footerRights: "தமிழ்நாடு மற்றும் உலகளாவிய விவசாயிகளுக்காக உருவாக்கப்பட்டது",
    footerProtocols: "வேளாண் பாதுகாப்பு நெறிமுறைகள் (TNAU வழிகாட்டுதல்)",
    footerFao: "FAO-56 நீரியல் ஆவியாதல் மாதிரி",
    footerMachinery: "சரிபார்க்கப்பட்ட விவசாய இயந்திர பகிர்வு",

    leafVisionBadge: "கணினி பார்வை பயிர் நோயியல் என்ஜின்",
    leafHeroTitle: "உடனடி இலை நோய் கண்டறிதல் & மருந்துக் குறிப்பு (Rx)",
    leafHeroDesc: "பாதிக்கப்பட்ட பயிர் இலையின் புகைப்படத்தை பதிவேற்றுங்கள். எங்கள் AI என்ஜின் நோய்க்கிருமியைக் கண்டறிந்து, தீவிரத்தை மதிப்பிட்டு, இயற்கை மற்றும் வேதியியல் மருந்து அளவுகளுடன் முழுமையான Rx சீட்டை வழங்கும்.",
    leafPhotoInput: "இலை புகைப்படம் உள்ளீடு",
    highResVision: "துல்லிய பார்வை",
    alignLeafInFrame: "இலையை சட்டத்திற்குள் வைக்கவும்",
    snapPhoto: "புகைப்படம் எடு",
    cancel: "ரத்து செய்",
    liveCamera: "நேரலை கேமரா",
    stopCamera: "கேமராவை நிறுத்து",
    uploadPhoto: "படம் பதிவேற்று",
    cropTypeLabel: "பயிர் வகை",
    cropTypePlaceholder: "எ.கா. வாழை, கருவேப்பிலை, தக்காளி, நெல்",
    fieldStageLabel: "பயிர் வளர்ச்சி நிலை",
    stageVegetative: "தழை வளர்ச்சிப் பருவம் (Vegetative)",
    stageFlowering: "பூக்கும் / தார் விடும் பருவம்",
    stageFruiting: "காய் / கனி பிடிக்கும் பருவம்",
    stageHarvest: "அறுவடைக்கு முந்தைய பருவம்",
    farmerNotesLabel: "விவசாயியின் களக் குறிப்புகள்",
    farmerNotesPlaceholder: "இலைப்புள்ளி நிறம், இலை சுருட்டல், பூச்சி தாக்குதல் விபரம்...",
    testPresetsTitle: "மாதிரி இலைகள் & பரிசோதனை மாதிரிகள்",
    testPresetsSub: "மாதிரியைத் தேர்வு செய்து உடனடி பரிசோதனை செய்யுங்கள்",
    diagnoseButton: "AI நோய் கண்டறிதல் செய்க",
    analyzingLeaf: "இலை நோயியல் ஆய்வு செய்யப்படுகிறது...",
    analyzingCellular: "செல் அமைப்புகள் மற்றும் பூஞ்சாண இழைகள் ஆய்வு செய்யப்படுகின்றன...",
    targetAcquired: "பயிர் இலக்கு கண்டறியப்பட்டது",

    playAudioRx: "குரல்வழி மருந்துக் குறிப்பு கேட்க (Audio Rx)",
    stopAudioRx: "குரலை நிறுத்து",
    speakingRx: "டாக்டர் அக்ரிநோவா பேசுகிறார்...",

    invalidLeafTitle: "புகைப்படத்தில் தாவர இலை கண்டறியப்படவில்லை",
    invalidLeafDesc: "பதிவேற்றப்பட்ட புகைப்படத்தில் பயிர் இலை அல்லது தாவரப் பகுதி எதுவும் தெளிவாக இல்லை. சரியான நோய் கண்டறிதலுக்கு, தயவுசெய்து பாதிக்கப்பட்ட பயிர் இலையை மட்டும் தெளிவாக படம் எடுத்து பதிவேற்றவும்.",
    invalidLeafTipsTitle: "சரியான இலை புகைப்படம் எடுக்கும் முறை:",
    invalidLeafTip1: "பாதிக்கப்பட்ட இலையிலிருந்து 10–20 செ.மீ தூரத்தில் நல்ல பகல் வெளிச்சத்தில் கேமராவை வைக்கவும்.",
    invalidLeafTip2: "இலைப்புள்ளி, கருகல் அல்லது பூச்சி உள்ள பகுதியை மட்டும் போக்கஸ் (Focus) செய்யவும்.",
    invalidLeafTip3: "வெற்று பின்னணி, மனித முகம், அறை அல்லது தொடர்பு இல்லாத பொருட்களைத் தவிர்க்கவும்.",
    inconclusiveTitle: "நோய் கண்டறிதல் உறுதியற்றது (குறைந்த நம்பகத்தன்மை)",
    inconclusiveDesc: "புகைப்படத்தில் இலை கண்டறியப்பட்டாலும், பாதுகாப்பான மருந்து பரிந்துரைக்கு தேவையான 75% குறைந்தபட்ச துல்லிய நிலையை (Threshold) எட்டவில்லை. படம் மங்கலாகவோ அல்லது வெளிச்சம் குறைவாகவோ இருக்கலாம்.",
    inconclusiveThresholdNotice: "வேளாண் பாதுகாப்பு வரம்பு: மருந்து பரிந்துரை வழங்க ≥75% துல்லியத்தன்மை அவசியம்.",
    inconclusiveTip1: "நிழல் விழாமல் நல்ல பகல் வெளிச்சத்தில் இலையை மிக அருகில் படம் எடுக்கவும்.",
    inconclusiveTip2: "கேமரா லென்ஸை துடைத்து, இலைப்புள்ளி உள்ள பகுதியை மட்டும் தொட்டு ஃபோகஸ் செய்யவும்.",
    inconclusiveTip3: "இலையின் மேல் மற்றும் அடிப்புறத்தை பரிசோதித்து கூடுதல் விவரங்களை உள்ளிடவும்.",
    retakeClearPhoto: "மீண்டும் தெளிவான படம் எடுக்க",
    proceedWithCaution: "தோராயமான முடிவுகளைக் காண்க",

    diagnosisReportTitle: "பயிர் நோயியல் பரிசோதனை அறிக்கை",
    pathogenType: "நோய்க்கிருமி வகை",
    confidence: "துல்லியத்தன்மை",
    infectionSeverity: "தாக்குதலின் தீவிரம்",
    foliarSpread: "பாதிக்கப்பட்ட இலைப்பரப்பு",
    symptomsObserved: "கண்டறியப்பட்ட நோயின் அறிகுறிகள்",
    likelyCauses: "நோய் உருவாவதற்கான முக்கிய காரணங்கள்",
    organicTab: "இயற்கை & உயிரியல் கட்டுப்பாடு (Organic)",
    chemicalTab: "இலக்கு வேதியியல் சிகிச்சை (Chemical IPM)",
    applicationRate: "மருந்தின் அளவு / தெளிக்கும் விகிதம்",
    frequency: "தெளிக்கும் கால இடைவெளி",
    instructions: "தயாரிக்கும் முறை & தெளிக்கும் வழிமுறைகள்",
    activeIngredient: "செயலூக்க மூலப்பொருள் (Active Ingredient)",
    phiInterval: "அறுவடைக்கு முந்தைய காத்திருப்பு காலம் (PHI)",
    ppeRequired: "தேவையான பாதுகாப்பு உடைகள் (PPE)",
    prescriptionTitle: "டிஜிட்டல் வேளாண் மருந்துக் குறிப்பு (Rx சீட்டு)",
    printRx: "Rx சீட்டை அச்சிடுக",
    urgencyLevel: "அவசர நிலை",
    sprayWindow: "பரிந்துரைக்கப்படும் தெளிப்பு நேரம்",
    followUpInspection: "மறுபரிசோதனை காலக்கெடு",
    culturalPractices: "பண்ணை தூய்மை & நோய்த்தடுப்பு உழவியல் முறைகள்",
    irrigationAdjust: "பாசனம் & உர நிர்வாக மாற்றங்கள்",

    soilDoctorHeader: "மண் பரிசோதனை அட்டை, NPK உரக்கணக்கீடு & கலவை சோதனை",
    satelliteRadarHeader: "செயற்கைக்கோள் NDVI பலநிறமாலை & தானியங்கி ட்ரோன் தெளிப்பு திட்டம்",
    soilMoistureHeader: "மண் ஈரப்பதம் & சொட்டுநீர்ப் பாசன அட்டவணை",
    cropMarketHeader: "மண் சத்து பகுப்பாய்வு & சந்தை விலை முன்னறிவிப்பு",
    machineryHeader: "உழவு இயந்திரங்கள் & ட்ரோன் வாடகை சந்தை",
    farmLogbookHeader: "குரல்வழி பண்ணை குறிப்பேடு & பூச்சி தாக்குதல் ரேடார்",
    agronomistHeader: "டாக்டர் அக்ரிநோவா வேளாண்மை ஆலோசனை",
    curryLeaf: "கருவேப்பிலை (Murraya koenigii)",
    bananaTree: "வாழை மரம் (Musa / Grand Naine)"
  },

  hi: {
    appName: "AgriNova",
    tagline: "सटीक कृषि और एआई फसल सुरक्षा मंच",
    scanLeaf: "पत्ती स्कैन करें",
    quickDiagnose: "त्वरित निदान",
    leafDoctorTab: "लीफ डॉक्टर",
    soilDoctorTab: "मृदा व उर्वरक",
    satelliteTab: "सैटेलाइट व ड्रोन",
    irrigationTab: "नमी व सिंचाई",
    cropMarketTab: "फसल व मंडी भाव",
    machineryTab: "कृषि उपकरण",
    yieldSimTab: "उपज कैलकुलेटर",
    pestRadarTab: "कीट प्रकोप रडार",
    logbookTab: "खेत डायरी",
    chatTab: "कृषि विशेषज्ञ AI",
    selectLanguage: "भाषा",
    footerRights: "सभी किसानों के लिए समर्पित",
    footerProtocols: "कृषि सुरक्षा प्रोटोकॉल",
    footerFao: "FAO-56 वाष्पोत्सर्जन मॉडल",
    footerMachinery: "सत्यापित कृषि उपकरण साझाकरण",

    leafVisionBadge: "कंप्यूटर विजन पादप विकृति विज्ञान इंजन",
    leafHeroTitle: "त्वरित पत्ती रोग निदान और छिड़काव पर्ची (Rx)",
    leafHeroDesc: "किसी भी प्रभावित पत्ती की तस्वीर लें या अपलोड करें। हमारा एआई मॉडल रोगजनक की पहचान करता है, गंभीरता का आकलन करता है और जैविक व रासायनिक उपचार पर्ची जारी करता है।",
    leafPhotoInput: "पत्ती फोटो इनपुट",
    highResVision: "हाई-रेजोल्यूशन विजन",
    alignLeafInFrame: "पत्ती को फ्रेम के अंदर संरेखित करें",
    snapPhoto: "फोटो खींचें",
    cancel: "रद्द करें",
    liveCamera: "लाइव कैमरा",
    stopCamera: "कैमरा बंद करें",
    uploadPhoto: "फोटो अपलोड करें",
    cropTypeLabel: "फसल का प्रकार",
    cropTypePlaceholder: "जैसे केला, कढ़ी पत्ता, टमाटर, धान",
    fieldStageLabel: "फसल अवस्था",
    stageVegetative: "वानस्पतिक वृद्धि अवस्था",
    stageFlowering: "फूल / बालियाँ आने की अवस्था",
    stageFruiting: "फल / फली बनने की अवस्था",
    stageHarvest: "कटाई पूर्व परिपक्वता",
    farmerNotesLabel: "किसान अवलोकन",
    farmerNotesPlaceholder: "धब्बे, पीलापन या कीट के लक्षण बताएं...",
    testPresetsTitle: "नमूना पत्तियां और परीक्षण",
    testPresetsSub: "तत्काल जांच के लिए नमूना चुनें",
    diagnoseButton: "AI रोग निदान चलाएं",
    analyzingLeaf: "पत्ती विश्लेषण जारी है...",
    analyzingCellular: "कोशिका संरचना का विश्लेषण किया जा रहा है...",
    targetAcquired: "पत्ती का पता चला",

    playAudioRx: "दवा पर्ची सुनें (Audio Rx)",
    stopAudioRx: "आवाज बंद करें",
    speakingRx: "डॉ. एग्रोनोवा बोल रहे हैं...",

    invalidLeafTitle: "फोटो में पौधे की पत्ती नहीं पाई गई",
    invalidLeafDesc: "एआई मॉडल इस छवि में किसी भी पौधे की पत्ती या फसल की पहचान नहीं कर सका। सटीक निदान के लिए कृपया पत्ती की स्पष्ट फोटो अपलोड करें।",
    invalidLeafTipsTitle: "सही फोटो लेने के सुझाव:",
    invalidLeafTip1: "प्रभावित पत्ती से 10-20 सेमी की दूरी पर अच्छी रोशनी में फोटो लें।",
    invalidLeafTip2: "धब्बों या कीट प्रभावित हिस्से पर कैमरा फोकस करें।",
    invalidLeafTip3: "खाली तस्वीर, चेहरा या गैर-कृषि वस्तुओं से बचें।",
    inconclusiveTitle: "रोग निदान अनिर्णायक (कम सटीकता दर)",
    inconclusiveDesc: "एआई मॉडल ने पत्ती की पहचान की है, लेकिन सुरक्षित दवा पर्ची जारी करने के लिए आवश्यक 75% न्यूनतम सीमा से सटीकता कम है। फोटो धुंधली या अस्पष्ट हो सकती है।",
    inconclusiveThresholdNotice: "कृषि सुरक्षा सीमा: सटीक पर्ची के लिए ≥75% सटीकता आवश्यक है।",
    inconclusiveTip1: "छाया से बचते हुए तेज प्राकृतिक रोशनी में पत्ती के करीब से फोटो लें।",
    inconclusiveTip2: "लेंस साफ करें और सीधे धब्बे या लक्षण पर फोकस करें।",
    inconclusiveTip3: "पत्ती की दोनों सतहों की जांच करें और अधिक विवरण दर्ज करें।",
    retakeClearPhoto: "पुनः स्पष्ट फोटो लें",
    proceedWithCaution: "संभावित परिणाम देखें",

    diagnosisReportTitle: "पादप विकृति विज्ञान परीक्षण रिपोर्ट",
    pathogenType: "रोगजनक प्रकार",
    confidence: "सटीकता दर",
    infectionSeverity: "संक्रमण की गंभीरता",
    foliarSpread: "प्रभावित पत्ती क्षेत्र",
    symptomsObserved: "देखे गए लक्षण",
    likelyCauses: "संभावित कारण",
    organicTab: "जैविक उपचार (Organic)",
    chemicalTab: "रासायनिक उपचार (Chemical)",
    applicationRate: "दवा की मात्रा / दर",
    frequency: "छिड़काव अंतराल",
    instructions: "तैयारी व छिड़काव निर्देश",
    activeIngredient: "सक्रिय तत्व (Active Ingredient)",
    phiInterval: "कटाई पूर्व प्रतीक्षा अवधि (PHI)",
    ppeRequired: "सुरक्षा उपकरण (PPE)",
    prescriptionTitle: "डिजिटल कृषि प्रिस्क्रिप्शन (Rx)",
    printRx: "पर्ची प्रिंट करें",
    urgencyLevel: "आपात स्तर",
    sprayWindow: "उचित छिड़काव समय",
    followUpInspection: "अगला निरीक्षण",
    culturalPractices: "निवारक कृषि प्रथाएं",
    irrigationAdjust: "सिंचाई और पोषण समायोजन",

    soilDoctorHeader: "मृदा स्वास्थ्य कार्ड, एनपीके विश्लेषण व उर्वरक कैलकुलेटर",
    satelliteRadarHeader: "सैटेलाइट मल्टीस्पेक्ट्रल एनडीवीआई व स्वायत्त ड्रोन स्प्रे मिशन",
    soilMoistureHeader: "मृदा नमी बुद्धिमत्ता और स्मार्ट सिंचाई शेड्यूलिंग",
    cropMarketHeader: "मिट्टी परीक्षण और कमोडिटी मूल्य पूर्वानुमान",
    machineryHeader: "किराए पर कृषि उपकरण और ड्रोन",
    farmLogbookHeader: "वॉयस फार्म लॉगबुक और कीट प्रकोप रडार",
    agronomistHeader: "डॉ. एग्रोनोवा से कृषि सलाह लें",
    curryLeaf: "कढ़ी पत्ता (मीठा नीम)",
    bananaTree: "केला (ग्रैंड नैने / रोबस्टा)"
  },

  es: {
    appName: "AgriNova",
    tagline: "Plataforma de Agricultura de Precisión e IA",
    scanLeaf: "Escanear Hoja",
    quickDiagnose: "Diagnóstico Rápido",
    leafDoctorTab: "Doctor de Hojas",
    soilDoctorTab: "Suelo y Fertilizante",
    satelliteTab: "Satélite y Drones",
    irrigationTab: "Humedad y Riego",
    cropMarketTab: "Cultivos y Mercado",
    machineryTab: "Maquinaria",
    yieldSimTab: "Simulador de Cosecha",
    pestRadarTab: "Radar de Plagas",
    logbookTab: "Diario de Campo",
    chatTab: "Agrónomo IA",
    selectLanguage: "Idioma",
    footerRights: "Para agricultores de todo el mundo",
    footerProtocols: "Protocolos de Seguridad Agronómica",
    footerFao: "Modelos de Evapotranspiración FAO-56",
    footerMachinery: "Alquiler de maquinaria verificada",

    leafVisionBadge: "Motor de Patología Vegetal por Visión Artificial",
    leafHeroTitle: "Diagnóstico Instantáneo de Enfermedades y Receta Rx",
    leafHeroDesc: "Tome o suba una foto de cualquier hoja dañada. Nuestro modelo de IA identifica patógenos, clasifica la gravedad y emite una receta agronómica completa.",
    leafPhotoInput: "Entrada de Foto de Hoja",
    highResVision: "Visión de Alta Resolución",
    alignLeafInFrame: "Alinee la hoja dentro del marco",
    snapPhoto: "Tomar Foto",
    cancel: "Cancelar",
    liveCamera: "Cámara en Vivo",
    stopCamera: "Detener Cámara",
    uploadPhoto: "Subir Foto",
    cropTypeLabel: "Tipo de Cultivo",
    cropTypePlaceholder: "ej. Plátano, Hoja de Curry, Tomate",
    fieldStageLabel: "Etapa del Cultivo",
    stageVegetative: "Pico Vegetativo",
    stageFlowering: "Floración",
    stageFruiting: "Fructificación",
    stageHarvest: "Pre-Cosecha",
    farmerNotesLabel: "Observaciones de Campo",
    farmerNotesPlaceholder: "Describa manchas foliares, plagas...",
    testPresetsTitle: "Muestras de Prueba y Patología",
    testPresetsSub: "Seleccione una muestra para diagnóstico",
    diagnoseButton: "Ejecutar Diagnóstico IA",
    analyzingLeaf: "Analizando patología vegetal...",
    analyzingCellular: "Analizando morfología celular...",
    targetAcquired: "Objetivo detectado",

    playAudioRx: "Escuchar Receta (Audio Rx)",
    stopAudioRx: "Detener Audio",
    speakingRx: "Dr. Agronova hablando...",

    invalidLeafTitle: "No se detectó ninguna hoja de planta",
    invalidLeafDesc: "El modelo no pudo detectar una hoja o espécimen vegetal en esta imagen. Por favor suba una foto enfocada de una hoja de planta.",
    invalidLeafTipsTitle: "Consejos para una foto válida:",
    invalidLeafTip1: "Mantenga la cámara a 10-20 cm de la hoja con buena luz.",
    invalidLeafTip2: "Enfoque directamente las manchas o daños visibles.",
    invalidLeafTip3: "Evite fotos oscuras, rostros o fondos no agrícolas.",
    inconclusiveTitle: "Diagnóstico Inconcluso (Confianza Baja)",
    inconclusiveDesc: "El modelo detectó tejido foliar, pero el nivel de certeza está por debajo del umbral de seguridad agronómica del 75%. La imagen puede estar desenfocada o con sombras.",
    inconclusiveThresholdNotice: "Umbral de Seguridad: Se requiere ≥75% de confianza para emitir una receta de tratamiento.",
    inconclusiveTip1: "Tome una foto más cercana con iluminación diurna indirecta sin reflejos.",
    inconclusiveTip2: "Limpie el lente y pulse sobre la mancha o lesión foliar para enfocar.",
    inconclusiveTip3: "Inspeccione el envés de la hoja e incluya observaciones adicionales de campo.",
    retakeClearPhoto: "Tomar Nueva Foto",
    proceedWithCaution: "Ver Análisis Preliminar",

    diagnosisReportTitle: "Informe de Examen Patológico",
    pathogenType: "Clasificación del Patógeno",
    confidence: "Nivel de Confianza",
    infectionSeverity: "Gravedad de la Infección",
    foliarSpread: "Tejido Foliar Afectado",
    symptomsObserved: "Síntomas Observados",
    likelyCauses: "Causas Principales",
    organicTab: "Protocolo Orgánico y Biológico",
    chemicalTab: "Intervención Química Focalizada",
    applicationRate: "Dosis / Tasa de Aplicación",
    frequency: "Frecuencia de Rociado",
    instructions: "Instrucciones de Preparación",
    activeIngredient: "Ingrediente Activo",
    phiInterval: "Intervalo de Seguridad Pre-Cosecha (PHI)",
    ppeRequired: "Equipo de Protección (PPE)",
    prescriptionTitle: "Receta Agronómica Digital (Rx)",
    printRx: "Imprimir Receta",
    urgencyLevel: "Nivel de Urgencia",
    sprayWindow: "Ventana de Rociado Óptima",
    followUpInspection: "Inspección de Seguimiento",
    culturalPractices: "Prácticas Culturales Preventivas",
    irrigationAdjust: "Ajuste de Riego y Nutrición",

    soilDoctorHeader: "Tarjeta de Salud del Suelo, NPK y Calculadora de Fertilizantes",
    satelliteRadarHeader: "Satélite Multiespectral NDVI y Misión de Drones",
    soilMoistureHeader: "Inteligencia de Humedad y Riego Inteligente",
    cropMarketHeader: "Química del Suelo y Pronóstico de Precios",
    machineryHeader: "Alquiler de Maquinaria entre Vecinos",
    farmLogbookHeader: "Diario de Campo por Voz y Radar de Plagas",
    agronomistHeader: "Consulta con Dr. Agronova",
    curryLeaf: "Hoja de Curry (Murraya koenigii)",
    bananaTree: "Plátano / Banano (Musa)"
  },

  pb: {
    appName: "AgriNova",
    tagline: "ਸ਼ੁੱਧ ਖੇਤੀਬਾੜੀ ਅਤੇ ਏਆਈ ਫਸਲ ਸੁਰੱਖਿਆ",
    scanLeaf: "ਪੱਤਾ ਸਕੈਨ ਕਰੋ",
    quickDiagnose: "ਤੁਰੰਤ ਜਾਂਚ",
    leafDoctorTab: "ਪੱਤਾ ਡਾਕਟਰ",
    soilDoctorTab: "ਮਿੱਟੀ ਅਤੇ ਖਾਦ",
    satelliteTab: "ਸੈਟੇਲਾਈਟ ਤੇ ਡਰੋਨ",
    irrigationTab: "ਨਮੀ ਅਤੇ ਸਿੰਚਾਈ",
    cropMarketTab: "ਫਸਲਾਂ ਅਤੇ ਮੰਡੀ",
    machineryTab: "ਸੰਦ ਅਤੇ ਮਸ਼ੀਨਰੀ",
    yieldSimTab: "ਫਸਲ ਝਾੜ ਅਨੁਮਾਨ",
    pestRadarTab: "ਕੀੜੇ ਪ੍ਰਕੋਪ ਰਡਾਰ",
    logbookTab: "ਖੇਤ ਡਾਇਰੀ",
    chatTab: "ਖੇਤੀਬਾੜੀ ਸਲਾਹਕਾਰ AI",
    selectLanguage: "ਭਾਸ਼ਾ",
    footerRights: "ਕਿਸਾਨਾਂ ਲਈ ਸਮਰਪਿਤ",
    footerProtocols: "ਖੇਤੀ ਸੁਰੱਖਿਆ ਨਿਯਮ",
    footerFao: "FAO-56 ਮਾਡਲ",
    footerMachinery: "ਮਸ਼ੀਨਰੀ ਸਾਂਝਾਕਰਨ",

    leafVisionBadge: "ਪੌਦਾ ਰੋਗ ਵਿਗਿਆਨ ਕੰਪਿਊਟਰ ਵਿਜ਼ਨ",
    leafHeroTitle: "ਤੁਰੰਤ ਪੱਤਾ ਰੋਗ ਜਾਂਚ ਅਤੇ ਦਵਾਈ ਪਰਚੀ (Rx)",
    leafHeroDesc: "ਪ੍ਰਭਾਵਿਤ ਪੱਤੇ ਦੀ ਫੋਟੋ ਲਓ ਜਾਂ ਅਪਲੋਡ ਕਰੋ। ਸਾਡਾ AI ਮਾਡਲ ਬਿਮਾਰੀ ਦੀ ਪਛਾਣ ਕਰਦਾ ਹੈ ਅਤੇ ਦਵਾਈ ਪਰਚੀ ਜਾਰੀ ਕਰਦਾ ਹੈ।",
    leafPhotoInput: "ਪੱਤਾ ਫੋਟੋ ਇਨਪੁਟ",
    highResVision: "ਹਾਈ-ਰੈਜ਼ੋਲਿਊਸ਼ਨ ਵਿਜ਼ਨ",
    alignLeafInFrame: "ਪੱਤੇ ਨੂੰ ਫਰੇਮ ਦੇ ਅੰਦਰ ਰੱਖੋ",
    snapPhoto: "ਫੋਟੋ ਖਿੱਚੋ",
    cancel: "ਰੱਦ ਕਰੋ",
    liveCamera: "ਲਾਈਵ ਕੈਮਰਾ",
    stopCamera: "ਕੈਮਰਾ ਬੰਦ ਕਰੋ",
    uploadPhoto: "ਫੋਟੋ ਅਪਲੋਡ ਕਰੋ",
    cropTypeLabel: "ਫਸਲ ਦੀ ਕਿਸਮ",
    cropTypePlaceholder: "ਜਿਵੇਂ ਕੇਲਾ, ਕੜੀ ਪੱਤਾ, ਟਮਾਟਰ, ਝੋਨਾ",
    fieldStageLabel: "ਫਸਲ ਦੀ ਸਥਿਤੀ",
    stageVegetative: "ਵਧਣ-ਫੁੱਲਣ ਦਾ ਸਮਾਂ",
    stageFlowering: "ਫੁੱਲ ਆਉਣ ਦਾ ਸਮਾਂ",
    stageFruiting: "ਫਲ ਬਣਨ ਦਾ ਸਮਾਂ",
    stageHarvest: "ਵਾਢੀ ਤੋਂ ਪਹਿਲਾਂ",
    farmerNotesLabel: "ਕਿਸਾਨ ਦੇ ਨੋਟ",
    farmerNotesPlaceholder: "ਧੱਬੇ ਜਾਂ ਕੀੜਿਆਂ ਦੇ ਲੱਛਣ ਦੱਸੋ...",
    testPresetsTitle: "ਨਮੂਨੇ ਅਤੇ ਟੈਸਟਿੰਗ",
    testPresetsSub: "ਤੁਰੰਤ ਜਾਂਚ ਲਈ ਨਮੂਨਾ ਚੁਣੋ",
    diagnoseButton: "AI ਜਾਂਚ ਸ਼ੁਰੂ ਕਰੋ",
    analyzingLeaf: "ਪੱਤੇ ਦੀ ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...",
    analyzingCellular: "ਸੈੱਲ ਬਣਤਰ ਦੀ ਜਾਂਚ ਜਾਰੀ ਹੈ...",
    targetAcquired: "ਪੱਤੇ ਦੀ ਪਛਾਣ ਹੋਈ",

    playAudioRx: "ਦਵਾਈ ਪਰਚੀ ਸੁਣੋ (Audio Rx)",
    stopAudioRx: "ਆਵਾਜ਼ ਬੰਦ ਕਰੋ",
    speakingRx: "ਡਾ. ਐਗਰੋਨੋਵਾ ਬੋਲ ਰਹੇ ਹਨ...",

    invalidLeafTitle: "ਤਸਵੀਰ ਵਿੱਚ ਕੋਈ ਪੌਦਾ ਪੱਤਾ ਨਹੀਂ ਮਿਲਿਆ",
    invalidLeafDesc: "AI ਮਾਡਲ ਇਸ ਤਸਵੀਰ ਵਿੱਚ ਕਿਸੇ ਵੀ ਪੌਦੇ ਜਾਂ ਪੱਤੇ ਦੀ ਪਛਾਣ ਨਹੀਂ ਕਰ ਸਕਿਆ। ਸਹੀ ਜਾਂਚ ਲਈ ਪੱਤੇ ਦੀ ਸਾਫ਼ ਫੋਟੋ ਅਪਲੋਡ ਕਰੋ।",
    invalidLeafTipsTitle: "ਸਹੀ ਫੋਟੋ ਖਿੱਚਣ ਦੇ ਤਰੀਕੇ:",
    invalidLeafTip1: "ਚੰਗੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਪੱਤੇ ਤੋਂ 10-20 ਸੈਂਟੀਮੀਟਰ ਦੀ ਦੂਰੀ 'ਤੇ ਫੋਟੋ ਲਓ।",
    invalidLeafTip2: "ਬਿਮਾਰੀ ਵਾਲੇ ਹਿੱਸੇ 'ਤੇ ਕੈਮਰਾ ਫੋਕਸ ਕਰੋ।",
    invalidLeafTip3: "ਖਾਲੀ ਤਸਵੀਰਾਂ ਜਾਂ ਗੈਰ-ਖੇਤੀ ਚੀਜ਼ਾਂ ਤੋਂ ਬਚੋ।",
    inconclusiveTitle: "ਨਿਦਾਨ ਅਸਪਸ਼ਟ (ਘੱਟ ਭਰੋਸੇਯੋਗਤਾ ਦਰ)",
    inconclusiveDesc: "AI ਮਾਡਲ ਨੇ ਪੱਤੇ ਦੀ ਪਛਾਣ ਕੀਤੀ ਹੈ, ਪਰ ਸੁਰੱਖਿਅਤ ਸਪਰੇਅ ਸਿਫਾਰਸ਼ਾਂ ਲਈ ਲੋੜੀਂਦੀ 75% ਸ਼ੁੱਧਤਾ ਸੀਮਾ ਤੋਂ ਘੱਟ ਹੈ। ਫੋਟੋ ਧੁੰਦਲੀ ਜਾਂ ਘੱਟ ਰੋਸ਼ਨੀ ਵਾਲੀ ਹੋ ਸਕਦੀ ਹੈ।",
    inconclusiveThresholdNotice: "ਸੁਰੱਖਿਆ ਸੀਮਾ: ਦਵਾਈ ਪਰਚੀ ਲਈ ≥75% ਭਰੋਸੇਯੋਗਤਾ ਲਾਜ਼ਮੀ ਹੈ।",
    inconclusiveTip1: "ਸੂਰਜ ਦੀ ਸਿੱਧੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਪੱਤੇ ਦੇ ਨੇੜਿਓਂ ਸਾਫ਼ ਫੋਟੋ ਲਓ।",
    inconclusiveTip2: "ਲੈਂਜ਼ ਸਾਫ਼ ਕਰੋ ਅਤੇ ਪ੍ਰਭਾਵਿਤ ਥਾਂ 'ਤੇ ਫੋਕਸ ਕਰੋ।",
    inconclusiveTip3: "ਪੱਤੇ ਦੇ ਦੋਵੇਂ ਪਾਸੇ ਚੈੱਕ ਕਰੋ ਅਤੇ ਹੋਰ ਵੇਰਵੇ ਦਰਜ ਕਰੋ।",
    retakeClearPhoto: "ਦੁਬਾਰਾ ਸਾਫ਼ ਫੋਟੋ ਲਓ",
    proceedWithCaution: "ਸੰਭਾਵੀ ਨਤੀਜੇ ਦੇਖੋ",

    diagnosisReportTitle: "ਪੌਦਾ ਰੋਗ ਵਿਗਿਆਨ ਜਾਂਚ ਰਿਪੋਰਟ",
    pathogenType: "ਰੋਗ ਦੀ ਕਿਸਮ",
    confidence: "ਸ਼ੁੱਧਤਾ ਦਰ",
    infectionSeverity: "ਬਿਮਾਰੀ ਦੀ ਗੰਭੀਰਤਾ",
    foliarSpread: "ਪ੍ਰਭਾਵਿਤ ਖੇਤਰ",
    symptomsObserved: "ਦੇਖੇ ਗਏ ਲੱਛਣ",
    likelyCauses: "ਸੰਭਾਵਿਤ ਕਾਰਨ",
    organicTab: "ਜੈਵਿਕ ਇਲਾਜ (Organic)",
    chemicalTab: "ਰਸਾਇਣਕ ਇਲਾਜ (Chemical)",
    applicationRate: "ਦਵਾਈ ਦੀ ਮਾਤਰਾ",
    frequency: "ਛਿੜਕਾਅ ਦਾ ਅੰਤਰਾਲ",
    instructions: "ਤਿਆਰੀ ਅਤੇ ਛਿੜਕਾਅ ਦੇ ਨਿਯਮ",
    activeIngredient: "ਕਿਰਿਆਸ਼ੀਲ ਤੱਤ",
    phiInterval: "ਵਾਢੀ ਤੋਂ ਪਹਿਲਾਂ ਉਡੀਕ ਸਮਾਂ (PHI)",
    ppeRequired: "ਸੁਰੱਖਿਆ ਉਪਕਰਨ (PPE)",
    prescriptionTitle: "ਡਿਜੀਟਲ ਖੇਤੀਬਾੜੀ ਪਰਚੀ (Rx)",
    printRx: "ਪਰਚੀ ਪ੍ਰਿੰਟ ਕਰੋ",
    urgencyLevel: "ਜ਼ਰੂਰੀ ਪੱਧਰ",
    sprayWindow: "ਸਹੀ ਛਿੜਕਾਅ ਸਮਾਂ",
    followUpInspection: "ਅਗਲੀ ਜਾਂਚ",
    culturalPractices: "ਬਚਾਅ ਦੇ ਖੇਤੀ ਤਰੀਕੇ",
    irrigationAdjust: "ਸਿੰਚਾਈ ਅਤੇ ਖਾਦ ਪ੍ਰਬੰਧਨ",

    soilDoctorHeader: "ਮਿੱਟੀ ਸਿਹਤ ਕਾਰਡ, ਐਨਪੀਕੇ ਅਤੇ ਖਾਦ ਕੈਲਕੁਲੇਟਰ",
    satelliteRadarHeader: "ਸੈਟੇਲਾਈਟ ਐਨਡੀਵੀਆਈ ਅਤੇ ਆਟੋਨੋਮਸ ਡਰੋਨ ਸਪਰੇਅ ਮਿਸ਼ਨ",
    soilMoistureHeader: "ਮਿੱਟੀ ਦੀ ਨਮੀ ਅਤੇ ਸਮਾਰਟ ਸਿੰਚਾਈ",
    cropMarketHeader: "ਮਿੱਟੀ ਦੀ ਪਰਖ ਅਤੇ ਫਸਲਾਂ ਦੇ ਭਾਅ",
    machineryHeader: "ਮਸ਼ੀਨਰੀ ਕਿਰਾਏ 'ਤੇ ਲਓ",
    farmLogbookHeader: "ਆਵਾਜ਼ ਨਾਲ ਖੇਤ ਡਾਇਰੀ ਅਤੇ ਕੀੜੇ ਰਾਡਾਰ",
    agronomistHeader: "ਡਾ. ਐਗਰੋਨੋਵਾ ਤੋਂ ਸਲਾਹ ਲਓ",
    curryLeaf: "ਕੜੀ ਪੱਤਾ",
    bananaTree: "ਕੇਲਾ (Musa)"
  }
};
