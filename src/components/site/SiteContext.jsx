import { createContext, useContext } from "react";
import { mergeSiteSettings } from "@/data/site";

const SiteContext = createContext(mergeSiteSettings(null));

export function SiteProvider({ settings, children }) {
  return <SiteContext.Provider value={mergeSiteSettings(settings)}>{children}</SiteContext.Provider>;
}

export function useSite() {
  return useContext(SiteContext);
}
