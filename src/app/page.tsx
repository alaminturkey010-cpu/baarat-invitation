"use client";

import React, { useState } from 'react';
import { InvitationForm, EventData } from "@/components/invitation/InvitationForm";
import { InvitationCard } from "@/components/invitation/InvitationCard";
import { Toaster } from "@/components/ui/toaster";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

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
    <main className="min-h-screen bg-background flex flex-col overflow-x-hidden selection:bg-primary/10">
      {/* Page 1: Live Motion Preview (Full Height) */}
      <section className="h-screen sticky top-0 flex items-center justify-center p-6 md:p-12 bg-background pattern-dots overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 p-12 opacity-5 select-none pointer-events-none hidden lg:block">
          <div className="text-[12rem] font-headline text-primary -rotate-12 transform">Invitation</div>
        </div>
        
        <div className="absolute top-1/4 -left-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-12 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

        <div className="w-full h-full max-w-4xl relative z-10 flex flex-col items-center justify-center">
          <motion.div
            key="invitation-preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex items-center justify-center w-full"
          >
            <InvitationCard data={eventData} />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
            className="absolute bottom-8 flex flex-col items-center gap-2 text-primary/60 cursor-default"
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll for Details</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </div>
      </section>

      {/* Page 2: Creation Form & Details (Appears on Scroll) */}
      <section className="relative min-h-screen w-full bg-white shadow-[0_-20px_50px_rgba(0,0,0,0.1)] z-20 border-t border-primary/5 flex justify-center py-16 md:py-24">
        <div className="w-full max-w-2xl px-6 flex flex-col">
          <header className="mb-12 flex items-center justify-center gap-4 text-center">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
                <path d="M8 12a2 2 0 1 0 4 0a2 2 0 0 0-4 0" />
                <path d="M12 12a2 2 0 1 0 4 0a2 2 0 0 0-4 0" />
                <path d="M10 10c0-1.1.9-2 2-2s2 .9 2 2" />
                <path d="M10 14c0 1.1.9 2 2 2s2-.9 2-2" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-headline text-primary">Baraat Invitation</h1>
              <p className="text-sm text-muted-foreground mt-1 tracking-wide">Event Details & Contacts</p>
            </div>
          </header>

          <div className="flex-1">
            <InvitationForm data={eventData} onChange={handleDataChange} />
          </div>

          <footer className="mt-20 pt-10 border-t border-muted text-center text-xs text-muted-foreground pb-8">
            <p className="font-medium tracking-widest uppercase opacity-80">- Elegant Memories</p>
            <p className="mt-3 leading-relaxed max-w-xs mx-auto">
              A celebration of love and togetherness. We look forward to seeing you.
            </p>
          </footer>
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
          background-image: radial-gradient(hsl(var(--primary) / 0.1) 0.5px, transparent 0.5px);
          background-size: 24px 24px;
        }
      `}</style>
    </main>
  );
}
