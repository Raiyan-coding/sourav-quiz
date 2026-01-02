import React from 'react';
import { Trophy } from 'lucide-react';
import { LEADERBOARD_DATA } from '../data/mockDatabase';

interface LeaderboardProps {
  onClose: () => void;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ onClose }) => {
  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Replaced glass-panel with lite-panel */}
      <div className="lite-panel rounded-2xl overflow-hidden shadow-xl border-slate-700">
        {/* Header Section */}
        <div className="bg-slate-800 p-6 text-center border-b border-slate-700">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-700 mb-3">
            <Trophy className="w-8 h-8 text-yellow-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">Top Performers</h2>
          <p className="text-slate-400 text-sm">This Week's Champions</p>
        </div>
        
        {/* List Section */}
        <div className="p-4 sm:p-6 max-h-[60vh] overflow-y-auto custom-scrollbar">
          <div className="flex flex-col gap-3">
            {LEADERBOARD_DATA.map((entry) => (
              <div 
                key={entry.id} 
                className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-slate-700/50"
              >
                <div className="flex items-center gap-4">
                  {/* Rank Badge */}
                  <div className={`w-10 h-10 flex items-center justify-center rounded-full font-bold text-lg
                    ${entry.rank === 1 ? 'bg-yellow-500/20 text-yellow-500' : 
                      entry.rank === 2 ? 'bg-slate-600/20 text-slate-300' : 
                      entry.rank === 3 ? 'bg-amber-700/20 text-amber-600' : 
                      'bg-slate-800 text-slate-500'}`}>
                    {entry.rank}
                  </div>
                  
                  {/* User Info */}
                  <div>
                    <h3 className="text-white font-medium">
                      {entry.name}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      <span className={`inline-block w-2 h-2 rounded-full ${entry.subject === 'Physics' ? 'bg-indigo-500' : 'bg-emerald-500'}`}></span>
                      {entry.subject} • {entry.chapter}
                    </p>
                  </div>
                </div>

                {/* Score */}
                <div className="text-right">
                  <span className="block text-xl font-bold text-slate-200">{entry.score}</span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Points</span>
                </div>
              </div>
            ))}
          </div>
          
          <button 
            onClick={onClose}
            className="w-full mt-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};