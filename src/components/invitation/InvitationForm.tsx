
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Sparkles, Calendar, Clock, MapPin, User, Mail, Wand2, Loader2 } from "lucide-react";
import { suggestInvitationText } from "@/ai/flows/ai-invitation-text-suggester";
import { useToast } from "@/hooks/use-toast";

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
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenAI = async () => {
    if (!data.eventName || !data.description) {
      toast({
        title: "Missing Info",
        description: "Please provide an event name and brief description first.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await suggestInvitationText({
        eventName: data.eventName,
        date: data.date || "Date to be announced",
        time: data.time || "Time to be announced",
        location: data.location || "Location to be confirmed",
        description: data.description,
        tone: data.tone || "casual",
        keyInfo: data.keyInfo,
      });
      onChange({ description: result.suggestedText });
      toast({
        title: "Magic Applied!",
        description: "Your invitation text has been refined by AI.",
      });
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Could not suggest text at this moment.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary">Invitation Details</CardTitle>
          <CardDescription>Enter the magic details of your event</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="eventName" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" /> Event Name
            </Label>
            <Input
              id="eventName"
              placeholder="Summer Soirée"
              value={data.eventName}
              onChange={(e) => onChange({ eventName: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" /> Date
              </Label>
              <Input
                id="date"
                type="date"
                value={data.date}
                onChange={(e) => onChange({ date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time" className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" /> Time
              </Label>
              <Input
                id="time"
                type="time"
                value={data.time}
                onChange={(e) => onChange({ time: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location" className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" /> Location
            </Label>
            <Input
              id="location"
              placeholder="Grand Plaza or Virtual Link"
              value={data.location}
              onChange={(e) => onChange({ location: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="description" className="flex items-center gap-2">
                Description & Text
              </Label>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-8 text-secondary hover:text-secondary hover:bg-secondary/10"
                onClick={handleGenAI}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <Loader2 className="w-3 h-3 animate-spin mr-1" />
                ) : (
                  <Wand2 className="w-3 h-3 mr-1" />
                )}
                AI Refine
              </Button>
            </div>
            <Textarea
              id="description"
              placeholder="Tell your guests what's happening..."
              className="min-h-[120px]"
              value={data.description}
              onChange={(e) => onChange({ description: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-xl text-primary">Host Contact</CardTitle>
          <CardDescription>Where should guests reach out?</CardDescription>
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
