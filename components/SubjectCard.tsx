import React from 'react';
import { Atom, FlaskConical } from 'lucide-react';
import { Subject } from '../types';

interface SubjectCardProps {
  subject: Subject;
  onClick: (subject: Subject) => void;
}

const IconMap: Record<string, React.ElementType> = {
  'atom': Atom,
  'flask': FlaskConical,
};

const GradientMap: Record<string, string> = {
  'indigo': 'from-indigo-500 to-purple-600',
  'emerald': 'from-emerald-500 to-teal-600',
};

export const SubjectCard: React.FC<SubjectCardProps> = ({ subject, onClick }) => {
  const Icon = IconMap[subject.icon] || Atom;
  const gradientColors = GradientMap[subject.color] || 'from-slate-500 to-slate-700';

  return (
    <button
      onClick={() => onClick(subject)}
      className={`group relative flex flex-col items-center justify-center p-6 h-64 rounded-3xl overflow-hidden transition-transform duration-300 hover:scale-[1.02] active:scale-95 w-full text-center shadow-lg bg-gradient-to-br ${gradientColors}`}
    >
      {/* Content */}
      <div className="relative z-10 w-full flex flex-col items-center">
        <div className="flex items-center justify-center w-20 h-20 rounded-2xl mb-4 bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-inner">
          <Icon size={40} strokeWidth={2} />
        </div>
        
        <h3 className="text-3xl font-bold text-white mb-1 tracking-tight">
          {subject.code}
        </h3>
        <p className="text-lg font-medium text-white/90">
          {subject.name}
        </p>
      </div>
      
      {/* Simple decorative circle instead of heavy effects */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
    </button>
  );
};