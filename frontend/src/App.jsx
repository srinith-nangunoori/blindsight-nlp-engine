import React, { useState } from "react";
import axios from "axios";
import { ShieldAlert, ShieldCheck, FileText, Lock } from "lucide-react";

function App() {
  const [inputText, setInputText] = useState("");
  const [redactedText, setRedactedText] = useState("");
  const [entities, setEntities] = useState([]);
  const [isScanning, setIsScanning] = useState(false);

  // Function to send text to the Python NLP AI
  const handleScan = async () => {
    if (!inputText.trim()) return;
    
    setIsScanning(true);
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/redact", {
        raw_text: inputText,
      });

      setRedactedText(response.data.redacted_text);
      setEntities(response.data.entities_found);
    } catch (error) {
      console.error("Error communicating with NLP server:", error);
      setRedactedText("Connection error to AI server.");
    }
    setIsScanning(false);
  };

  // Helper to color-code the AI labels
  const getBadgeColor = (label) => {
    switch (label) {
      case "PERSON": return "bg-blue-900 text-blue-300 border-blue-700";
      case "ORG": return "bg-purple-900 text-purple-300 border-purple-700";
      case "GPE": return "bg-emerald-900 text-emerald-300 border-emerald-700";
      case "MONEY": return "bg-amber-900 text-amber-300 border-amber-700";
      default: return "bg-slate-800 text-slate-300 border-slate-600";
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans p-6">
      
      {/* Header */}
      <header className="max-w-6xl mx-auto mb-8 flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <ShieldAlert className="text-red-500 w-8 h-8" />
          <div>
            <h1 className="text-2xl font-black text-white tracking-widest uppercase">BlindSight NLP</h1>
            <p className="text-xs text-slate-500 font-mono">Automated PII Redaction Engine</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-mono text-emerald-500">SYSTEM ONLINE</span>
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Input */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-2 text-slate-400">
            <FileText className="w-5 h-5" />
            <h2 className="font-bold uppercase tracking-wider text-sm">Raw Document</h2>
          </div>
          <textarea
            className="flex-1 w-full h-96 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-300 focus:outline-none focus:border-red-500 transition-colors resize-none font-mono text-sm leading-relaxed"
            placeholder="Paste sensitive legal, medical, or corporate documents here..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          ></textarea>
          <button
            onClick={handleScan}
            disabled={isScanning || !inputText}
            className="w-full bg-red-600 hover:bg-red-700 disabled:bg-slate-800 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center space-x-2 uppercase tracking-widest"
          >
            {isScanning ? (
              <span className="animate-pulse">Processing via spaCy...</span>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" />
                <span>Initialize AI Scan</span>
              </>
            )}
          </button>
        </div>

        {/* Right Column: Output & Stats */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-2 text-emerald-500">
            <Lock className="w-5 h-5" />
            <h2 className="font-bold uppercase tracking-wider text-sm">Sanitized Output</h2>
          </div>
          
          <div className="flex-1 w-full h-64 bg-black border border-slate-800 rounded-xl p-4 overflow-y-auto font-mono text-sm leading-relaxed text-slate-400 relative">
            {redactedText ? (
              redactedText
            ) : (
              <span className="absolute inset-0 flex items-center justify-center text-slate-700">Awaiting document scan...</span>
            )}
          </div>

          {/* AI Extraction Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 min-h-[110px]">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 border-b border-slate-800 pb-2">
              Threats Neutralized ({entities.length})
            </h3>
            
            {entities.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {entities.map((ent, idx) => (
                  <div key={idx} className={`px-2 py-1 rounded border text-xs font-mono flex items-center space-x-2 ${getBadgeColor(ent.label)}`}>
                    <span className="font-bold">{ent.text}</span>
                    <span className="opacity-50">|</span>
                    <span className="uppercase">{ent.label}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-600 italic">No sensitive entities detected.</p>
            )}
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;