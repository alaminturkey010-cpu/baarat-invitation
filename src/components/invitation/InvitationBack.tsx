"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { EventData } from "./InvitationForm";
import { LocationMap } from "./LocationMap";
import { MapPin, Navigation } from "lucide-react";

interface InvitationBackProps {
  data: EventData;
}

export const InvitationBack: React.FC<InvitationBackProps> = ({ data }) => {
  return (
    <div className="w-full h-full bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col border border-primary/10">
      <div className="p-8 pb-4 text-center">
        <h2 className="font-headline text-3xl text-primary mb-3">Map & Directions</h2>
        <div className="bg-primary/5 p-4 rounded-2xl border border-primary/5">
          <p className="text-muted-foreground text-xs flex items-center justify-center gap-2 leading-tight">
            <MapPin className="w-4 h-4 text-primary shrink-0" />
            {data.location || "Location to be confirmed"}
          </p>
        </div>
      </div>

      <div className="flex-1 relative m-4 rounded-[2rem] overflow-hidden shadow-inner border border-muted bg-muted/20">
        <LocationMap address={data.location} />
      </div>

      <div className="p-8 bg-primary/5 flex items-center justify-center">
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex items-center gap-3 text-primary font-bold text-sm tracking-wide"
        >
          <Navigation className="w-5 h-5" />
          <span>Interactive Location Guide</span>
        </motion.div>
      </div>
    </div>
  );
};
