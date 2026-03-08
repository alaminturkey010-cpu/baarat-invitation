"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Phone } from "lucide-react";

export type EventData = {
  eventName: string;
  date: string;
  time: string;
  location: string;
  description: string;
  contactName: string;
  contactEmail: string;
  tone: string;
  keyInfo: string[];
};

interface InvitationFormProps {
  data: EventData;
  onChange: (newData: Partial<EventData>) => void;
}

export const InvitationForm: React.FC<InvitationFormProps> = ({ data, onChange }) => {
  const contacts = [
    { name: "Mubashir Iqbal", id: 1 },
    { name: "Mashood Amin", id: 2 },
    { name: "Kashif Iqbal", id: 3 },
  ];

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-xl text-primary uppercase tracking-tight">Contacts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {contacts.map((contact) => (
              <div 
                key={contact.id} 
                className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-primary/5 shadow-sm"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {contact.id}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-primary" />
                    {contact.name}
                  </p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                    <Phone className="w-3 h-3" />
                    Contact Person
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-center text-muted-foreground italic px-4">
            These contacts are listed as the primary RSVPs for your event.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
