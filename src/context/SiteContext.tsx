import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api } from "../lib/api";
import { fallbackSiteData } from "../lib/fallback";
import type { SiteData } from "../lib/types";

type SiteContextValue = { data: SiteData; loading: boolean; refresh: () => Promise<void> };
const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(fallbackSiteData);
  const [loading, setLoading] = useState(true);
  const refresh = async () => {
    try { setData(await api<SiteData>("/public/site")); } catch { setData(fallbackSiteData); } finally { setLoading(false); }
  };
  useEffect(() => { void refresh(); }, []);
  const value = useMemo(() => ({ data, loading, refresh }), [data, loading]);
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used inside SiteProvider");
  return context;
}
