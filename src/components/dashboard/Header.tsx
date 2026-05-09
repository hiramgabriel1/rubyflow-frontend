"use client";

import React from "react";
import { Search, Bell, LayoutGrid } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface HeaderProps {
  translations: {
    common: { search: string; newWorkspace: string };
  };
}

export function Header({ translations }: HeaderProps) {
  return (
    <div className="flex items-center justify-between mb-12 bg-white/60 backdrop-blur-md rounded-2xl p-4 border border-black/5 shadow-sm">
      <div className="flex items-center bg-white shadow-sm rounded-full px-4 py-2 w-96 border border-black/5">
        <Search className="w-[18px] h-[18px] text-light-muted-foreground mr-2" />
        <div className="text-light-muted-foreground text-sm flex-1">
          {translations.common.search}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="bg-accent-purple/10 text-accent-purple px-4 py-2 rounded-full text-sm font-medium border border-accent-purple/20 cursor-pointer">
          {translations.common.newWorkspace}
        </div>
        <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-black/5 flex items-center justify-center text-light-muted-foreground cursor-pointer">
          <Bell className="w-[18px] h-[18px]" />
        </div>
        <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-black/5 flex items-center justify-center text-light-muted-foreground cursor-pointer">
          <LayoutGrid className="w-[18px] h-[18px]" />
        </div>
        <div className="flex items-center gap-3 bg-white shadow-sm rounded-full pl-2 pr-4 py-1 border border-black/5 cursor-pointer">
          <Avatar className="w-8 h-8">
            <AvatarFallback className="bg-purple-100 text-purple-600 text-sm">AM</AvatarFallback>
          </Avatar>
          <div className="text-sm">
            <div className="font-medium text-light-foreground">Alex Manager</div>
            <div className="text-xs text-light-muted-foreground">@alexm</div>
          </div>
        </div>
      </div>
    </div>
  );
}