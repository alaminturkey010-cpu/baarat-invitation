
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Phone } from "lucide-react";
import { motion } from "framer-motion";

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
    { name: "Mubashir Iqbal", id: 1, phone: "0310-3810381" },
    { name: "Mashood Amin", id: 2, phone: "0304-5675555" },
    { name: "Kashif Iqbal", id: 3, phone: "0300-4104741" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-xl bg-background/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-xl text-primary uppercase tracking-tight">Contacts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-3"
          >
            {contacts.map((contact) => (
              <motion.div 
                key={contact.id} 
                variants={itemVariants}
                className="flex items-center gap-4 p-4 rounded-2xl bg-background border border-primary/10 shadow-sm hover:shadow-md transition-shadow"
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
                    {contact.phone}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </CardContent>
      </Card>
    </div>
  );
};
