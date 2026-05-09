"use client";

import React, { useState } from "react";
import {
  Bot,
  Folder,
  Phone,
  Users,
  Calendar,
  Settings,
  MessageSquare,
  LifeBuoy,
  Sparkles,
  Menu,
  Compass,
  PlusSquare,
  X,
} from "lucide-react";

const navItems = [
  { key: "myAgents", icon: Bot, active: true },
  { key: "projects", icon: Folder, active: false },
  { key: "callLogs", icon: Phone, active: false },
  { key: "leadsCRM", icon: Users, active: false },
  { key: "appointments", icon: Calendar, active: false },
  { key: "settings", icon: Settings, active: false },
];

const bottomItems = [
  { key: "sendFeedback", icon: MessageSquare },
  { key: "support", icon: LifeBuoy },
];

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  translations: {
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
  };
}

export function Sidebar({ isOpen, onToggle, translations }: SidebarProps) {
  const t = translations.sidebar;

  return (
    <div
      className={`bg-white/60 backdrop-blur-md rounded-2xl p-4 flex flex-col border border-black/5 shadow-sm transition-all duration-300 ${
        isOpen ? "w-[280px]" : "w-[80px]"
      }`}
    >
      <div className="bg-white rounded-xl p-3 mb-4 flex justify-between items-center shadow-sm border border-black/5">
        {isOpen ? (
          <>
            <div className="flex items-center gap-2 font-bold text-lg">
              <Sparkles className="w-5 h-5 text-accent-purple" />
              <span>{t.agentFlow}</span>
            </div>
            <button
              onClick={onToggle}
              className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-light-muted-foreground" />
            </button>
          </>
        ) : (
          <button
            onClick={onToggle}
            className="w-full flex items-center justify-center p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5 text-light-muted-foreground" />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="flex gap-2 mb-6">
          <div className="flex-1 bg-white rounded-lg p-3 flex flex-col items-center justify-center gap-1 border border-black/5 shadow-sm cursor-default">
            <Compass className="w-5 h-5 text-light-foreground" />
            <span className="text-xs font-medium">{t.explore}</span>
          </div>
          <div className="flex-1 border border-dashed border-black/10 rounded-lg p-3 flex flex-col items-center justify-center gap-1 cursor-default text-light-muted-foreground bg-white/50">
            <PlusSquare className="w-5 h-5" />
            <span className="text-xs font-medium">{t.create}</span>
          </div>
        </div>
      )}

      {!isOpen && (
        <div className="flex flex-col gap-2 mb-4">
          <div className="w-12 h-12 bg-white rounded-xl p-3 flex items-center justify-center border border-black/5 shadow-sm cursor-default mx-auto">
            <Compass className="w-5 h-5 text-light-foreground" />
          </div>
          <div className="w-12 h-12 border border-dashed border-black/10 rounded-xl p-3 flex items-center justify-center cursor-default text-light-muted-foreground bg-white/50 mx-auto">
            <PlusSquare className="w-5 h-5" />
          </div>
        </div>
      )}

      <div className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => (
          <div
            key={item.key}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
              item.active
                ? "bg-white text-accent-purple shadow-sm border border-black/5"
                : "text-light-muted-foreground hover:bg-black/5"
            } ${!isOpen ? "justify-center px-0" : ""}`}
          >
            <item.icon className={`w-[18px] h-[18px] flex-shrink-0 ${item.active ? "text-accent-purple" : ""}`} />
            {isOpen && <span>{t[item.key as keyof typeof t]}</span>}
          </div>
        ))}

        <div className="mt-8" />

        {bottomItems.map((item) => (
          <div
            key={item.key}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors text-light-muted-foreground hover:bg-black/5 cursor-pointer ${!isOpen ? "justify-center px-0" : ""}`}
          >
            <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
            {isOpen && <span>{t[item.key as keyof typeof t]}</span>}
          </div>
        ))}
      </div>

      {isOpen && (
        <div className="mt-auto pt-4 space-y-2">
          <div className="bg-accent-purple/10 text-accent-purple rounded-lg py-3 text-center text-sm font-medium border border-accent-purple/20 cursor-pointer hover:bg-accent-purple/20 transition-colors">
            {t.upgradeToPro}
          </div>
        </div>
      )}

      {!isOpen && (
        <div className="mt-auto pt-4 flex justify-center">
          <div className="w-12 h-12 bg-accent-purple/10 rounded-lg p-3 flex items-center justify-center border border-accent-purple/20 cursor-pointer hover:bg-accent-purple/20 transition-colors">
            <Sparkles className="w-5 h-5 text-accent-purple" />
          </div>
        </div>
      )}
    </div>
  );
}