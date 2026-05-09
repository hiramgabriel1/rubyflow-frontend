import { getTranslations } from "next-intl/server";
import { DashboardClient } from "@/components/dashboard/DashboardClient";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  const tSidebar = await getTranslations({ locale, namespace: "sidebar" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tHero = await getTranslations({ locale, namespace: "hero" });
  const tAgentTypes = await getTranslations({ locale, namespace: "agentTypes" });
  const tPrompt = await getTranslations({ locale, namespace: "prompt" });
  const tTemplates = await getTranslations({ locale, namespace: "templates" });

  const translations = {
    sidebar: {
      agentFlow: tSidebar("agentFlow"),
      explore: tSidebar("explore"),
      create: tSidebar("create"),
      myAgents: tSidebar("myAgents"),
      projects: tSidebar("projects"),
      callLogs: tSidebar("callLogs"),
      leadsCRM: tSidebar("leadsCRM"),
      appointments: tSidebar("appointments"),
      settings: tSidebar("settings"),
      sendFeedback: tSidebar("sendFeedback"),
      support: tSidebar("support"),
      upgradeToPro: tSidebar("upgradeToPro"),
    },
    common: {
      search: tCommon("search"),
      newWorkspace: tCommon("newWorkspace"),
    },
    hero: {
      welcome: tHero("welcome"),
      subtitle: tHero("subtitle"),
    },
    agentTypes: {
      voiceAgent: tAgentTypes("voiceAgent"),
      chatbot: tAgentTypes("chatbot"),
      leadGen: tAgentTypes("leadGen"),
      scheduling: tAgentTypes("scheduling"),
      crm: tAgentTypes("crm"),
      analytics: tAgentTypes("analytics"),
    },
    prompt: {
      unlockPro: tPrompt("unlockPro"),
      poweredBy: tPrompt("poweredBy"),
      placeholder: tPrompt("placeholder"),
      webSearch: tPrompt("webSearch"),
      knowledgeBase: tPrompt("knowledgeBase"),
      calendarSync: tPrompt("calendarSync"),
    },
    templates: {
      title: tTemplates("title"),
      inboundSales: tTemplates("inboundSales"),
      customerSupport: tTemplates("customerSupport"),
      appointmentSetter: tTemplates("appointmentSetter"),
      whatsappBot: tTemplates("whatsappBot"),
      igAutoReply: tTemplates("igAutoReply"),
    },
  };

  return <DashboardClient translations={translations} />;
}