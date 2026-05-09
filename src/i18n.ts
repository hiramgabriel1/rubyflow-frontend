import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

import en from "./messages/en.json";
import es from "./messages/es.json";

const messages = { en, es };

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale;
  const validLocale = locale && routing.locales.includes(locale as typeof routing.locales[number]) 
    ? locale 
    : routing.defaultLocale;

  return {
    locale: validLocale,
    messages: messages[validLocale as keyof typeof messages],
  };
});