
"use client";

import React from 'react';
import { Loader2, ExternalLink, MapPin } from "lucide-react";

interface LocationMapProps {
  address: string;
}

export const LocationMap: React.FC<LocationMapProps> = ({ address }) => {
  // Standard search embed for the address. Adding "Lahore" helps Google Maps locate the specific residential block more accurately.
  const searchQuery = encodeURIComponent(address || "62 B Block Khayaban e Amin, Lahore");
  const embedUrl = `https://maps.google.com/maps?q=${searchQuery}&t=&z=16&ie=UTF8&iwloc=B&output=embed`;
  
  // The specific pin URL provided by the user for exact navigation
  const externalMapUrl = "https://maps.app.goo.gl/t96etTof5vwdUTsB9";

  return (
    <div className="w-full h-full relative flex flex-col items-center justify-center bg-muted/10 group">
      {/* Loading State Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="w-8 h-8 text-primary animate-spin opacity-40" />
          <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Loading Map</span>
        </div>
      </div>
      
      {/* Map Iframe */}
      <iframe
        title="Event Location"
        className="w-full h-full relative z-10 border-none transition-opacity duration-500 rounded-[inherit]"
        src={embedUrl}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      {/* Floating Action Button for Exact Pin Navigation */}
      <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-center">
        <a 
          href={externalMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary text-white p-4 rounded-2xl shadow-2xl flex items-center justify-center gap-3 hover:scale-105 transition-all transform active:scale-95 group/btn"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <MapPin className="w-4 h-4 text-white" />
          </div>
          <div className="flex flex-col items-start pr-2">
            <span className="text-[10px] font-bold uppercase tracking-widest leading-none mb-1">
              Exact Pin Location
            </span>
            <span className="text-[8px] opacity-80 uppercase tracking-wider font-medium">
              Open in Google Maps
            </span>
          </div>
          <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
        </a>
      </div>

      {/* Aesthetic Overlay for Map Depth */}
      <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/5 rounded-[inherit] z-30" />
    </div>
  );
};
