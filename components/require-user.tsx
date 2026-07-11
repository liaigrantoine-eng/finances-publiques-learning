"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/hooks/use-app-store";

export function RequireUser({ children, trainerOnly = false }: { children: React.ReactNode; trainerOnly?: boolean }) {
  const { user } = useAppStore();
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    if (!user) router.replace("/");
    if (trainerOnly && user && user.role !== "trainer") router.replace("/dashboard");
  }, [router, trainerOnly, user]);

  if (!ready || !user || (trainerOnly && user.role !== "trainer")) {
    return <div className="p-8 text-sm text-[#667085]">Chargement de votre espace...</div>;
  }

  return <>{children}</>;
}
