
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import SpeechPractice from './components/SpeechPractice';
import GrammarCheck from './components/GrammarCheck';
import TextTranslation from './components/TextTranslation';
import SpeechTranslation from './components/SpeechTranslation';
import { View } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.Dashboard);

  const navigate = useCallback((view: View) => {
    setActiveView(view);
  }, []);

  const renderContent = () => {
    switch (activeView) {
      case View.SpeechPractice:
        return <SpeechPractice onBack={() => navigate(View.Dashboard)} />;
      case View.GrammarCheck:
        return <GrammarCheck onBack={() => navigate(View.Dashboard)} />;
      case View.TextTranslation:
        return <TextTranslation onBack={() => navigate(View.Dashboard)} />;
      case View.SpeechTranslation:
        return <SpeechTranslation onBack={() => navigate(View.Dashboard)} />;
      case View.Dashboard:
      default:
        return <Dashboard onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <div className="relative isolate min-h-screen">
        <div
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#80ff8c] to-[#00c4ff] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>
        
        <Header />
        
        <main className="container mx-auto px-4 py-8 md:py-12">
          <div className="transition-all duration-300 ease-in-out">
            {renderContent()}
          </div>
        </main>

        <footer className="text-center p-4 text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Language Learning Support System. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
