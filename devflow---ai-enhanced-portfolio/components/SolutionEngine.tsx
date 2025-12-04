import React, { useState } from 'react';
import { generateTechSolution, TechSolution } from '../services/geminiService';
import { Sparkles, Terminal, Cpu, Layers } from './Icons';

export const SolutionEngine: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [solution, setSolution] = useState<TechSolution | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setLoading(true);
    setSolution(null);
    try {
      const result = await generateTechSolution(input);
      setSolution(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 bg-studio-card border border-studio-border rounded-xl overflow-hidden shadow-2xl shadow-purple-900/10">
      <div className="bg-[#2D2E30] px-4 py-2 border-b border-studio-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-studio-accent" />
          <span className="text-sm font-mono text-studio-muted">AI_Architect_Console.exe</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-xl font-semibold flex items-center justify-center md:justify-start gap-2">
            <Sparkles className="text-purple-400" />
            <span>Problem Solver Engine</span>
          </h3>
          <p className="text-studio-muted text-sm max-w-2xl">
            Challenge my architectural skills. Enter a vague idea or a specific technical problem, and I'll generate a comprehensive creative solution using the Gemini API.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., 'I need a portfolio for a photographer that loads instantly' or 'A system to track office plants'"
            className="w-full bg-[#131314] border border-studio-border rounded-lg px-4 py-4 pr-32 text-studio-secondary placeholder-gray-600 focus:outline-none focus:border-studio-accent focus:ring-1 focus:ring-studio-accent transition-all font-mono"
          />
          <button 
            type="submit" 
            disabled={loading || !input}
            className={`absolute right-2 top-2 bottom-2 px-4 rounded-md font-medium text-sm transition-all flex items-center gap-2
              ${loading || !input 
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/20'}`}
          >
            {loading ? 'Thinking...' : 'Solve'}
            {!loading && <Cpu size={14} />}
          </button>
        </form>

        {loading && (
          <div className="animate-pulse space-y-4 py-4">
            <div className="h-4 bg-gray-800 rounded w-1/3"></div>
            <div className="h-24 bg-gray-800/50 rounded w-full"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-20 bg-gray-800/50 rounded"></div>
              <div className="h-20 bg-gray-800/50 rounded"></div>
            </div>
          </div>
        )}

        {solution && (
          <div className="animate-fade-in-up bg-black/20 rounded-lg p-6 border border-studio-border/50">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
              <h4 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                {solution.title}
              </h4>
              <span className="px-3 py-1 bg-blue-900/30 text-blue-300 text-xs font-mono rounded-full border border-blue-800">
                Est: {solution.estimatedEffort}
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-studio-accent">
                  <Layers size={18} />
                  <h5 className="font-medium">Architecture</h5>
                </div>
                <ul className="space-y-2">
                  {solution.architecture.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-studio-secondary">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-studio-border shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-purple-400">
                  <Terminal size={18} />
                  <h5 className="font-medium">Tech Stack</h5>
                </div>
                <div className="flex flex-wrap gap-2">
                  {solution.techStack.map((tech, i) => (
                    <span key={i} className="px-2 py-1 bg-[#2D2E30] text-xs text-gray-300 rounded border border-gray-700">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-studio-border">
              <h5 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Creative Twist</h5>
              <p className="text-studio-secondary italic">"{solution.creativeTwist}"</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};