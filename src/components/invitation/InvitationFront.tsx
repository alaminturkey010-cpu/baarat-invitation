"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { EventData } from "./InvitationForm";
import { Calendar, Clock, MapPin } from "lucide-react";
import Image from 'next/image';
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface InvitationFrontProps {
  data: EventData;
}

export const InvitationFront: React.FC<InvitationFrontProps> = ({ data }) => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'invitation-hero');
  
  return (
    <div className="w-full h-full bg-white rounded-[2.8rem] shadow-2xl overflow-hidden flex flex-col border border-primary/10">
      {/* Visual Header */}
      <div className="relative h-[35%] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
      </div>

      {/* Content Body */}
      <div className="flex-1 p-6 flex flex-col items-center text-center -mt-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full mb-8 flex flex-col items-center"
        >
          <span className="text-primary font-medium tracking-[0.2em] uppercase text-[10px] mb-4 block">
            You are invited to the Baraat of
          </span>
          <h1 className="font-headline text-3xl text-primary mb-6 leading-tight font-bold">
            {data.eventName || "Areeba & Noorullah"}
          </h1>
        </motion.div>

        {/* Schedule Details */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col items-center gap-3 mb-8 text-muted-foreground w-full"
        >
          <div className="flex items-center gap-3 bg-primary/5 px-6 py-3 rounded-full border border-primary/10 w-4/5 justify-center">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="font-medium text-xs">{data.date || "22 March 2026"}</span>
          </div>
          <div className="flex items-center gap-3 bg-primary/5 px-6 py-3 rounded-full border border-primary/10 w-4/5 justify-center">
            <Clock className="w-4 h-4 text-primary" />
            <span className="font-medium text-xs">{data.time || "6:00 PM"}</span>
          </div>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex-1 flex items-center justify-center px-4"
        >
          <p className="text-muted-foreground text-sm italic leading-relaxed">
            {data.description || "We request the honor of your presence at the wedding ceremony of our beloved daughter."}
          </p>
        </motion.div>

        {/* Venue Footer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-auto w-full pt-6 border-t border-muted/30 flex flex-col items-center"
        >
          <span className="text-[9px] uppercase tracking-widest text-muted-foreground block mb-3 font-bold opacity-60">Venue</span>
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-foreground bg-secondary/10 px-4 py-3 rounded-xl w-full">
            <MapPin className="w-4 h-4 text-primary shrink-0" />
            <span className="truncate">{data.location || "62 B Block Khayaban e Amin"}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};