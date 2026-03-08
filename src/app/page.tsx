
"use client";

import React, { useState } from 'react';
import { InvitationForm, EventData } from "@/components/invitation/InvitationForm";
import { InvitationCard } from "@/components/invitation/InvitationCard";
import { LocationMap } from "@/components/invitation/LocationMap";
import { Toaster } from "@/components/ui/toaster";
import { motion } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";

export default function Home() {
  const [eventData, setEventData] = useState<EventData>({
    eventName: 'Areeba & Noorullah',
    date: '22 March 2026',
    time: '6:00 PM',
    location: '62 B Block Khayaban e Amin',
    description: 'We request the honor of your presence at the wedding ceremony of our beloved daughter.',
    contactName: '',
    contactEmail: '',
    tone: 'elegant',
    keyInfo: []
  });

  const handleDataChange = (newData: Partial<EventData>) => {
    setEventData(prev => ({ ...prev, ...newData }));
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex justify-center selection:bg-primary/10">
      {/* Mobile Ratio Frame */}
      <main className="w-full max-w-[430px] min-h-screen bg-background relative shadow-[0_0_100px_rgba(0,0,0,0.1)] flex flex-col overflow-x-hidden border-x border-primary/5">
        
        {/* Page 1: Live Motion Preview (Full Height Sticky) */}
        <section className="h-screen sticky top-0 flex flex-col items-center justify-center p-4 bg-background pattern-dots overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute top-1/4 -left-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 -right-16 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

          <div className="w-full h-full relative z-10 flex flex-col items-center justify-center">
            <motion.div
              key="invitation-preview"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-[360px]"
            >
              <InvitationCard data={eventData} />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
              className="absolute bottom-8 flex flex-col items-center gap-2 text-primary/40 cursor-default"
            >
              <span className="text-[9px] font-bold tracking-[0.2em] uppercase">Scroll for Details</span>
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </div>
        </section>

        {/* Page 2: Creation Form & Details (Appears on Scroll) */}
        <section className="relative min-h-screen w-full bg-white shadow-[0_-30px_60px_rgba(0,0,0,0.05)] z-20 border-t border-primary/5 flex flex-col py-16 px-6">
          <motion.header 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-12 flex items-center justify-center gap-4 text-center"
          >
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-headline text-primary font-bold">Venue Location</h1>
              <p className="text-[10px] text-muted-foreground mt-1 tracking-widest uppercase font-medium">Map & Directions</p>
            </div>
          </motion.header>

          <div className="flex-1 space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full aspect-video rounded-3xl overflow-hidden shadow-lg border border-primary/10"
            >
              <LocationMap address={eventData.location} />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 bg-primary/5 rounded-3xl border border-primary/10"
            >
              <h3 className="font-headline text-lg text-primary mb-2">Address</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {eventData.location}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <InvitationForm data={eventData} onChange={handleDataChange} />
            </motion.div>
          </div>

          <motion.footer 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-20 pt-10 border-t border-muted text-center text-[10px] text-muted-foreground pb-8"
          >
            <p className="font-bold tracking-[0.3em] uppercase opacity-70">- Elegant Memories</p>
            <p className="mt-3 leading-relaxed max-w-[240px] mx-auto opacity-60">
              A celebration of love and togetherness. We look forward to seeing you.
            </p>
          </motion.footer>
        </section>

        <Toaster />

        <style jsx global>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: hsl(var(--primary) / 0.1);
            border-radius: 10px;
          }
          .pattern-dots {
            background-image: radial-gradient(hsl(var(--primary) / 0.05) 0.5px, transparent 0.5px);
            background-size: 16px 16px;
          }
        `}</style>
      </main>
    </div>
  );
}
