"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { T, type Dict, type Lang } from "@/lib/i18n";

interface Ctx {
  lang: Lang;
  t: Dict;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  toast: (msg: string) => void;
}

const AppCtx = createContext<Ctx | null>(null);

export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error("useApp precisa estar dentro de <AppProvider>");
  return c;
}

export default function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");
  const [menuOpen, setMenuOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [toastOn, setToastOn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // idioma salvo (a escolha feita no boot persiste)
  useEffect(() => {
    try {
      const l = localStorage.getItem("lang");
      if (l === "pt" || l === "en") setLangState(l);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  useEffect(() => {
    document.body.classList.toggle("lock", menuOpen);
  }, [menuOpen]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  }, []);

  const toggleLang = useCallback(
    () => setLang(lang === "pt" ? "en" : "pt"),
    [lang, setLang],
  );

  const toast = useCallback((m: string) => {
    setMsg(m);
    setToastOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastOn(false), 2600);
  }, []);

  const value = useMemo<Ctx>(
    () => ({ lang, t: T[lang], setLang, toggleLang, menuOpen, setMenuOpen, toast }),
    [lang, setLang, toggleLang, menuOpen, toast],
  );

  return (
    <AppCtx.Provider value={value}>
      {children}
      <div id="toast" role="status" className={toastOn ? "on" : ""}>
        {msg}
      </div>
    </AppCtx.Provider>
  );
}
