"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail } from "lucide-react";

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
  return (
    <div className="space-y-6">
      <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-xl text-primary uppercase tracking-tight">Contacts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="contactName" className="flex items-center gap-2">
              <User className="w-4 h-4 text-primary" /> Name
            </Label>
            <Input
              id="contactName"
              placeholder="The Host"
              value={data.contactName}
              onChange={(e) => onChange({ contactName: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contactEmail" className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" /> Email
            </Label>
            <Input
              id="contactEmail"
              type="email"
              placeholder="rsvp@example.com"
              value={data.contactEmail}
              onChange={(e) => onChange({ contactEmail: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
