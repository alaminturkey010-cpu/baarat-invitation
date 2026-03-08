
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
    <div className="w-full h-full bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-primary/10">
      <div className="p-8 pb-4 text-center">
        <h2 className="font-headline text-3xl text-primary mb-2">How to Get There</h2>
        <p className="text-muted-foreground text-sm flex items-center justify-center gap-2">
          <MapPin className="w-4 h-4 text-secondary" />
          {data.location || "Location to be confirmed"}
        </p>
      </div>

      <div className="flex-1 relative m-4 rounded-2xl overflow-hidden shadow-inner border border-muted bg-muted/20">
        <LocationMap address={data.location} />
      </div>

      <div className="p-6 bg-primary/5 flex items-center justify-center">
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex items-center gap-3 text-primary font-medium text-sm"
        >
          <Navigation className="w-5 h-5" />
          <span>Interactive Map Guide</span>
        </motion.div>
      </div>
    </div>
  );
};
