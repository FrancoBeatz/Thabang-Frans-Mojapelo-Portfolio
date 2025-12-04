import React, { useState } from 'react';
import { ExternalLink, AlertTriangle, Server, Activity, CheckCircle2 } from './Icons';
import { generateScalingStrategy, ScalingStrategy } from '../services/geminiService';

interface Project {
  title: string;
  desc: string;
  tags: string[];
  image: string;
}

export const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const [scalingMode, setScalingMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [strategy, setStrategy] = useState<ScalingStrategy | null>(null);

  const handleStressTest = async () => {
    setScalingMode(true);
    setLoading(true);
    const result = await generateScalingStrategy(project.title, project.desc);
    setStrategy(result);
    setLoading(false);
  };

  return (
    <div className="group bg-studio-card border border-studio-border rounded-xl overflow-hidden hover:border-studio-accent transition-colors duration-300 flex flex-col relative">
      <div className="h-48 overflow-hidden relative">
        <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button className="bg-white text-black px-4 py-2 rounded-full font-medium text-sm flex items-center gap-2 hover:bg-gray-200">
            Demo <ExternalLink size={14} />
          </button>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-4 flex-1">{project.desc}</p>
        
        {!scalingMode ? (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="text-xs px-2 py-1 rounded bg-[#2D2E30] text-gray-300 border border-gray-700">
                  {tag}
                </span>
              ))}
            </div>
            <button 
              onClick={handleStressTest}
              className="w-full py-2 bg-red-900/20 text-red-400 border border-red-900/50 rounded hover:bg-red-900/40 text-xs font-mono flex items-center justify-center gap-2 transition-colors"
            >
              <AlertTriangle size={14} />
              SIMULATE 1M USERS
            </button>
          </div>
        ) : (
          <div className="bg-[#131314] rounded-lg p-3 border border-studio-border text-xs animate-fade-in font-mono">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-gray-800">
              <span className="text-red-400 flex items-center gap-1.5 font-bold">
                <Activity size={12} className={loading ? "animate-pulse" : ""} />
                TRAFFIC SPIKE
              </span>
              <button onClick={() => setScalingMode(false)} className="text-gray-500 hover:text-white">Close</button>
            </div>
            
            {loading ? (
              <div className="space-y-2 py-2 text-center text-gray-500">
                <p>Analyzing architecture...</p>
                <div className="h-1 w-full bg-gray-800 overflow-hidden rounded-full">
                  <div className="h-full bg-red-500 w-1/2 animate-shimmer"></div>
                </div>
              </div>
            ) : strategy ? (
              <div className="space-y-2">
                <p className="text-gray-400"><span className="text-red-400">Bottleneck:</span> {strategy.bottleneck}</p>
                <p className="text-gray-300"><span className="text-green-400">Fix:</span> {strategy.strategy}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {strategy.technologies.map((t, i) => (
                    <span key={i} className="px-1.5 py-0.5 bg-blue-900/30 text-blue-300 rounded border border-blue-800/50">{t}</span>
                  ))}
                </div>
                <div className="mt-2 pt-2 border-t border-gray-800 text-center text-green-500 font-bold flex items-center justify-center gap-1">
                   <CheckCircle2 size={12} /> {strategy.verdict}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};