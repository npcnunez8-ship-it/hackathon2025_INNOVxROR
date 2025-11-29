import React from 'react';
import { ArrowLeft, Star, Trophy, Medal, Award, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { TRANSLATIONS, formatCurrency } from '../utils/translations';
import { Language } from '../types';

interface ProfileProps {
  username: string;
  netProfit: number;
  lang: Language;
  onBack: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ username, netProfit, lang, onBack }) => {
  const t = TRANSLATIONS[lang];

  const getBadgeData = (profit: number) => {
    let current = { name: t.badge_struggle, color: "text-gray-400", bg: "bg-gray-100", icon: <User size={40}/>, next: 10000 };
    if (profit >= 100000) current = { name: t.badge_diamond, color: "text-cyan-500", bg: "bg-cyan-50", icon: <Star size={40} fill="currentColor"/>, next: 1000000 };
    else if (profit >= 50000) current = { name: t.badge_gold, color: "text-yellow-500", bg: "bg-yellow-100", icon: <Trophy size={40} fill="currentColor"/>, next: 100000 };
    else if (profit >= 10000) current = { name: t.badge_silver, color: "text-slate-500", bg: "bg-slate-100", icon: <Medal size={40} />, next: 50000 };
    else if (profit > 0) current = { name: t.badge_bronze, color: "text-orange-600", bg: "bg-orange-100", icon: <Award size={40} />, next: 10000 };
    
    const progressPercent = Math.min(100, Math.max(5, (profit / current.next) * 100));
    return { ...current, progressPercent };
  };

  const badge = getBadgeData(netProfit);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 p-4 animate-fade-in">
       <button onClick={onBack} className="flex items-center gap-2 text-gray-600 mb-6 font-bold text-lg p-2 hover:bg-gray-100 rounded-lg w-full">
         <ArrowLeft /> {t.dashboard}
       </button>
       
       <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden text-center mb-6">
         {/* Background accent */}
         <div className={`absolute top-0 left-0 w-full h-3 ${badge.bg}`}></div>
         
         <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center mb-4 ${badge.bg} border-4 border-white shadow-2xl relative z-10 ${badge.color}`}>
           {badge.icon}
         </div>
         
         <h2 className="text-2xl font-bold text-gray-800 capitalize mb-2">{username}</h2>
         <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold ${badge.bg} ${badge.color}`}>
           {badge.name}
         </div>

         <div className="mt-8 text-left bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <div className="flex justify-between text-xs font-bold mb-2">
               <span className="text-gray-500">{t.current_profit}: ৳{formatCurrency(netProfit, lang)}</span>
               <span className="text-harvest-600">{t.target}: ৳{formatCurrency(badge.next, lang)}</span>
            </div>
            <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden shadow-inner">
               <motion.div 
                 initial={{ width: 0 }} 
                 animate={{ width: `${badge.progressPercent}%` }} 
                 className="h-full bg-gradient-to-r from-harvest-400 to-harvest-700" 
               />
            </div>
            <p className="text-[10px] text-center mt-2 text-gray-400 font-medium uppercase tracking-wider">
               {t.earn_more} ৳{formatCurrency(badge.next - netProfit, lang)} {t.earn_more_suffix}
            </p>
         </div>
       </div>
    </div>
  );
};