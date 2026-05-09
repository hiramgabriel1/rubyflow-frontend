"use client";

import React from "react";
import { Sparkles, Cpu, Mic, Send, Search, Database, Calendar } from "lucide-react";

export function PromptInput() {
  return (
    <div className="w-full bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-black/5 shadow-xl">
      <div className="flex justify-between items-center mb-4 text-xs text-light-muted-foreground font-medium">
        <div className="flex items-center gap-1">
          <Sparkles className="w-[14px] h-[14px] text-accent-purple" />
          <span>Unlock more with Pro Plan</span>
        </div>
        <div className="flex items-center gap-1">
          <Cpu className="w-[14px] h-[14px]" />
          <span>Powered by AgentCore v2.0</span>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-6 bg-white shadow-sm rounded-xl p-4 border border-black/5">
        <div className="text-light-muted-foreground">+</div>
        <div className="flex-1 text-light-muted-foreground">
          | Example: &quot;Create a voice agent for real estate lead qualification&quot;
        </div>
        <Mic className="w-5 h-5 text-light-muted-foreground" />
        <div className="bg-accent-purple text-white p-2 rounded-lg shadow-md shadow-accent-purple/20">
          <Send className="w-[18px] h-[18px]" />
        </div>
      </div>

      <div className="flex gap-2">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border bg-white border-black/10 text-light-foreground shadow-sm cursor-pointer">
          <Search className="w-[14px] h-[14px]" />
          <span>Web Search</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border bg-light-background border-black/5 text-light-muted-foreground cursor-pointer">
          <Database className="w-[14px] h-[14px]" />
          <span>Knowledge Base</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border bg-light-background border-black/5 text-light-muted-foreground cursor-pointer">
          <Calendar className="w-[14px] h-[14px]" />
          <span>Calendar Sync</span>
        </div>
      </div>
    </div>
  );
}