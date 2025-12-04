import React, { useState, useEffect } from 'react';
import { BarChart3, Wifi, Lock, Activity, Globe, MapPin, X } from './Icons';

interface ProjectDemoProps {
  type: 'finance' | 'iot' | 'security';
  title: string;
  onClose: () => void;
}

export const ProjectDemo: React.FC<ProjectDemoProps> = ({ type, title, onClose }) => {
  const [dataPoints, setDataPoints] = useState<number[]>([20, 40, 30, 50, 40, 60, 50]);
  const [logs, setLogs] = useState<string[]>([]);
  const [activeNode, setActiveNode] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      // Update Chart Data
      setDataPoints(prev => [...prev.slice(1), Math.floor(Math.random() * 80) + 10]);
      
      // Update Logs
      const actions = ["Syncing...", "Optimizing...", "Data received", "Ping: 12ms", "Secure handshake"];
      const newLog = `${new Date().toLocaleTimeString()} - ${actions[Math.floor(Math.random() * actions.length)]}`;
      setLogs(prev => [newLog, ...prev].slice(0, 5));
      
      // Update Nodes
      setActiveNode(Math.floor(Math.random() * 4) + 1);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const renderContent = () => {
    switch (type) {
      case 'finance':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-green-900/20 p-2 rounded border border-green-500/20 text-center">
                <div className="text-xs text-gray-400">Net Profit</div>
                <div className="text-lg font-bold text-green-400">R 450,200</div>
              </div>
              <div className="bg-blue-900/20 p-2 rounded border border-blue-500/20 text-center">
                <div className="text-xs text-gray-400">Transactions</div>
                <div className="text-lg font-bold text-blue-400">1,240</div>
              </div>
              <div className="bg-purple-900/20 p-2 rounded border border-purple-500/20 text-center">
                <div className="text-xs text-gray-400">Active Users</div>
                <div className="text-lg font-bold text-purple-400">892</div>
              </div>
            </div>
            <div className="h-32 bg-black/40 rounded border border-gray-700 flex items-end justify-between px-2 pb-2 gap-1">
              {dataPoints.map((h, i) => (
                <div key={i} style={{ height: `${h}%` }} className="w-full bg-studio-accent/60 rounded-t transition-all duration-500"></div>
              ))}
            </div>
          </div>
        );
      case 'iot':
        return (
          <div className="space-y-4">
            <div className="relative h-40 bg-black/40 rounded border border-gray-700 overflow-hidden">
               <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-20 pointer-events-none">
                 {Array.from({length: 24}).map((_, i) => (
                   <div key={i} className="border border-green-500/30"></div>
                 ))}
               </div>
               {/* Simulated Drone Dots */}
               <div className={`absolute w-3 h-3 bg-red-500 rounded-full transition-all duration-1000 shadow-[0_0_10px_red]`} style={{ top: '20%', left: `${activeNode * 20}%` }}></div>
               <div className={`absolute w-3 h-3 bg-blue-500 rounded-full transition-all duration-1000 shadow-[0_0_10px_blue]`} style={{ top: '60%', left: `${(5-activeNode) * 15}%` }}></div>
            </div>
            <div className="flex gap-2 text-xs font-mono">
               <span className="text-green-400 flex items-center gap-1"><Wifi size={10} /> Online</span>
               <span className="text-gray-400">Latency: 12ms</span>
               <span className="text-gray-400">GPS: Locked</span>
            </div>
          </div>
        );
      case 'security':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-gray-800/50 p-3 rounded border border-gray-700">
               <div className="p-2 bg-green-500/20 rounded-full animate-pulse">
                 <Lock size={20} className="text-green-500" />
               </div>
               <div>
                 <div className="text-sm font-bold text-white">System Secure</div>
                 <div className="text-xs text-gray-400">AES-256 Encryption Active</div>
               </div>
            </div>
            <div className="font-mono text-[10px] text-green-400 space-y-1 h-24 overflow-hidden">
              {logs.map((log, i) => (
                <div key={i} className="border-l-2 border-green-800 pl-2">{log}</div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-[#131314] border border-studio-border rounded-xl shadow-2xl overflow-hidden">
        <div className="p-3 border-b border-studio-border flex justify-between items-center bg-[#1E1F20]">
          <div className="flex items-center gap-2">
            <Activity size={16} className="text-red-500 animate-pulse" />
            <span className="font-mono text-sm font-bold text-white">Live Simulation: {title}</span>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white"><X size={18} /></button>
        </div>
        <div className="p-6">
           {renderContent()}
        </div>
        <div className="p-3 bg-gray-900 border-t border-gray-800 text-center text-xs text-gray-500 font-mono">
          Interactive Mockup Environment v1.0
        </div>
      </div>
    </div>
  );
};