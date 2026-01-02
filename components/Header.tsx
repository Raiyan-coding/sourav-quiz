import React, { useState } from 'react';
import { ChevronLeft, MoreVertical, User, Youtube, Trophy } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle: string;
  showBack?: boolean;
  onBack?: () => void;
  showMenu?: boolean;
  onOpenLeaderboard?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle, showBack, onBack, showMenu, onOpenLeaderboard }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="mb-8 relative z-50">
      {/* Back Button */}
      {showBack && (
        <button 
          onClick={onBack}
          className="absolute left-0 top-1 p-2 -ml-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
          aria-label="Go back"
        >
          <ChevronLeft size={32} />
        </button>
      )}

      {/* 3-Dot Menu Button (Right Side) */}
      {showMenu && (
        <div className="absolute right-0 top-1 -mr-2">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
            aria-label="Menu"
          >
            <MoreVertical size={28} />
          </button>

          {/* Dropdown Menu - Removed backdrop-blur for performance */}
          {isMenuOpen && (
            <>
              {/* Invisible Backdrop to close menu on click outside */}
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setIsMenuOpen(false)}
              ></div>
              
              <div className="absolute right-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden">
                <div className="py-1">
                  <button 
                    onClick={() => {
                      if(onOpenLeaderboard) onOpenLeaderboard();
                      setIsMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 text-slate-200 hover:bg-slate-700 flex items-center gap-3 transition-colors text-sm font-medium group"
                  >
                    <Trophy size={18} className="text-yellow-500" />
                    <span>Leaderboard</span>
                  </button>

                  <button 
                    onClick={() => {
                      alert("Profile feature coming soon!");
                      setIsMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 text-slate-200 hover:bg-slate-700 flex items-center gap-3 transition-colors text-sm font-medium border-t border-slate-700"
                  >
                    <User size={18} />
                    <span>Profile</span>
                  </button>
                  
                  <a 
                    href="https://youtube.com/@team.ahoron" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full text-left px-4 py-3 text-slate-200 hover:bg-slate-700 flex items-center gap-3 transition-colors text-sm font-medium border-t border-slate-700"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Youtube size={18} className="text-red-500" />
                    <span>@team.ahoron</span>
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      <div className="text-center pointer-events-none">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-2">
          {title}
        </h1>
        <div className="h-1 w-24 bg-slate-700 mx-auto rounded-full mb-3"></div>
        <p className="text-xl text-slate-400 font-medium">
          {subtitle}
        </p>
      </div>
    </header>
  );
};