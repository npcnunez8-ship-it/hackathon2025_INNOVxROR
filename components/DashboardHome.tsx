import React, { useState, useMemo } from 'react';
import { Wallet, Sprout, Package, TrendingUp, TrendingDown, Fan, CheckCircle, Thermometer, Bell, AlertTriangle } from 'lucide-react';
import { WeatherWidget } from './WeatherWidget';
import { Transaction, WeatherData, Language } from '../types';
import { TRANSLATIONS, formatCurrency, toBanglaDigits } from '../utils/translations';
import { motion } from 'framer-motion';

interface DashboardHomeProps {
  lang: Language;
  transactions: Transaction[];
  weatherData: WeatherData;
  onAddTransaction: (t: Transaction) => void;
  onLocationChange: (loc: string) => void;
  availableLocations: string[];
}

const CROPS = ["Rice (ধান)", "Potato (আলু)", "Tomato (টমেটো)", "Chili (মরিচ)", "Onion (পেঁয়াজ)", "Garlic (রসুন)"];
const STORAGE_TYPES = ["Jute Bag Stack", "Silo", "Plastic Drum", "Cold Storage"];

export const DashboardHome: React.FC<DashboardHomeProps> = ({ 
  lang, transactions, weatherData, onAddTransaction, onLocationChange, availableLocations 
}) => {
  const t = TRANSLATIONS[lang];
  const [activeTab, setActiveTab] = useState<"sell" | "buy">("sell");
  const [buyCategory, setBuyCategory] = useState<"seeds" | "storage" | "care">("seeds");
  const [itemName, setItemName] = useState(CROPS[0]);
  const [storageType, setStorageType] = useState(STORAGE_TYPES[0]);
  const [weight, setWeight] = useState("");
  const [quantity, setQuantity] = useState("");
  const [cost, setCost] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const netProfit = totalIncome - totalExpense;
  const isProfit = netProfit >= 0;

  const handleSubmit = () => {
    if (!cost) return;
    let details = ""; 
    let name = itemName;
    
    if (activeTab === "sell") {
        details = `${weight} Kg Sold`;
    } else {
      if (buyCategory === "seeds") details = `${weight} Grams Bought`;
      if (buyCategory === "storage") { name = storageType; details = `${quantity} Units`; }
      if (buyCategory === "care") { name = `${itemName} Care`; details = "Fertilizer/Pesticide"; }
    }

    onAddTransaction({
        id: Date.now(),
        date,
        type: activeTab === "sell" ? "income" : "expense",
        category: activeTab === "sell" ? "harvest" : buyCategory,
        name,
        amount: Number(cost),
        details
    });

    setCost(""); setWeight(""); setQuantity("");
  };

  // Smart Alert Logic
  const smartAlert = useMemo(() => {
    const isRainy = weatherData.rain > 50;
    const isHumid = weatherData.humidity > 80;
    const isHot = weatherData.temp > 35;
    
    if (isRainy && isHumid) {
      return {
        level: 'Critical',
        title: lang === 'bn' ? 'জরুরি সতর্কতা' : 'Critical Alert',
        message: lang === 'bn'
          ? "আগামীকাল বৃষ্টি হবে এবং আর্দ্রতা বেশি। এখনই ফ্যান চালু করুন।"
          : "Rain expected & high humidity. Turn on fans now.",
        color: "bg-red-50 border-red-200 text-red-800",
        icon: <Fan className="animate-spin text-red-600" size={24} />,
        borderColor: "border-red-500"
      };
    }
    
    if (isHot) {
      return {
        level: 'Warning',
        title: lang === 'bn' ? 'সেচ সতর্কতা' : 'Irrigation Alert',
        message: lang === 'bn'
          ? `তাপমাত্রা ${toBanglaDigits(weatherData.temp)}°C এর বেশি। বিকেলের দিকে সেচ দিন।`
          : `Temp > ${weatherData.temp}°C. Irrigate in afternoon.`,
        color: "bg-orange-50 border-orange-200 text-orange-800",
        icon: <Thermometer className="text-orange-600" size={24} />,
        borderColor: "border-orange-400"
      };
    }

    return {
      level: 'Good',
      title: lang === 'bn' ? 'স্মার্ট বার্তা' : 'Smart Update',
      message: lang === 'bn' ? "আবহাওয়া অনুকূলে আছে। নিয়মিত পরিচর্যা করুন।" : "Weather conditions favorable.",
      color: "bg-green-50 border-green-200 text-green-800",
      icon: <CheckCircle className="text-green-600" size={24} />,
      borderColor: "border-green-500"
    };
  }, [weatherData, lang]);

  return (
    <div className="space-y-6 pb-20 animate-fade-in">
        {/* Profit Card */}
        <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            className={`rounded-2xl p-6 text-white shadow-lg relative overflow-hidden bg-gradient-to-r ${isProfit ? "from-[#E9D66B] to-[#F4A261]" : "from-red-500 to-red-700"}`}
        >
            <div className="absolute right-[-20px] top-[-20px] opacity-20"><Wallet size={100} /></div>
            <p className="text-white/90 font-bold mb-1 text-sm uppercase tracking-wider">{isProfit ? t.net_profit : t.net_loss}</p>
            <h2 className="text-4xl font-bold flex items-center gap-2 tracking-tight">
                {isProfit ? "+" : ""} ৳ {formatCurrency(netProfit, lang)}
            </h2>
        </motion.div>

        <WeatherWidget 
            data={weatherData} 
            lang={lang} 
            onLocationChange={onLocationChange}
            availableLocations={availableLocations}
        />

        {/* Smart Alert */}
        <div className={`border-l-4 p-4 rounded-r-xl shadow-sm flex items-start gap-3 transition-all duration-500 bg-white ${smartAlert.color} ${smartAlert.borderColor}`}>
            <div className={`mt-1 p-2 bg-white rounded-full shadow-sm`}>
              {smartAlert.icon}
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-sm uppercase tracking-wide opacity-80 mb-1 flex items-center justify-between">
                {smartAlert.title}
                {smartAlert.level === 'Critical' && <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-red-400 opacity-75 right-8"></span>}
              </h4>
              <p className="text-sm font-bold leading-relaxed">{smartAlert.message}</p>
            </div>
        </div>

        {/* Transaction Form */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-harvest-800 mb-4 flex items-center gap-2"><TrendingUp size={18}/> {t.add_transaction}</h3>
            
            <div className="flex bg-gray-100 p-1 rounded-xl mb-4">
                <button onClick={() => setActiveTab("sell")} className={`flex-1 py-2 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${activeTab === "sell" ? "bg-harvest-600 text-white shadow-md" : "text-gray-500 hover:text-gray-700"}`}>
                    <TrendingUp size={16}/> {t.sell_btn}
                </button>
                <button onClick={() => setActiveTab("buy")} className={`flex-1 py-2 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${activeTab === "buy" ? "bg-red-500 text-white shadow-md" : "text-gray-500 hover:text-gray-700"}`}>
                    <TrendingDown size={16}/> {t.buy_btn}
                </button>
            </div>

            <div className="space-y-3">
                <div className="flex flex-col">
                    <label className="text-xs font-bold text-gray-500 mb-1 ml-1">{t.date}</label>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full p-2.5 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-harvest-500"/>
                </div>

                {activeTab === "buy" && (
                    <div className="flex gap-2 pb-1">
                        {["seeds", "storage", "care"].map((cat) => (
                             <button key={cat} onClick={() => setBuyCategory(cat as any)} className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${buyCategory === cat ? "bg-red-50 border-red-500 text-red-700" : "bg-white border-gray-200 text-gray-600"}`}>
                                 {t[cat]}
                             </button>
                        ))}
                    </div>
                )}

                {(activeTab === "sell" || buyCategory === "seeds") && (
                    <>
                        <select className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-harvest-500" value={itemName} onChange={(e) => setItemName(e.target.value)}>
                            {CROPS.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <input type="number" placeholder={activeTab === "sell" ? t.weight_kg : t.weight_g} className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-harvest-500" value={weight} onChange={(e) => setWeight(e.target.value)} />
                    </>
                )}
                
                {activeTab === "buy" && buyCategory === "storage" && (
                    <>
                         <select className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 text-sm" value={storageType} onChange={(e) => setStorageType(e.target.value)}>
                            {STORAGE_TYPES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                         <input type="number" placeholder="Quantity" className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 text-sm" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
                    </>
                )}

                <input 
                    type="number" 
                    placeholder={t.cost} 
                    className={`w-full p-3 border-2 rounded-xl font-bold text-lg ${activeTab === "sell" ? "border-green-200 bg-green-50 text-green-800 focus:ring-green-500" : "border-red-200 bg-red-50 text-red-800 focus:ring-red-500"} focus:outline-none focus:ring-2`} 
                    value={cost} 
                    onChange={(e) => setCost(e.target.value)} 
                />

                <button onClick={handleSubmit} className={`w-full font-bold py-3.5 rounded-xl mt-2 text-white shadow-lg active:scale-95 transition-transform ${activeTab === "sell" ? "bg-harvest-700 hover:bg-harvest-800" : "bg-red-600 hover:bg-red-700"}`}>
                    {activeTab === "sell" ? t.add_income : t.add_expense}
                </button>
            </div>
        </div>

        {/* Transactions List */}
        <div>
            <h3 className="font-bold text-gray-500 text-xs uppercase tracking-wider mb-3 ml-1">{t.daily_overview}</h3>
            {transactions.length === 0 && <p className="text-center text-gray-400 py-8 italic">{t.empty}</p>}
            <div className="space-y-3">
                {transactions.map((t) => (
                    <div key={t.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center border-l-4" style={{ borderLeftColor: t.type === 'income' ? '#16a34a' : '#ef4444' }}>
                    <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-full ${t.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                            {t.category === 'harvest' && <Sprout size={18}/>}
                            {t.category === 'storage' && <Package size={18}/>}
                            {t.category === 'seeds' && <Sprout size={18}/>}
                            {t.category === 'care' && <AlertTriangle size={18}/>}
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-800 text-sm">{t.name}</h4>
                            <p className="text-xs text-gray-500">{t.details} • {t.date}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className={`block font-bold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                            {t.type === 'income' ? "+" : "-"} ৳{formatCurrency(t.amount, lang)}
                        </span>
                    </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};