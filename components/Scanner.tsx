import React, { useState, useRef } from 'react';
import { Camera, Upload, Loader2, FileText, ScanLine, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { analyzeCropImage } from '../services/geminiService';
import { TRANSLATIONS } from '../utils/translations';
import { Language, CropAnalysisResult } from '../types';

interface ScannerProps {
  lang: Language;
  onBack: () => void;
}

export const Scanner: React.FC<ScannerProps> = ({ lang, onBack }) => {
  const t = TRANSLATIONS[lang];
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<CropAnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        setImage(base64);
        setAnalyzing(true);
        setResult(null);
        
        // Call Gemini Vision
        const analysis = await analyzeCropImage(base64, lang);
        setResult(analysis);
        setAnalyzing(false);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col relative z-50">
      {/* Header */}
      <div className="p-4 flex items-center justify-between bg-black/50 backdrop-blur-md absolute top-0 w-full z-10">
        <button onClick={onBack} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition">
          <ArrowLeft size={20} />
        </button>
        <h2 className="font-bold flex items-center gap-2"><ScanLine className="text-harvest-500 animate-pulse"/> {t.scanner_title}</h2>
        <div className="w-9"></div> {/* Spacer */}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-gray-900 relative">
        {image ? (
          <div className="flex-1 relative w-full h-full bg-black flex items-center justify-center overflow-hidden">
             <img src={image} alt="Crop" className="w-full h-auto max-h-[60vh] object-contain" />
             {analyzing && (
               <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
                 <Loader2 size={48} className="text-harvest-500 animate-spin mb-4" />
                 <p className="font-bold text-lg animate-pulse">{t.analyzing}</p>
               </div>
             )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-500 gap-4 p-8 border-2 border-dashed border-gray-700 m-4 rounded-3xl bg-gray-800/50">
            <Camera size={64} className="opacity-50" />
            <p className="text-center font-medium">Take a photo of your crop or upload from gallery</p>
          </div>
        )}

        {/* Action / Result Area */}
        <div className="bg-white text-gray-900 rounded-t-3xl p-6 min-h-[25vh] shadow-2xl relative z-10">
           {result ? (
             <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
               <div className="flex justify-between items-center mb-4">
                 <h3 className={`text-xl font-bold ${result.color} flex items-center gap-2`}>
                   {result.status}
                 </h3>
                 <span className="px-2 py-1 bg-gray-100 text-xs font-bold rounded-lg text-gray-500">{result.confidence}</span>
               </div>
               
               <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-6">
                 <h4 className="font-bold text-gray-700 mb-2 flex items-center gap-2 text-sm">
                   <FileText size={16}/> {t.advice_title}
                 </h4>
                 <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside">
                   {result.advice.map((tip, i) => (
                     <li key={i}>{tip}</li>
                   ))}
                 </ul>
               </div>
               
               <button 
                 onClick={() => { setImage(null); setResult(null); }} 
                 className="w-full bg-gray-900 text-white py-3.5 rounded-xl font-bold active:scale-95 transition"
               >
                 Scan Another
               </button>
             </motion.div>
           ) : (
             <div className="grid grid-cols-1 gap-4">
               <input 
                 type="file" 
                 accept="image/*" 
                 ref={fileInputRef} 
                 className="hidden" 
                 onChange={handleFileSelect} 
               />
               <button 
                 onClick={() => fileInputRef.current?.click()}
                 disabled={analyzing}
                 className="bg-harvest-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-harvest-700 transition active:scale-95 disabled:opacity-50 disabled:scale-100"
               >
                 <Upload size={20} /> {t.upload_photo}
               </button>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};