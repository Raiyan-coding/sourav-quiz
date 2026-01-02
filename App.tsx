import React, { useState } from 'react';
import { Header } from './components/Header';
import { ChapterCard } from './components/ChapterCard';
import { SubjectCard } from './components/SubjectCard';
import { Leaderboard } from './components/Leaderboard';
import { PHYSICS_CHAPTERS, CHEMISTRY_CHAPTERS, SUBJECTS } from './constants';
import { Subject, Chapter } from './types';

const App: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  const handleSubjectClick = (subject: Subject) => {
    setSelectedSubject(subject);
  };

  const handleBack = () => {
    if (showLeaderboard) {
      setShowLeaderboard(false);
    } else {
      setSelectedSubject(null);
    }
  };

  const renderContent = () => {
    if (showLeaderboard) {
      return <Leaderboard onClose={() => setShowLeaderboard(false)} />;
    }

    if (!selectedSubject) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {SUBJECTS.map((subject) => (
            <SubjectCard 
              key={subject.id} 
              subject={subject} 
              onClick={handleSubjectClick}
            />
          ))}
        </div>
      );
    }

    let chapters: Chapter[] = [];
    if (selectedSubject.id === 'ph') {
      chapters = PHYSICS_CHAPTERS;
    } else if (selectedSubject.id === 'ch') {
      chapters = CHEMISTRY_CHAPTERS;
    }

    if (chapters.length === 0) {
      return (
        <div className="text-center py-20 lite-panel rounded-3xl">
          <p className="text-slate-400 text-xl font-medium">No quizzes available yet for {selectedSubject.name}.</p>
          <button 
            onClick={handleBack}
            className="mt-6 px-6 py-2.5 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-colors shadow-lg active:scale-95"
          >
            Go back to subjects
          </button>
        </div>
      );
    }

    return (
      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:gap-4 pb-10">
        {chapters.map((chapter) => (
          <ChapterCard 
            key={chapter.id} 
            chapter={chapter} 
          />
        ))}
      </div>
    );
  };

  const getHeaderProps = () => {
    if (showLeaderboard) {
      return {
        title: "Leaderboard",
        subtitle: "Hall of Fame",
        showBack: true,
        showMenu: false
      };
    }
    return {
      title: selectedSubject ? selectedSubject.name : "PC Master",
      subtitle: selectedSubject ? "Select a chapter to begin" : "Choose Your Path",
      showBack: !!selectedSubject,
      showMenu: !selectedSubject
    };
  };

  const headerProps = getHeaderProps();

  return (
    // Optimized Main Container: Removed heavy animated blobs and complex gradients
    <div className="min-h-screen bg-slate-900 flex flex-col items-center relative">
      
      {/* Simple, static gradient background - minimal GPU usage */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/20 to-slate-900 pointer-events-none"></div>

      <div className="w-full max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8 relative z-10 flex-grow flex flex-col">
        <Header 
          {...headerProps}
          onBack={handleBack}
          onOpenLeaderboard={() => setShowLeaderboard(true)}
        />
        
        <main className="flex-grow">
          {renderContent()}
        </main>
      </div>

      <footer className="w-full py-6 text-center text-slate-500 text-xs sm:text-sm relative z-10">
        <p>© {new Date().getFullYear()} PC Master. Lite Version.</p>
      </footer>
    </div>
  );
};

export default App;