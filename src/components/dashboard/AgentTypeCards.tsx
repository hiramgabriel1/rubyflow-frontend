"use client";

import React from "react";
import { Phone, MessageCircle, Users, Calendar, Database, BarChart3 } from "lucide-react";

const agentTypes = [
  { icon: Phone, label: "Voice Agent", featured: true },
  { icon: MessageCircle, label: "Chatbot", featured: false },
  { icon: Users, label: "Lead Gen", featured: false },
  { icon: Calendar, label: "Scheduling", featured: false },
  { icon: Database, label: "CRM", featured: false },
  { icon: BarChart3, label: "Analytics", featured: false },
];

export function AgentTypeCards() {
  return (
    <div className="flex gap-4 mb-12 w-full justify-center">
      {agentTypes.map((agent) => (
        <div
          key={agent.label}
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
            {agent.label}
          </span>
        </div>
      ))}
    </div>
  );
}