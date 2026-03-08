"use client";

import React, { useState } from 'react';
import { InvitationForm, EventData } from "@/components/invitation/InvitationForm";
import { InvitationCard } from "@/components/invitation/InvitationCard";
import { Toaster } from "@/components/ui/toaster";
import { motion } from "framer-motion";

export default function Home() {
  const [eventData, setEventData] = useState<EventData>({
    eventName: 'Baraat Ceremony',
    date: '2024-12-25',
    time: '18:00',
    location: 'Classic Marquee, Main Boulevard',
    description: 'We request the honor of your presence at the wedding ceremony of our beloved children.',
    contactName: '',
    contactEmail: '',
    tone: 'elegant',
    keyInfo: []
  });

  const handleDataChange = (newData: Partial<EventData>) => {
    setEventData(prev => ({ ...prev, ...newData }));
  };

  return (
    <main className="min-h-screen bg-background flex flex-col md:flex-row overflow-hidden">
      {/* Left Panel: Creation Form */}
      <section className="w-full md:w-[400px] lg:w-[450px] p-6 bg-white shadow-2xl z-20 overflow-y-auto max-h-screen custom-scrollbar border-r border-primary/5">
        <header className="mb-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6"
            >
              <circle cx="8" cy="14" r="5" />
              <circle cx="16" cy="10" r="5" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-headline text-primary">Baraat Invitation</h1>
          </div>
        </header>

        <InvitationForm data={eventData} onChange={handleDataChange} />

        <footer className="mt-12 pt-8 border-t border-muted text-center text-xs text-muted-foreground pb-8">
          <p>© 2024 Baraat Invitation Studio</p>
          <p className="mt-2">Designed for elegance and motion.</p>
        </footer>
      </section>

      {/* Right Panel: Live Motion Preview */}
      <section className="flex-1 relative flex items-center justify-center p-6 md:p-12 bg-background pattern-dots">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 p-12 opacity-10 select-none pointer-events-none hidden lg:block">
          <div className="text-[12rem] font-headline text-primary -rotate-12 transform">Invitation</div>
        </div>
        
        <div className="absolute top-1/4 -left-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-12 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

        <div className="w-full h-full max-w-4xl relative z-10 flex flex-col">
          <div className="mb-6 flex items-center justify-between px-4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">Live Motion Preview</span>
            </motion.div>
            <div className="flex gap-2">
               <span className="text-xs text-muted-foreground bg-white/50 px-2 py-1 rounded-md border">Card View</span>
               <span className="text-xs text-muted-foreground/40 px-2 py-1 rounded-md border border-dashed">Web View</span>
            </div>
          </div>

          <motion.div
            key="invitation-preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex items-center justify-center"
          >
            <InvitationCard data={eventData} />
          </motion.div>

          <div className="mt-8 text-center text-muted-foreground/60 text-sm italic">
            Tap the button to switch between invitation details and the location map.
          </div>
        </div>
      </section>

      <Toaster />

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: hsl(var(--primary) / 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: hsl(var(--primary) / 0.4);
        }
        .pattern-dots {
          background-image: radial-gradient(hsl(var(--primary)) 0.5px, transparent 0.5px);
          background-size: 24px 24px;
        }
      `}</style>
    </main>
  );
}
