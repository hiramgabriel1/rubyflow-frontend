"use client";

import React from "react";
import { PhoneCall, Headphones, CalendarCheck, MessageSquare, Image } from "lucide-react";

const templates = [
  { icon: PhoneCall, label: "Inbound Sales" },
  { icon: Headphones, label: "Customer Support" },
  { icon: CalendarCheck, label: "Appointment Setter" },
  { icon: MessageSquare, label: "WhatsApp Bot" },
  { icon: Image, label: "IG Auto-Reply" },
];

export function TemplateCards() {
  return (
    <div className="w-full mt-12">
      <div className="text-sm font-medium mb-4 text-light-foreground">
        Official Templates
      </div>
      <div className="flex gap-6">
        {templates.map((template) => (
          <div key={template.label} className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-black/5 shadow-sm cursor-pointer">
              <template.icon className="w-6 h-6 text-light-foreground" />
            </div>
            <span className="text-[10px] text-light-muted-foreground font-medium">
              {template.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}