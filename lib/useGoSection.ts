"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";
import { useApp } from "@/components/AppProvider";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Leva para uma seção da home. Na própria home rola suave;
 * em outra rota navega para "/#id" (o Next rola até o elemento).
 */
export function useGoSection() {
  const path = usePathname();
  const router = useRouter();
  const { setMenuOpen } = useApp();

  return useCallback(
    (id: string) => {
      setMenuOpen(false);
      const behavior = prefersReducedMotion() ? "auto" : "smooth";
      if (path === "/") {
        if (id === "inicio") window.scrollTo({ top: 0, behavior });
        else document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
      } else {
        router.push(id === "inicio" ? "/" : `/#${id}`);
      }
    },
    [path, router, setMenuOpen],
  );
}
