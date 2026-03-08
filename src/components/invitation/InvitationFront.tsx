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
    <div className="w-full h-full bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-primary/10">
      <div className="relative h-2/5 w-full">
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

      <div className="flex-1 p-8 md:p-12 flex flex-col items-center text-center -mt-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full"
        >
          <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">You are invited to the Baraat of</span>
          <h1 className="font-headline text-2xl md:text-3xl lg:text-4xl text-primary mb-6 leading-tight px-2">
            {data.eventName || "Areeba & Noorullah"}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-8 mb-8 text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            <span className="font-medium">{data.date || "22 March 2026"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            <span className="font-medium">{data.time || "6:00 PM"}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="prose prose-sm max-w-none text-muted-foreground mb-8 line-clamp-4 italic"
        >
          {data.description || "We request the honor of your presence at the wedding ceremony of our beloved daughter."}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-auto w-full pt-6 border-t border-muted/30 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground block mb-2">Location</span>
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-foreground">
            <MapPin className="w-4 h-4 text-primary shrink-0" />
            <span>{data.location || "62 B Block Khayaban e Amin"}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
