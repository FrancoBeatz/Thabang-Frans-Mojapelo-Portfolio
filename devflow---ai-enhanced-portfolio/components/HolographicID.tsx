import React, { useRef, useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2 } from './Icons';

interface HolographicIDProps {
  image: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
}

export const HolographicID: React.FC<HolographicIDProps> = ({ image, name, role, email, phone, location }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
    const rotateY = ((x - centerX) / centerX) * 10;

    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div 
      className="perspective-1000 w-full max-w-sm mx-auto"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        ref={cardRef}
        className="relative bg-[#1E1F20] border border-studio-border rounded-xl overflow-hidden shadow-2xl transition-transform duration-100 ease-out group"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Holographic Sheen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent z-20 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
             style={{ transform: 'translateZ(20px)' }}></div>
        
        {/* Header / Banner */}
        <div className="h-24 bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
           <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        </div>

        {/* Content */}
        <div className="px-6 pb-6 relative z-10">
          <div className="relative -mt-12 mb-4 flex justify-between items-end">
             <div className="relative">
                <img 
                  src={image} 
                  alt={name} 
                  className="w-24 h-24 rounded-xl border-4 border-[#1E1F20] object-cover shadow-lg bg-gray-800" 
                />
                <div className="absolute -bottom-1 -right-1 bg-green-500 text-[#1E1F20] rounded-full p-1 border-2 border-[#1E1F20]" title="Verified Human">
                  <CheckCircle2 size={14} fill="currentColor" className="text-white" />
                </div>
             </div>
             <div className="text-right">
                <div className="text-xs text-studio-accent font-mono mb-1">ID: TFM-2025</div>
                <div className="px-2 py-0.5 bg-studio-accent/10 border border-studio-accent/20 rounded text-[10px] text-studio-accent inline-block">
                  AUTHORIZED
                </div>
             </div>
          </div>
          
          <h2 className="text-xl font-bold text-white leading-tight">{name}</h2>
          <p className="text-studio-accent text-sm font-medium mb-4">{role}</p>
          
          <div className="space-y-3 text-sm border-t border-gray-800 pt-4">
             <div className="flex items-center gap-3 text-gray-400 group-hover:text-gray-200 transition-colors">
               <Phone size={14} className="text-studio-muted" />
               <a href={`tel:${phone}`} className="hover:text-studio-accent">{phone}</a>
             </div>
             <div className="flex items-center gap-3 text-gray-400 group-hover:text-gray-200 transition-colors">
               <Mail size={14} className="text-studio-muted" />
               <a href={`mailto:${email}`} className="hover:text-studio-accent truncate">{email}</a>
             </div>
             <div className="flex items-start gap-3 text-gray-400 group-hover:text-gray-200 transition-colors">
               <MapPin size={14} className="text-studio-muted mt-0.5 shrink-0" />
               <span className="leading-tight">{location}</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};