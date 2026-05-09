"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { AgentTypeCards } from "./AgentTypeCards";
import { PromptInput } from "./PromptInput";
import { TemplateCards } from "./TemplateCards";

interface Translations {
  sidebar: {
    agentFlow: string;
    explore: string;
    create: string;
    myAgents: string;
    projects: string;
    callLogs: string;
    leadsCRM: string;
    appointments: string;
    settings: string;
    sendFeedback: string;
    support: string;
    upgradeToPro: string;
  };
  common: {
    search: string;
    newWorkspace: string;
  };
  hero: {
    welcome: string;
    subtitle: string;
  };
  agentTypes: {
    voiceAgent: string;
    chatbot: string;
    leadGen: string;
    scheduling: string;
    crm: string;
    analytics: string;
  };
  prompt: {
    unlockPro: string;
    poweredBy: string;
    placeholder: string;
    webSearch: string;
    knowledgeBase: string;
    calendarSync: string;
  };
  templates: {
    title: string;
    inboundSales: string;
    customerSupport: string;
    appointmentSetter: string;
    whatsappBot: string;
    igAutoReply: string;
  };
}

export function DashboardClient({ translations }: { translations: Translations }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div
      className="flex p-4 gap-4 min-h-screen font-sans"
      style={{
        background: "linear-gradient(135deg, #f8fafc 0%, #e0e7ff 50%, #f8fafc 100%)",
      }}
    >
      <Sidebar 
        isOpen={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)} 
        translations={translations} 
      />
      <div className="flex-1 flex flex-col">
        <Header translations={translations} />
        <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full">
          <div className="mb-6 w-24 h-24 rounded-full bg-gradient-to-tr from-[#a855f7] to-[#ec4899] opacity-40 blur-xl absolute -z-10" />
          <div className="w-24 h-24 rounded-full mb-6 shadow-2xl shadow-purple-500/30 bg-gradient-to-br from-purple-400 via-pink-500 to-purple-600 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-300 to-pink-400" />
          </div>
          <h1 className="text-4xl font-bold mb-2 text-light-foreground">
            {translations.hero.welcome}
          </h1>
          <p className="text-xl text-light-muted-foreground mb-10">
            {translations.hero.subtitle}
          </p>
          <AgentTypeCards translations={{ agentTypes: translations.agentTypes }} />
          <PromptInput translations={{ prompt: translations.prompt }} />
          <TemplateCards translations={{ templates: translations.templates }} />
        </div>
      </div>
    </div>
  );
}