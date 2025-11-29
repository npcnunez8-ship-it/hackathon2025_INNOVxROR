import React, { useState } from 'react';
import { Search, User, Loader2, UserPlus, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { TRANSLATIONS, formatCurrency } from '../utils/translations';
import { Language, FarmerProfile } from '../types';

interface CommunityProps {
  lang: Language;
  onBack: () => void;
}

const DEMO_FARMERS = [
  { username: "rahim", name: "Rahim Uddin", contact: "01711-234567", profit: 120000 },
  { username: "karim", name: "Karim Mia", contact: "01811-987654", profit: 65000 },
  { username: "fatema", name: "Fatema Begum", contact: "01911-112233", profit: 15000 },
];

export const Community: React.FC<CommunityProps> = ({ lang, onBack }) => {
  const t = TRANSLATIONS[lang];
  const [searchQuery, setSearchQuery] = useState("");
  const [foundFriend, setFoundFriend] = useState<FarmerProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError("");
    setFoundFriend(null);

    // Simulate API delay
    setTimeout(() => {
      const friend = DEMO_FARMERS.find(f => f.username.toLowerCase() === searchQuery.toLowerCase());
      if (friend) {
        // Mock badge logic for friend
        let badge = t.badge_struggle;
        let color = "text-gray-500";
        if (friend.profit > 100000) { badge = t.badge_diamond; color = "text-cyan-500"; }
        else if (friend.profit > 50000) { badge = t.badge_gold; color = "text-yellow-500"; }
        else if (friend.profit > 10000) { badge = t.badge_silver; color = "text-gray-500"; }
        else if (friend.profit > 0) { badge = t.badge_bronze; color = "text-orange-600"; }

        setFoundFriend({ ...friend, badgeName: badge, badgeColor: color });
      } else {
        setError(t.not_found);
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-50 animate-fade-in pb-20 p-4">
       <button onClick={onBack} className="flex items-center gap-2 text-gray-600 mb-6 font-bold text-lg p-2 hover:bg-gray-100 rounded-lg w-full">
         <ArrowLeft /> {t.dashboard}
       </button>
       
       <h2 className="text-2xl font-bold text-harvest-800 mb-4 flex items-center gap-2">
         <UserPlus className="text-harvest-600"/> {t.community}
       </h2>
       
       <div className="flex gap-2 mb-6">
          <div className="relative flex-1">
            <input 
              type="text" 
              placeholder={t.search_placeholder} 
              className="w-full p-3 pl-10 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-harvest-500" 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-3.5 text-gray-400" size={20}/>
          </div>
          <button 
            onClick={handleSearch} 
            disabled={loading} 
            className="bg-harvest-700 text-white px-5 rounded-xl font-bold disabled:opacity-50 transition active:scale-95"
          >
            {loading ? <Loader2 className="animate-spin"/> : t.search_btn}
          </button>
        </div>

        {error && <p className="text-red-500 text-center mb-4 bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}

        {foundFriend && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-harvest-100 rounded-full flex items-center justify-center text-harvest-700 border-4 border-white shadow-sm">
                <User size={30} />
              </div>
              <div>
                <h3 className="text-xl font-bold capitalize text-gray-800">{foundFriend.name}</h3>
                <p className="text-sm text-gray-500 font-medium">@{foundFriend.username}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                <p className="text-xs text-gray-500 font-bold mb-1">{t.contact}</p>
                <p className="font-bold text-gray-800 text-sm">{foundFriend.contact}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                <p className="text-xs text-gray-500 font-bold mb-1">{t.friend_badge}</p>
                <p className={`font-bold text-sm ${foundFriend.badgeColor}`}>{foundFriend.badgeName}</p>
              </div>
            </div>
            
            <div className="p-5 bg-gradient-to-br from-harvest-50 to-white rounded-2xl border border-harvest-100 text-center mb-4">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{t.friend_profit}</p>
              <h2 className="text-3xl font-bold text-harvest-700">৳ {formatCurrency(foundFriend.profit, lang)}</h2>
            </div>
            
            <button className="w-full bg-gray-900 text-white py-3.5 rounded-xl flex items-center justify-center gap-2 font-bold hover:bg-gray-800 transition shadow-lg shadow-gray-200">
              <UserPlus size={18}/> Follow Farmer
            </button>
          </motion.div>
        )}
        
        {/* Placeholder for leaderboard list */}
        {!foundFriend && !loading && !error && (
            <div className="mt-8">
                <h3 className="font-bold text-gray-700 mb-3">Top Farmers</h3>
                <div className="space-y-3 opacity-60">
                    {DEMO_FARMERS.map((farmer, idx) => (
                        <div key={idx} className="bg-white p-3 rounded-xl flex items-center gap-3 border border-gray-100">
                            <div className="font-bold text-gray-400 w-6 text-center">{idx + 1}</div>
                            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"><User size={16}/></div>
                            <div>
                                <p className="font-bold text-sm">{farmer.name}</p>
                                <p className="text-xs text-gray-400">@{farmer.username}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}
    </div>
  );
};