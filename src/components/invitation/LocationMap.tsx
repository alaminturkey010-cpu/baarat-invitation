
"use client";

import React from 'react';
import { Loader2 } from "lucide-react";

interface LocationMapProps {
  address: string;
}

export const LocationMap: React.FC<LocationMapProps> = ({ address }) => {
  // We use the Google Maps Embed API as a robust way to handle location search and markers without a complex setup
  // In a real production app, you'd use @vis.gl/react-google-maps with a valid API key
  const searchQuery = encodeURIComponent(address || "New York City");
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY_HERE&q=${searchQuery}`;

  // If no API Key, we use a search link as a fallback interactive experience
  const fallbackUrl = `https://maps.google.com/maps?q=${searchQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="w-full h-full relative flex items-center justify-center bg-muted/10 group">
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin opacity-20" />
      </div>
      
      <iframe
        title="Event Location"
        className="w-full h-full relative z-10 border-none transition-opacity duration-500"
        src={fallbackUrl}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-primary/20 transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
        <p className="text-xs font-medium text-primary text-center">
          Click map for directions and details
        </p>
      </div>
    </div>
  );
};
