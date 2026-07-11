"use client";

import { AppStoreProvider } from "@/hooks/use-app-store";
import { ToastProvider } from "@/components/ui/toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <AppStoreProvider>{children}</AppStoreProvider>
    </ToastProvider>
  );
}
