"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { AgentTypeCards } from "@/components/dashboard/AgentTypeCards";
import { PromptInput } from "@/components/dashboard/PromptInput";
import { TemplateCards } from "@/components/dashboard/TemplateCards";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div
      className="flex p-4 gap-4 min-h-screen font-sans"
      style={{
        background: "linear-gradient(135deg, #f8fafc 0%, #e0e7ff 50%, #f8fafc 100%)",
      }}
    >
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full">
          <div className="mb-6 w-24 h-24 rounded-full bg-gradient-to-tr from-[#a855f7] to-[#ec4899] opacity-40 blur-xl absolute -z-10" />
          <div className="w-24 h-24 rounded-full mb-6 shadow-2xl shadow-purple-500/30 bg-gradient-to-br from-purple-400 via-pink-500 to-purple-600 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-300 to-pink-400" />
          </div>
          <h1 className="text-4xl font-bold mb-2 text-light-foreground">
            Welcome to AgentFlow
          </h1>
          <p className="text-xl text-light-muted-foreground mb-10">
            Your all-in-one AI Workforce!
          </p>
          <AgentTypeCards />
          <PromptInput />
          <TemplateCards />
        </div>
      </div>
    </div>
  );
}