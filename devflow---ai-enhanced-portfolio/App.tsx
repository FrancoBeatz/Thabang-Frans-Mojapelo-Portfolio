import React, { useState, useEffect } from 'react';
import { 
  Code2, 
  Zap, 
  Database, 
  Globe, 
  Github, 
  Linkedin, 
  Mail, 
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Quote,
  AlertTriangle,
  Server,
  Activity,
  Play,
  MapPin,
  Monitor
} from './components/Icons';
import { SolutionEngine } from './components/SolutionEngine';
import { TerminalCLI } from './components/TerminalCLI';
import { ProjectCard } from './components/ProjectCard';
import { HolographicID } from './components/HolographicID';
import { ProjectDemo } from './components/ProjectDemo';
import { generateFutureQuote } from './services/geminiService';

// Types
type Tab = 'projects' | 'skills' | 'solver';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('projects');
  const [futureQuote, setFutureQuote] = useState<string>('');
  const [demoProject, setDemoProject] = useState<{type: 'finance' | 'iot' | 'security', title: string} | null>(null);

  // Personal Details
  const personalInfo = {
    name: "Thabang Frans Mojapelo",
    role: "Software Developer",
    phone: "0723481158",
    email: "mojapelot2@gmail.com",
    address: "325 Thalassa Street, Tembisa, Johannesburg, SA",
    // Placeholder image used as per instruction to allow user to replace. 
    // If the user has a specific URL, they can swap it here.
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fit=crop&w=400&h=400" 
  };

  const skills = [
    { name: "HTML5 & CSS3", level: 98, icon: <Globe size={20} />, color: "text-orange-400" },
    { name: "JavaScript (ES6+)", level: 95, icon: <Code2 size={20} />, color: "text-yellow-400" },
    { name: "Bootstrap 5", level: 90, icon: <Database size={20} />, color: "text-purple-400" },
    { name: "jQuery & DOM", level: 92, icon: <Zap size={20} />, color: "text-blue-400" },
    { name: "React Integration", level: 88, icon: <Sparkles size={20} />, color: "text-cyan-400" },
  ];

  const projects = [
    {
      title: "FinTech Quantum Ledger",
      desc: "A high-frequency trading dashboard using Bootstrap grid for layout and jQuery for real-time DOM updates without full page reloads.",
      tags: ["Bootstrap", "jQuery", "WebSockets"],
      image: "https://images.unsplash.com/photo-1611974765270-ca1258634369?auto=format&fit=crop&w=600&q=80",
      demoType: 'finance' as const
    },
    {
      title: "Agri-Drone IoT Grid",
      desc: "Smart farming interface tracking 50+ sensors. Uses HTML5 Canvas for mapping and vanilla JS for lightweight data parsing.",
      tags: ["HTML5 Canvas", "JavaScript", "IoT"],
      image: "https://images.unsplash.com/photo-1508614589041-895b8c9d7ef5?auto=format&fit=crop&w=600&q=80",
      demoType: 'iot' as const
    },
    {
      title: "Neuro-Secure Vault",
      desc: "Enterprise-grade authentication system. Frontend built with secure CSS methodologies to prevent click-jacking.",
      tags: ["Security", "CSS3", "Encryption"],
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=600&q=80",
      demoType: 'security' as const
    }
  ];

  useEffect(() => {
    generateFutureQuote(skills.map(s => s.name)).then(setFutureQuote);
  }, []);

  return (
    <div className="min-h-screen bg-studio-bg text-studio-secondary font-sans selection:bg-studio-accent selection:text-black overflow-x-hidden">
      
      {/* Matrix-like background effect */}
      <div className="fixed inset-0 z-0 opacity-5 pointer-events-none" 
        style={{ backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent)', backgroundSize: '50px 50px' }}>
      </div>

      <nav className="sticky top-0 z-40 bg-studio-bg/80 backdrop-blur-md border-b border-studio-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono font-bold text-xl text-white">
            <span className="text-studio-accent">{`<`}</span>
            Dev_Mojapelo
            <span className="text-studio-accent">{`/>`}</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button 
              onClick={() => setActiveTab('projects')}
              className={`transition-colors ${activeTab === 'projects' ? 'text-studio-accent' : 'text-gray-400 hover:text-white'}`}
            >
              Work
            </button>
            <button 
              onClick={() => setActiveTab('skills')}
              className={`transition-colors ${activeTab === 'skills' ? 'text-studio-accent' : 'text-gray-400 hover:text-white'}`}
            >
              Expertise
            </button>
            <button 
              onClick={() => setActiveTab('solver')}
              className={`flex items-center gap-1.5 transition-colors ${activeTab === 'solver' ? 'text-purple-400' : 'text-gray-400 hover:text-purple-300'}`}
            >
              <Sparkles size={14} />
              AI Solver
            </button>
          </div>

          <a href={`mailto:${personalInfo.email}`} className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors flex items-center gap-2">
            <Mail size={14} /> Hire Me
          </a>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        
        {/* Hero Section */}
        <section className="mb-24 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E1F20] border border-studio-border text-xs text-studio-accent">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Based in Tembisa, Johannesburg
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              <span className="block text-gray-400 text-3xl mb-2 lg:text-4xl font-light">Hello, I'm</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-shimmer bg-[length:200%_auto]">
                Thabang Frans Mojapelo
              </span>
            </h1>
            
            <p className="text-xl text-studio-muted leading-relaxed max-w-lg mx-auto lg:mx-0">
              <span className="text-white font-semibold">Software Developer</span> specializing in building robust, undeniable applications. I transform complex problems into elegant code using industry-standard technologies.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button onClick={() => setActiveTab('projects')} className="px-8 py-3 bg-studio-accent text-black font-bold rounded-lg hover:bg-studio-accentHover transition-colors flex items-center gap-2">
                View My Work
                <Monitor size={18} />
              </button>
              <button onClick={() => setActiveTab('solver')} className="px-8 py-3 bg-[#1E1F20] border border-studio-border text-white font-medium rounded-lg hover:bg-[#2D2E30] transition-colors flex items-center gap-2 group">
                <Sparkles size={18} className="text-purple-400 group-hover:rotate-12 transition-transform" />
                Challenge Me
              </button>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 flex justify-center perspective-1000">
             <HolographicID 
               image={personalInfo.image}
               name={personalInfo.name}
               role={personalInfo.role}
               email={personalInfo.email}
               phone={personalInfo.phone}
               location="Johannesburg, SA"
             />
          </div>
        </section>

        {/* Dynamic Content Tabs */}
        <div className="border-b border-studio-border mb-8 md:hidden">
           <div className="flex gap-6 overflow-x-auto pb-2">
            <button 
                onClick={() => setActiveTab('projects')}
                className={`whitespace-nowrap pb-2 border-b-2 transition-colors ${activeTab === 'projects' ? 'border-studio-accent text-white' : 'border-transparent text-gray-500'}`}
              >
                Selected Work
              </button>
              <button 
                onClick={() => setActiveTab('skills')}
                className={`whitespace-nowrap pb-2 border-b-2 transition-colors ${activeTab === 'skills' ? 'border-studio-accent text-white' : 'border-transparent text-gray-500'}`}
              >
                Technical Skills
              </button>
              <button 
                onClick={() => setActiveTab('solver')}
                className={`whitespace-nowrap pb-2 border-b-2 transition-colors ${activeTab === 'solver' ? 'border-purple-500 text-purple-400' : 'border-transparent text-gray-500'}`}
              >
                AI Solver
              </button>
           </div>
        </div>

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="animate-fade-in">
             <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
               <div>
                 <h2 className="text-3xl font-bold text-white">Unique Applications</h2>
                 <p className="text-sm text-studio-muted mt-1">
                   Launch simulations to see them in action.
                 </p>
               </div>
             </div>
             
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, idx) => (
                  <div key={idx} className="relative">
                    <ProjectCard project={project} />
                    <button 
                      onClick={() => setDemoProject({type: project.demoType, title: project.title})}
                      className="absolute top-4 right-4 bg-green-500 text-black px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg shadow-green-500/20 hover:scale-105 transition-transform z-10"
                    >
                      <Play size={10} fill="currentColor" /> Launch v1.0
                    </button>
                  </div>
                ))}
             </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <div className="animate-fade-in max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Technical Arsenal</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                 {skills.map((skill, idx) => (
                   <div key={idx} className="bg-studio-card border border-studio-border p-4 rounded-xl flex items-center gap-4 hover:bg-[#252627] transition-colors group">
                     <div className={`p-3 rounded-lg bg-[#131314] ${skill.color} group-hover:scale-110 transition-transform`}>
                       {skill.icon}
                     </div>
                     <div className="flex-1">
                       <div className="flex justify-between mb-2">
                         <h4 className="font-medium text-white">{skill.name}</h4>
                         <span className="text-xs text-gray-500">{skill.level}%</span>
                       </div>
                       <div className="h-1.5 w-full bg-[#131314] rounded-full overflow-hidden">
                         <div 
                            className={`h-full rounded-full bg-current ${skill.color} relative overflow-hidden`} 
                            style={{ width: `${skill.level}%` }}
                         >
                            <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                         </div>
                       </div>
                     </div>
                   </div>
                 ))}
              </div>

              <div className="bg-[#1E1F20] border border-studio-border rounded-xl p-8 relative overflow-hidden flex flex-col justify-center">
                <div className="absolute top-0 right-0 p-32 bg-blue-500/10 blur-[80px] rounded-full"></div>
                <h3 className="text-xl font-bold text-white mb-4 relative z-10 flex items-center gap-2">
                  <CheckCircle2 className="text-green-500" />
                  Reliability Guaranteed
                </h3>
                <p className="text-gray-400 mb-6 relative z-10">
                  Located in Tembisa, I offer world-class development standards with local availability. I specialize in optimizing legacy jQuery systems while seamlessly integrating modern AI-driven features.
                </p>
                <div className="grid grid-cols-2 gap-4 relative z-10">
                  <div className="p-3 bg-black/30 rounded border border-white/5 text-center">
                    <div className="text-2xl font-bold text-white">100%</div>
                    <div className="text-xs text-gray-500">Commitment</div>
                  </div>
                  <div className="p-3 bg-black/30 rounded border border-white/5 text-center">
                    <div className="text-2xl font-bold text-white">24/7</div>
                    <div className="text-xs text-gray-500">System Uptime</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* AI Solver Tab */}
        {activeTab === 'solver' && (
          <div className="animate-fade-in">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Ask Thabang's AI Agent</h2>
              <p className="text-studio-muted">Simulate how I solve architectural problems in real-time.</p>
            </div>
            <SolutionEngine />
          </div>
        )}
        
        {/* Future Testimonial Section */}
        <section className="mt-24 pt-12 border-t border-studio-border text-center">
          <div className="inline-block p-3 bg-purple-900/20 rounded-full text-purple-400 mb-4">
            <Quote size={24} />
          </div>
          <h3 className="text-xl font-bold text-white mb-6">Future Industry Recognition</h3>
          <div className="max-w-2xl mx-auto bg-[#1E1F20] p-8 rounded-2xl border border-studio-border relative hover:border-studio-accent transition-colors">
            <div className="absolute -top-3 -left-3 text-6xl text-studio-border opacity-20">"</div>
            {futureQuote ? (
               <p className="text-xl text-gray-300 italic font-light">"{futureQuote}"</p>
            ) : (
               <p className="text-gray-500 animate-pulse">Calculating future trajectory...</p>
            )}
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full"></div>
              <div className="text-left">
                <div className="text-white font-bold text-sm">Tech Visionary</div>
                <div className="text-xs text-gray-500">CTO, Global Tech Corp (2030)</div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <TerminalCLI />

      {/* Demo Modal */}
      {demoProject && (
        <ProjectDemo 
          type={demoProject.type} 
          title={demoProject.title} 
          onClose={() => setDemoProject(null)} 
        />
      )}

      {/* Footer */}
      <footer className="border-t border-studio-border bg-[#1E1F20] mt-auto relative z-10">
        <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
          <div className="text-center md:text-left">
            <h4 className="text-white font-bold text-lg mb-2">Thabang Frans Mojapelo</h4>
            <p className="text-gray-500 text-sm">Software Developer</p>
            <p className="text-gray-600 text-xs mt-1">© {new Date().getFullYear()} All Rights Reserved.</p>
          </div>
          
          <div className="text-center md:text-left space-y-2">
            <h5 className="text-white font-medium mb-3">Contact</h5>
            <a href="tel:0723481158" className="flex items-center justify-center md:justify-start gap-2 text-gray-400 hover:text-white text-sm transition-colors">
              <span className="w-6 h-6 rounded bg-studio-card border border-studio-border flex items-center justify-center text-green-500"><Monitor size={12} /></span>
              072 348 1158
            </a>
            <a href="mailto:mojapelot2@gmail.com" className="flex items-center justify-center md:justify-start gap-2 text-gray-400 hover:text-white text-sm transition-colors">
               <span className="w-6 h-6 rounded bg-studio-card border border-studio-border flex items-center justify-center text-blue-500"><Mail size={12} /></span>
               mojapelot2@gmail.com
            </a>
          </div>

          <div className="text-center md:text-left">
             <h5 className="text-white font-medium mb-3">Location</h5>
             <div className="flex items-start justify-center md:justify-start gap-2 text-gray-400 text-sm">
                <MapPin size={16} className="text-red-500 shrink-0 mt-0.5" />
                <span>325 Thalassa Street<br/>Tembisa, Johannesburg<br/>South Africa</span>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;