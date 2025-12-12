import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import WelcomeScreen from './components/WelcomeScreen';
import LandingPage from './components/LandingPage';
import AboutPage from './components/AboutPage';
import { Agent } from './types';

type ViewState = 'landing' | 'about' | 'app';

const App: React.FC = () => {
  const [currentAgent, setCurrentAgent] = useState<Agent | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [view, setView] = useState<ViewState>('landing');

  if (view === 'landing') {
    return <LandingPage 
        onGetStarted={() => setView('app')} 
        onAboutClick={() => setView('about')}
    />;
  }

  if (view === 'about') {
      return <AboutPage onBack={() => setView('landing')} />;
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar 
        currentAgent={currentAgent} 
        onSelectAgent={setCurrentAgent}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      
      <main className="flex-1 h-full relative flex flex-col">
        {currentAgent ? (
          <ChatArea 
            key={currentAgent.id}
            agent={currentAgent} 
            onMenuClick={() => setIsSidebarOpen(true)}
          />
        ) : (
          <>
            {/* Mobile Header for Agent Selection */}
             <div className="md:hidden p-4 flex items-center border-b border-slate-200 bg-white">
                <button 
                  onClick={() => setIsSidebarOpen(true)}
                  className="p-2 -ml-2 text-slate-500"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <span className="font-bold text-lg ml-2">HealthMind AI</span>
             </div>
            <WelcomeScreen 
                onSelectAgent={setCurrentAgent} 
                onBack={() => setView('landing')}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default App;