"use client";

import React, { useState } from 'react';
import { InvitationForm, EventData } from "@/components/invitation/InvitationForm";
import { InvitationCard } from "@/components/invitation/InvitationCard";
import { Toaster } from "@/components/ui/toaster";
import { motion } from "framer-motion";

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
              <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
              <path d="M8 12a2 2 0 1 0 4 0a2 2 0 0 0-4 0" />
              <path d="M12 12a2 2 0 1 0 4 0a2 2 0 0 0-4 0" />
              <path d="M10 10c0-1.1.9-2 2-2s2 .9 2 2" />
              <path d="M10 14c0 1.1.9 2 2 2s2-.9 2-2" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-headline text-primary">Baraat Invitation</h1>
          </div>
        </header>

        <InvitationForm data={eventData} onChange={handleDataChange} />

        <footer className="mt-12 pt-8 border-t border-muted text-center text-xs text-muted-foreground pb-8">
          <p>- Elegant Memories</p>
          <p className="mt-2">A celebration of love and togetherness.</p>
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
