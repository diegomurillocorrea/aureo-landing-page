"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Al volver a la pestaña, trae los servicios actuales sin recargar la página. */
export function RefreshOnReturn() {
  const router = useRouter();

  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    document.addEventListener("visibilitychange", refresh);
    return () => document.removeEventListener("visibilitychange", refresh);
  }, [router]);

  return null;
}
