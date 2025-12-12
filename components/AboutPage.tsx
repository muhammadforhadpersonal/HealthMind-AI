import React from 'react';
import { ChevronLeft, Github, Linkedin, Mail, Code, Heart, Globe, Sparkles } from 'lucide-react';

interface AboutPageProps {
  onBack: () => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-slate-50 relative overflow-y-auto flex flex-col">
       {/* Background Elements */}
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-200/40 rounded-full mix-blend-multiply filter blur-[80px] animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-teal-200/40 rounded-full mix-blend-multiply filter blur-[80px] animate-pulse"></div>
        </div>

       <div className="relative z-10 container mx-auto px-6 py-12 flex-1 flex flex-col justify-center items-center">
          <button 
              onClick={onBack}
              className="self-start mb-8 md:mb-0 md:absolute md:top-8 md:left-8 flex items-center gap-2 text-slate-500 hover:text-teal-600 transition-colors bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm hover:shadow-md border border-white/50"
          >
              <ChevronLeft className="w-5 h-5" /> Back
          </button>

          <div className="max-w-5xl w-full bg-white/70 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white/60 overflow-hidden flex flex-col md:flex-row transform transition-all hover:scale-[1.01] duration-500">
              {/* Image Section */}
              <div className="md:w-2/5 relative min-h-[400px] md:min-h-[600px] bg-slate-200">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-emerald-700/20 mix-blend-overlay z-10"></div>
                  <img 
                    src="https://protoolsbd.shop/wp-content/uploads/2025/12/1765342905954-scaled.jpg" 
                    alt="Forhad" 
                    className="w-full h-full object-cover"
                  />
                  {/* Floating badge */}
                   <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-white/50 z-20">
                      <span className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-wider">
                        <Sparkles className="w-3 h-3" /> Founder
                      </span>
                   </div>
                  
                  {/* Decorative Text Overlay */}
                  <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent z-20">
                      <h3 className="text-white text-3xl font-bold tracking-tight">Forhad</h3>
                      <p className="text-emerald-200 font-medium mt-1">Full Stack Developer</p>
                  </div>
              </div>

              {/* Content Section */}
              <div className="md:w-3/5 p-8 md:p-16 flex flex-col justify-center bg-gradient-to-br from-white/50 via-white/30 to-transparent">
                  <div className="inline-flex items-center gap-2 text-teal-600 font-bold tracking-wider uppercase text-xs mb-6 bg-teal-50 w-fit px-3 py-1 rounded-full border border-teal-100">
                      <Code className="w-3 h-3" />
                      <span>About Me</span>
                  </div>
                  
                  <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-6 leading-[1.1]">
                      Crafting logic with <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600">heart.</span>
                  </h2>

                  <p className="text-slate-600 leading-relaxed text-lg mb-8 font-light">
                      Hi, I'm <span className="font-semibold text-slate-800">Forhad</span>, the developer behind <span className="font-semibold text-slate-800">HealthMind AI</span>. 
                      <br/><br/>
                      I believe technology should be more than just functional—it should be restorative. By combining the latest in Generative AI with a design philosophy rooted in nature, I've built this platform to be your calm, intelligent companion for a healthier life.
                  </p>

                  <div className="flex flex-wrap gap-3 mb-12">
                      <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-600 text-sm font-semibold">
                          <Heart className="w-4 h-4 text-rose-500" /> UI/UX Design
                      </div>
                      <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-600 text-sm font-semibold">
                          <Globe className="w-4 h-4 text-blue-500" /> Web Development
                      </div>
                      <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-600 text-sm font-semibold">
                          <Sparkles className="w-4 h-4 text-amber-500" /> AI Integration
                      </div>
                  </div>

                  <div>
                     <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Connect with me</h4>
                     <div className="flex gap-4">
                        <button className="group p-3 bg-slate-800 text-white rounded-2xl hover:bg-slate-700 transition-all hover:-translate-y-1 hover:shadow-lg">
                            <Github className="w-5 h-5" />
                        </button>
                        <button className="group p-3 bg-[#0077b5] text-white rounded-2xl hover:bg-[#006399] transition-all hover:-translate-y-1 hover:shadow-lg shadow-[#0077b5]/30">
                            <Linkedin className="w-5 h-5" />
                        </button>
                        <button className="group p-3 bg-teal-600 text-white rounded-2xl hover:bg-teal-500 transition-all hover:-translate-y-1 hover:shadow-lg shadow-teal-600/30">
                            <Mail className="w-5 h-5" />
                        </button>
                     </div>
                  </div>
              </div>
          </div>
       </div>
    </div>
  );
};

export default AboutPage;