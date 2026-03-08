
"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Map as MapIcon, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InvitationFront } from "./InvitationFront";
import { InvitationBack } from "./InvitationBack";
import { EventData } from "./InvitationForm";

interface InvitationCardProps {
  data: EventData;
}

export const InvitationCard: React.FC<InvitationCardProps> = ({ data }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const toggleFlip = () => setIsFlipped(!isFlipped);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full perspective-1000">
      {/* Mobile aspect ratio card frame */}
      <div className="relative w-full aspect-[9/16] shadow-2xl rounded-[3.5rem] bg-black p-[3px]">
        <motion.div
          className="w-full h-full relative"
          style={{ transformStyle: 'preserve-3d' }}
          initial={false}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Front of the card */}
          <div className="absolute inset-0 backface-hidden">
            <InvitationFront data={data} />
          </div>

          {/* Back of the card */}
          <div className="absolute inset-0 backface-hidden rotate-y-180">
            <InvitationBack data={data} />
          </div>
        </motion.div>
      </div>

      <div className="mt-8">
        <Button
          onClick={toggleFlip}
          className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-6 shadow-xl transition-all transform hover:scale-105 active:scale-95 flex items-center gap-3 font-bold text-xs uppercase tracking-widest"
        >
          {isFlipped ? (
            <>
              <Info className="w-4 h-4" />
              Invitation
            </>
          ) : (
            <>
              <MapIcon className="w-4 h-4" />
              Map View
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
