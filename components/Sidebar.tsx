import React from 'react';
import { AGENTS } from '../constants';
import { Agent } from '../types';
import { Activity, Heart, Brain, Dumbbell, ChevronRight, Leaf, Sun, Moon } from 'lucide-react';

interface SidebarProps {
  currentAgent: Agent | null;
  onSelectAgent: (agent: Agent) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentAgent, onSelectAgent, isOpen, setIsOpen }) => {
  
  const getIcon = (id: string) => {
    switch(id) {
        case 'general-practitioner': return <Heart className="w-5 h-5" />;
        case 'nutritionist': return <Activity className="w-5 h-5" />;
        case 'mental-health': return <Brain className="w-5 h-5" />;
        case 'fitness-coach': return <Dumbbell className="w-5 h-5" />;
        case 'dermatologist': return <Sun className="w-5 h-5" />;
        case 'physical-therapist': return <Activity className="w-5 h-5" />;
        case 'sleep-specialist': return <Moon className="w-5 h-5" />;
        default: return <Heart className="w-5 h-5" />;
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-white/95 backdrop-blur-xl border-r border-slate-200 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-100 flex items-center gap-3 bg-gradient-to-r from-emerald-50/50 to-teal-50/50">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2 rounded-xl text-white shadow-lg shadow-teal-500/20">
                <Leaf className="w-5 h-5" />
            </div>
            <h1 className="text-lg font-bold text-slate-800 tracking-tight">HealthMind AI</h1>
        </div>

        <div className="p-4">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">Health Specialists</h2>
          <div className="space-y-2">
            {AGENTS.map((agent) => (
              <button
                key={agent.id}
                onClick={() => {
                  onSelectAgent(agent);
                  setIsOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden
                  ${currentAgent?.id === agent.id 
                    ? `bg-${agent.color}-50 text-${agent.color}-700 ring-1 ring-${agent.color}-200 shadow-sm` 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                `}
              >
                <span className={`
                    p-2 rounded-lg transition-colors relative z-10
                    ${currentAgent?.id === agent.id ? 'bg-white shadow-sm' : 'bg-slate-100 group-hover:bg-white'}
                `}>
                    {agent.avatar}
                </span>
                <div className="text-left flex-1 relative z-10">
                  <p className="font-medium text-sm">{agent.name}</p>
                  <p className="text-[10px] opacity-70 uppercase tracking-wide font-semibold">{agent.role}</p>
                </div>
                {currentAgent?.id === agent.id && <ChevronRight className="w-4 h-4 opacity-50 relative z-10" />}
              </button>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-slate-50/50 border-t border-slate-100">
           <p className="text-[10px] text-slate-400 text-center">
             v1.1.0 • Powered by Gemini 2.5
           </p>
        </div>
      </div>
    </>
  );
};

export default Sidebar;