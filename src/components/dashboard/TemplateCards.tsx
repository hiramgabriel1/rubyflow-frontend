"use client";

import React from "react";
import { PhoneCall, Headphones, CalendarCheck, MessageSquare, Image } from "lucide-react";

interface TemplateCardsProps {
  translations: {
    templates: {
      title: string;
      inboundSales: string;
      customerSupport: string;
      appointmentSetter: string;
      whatsappBot: string;
      igAutoReply: string;
    };
  };
}

const templatesConfig = [
  { key: "inboundSales", icon: PhoneCall },
  { key: "customerSupport", icon: Headphones },
  { key: "appointmentSetter", icon: CalendarCheck },
  { key: "whatsappBot", icon: MessageSquare },
  { key: "igAutoReply", icon: Image },
];

export function TemplateCards({ translations }: TemplateCardsProps) {
  const t = translations.templates;

  return (
    <div className="w-full mt-12">
      <div className="text-sm font-medium mb-4 text-light-foreground">
        {t.title}
      </div>
      <div className="flex gap-6">
        {templatesConfig.map((template) => (
          <div key={template.key} className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-black/5 shadow-sm cursor-pointer">
              <template.icon className="w-6 h-6 text-light-foreground" />
            </div>
            <span className="text-[10px] text-light-muted-foreground font-medium">
              {t[template.key as keyof typeof t]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}