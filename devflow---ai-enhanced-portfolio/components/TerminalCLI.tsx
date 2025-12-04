import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X, Minus, Maximize2, ChevronRight } from './Icons';

export const TerminalCLI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([
    "Welcome to DevPortfolio OS v2.5.0",
    "Type 'help' for available commands.",
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
    setIsMinimized(false);
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.trim().toLowerCase();
    const newHistory = [...history, `visitor@portfolio:~$ ${input}`];

    switch (cmd) {
      case 'help':
        newHistory.push("Available commands: help, about, skills, contact, clear, sudo hire-me");
        break;
      case 'about':
        newHistory.push("I am a creative technologist obsessed with clean code and AI.");
        break;
      case 'skills':
        newHistory.push("JS, TypeScript, React, Node.js, Gemini API, Tailwind.");
        break;
      case 'contact':
        newHistory.push("Email: hello@example.com | GitHub: @creativecoder");
        break;
      case 'sudo hire-me':
        newHistory.push("ACCESS GRANTED. Initializing contract protocols... Let's talk!");
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      default:
        newHistory.push(`Command not found: ${cmd}`);
    }

    setHistory(newHistory);
    setInput('');
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, isOpen]);

  if (!isOpen) {
    return (
      <button 
        onClick={toggleOpen}
        className="fixed bottom-6 right-6 p-4 bg-black text-green-400 rounded-full shadow-lg border border-green-500/50 hover:shadow-green-500/20 transition-all hover:scale-110 z-50 group"
      >
        <Terminal size={24} />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-gray-700">
          Open Terminal
        </span>
      </button>
    );
  }

  if (isMinimized) {
    return (
      <div 
        className="fixed bottom-6 right-6 w-64 bg-black border border-studio-border rounded-t-lg overflow-hidden shadow-2xl z-50"
      >
        <div className="bg-gray-900 px-4 py-2 flex items-center justify-between border-b border-gray-800 cursor-pointer" onClick={() => setIsMinimized(false)}>
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-green-500" />
            <span className="text-xs text-gray-300 font-mono">Terminal (Minimized)</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setIsMinimized(false)}><Maximize2 size={12} className="text-gray-400" /></button>
            <button onClick={() => setIsOpen(false)}><X size={12} className="text-gray-400" /></button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-full max-w-lg h-96 bg-black/95 backdrop-blur-md border border-gray-700 rounded-lg overflow-hidden shadow-2xl z-50 flex flex-col font-mono text-sm">
      <div className="bg-gray-900 px-4 py-2 flex items-center justify-between border-b border-gray-800">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-green-500" />
          <span className="text-xs text-gray-300">visitor@portfolio:~</span>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setIsMinimized(true)} className="hover:text-white text-gray-500"><Minus size={14} /></button>
          <button onClick={() => setIsOpen(false)} className="hover:text-red-500 text-gray-500"><X size={14} /></button>
        </div>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto space-y-2 text-gray-300" onClick={() => document.getElementById('term-input')?.focus()}>
        {history.map((line, i) => (
          <div key={i} className={line.startsWith('visitor') ? 'text-gray-400 mt-4' : 'text-green-400 pl-4 border-l border-green-900'}>
            {line}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleCommand} className="p-2 bg-gray-900 border-t border-gray-800 flex items-center gap-2">
        <ChevronRight size={16} className="text-green-500 animate-pulse" />
        <input 
          id="term-input"
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
          className="flex-1 bg-transparent text-gray-100 focus:outline-none placeholder-gray-700"
          placeholder="Type 'help'..."
          autoComplete="off"
        />
      </form>
    </div>
  );
};