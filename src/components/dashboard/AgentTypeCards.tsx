"use client";

import React from "react";
import { Phone, MessageCircle, Users, Calendar, Database, BarChart3 } from "lucide-react";

interface AgentTypeCardsProps {
  translations: {
    agentTypes: {
      voiceAgent: string;
      chatbot: string;
      leadGen: string;
      scheduling: string;
      crm: string;
      analytics: string;
    };
  };
}

const agentTypesConfig = [
  { key: "voiceAgent", icon: Phone, featured: true },
  { key: "chatbot", icon: MessageCircle, featured: false },
  { key: "leadGen", icon: Users, featured: false },
  { key: "scheduling", icon: Calendar, featured: false },
  { key: "crm", icon: Database, featured: false },
  { key: "analytics", icon: BarChart3, featured: false },
];

export function AgentTypeCards({ translations }: AgentTypeCardsProps) {
  return (
    <div className="flex gap-4 mb-12 w-full justify-center">
      {agentTypesConfig.map((agent) => (
        <div
          key={agent.key}
          className={`flex flex-col items-center justify-center w-24 h-24 rounded-2xl border transition-all cursor-pointer ${
            agent.featured
              ? "bg-gradient-to-b from-accent-purple/10 to-transparent border-accent-purple/30 shadow-lg shadow-accent-purple/10"
              : "bg-white/60 border-black/5"
          }`}
        >
          <div
            className={`p-2 rounded-full mb-2 ${
              agent.featured
                ? "bg-accent-purple/10 text-accent-purple"
                : "bg-light-background text-light-foreground shadow-sm"
            }`}
          >
            <agent.icon className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-light-foreground">
            {translations.agentTypes[agent.key as keyof typeof translations.agentTypes]}
          </span>
        </div>
      ))}
    </div>
  );
}