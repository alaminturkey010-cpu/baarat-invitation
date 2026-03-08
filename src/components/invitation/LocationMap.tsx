
"use client";

import React from 'react';
import { Loader2, ExternalLink } from "lucide-react";

interface LocationMapProps {
  address: string;
}

export const LocationMap: React.FC<LocationMapProps> = ({ address }) => {
  // Standard search embed for the address
  const searchQuery = encodeURIComponent(address || "62 B Block Khayaban e Amin");
  const embedUrl = `https://maps.google.com/maps?q=${searchQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  
  // The specific pin URL provided by the user for external navigation
  const externalMapUrl = "https://maps.app.goo.gl/t96etTof5vwdUTsB9";

  return (
    <div className="w-full h-full relative flex flex-col items-center justify-center bg-muted/10 group">
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin opacity-20" />
      </div>
      
      <iframe
        title="Event Location"
        className="w-full h-full relative z-10 border-none transition-opacity duration-500"
        src={embedUrl}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      <div className="absolute bottom-4 left-4 right-4 z-20">
        <a 
          href={externalMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-primary/20 flex items-center justify-center gap-2 hover:bg-white transition-all transform active:scale-95 group-hover:translate-y-0"
        >
          <ExternalLink className="w-4 h-4 text-primary" />
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
            Open Pin Location
          </span>
        </a>
      </div>
    </div>
  );
};
