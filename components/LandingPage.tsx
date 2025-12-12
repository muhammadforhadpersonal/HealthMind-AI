import React from 'react';
import { ArrowRight, Leaf, Activity, Heart, Wind, Sun, Droplets, User } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onAboutClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onAboutClick }) => {
  return (
    <div className="h-screen w-full bg-gradient-to-br from-slate-50 via-teal-50/50 to-emerald-50/50 relative overflow-hidden flex flex-col">
        {/* CSS for custom animations */}
        <style>{`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
          }
          @keyframes float-delayed {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
            100% { transform: translateY(0px); }
          }
          .animate-float { animation: float 6s ease-in-out infinite; }
          .animate-float-delayed { animation: float-delayed 7s ease-in-out infinite; }
        `}</style>

        {/* Background Decorative Blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-200/40 rounded-full mix-blend-multiply filter blur-[80px] animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-teal-200/40 rounded-full mix-blend-multiply filter blur-[80px] animate-pulse"></div>
            <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-cyan-200/40 rounded-full mix-blend-multiply filter blur-[60px]"></div>
        </div>

        {/* Navbar / Top Actions */}
        <div className="relative z-20 w-full p-6 flex justify-end">
            <button 
                onClick={onAboutClick}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 hover:bg-white/60 backdrop-blur-md border border-white/50 text-slate-700 font-medium transition-all hover:scale-105"
            >
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <User className="w-3 h-3" />
                </div>
                <span>About the Creator</span>
            </button>
        </div>

        <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-6 max-w-5xl mx-auto -mt-16">
            
            {/* 3D Icon Composition */}
            <div className="mb-12 relative animate-float">
                <div className="absolute inset-0 bg-teal-400 blur-[60px] opacity-20 rounded-full"></div>
                
                {/* Main Glass Card */}
                <div className="relative bg-white/70 backdrop-blur-xl p-8 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white/60 transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                    <Leaf className="w-20 h-20 text-emerald-600 drop-shadow-lg" />
                    <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-2xl -z-10 rotate-12 opacity-60"></div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -right-12 top-0 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50 animate-float-delayed">
                    <Heart className="w-8 h-8 text-rose-400 fill-rose-50" />
                </div>
                <div className="absolute -left-10 bottom-4 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50 animate-float-delayed" style={{ animationDelay: '1s' }}>
                    <Activity className="w-8 h-8 text-blue-500" />
                </div>
                 <div className="absolute left-10 -top-12 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg border border-white/50 animate-float" style={{ animationDelay: '2s' }}>
                    <Sun className="w-6 h-6 text-amber-500 fill-amber-50" />
                </div>
            </div>

            <div className="space-y-6 max-w-3xl">
                <h1 className="text-5xl md:text-7xl font-black text-slate-800 tracking-tight drop-shadow-sm">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600">
                        HealthMind AI
                    </span>
                </h1>
                
                <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-light">
                    Your personal ecosystem for well-being. <br/>
                    Experience the synergy of <span className="font-semibold text-emerald-700">nature's calm</span> and <span className="font-semibold text-teal-700">AI intelligence</span>.
                </p>

                <div className="pt-8 flex flex-col items-center gap-4">
                     <button 
                        onClick={onGetStarted}
                        className="group relative px-10 py-5 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full text-white font-bold text-xl shadow-[0_10px_30px_-5px_rgba(16,185,129,0.4)] hover:shadow-[0_20px_40px_-5px_rgba(16,185,129,0.5)] transition-all transform hover:-translate-y-1 overflow-hidden active:scale-95"
                     >
                        <span className="relative z-10 flex items-center gap-3">
                            Get Started Free <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-teal-600 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                     </button>
                     
                     <p className="text-sm text-slate-400 font-medium">
                        No sign-up required • 7 Specialist Agents
                     </p>
                </div>
            </div>

            {/* Feature Pills */}
            <div className="mt-16 mb-12 flex flex-wrap justify-center gap-4">
                {[
                    { icon: <Wind className="w-4 h-4"/>, text: "Mental Wellness" },
                    { icon: <Droplets className="w-4 h-4"/>, text: "Holistic Nutrition" },
                    { icon: <Activity className="w-4 h-4"/>, text: "Active Living" }
                ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 px-5 py-2.5 bg-white/40 backdrop-blur-sm border border-white/60 rounded-full text-slate-600 text-sm font-semibold shadow-sm hover:bg-white/60 transition-colors cursor-default">
                        {feature.icon}
                        {feature.text}
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default LandingPage;