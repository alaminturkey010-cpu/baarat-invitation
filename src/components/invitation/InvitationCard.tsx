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
    <div className="flex flex-col items-center justify-center w-full h-full max-w-[400px] mx-auto perspective-1000 p-4">
      {/* Phone-like container with 9:16 aspect ratio */}
      <div className="relative w-full aspect-[9/16] shadow-2xl rounded-[3rem] bg-black p-1">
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

      <div className="mt-6 flex gap-4">
        <Button
          onClick={toggleFlip}
          className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 shadow-lg transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
        >
          {isFlipped ? (
            <>
              <Info className="w-5 h-5" />
              View Details
            </>
          ) : (
            <>
              <MapIcon className="w-5 h-5" />
              View Location
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
