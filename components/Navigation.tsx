import React from 'react';
import { Home, Map, Sprout, ScanLine, Users, User } from 'lucide-react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  showScanner?: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onViewChange, showScanner = true }) => {
  const navItems = [
    { view: AppView.DASHBOARD, icon: Home, label: 'Home' },
    { view: AppView.MAP, icon: Map, label: 'Map' },
    { view: AppView.SCANNER, icon: ScanLine, label: 'Scan', primary: true },
    { view: AppView.COMMUNITY, icon: Users, label: 'Comm' },
    { view: AppView.PROFILE, icon: User, label: 'Me' },
  ];

  if (!showScanner) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 pb-safe safe-area-bottom">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto relative">
        {navItems.map((item) => {
          const isActive = currentView === item.view;
          
          if (item.primary) {
            return (
               <button
                key={item.view}
                onClick={() => onViewChange(item.view)}
                className="relative -top-5"
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg border-4 border-gray-50 transition-transform active:scale-95 ${isActive ? 'bg-harvest-700' : 'bg-harvest-600'}`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
              </button>
            );
          }

          return (
            <button
              key={item.view}
              onClick={() => onViewChange(item.view)}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
                isActive ? 'text-harvest-700' : 'text-gray-400 hover:text-harvest-600'
              }`}
            >
              <item.icon
                className={`w-5 h-5 mb-1 ${isActive ? 'stroke-2' : 'stroke-1.5'}`}
              />
              <span className={`text-[10px] font-medium ${isActive ? 'font-bold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};