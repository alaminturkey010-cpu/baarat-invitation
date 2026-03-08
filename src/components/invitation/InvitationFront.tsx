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
    <div className="w-full h-full bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col border border-primary/10">
      <div className="relative h-[30%] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
      </div>

      <div className="flex-1 p-6 md:p-8 flex flex-col items-center text-center -mt-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full mb-6"
        >
          <span className="text-primary font-medium tracking-[0.2em] uppercase text-xs mb-3 block">
            You are invited to the Baraat of
          </span>
          <h1 className="font-headline text-3xl md:text-4xl text-primary mb-4 leading-tight px-2">
            {data.eventName || "Areeba & Noorullah"}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col items-center gap-4 mb-8 text-muted-foreground w-full"
        >
          <div className="flex items-center gap-3 bg-primary/5 px-6 py-3 rounded-full border border-primary/10">
            <Calendar className="w-5 h-5 text-primary" />
            <span className="font-medium text-sm">{data.date || "22 March 2026"}</span>
          </div>
          <div className="flex items-center gap-3 bg-primary/5 px-6 py-3 rounded-full border border-primary/10">
            <Clock className="w-5 h-5 text-primary" />
            <span className="font-medium text-sm">{data.time || "6:00 PM"}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="prose prose-sm max-w-none text-muted-foreground mb-8 italic px-4 leading-relaxed"
        >
          {data.description || "We request the honor of your presence at the wedding ceremony of our beloved daughter."}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-auto w-full pt-8 border-t border-muted/30 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground block mb-3 font-bold">Venue</span>
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-foreground bg-secondary/10 px-4 py-2 rounded-xl">
            <MapPin className="w-4 h-4 text-primary shrink-0" />
            <span>{data.location || "62 B Block Khayaban e Amin"}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
