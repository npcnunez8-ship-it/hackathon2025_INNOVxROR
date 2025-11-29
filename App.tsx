import React, { useState, useEffect } from 'react';
import { Sprout, Cloud, ArrowLeft, MessageCircle, Map, ScanLine } from 'lucide-react';
import { Navigation } from './components/Navigation';
import { DashboardHome } from './components/DashboardHome';
import { AdvisorChat } from './components/AdvisorChat';
import { MapComponent } from './components/MapComponent';
import { Scanner } from './components/Scanner';
import { Community } from './components/Community';
import { Profile } from './components/Profile';
import { AppView, Language, Transaction, WeatherData } from './types';
import { TRANSLATIONS } from './utils/translations';
import { supabase } from './services/supabase';

// Static Data Constants
const DIVISION_DATA: Record<string, any> = {
  Dhaka: { lat: 23.8103, lng: 90.4125, temp: 34, humidity: 82, rain: 60, forecast: [34, 33, 35, 32, 31, 33, 34] },
  Chattogram: { lat: 22.3569, lng: 91.7832, temp: 32, humidity: 88, rain: 75, forecast: [32, 31, 31, 30, 29, 31, 32] },
  Sylhet: { lat: 24.8949, lng: 91.8687, temp: 29, humidity: 90, rain: 90, forecast: [29, 28, 28, 27, 28, 29, 30] },
  Rajshahi: { lat: 24.3636, lng: 88.6241, temp: 38, humidity: 45, rain: 10, forecast: [38, 39, 40, 39, 38, 37, 36] },
  Khulna: { lat: 22.8456, lng: 89.5403, temp: 35, humidity: 70, rain: 40, forecast: [35, 35, 34, 33, 34, 35, 36] },
  Barisal: { lat: 22.7010, lng: 90.3535, temp: 33, humidity: 85, rain: 50, forecast: [33, 33, 32, 32, 31, 33, 34] },
  Rangpur: { lat: 25.7439, lng: 89.2752, temp: 36, humidity: 60, rain: 20, forecast: [36, 35, 34, 33, 32, 31, 30] },
  Mymensingh: { lat: 24.7471, lng: 90.4203, temp: 31, humidity: 80, rain: 65, forecast: [31, 30, 29, 30, 31, 32, 33] },
};
const LOCATIONS = Object.keys(DIVISION_DATA);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem("app_lang") as Language) || "bn");
  const [selectedLocation, setSelectedLocation] = useState("Dhaka");
  const [weatherData, setWeatherData] = useState<WeatherData>({ ...DIVISION_DATA["Dhaka"], location: "Dhaka" });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [username, setUsername] = useState("Guest");
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [showMenu, setShowMenu] = useState(false);

  // Initialize
  useEffect(() => {
    localStorage.setItem("app_lang", lang);
    const savedTx = localStorage.getItem("harvest_transactions");
    if (savedTx) setTransactions(JSON.parse(savedTx));

    window.addEventListener('online', () => setIsOffline(false));
    window.addEventListener('offline', () => setIsOffline(true));

    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) setUsername(user.email?.split('@')[0] || "User");
    };
    getUser();
  }, [lang]);

  // Update Weather when location changes
  useEffect(() => {
    const data = DIVISION_DATA[selectedLocation];
    setWeatherData({ ...data, location: selectedLocation });
  }, [selectedLocation]);

  const handleAddTransaction = (newTx: Transaction) => {
    const updated = [newTx, ...transactions];
    setTransactions(updated);
    localStorage.setItem("harvest_transactions", JSON.stringify(updated));
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const netProfit = totalIncome - totalExpense;

  const t = TRANSLATIONS[lang];

  // Views that don't use the standard header/layout
  if (currentView === AppView.SCANNER) {
    return <Scanner lang={lang} onBack={() => setCurrentView(AppView.DASHBOARD)} />;
  }

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return (
          <DashboardHome 
            lang={lang}
            transactions={transactions}
            weatherData={weatherData}
            onAddTransaction={handleAddTransaction}
            onLocationChange={setSelectedLocation}
            availableLocations={LOCATIONS}
          />
        );
      case AppView.ADVISOR:
        return <AdvisorChat />;
      case AppView.MAP:
        return (
          <div className="h-[calc(100vh-140px)] relative">
             <div className="absolute top-4 left-4 right-4 z-[400] flex justify-between items-start pointer-events-none">
                <div className="bg-white/90 backdrop-blur pointer-events-auto px-4 py-2 rounded-xl shadow-lg border border-gray-100">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                        <Map size={18} className="text-harvest-600"/> {t.risk_map_title}
                    </h2>
                    <p className="text-xs text-gray-500">{t.risk_map_desc}</p>
                </div>
                <div className="bg-harvest-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg pointer-events-auto">
                    {t[selectedLocation] || selectedLocation}
                </div>
             </div>
             <MapComponent location={{ ...weatherData, name: selectedLocation }} lang={lang} />
          </div>
        );
      case AppView.COMMUNITY:
        return <Community lang={lang} onBack={() => setCurrentView(AppView.DASHBOARD)} />;
      case AppView.PROFILE:
        return <Profile username={username} netProfit={netProfit} lang={lang} onBack={() => setCurrentView(AppView.DASHBOARD)} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <main className="max-w-md mx-auto min-h-screen bg-white shadow-2xl overflow-hidden relative">
        {/* Header */}
        <header className="bg-white p-4 sticky top-0 z-20 shadow-sm flex justify-between items-center border-b border-gray-100">
          <div className="flex items-center gap-3 cursor-pointer active:opacity-70 transition" onClick={() => setShowMenu(!showMenu)}>
            <div className="bg-harvest-700 p-2.5 rounded-xl shadow-lg shadow-harvest-900/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-6 h-6 bg-yellow-400 opacity-20 rounded-full blur-md"></div>
              <Sprout size={24} className="text-white relative z-10" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-harvest-800 leading-tight">{t.app_title}</h1>
              <p className="text-[10px] text-gray-400 font-medium tracking-wide">{t.sub_title}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
                onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')} 
                className="bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-full text-gray-600 hover:bg-gray-100 transition text-xs font-bold"
            >
                {lang === 'bn' ? 'EN' : 'বাংলা'}
            </button>
            <div className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] font-bold ${isOffline ? 'bg-gray-100 text-gray-500' : 'bg-green-50 text-green-600'}`}>
               <Cloud size={12} />{isOffline ? "Off" : "On"}
            </div>
          </div>
        </header>

        {/* Floating Menu */}
        {showMenu && (
            <>
                <div className="fixed inset-0 z-30 bg-black/5" onClick={() => setShowMenu(false)}></div>
                <div className="absolute top-20 left-4 z-40 bg-white shadow-xl rounded-2xl border border-gray-100 p-2 w-56 animate-slide-in origin-top-left">
                    <button onClick={() => {setShowMenu(false); setCurrentView(AppView.SCANNER)}} className="flex gap-3 w-full p-3 hover:bg-harvest-50 rounded-xl font-bold text-gray-700 text-sm items-center transition-colors">
                        <ScanLine size={18} className="text-harvest-600"/> {t.scanner_title}
                    </button>
                    <button onClick={() => {setShowMenu(false); setCurrentView(AppView.ADVISOR)}} className="flex gap-3 w-full p-3 hover:bg-blue-50 rounded-xl font-bold text-gray-700 text-sm items-center transition-colors">
                        <MessageCircle size={18} className="text-blue-500"/> {t.chat_title}
                    </button>
                    <button onClick={() => {setShowMenu(false); setCurrentView(AppView.MAP)}} className="flex gap-3 w-full p-3 hover:bg-orange-50 rounded-xl font-bold text-gray-700 text-sm items-center transition-colors">
                        <Map size={18} className="text-orange-500"/> {t.risk_map_title}
                    </button>
                </div>
            </>
        )}

        {/* Main Content Area */}
        <div className="h-full overflow-y-auto p-4 pb-32 bg-gray-50/50">
          {renderContent()}
        </div>

        {/* Global Chat Button (visible unless in chat/scanner) */}
        {currentView !== AppView.ADVISOR && currentView !== AppView.SCANNER && (
            <button 
                onClick={() => setCurrentView(AppView.ADVISOR)}
                className="fixed bottom-24 right-6 w-14 h-14 bg-harvest-700 text-white rounded-full shadow-2xl flex items-center justify-center z-40 hover:scale-105 active:scale-95 transition-all border-4 border-white"
            >
                <MessageCircle size={24} />
            </button>
        )}

        <Navigation 
            currentView={currentView} 
            onViewChange={setCurrentView} 
            showScanner={currentView !== AppView.SCANNER}
        />
      </main>
    </div>
  );
};

export default App;