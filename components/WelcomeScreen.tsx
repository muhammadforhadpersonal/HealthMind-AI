import React from 'react';
import { Agent } from '../types';
import { AGENTS } from '../constants';
import { ArrowRight, Sparkles, ChevronLeft } from 'lucide-react';

interface WelcomeScreenProps {
  onSelectAgent: (agent: Agent) => void;
  onBack: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSelectAgent, onBack }) => {
  return (
    <div className="h-full bg-slate-50/50 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-6 py-12 md:py-20 relative">
            <button 
                onClick={onBack}
                className="absolute top-6 left-6 md:top-10 md:left-0 flex items-center gap-2 text-slate-400 hover:text-teal-600 transition-colors"
            >
                <ChevronLeft className="w-5 h-5" /> Back
            </button>

            <div className="text-center mb-16 mt-8 md:mt-0">
                <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full mb-6 border border-emerald-100">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm font-medium">Select Your Specialist</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                   Expert guidance, <span className="text-emerald-600">naturally tailored.</span>
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {AGENTS.map((agent) => (
                    <button
                        key={agent.id}
                        onClick={() => onSelectAgent(agent)}
                        className="group relative bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-lg border border-white/50 hover:border-emerald-400 hover:shadow-xl transition-all duration-300 text-left flex items-start gap-4 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-slate-50 opacity-50"></div>
                        
                        <div className={`relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl bg-${agent.color}-50 group-hover:bg-${agent.color}-100 transition-colors shadow-inner`}>
                            {agent.avatar}
                        </div>
                        
                        <div className="relative z-10 flex-1">
                            <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                            {agent.name}
                            </h3>
                            <p className="text-sm font-bold text-slate-400 mb-2 uppercase tracking-wider text-[10px]">{agent.role}</p>
                            <p className="text-sm text-slate-600 leading-relaxed">
                            {agent.description}
                            </p>
                        </div>

                        <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                            <div className="bg-emerald-100 p-2 rounded-full text-emerald-600">
                                <ArrowRight className="w-5 h-5" />
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    </div>
  );
};

export default WelcomeScreen;