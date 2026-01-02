import React from 'react';
import { ExternalLink, PlayCircle } from 'lucide-react';
import { Chapter } from '../types';

interface ChapterCardProps {
  chapter: Chapter;
}

export const ChapterCard: React.FC<ChapterCardProps> = ({ chapter }) => {
  return (
    <a
      href={chapter.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group lite-card relative flex items-center justify-between p-5 rounded-xl transition-transform duration-200 active:scale-95"
    >
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-lg bg-indigo-100 text-indigo-600">
          <PlayCircle size={24} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800">
            {chapter.title}
          </h3>
          <p className="text-sm text-slate-500 font-medium">Start Quiz</p>
        </div>
      </div>
      <div className="text-slate-400 group-hover:text-indigo-600 transition-colors p-2">
        <ExternalLink size={20} />
      </div>
    </a>
  );
};