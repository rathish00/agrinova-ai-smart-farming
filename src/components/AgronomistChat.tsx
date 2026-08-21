import React, { useState, useRef, useEffect } from "react";
import { 
  MessageSquare, 
  Send, 
  Sparkles, 
  User, 
  Bot, 
  Mic, 
  MicOff, 
  RefreshCw, 
  Lightbulb, 
  CheckCircle2 
} from "lucide-react";
import { translations } from "../data/translations.ts";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

interface AgronomistChatProps {
  currentLang?: string;
}

export const AgronomistChat: React.FC<AgronomistChatProps> = ({ currentLang = "en" }) => {
  const isTamil = currentLang === "ta";
  const t = translations[currentLang] || translations.en;

  const getWelcomeText = (lang: string) => {
    if (lang === "ta") {
      return `வணக்கம் விவசாய தோழரே! நான் **டாக்டர் அக்ரிநோவா (Dr. Agronova)**, உங்கள் மூத்த வேளாண்மை நிபுணர் மற்றும் பயிர் ஆலோசகர்.

இன்று உங்கள் பண்ணைக்கு எவ்வாறு உதவ முடியும்? நீங்கள் என்னிடம் கேட்கலாம்:
• **வாழை & கருவேப்பிலை பாதுகாப்பு**: சிகடோகா இலைப்புள்ளி, பனாமா வாடல் நோய், இலைப்பேன் மற்றும் கரும்பூசண தடுப்பு முறைகள்.
• **பூஞ்சாணக்கொல்லி & இயற்கை பூச்சி மருந்துகள்**: பஞ்சகவ்யா, வேப்பெண்ணெய் கரைசல், பேசில்லஸ் மற்றும் வேதியியல் மருந்து அளவுகள்.
• **மண் வளப்பகுப்பாய்வு**: N-P-K சமநிலை, ஜிப்சம் மற்றும் சுண்ணாம்பு இடும் முறைகள்.
• **சொட்டுநீர்ப் பாசனம்**: பயிர் வயதுக்கேற்ற நீர் மேலாண்மை மற்றும் அதிக மகசூல் உத்திகள்.`;
    }
    return `Hello Farmer! I am **Dr. Agronova**, your Senior Agronomist and Crop Economics Advisor.

How can I help your farm today? You can ask me about:
• **Banana & Curry Leaf Health**: Sigatoka leaf spot, Panama wilt drenching, Asian citrus psyllid control.
• **Fungicide & Bio-Pesticide Dosages**: Organic neem emulsions, Trichoderma root drenches, or chemical tank mixes.
• **Soil Test Correction**: N-P-K nutrient balancing, liming, or gypsum amendments.
• **Irrigation & Drip Optimization**: Run-times, water depth, and weather risk management.`;
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg-1",
      role: "assistant",
      content: getWelcomeText(currentLang),
      timestamp: "Just now"
    }
  ]);
  const [inputText, setInputText] = useState<string>("" );
  const [isSending, setIsSending] = useState<boolean>(false);
  const [suggestions, setSuggestions] = useState<string[]>(
    isTamil
      ? [
          "வாழை மரத்தில் சிகடோகா நோய் தடுப்பு முறை என்ன?",
          "கருவேப்பிலை பயிரில் இலைப்பேன் கட்டுப்பாடு எப்படி?",
          "வாழை தார் எடை அதிகரிக்க என்ன உரம் இட வேண்டும்?",
          "இயற்கை முறையில் அசுவினி பூச்சிகளை கட்டுப்படுத்துவது எப்படி?"
        ]
      : [
          "What is the best treatment protocol for Banana Sigatoka?",
          "How to eliminate citrus psyllid on Curry Leaf?",
          "Calculate fertilizer dosage for 5 acres of banana",
          "What is the best organic spray for aphid control?"
        ]
  );
  const [isRecording, setIsRecording] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Update greeting and suggestions when language changes
  useEffect(() => {
    if (isTamil) {
      setSuggestions([
        "வாழை மரத்தில் சிகடோகா நோய் தடுப்பு முறை என்ன?",
        "கருவேப்பிலை பயிரில் இலைப்பேன் கட்டுப்பாடு எப்படி?",
        "வாழை தார் எடை அதிகரிக்க என்ன உரம் இட வேண்டும்?",
        "இயற்கை முறையில் அசுவினி பூச்சிகளை கட்டுப்படுத்துவது எப்படி?"
      ]);
    } else {
      setSuggestions([
        "What is the best treatment protocol for Banana Sigatoka?",
        "How to eliminate citrus psyllid on Curry Leaf?",
        "Calculate fertilizer dosage for 5 acres of banana",
        "What is the best organic spray for aphid control?"
      ]);
    }
    // If only initial welcome message exists, update it to match current language
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === "assistant") {
        return [{ ...prev[0], content: getWelcomeText(currentLang) }];
      }
      return prev;
    });
  }, [currentLang, isTamil]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isSending) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsSending(true);

    try {
      const formattedHistory = [...messages, userMsg].map((m) => ({
        role: m.role === "user" ? "user" : "model",
        content: m.content
      }));

      const res = await fetch("/api/agronomist-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: formattedHistory,
          language: currentLang
        })
      });

      const data = await res.json();
      if (data.success) {
        const assistantMsg: Message = {
          id: `bot-${Date.now()}`,
          role: "assistant",
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        };
        setMessages((prev) => [...prev, assistantMsg]);
        if (data.suggestions?.length) {
          setSuggestions(data.suggestions);
        }
      }
    } catch (err) {
      console.error("Agronomist chat error:", err);
    } finally {
      setIsSending(false);
    }
  };

  const handleVoiceInput = () => {
    if (!isRecording) {
      setIsRecording(true);
      if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = isTamil ? "ta-IN" : "en-US";
        recognition.onresult = (e: any) => {
          const spoken = e.results[0][0].transcript;
          setInputText(spoken);
          setIsRecording(false);
        };
        recognition.onerror = () => setIsRecording(false);
        recognition.onend = () => setIsRecording(false);
        recognition.start();
      } else {
        setTimeout(() => {
          setInputText(isTamil ? "வாழை மரத்தில் சிகடோகா நோய் கட்டுப்பாடு எப்படி?" : "What is the optimal foliar spray timing for potassium sulfate on tomatoes?");
          setIsRecording(false);
        }, 1500);
      }
    } else {
      setIsRecording(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white flex items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            {isTamil ? "AI துல்லிய வேளாண் ஆலோசகர்" : "AI Precision Agronomist Consultation"}
          </div>
          <h1 className="text-xl sm:text-2xl font-serif font-bold text-slate-100">
            {isTamil ? "டாக்டர் அக்ரிநோவா ஆலோசனை (Dr. Agronova)" : "Consult Dr. Agronova"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            {isTamil 
              ? "பயிர் நோய்கள், இயற்கை பூச்சி மருந்துகள், உரக்கணக்கீடு, வாழை & கருவேப்பிலை பாதுகாப்பு பற்றி கேட்கவும்."
              : "Ask any question about plant diseases, bio-stimulants, fertilizer math, soil chemistry, or market timing."}
          </p>
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col h-[650px] shadow-sm overflow-hidden">
        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    isUser
                      ? "bg-emerald-700 text-white"
                      : "bg-slate-800 text-emerald-400 border border-emerald-500/30"
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? "bg-emerald-600 text-white rounded-tr-xs shadow-xs"
                      : "bg-slate-950 text-slate-200 border border-slate-800 rounded-tl-xs shadow-xs"
                  }`}
                >
                  <div className="whitespace-pre-line">{msg.content}</div>
                  <span
                    className={`block text-[10px] mt-1.5 ${
                      isUser ? "text-emerald-200 text-right" : "text-slate-500"
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isSending && (
            <div className="flex gap-3 mr-auto max-w-lg">
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-slate-950 text-slate-300 border border-slate-800 p-4 rounded-2xl rounded-tl-xs text-xs flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                {isTamil 
                  ? "டாக்டர் அக்ரிநோவா வேளாண்மை தகவல்களை தொகுக்கிறார்..." 
                  : "Dr. Agronova is synthesizing precision agronomical guidance..."}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion Chips */}
        {suggestions.length > 0 && (
          <div className="px-4 py-2 bg-slate-950 border-t border-slate-850 flex items-center gap-2 overflow-x-auto">
            <span className="text-[11px] text-slate-500 font-medium shrink-0 flex items-center gap-1">
              <Lightbulb className="w-3 h-3 text-amber-400" /> {isTamil ? "பரிந்துரைகள்:" : "Suggested:"}
            </span>
            {suggestions.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(sug)}
                className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 hover:border-emerald-500 text-slate-300 text-[11px] whitespace-nowrap transition cursor-pointer"
              >
                {sug}
              </button>
            ))}
          </div>
        )}

        {/* Input Bar */}
        <div className="p-4 bg-slate-900 border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`p-2.5 rounded-lg border border-slate-700 bg-slate-800 transition cursor-pointer ${
                isRecording ? "text-rose-400 animate-pulse bg-rose-950/60" : "text-slate-300 hover:text-white"
              }`}
              title={isTamil ? "குரல்வழி கேள்வி" : "Voice Input"}
            >
              {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isTamil 
                ? "வாழை, கருவேப்பிலை, பயிர் நோய்கள், உரங்கள் பற்றி டாக்டர் அக்ரிநோவாவிடம் கேளுங்கள்..." 
                : "Ask Dr. Agronova about diseases, spray doses, N-P-K balances, market timing..."}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
            />

            <button
              type="submit"
              disabled={isSending || !inputText.trim()}
              className="p-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white transition cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
